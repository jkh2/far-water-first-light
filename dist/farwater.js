(()=>{async function Sd(n,t,e=fetch){if(n!=="http:"&&n!=="https:")return!1;try{let i=performance.now(),r=await e("/trail/info");if(!r.ok)return!1;let s=await r.json();return s?.farwater!==!0?!1:(t.sample(s.elapsedMs,i),!0)}catch{return!1}}var Dt=(n,t=0,e=1)=>Math.max(t,Math.min(e,n)),le=(n,t,e)=>n+(t-n)*e,Lh=n=>n*n*(3-2*n),me=(n,t,e)=>Lh(Dt((e-n)/(t-n)));function ce(n,t){let e=Math.imul(n,1597334677)^Math.imul(t,3812015801)^947;return e=Math.imul(e^e>>>16,2146121005),e=Math.imul(e^e>>>15,2221713035),((e^e>>>16)>>>0)/4294967296}function Ue(n,t){let e=Math.floor(n),i=Math.floor(t),r=Lh(n-e),s=Lh(t-i);return le(le(ce(e,i),ce(e+1,i),r),le(ce(e,i+1),ce(e+1,i+1),r),s)}var oi=n=>46+Math.sin(n*.049)*11+Math.sin(n*.017)*28;function Sr(n,t){return 1-Math.abs(Ue(n,t)*2-1)}function tt(n,t){let e=n+Ue(t*.005,n*.005)*80-40,i=t+Ue(n*.006,t*.006)*60-30,r=Math.sqrt(n*n*.68+(t+155)**2),s=r-142+26*(Ue(n*.012,t*.012)-.5)+6*(Ue(n*.04,t*.04)-.5),o=Ue(n*.009,t*.009),a=Ue(t*.028,n*.028),l=Ue(n*.106,t*.106),c=s*.218+(o-.5)*me(0,55,s)*18+1.7*(a-.5)+.44*(l-.5),u=6+(Ue(e*.0022,i*.0022+31)-.29)*120+20*(o-.5)+4*(a-.5)+.6*(l-.5),d=Sr(e*.0027+1,i*.0027),f=Sr(e*.0067,i*.0067),g=Sr(e*.017,i*.017),x=Math.max(0,1-Math.hypot(e+114,(i+633)*1.05)/278,.82-Math.hypot(e+232,i+588)/235,.73-Math.hypot(e-25,i+575)/206,.69-Math.hypot(e-132,i+685)/211,.91-Math.hypot(e-387,i+479)/300,.88-Math.hypot(e+496,i+324)/295,.76-Math.hypot(e-403,i-168)/300),m=Math.max(x,me(.48,.9,Ue(i*.0015,e*.0015))*me(330,780,r)*.84),p=m*(138+150*d+87*f+53*g+28*Sr(e*.052,i*.052)+5*Sr(n*.12,t*.12)),_=le(c,u,me(186,330,r))+p*.91,y=me(160,258,r)*(1-me(254,370,r));if(_+=y*(20+19*o+14*a+4*l)*(1-me(-120,0,t)),_+=m*23*(Sr((n+o*24)*.07,t*.014)-.45),t<-245&&t>-500&&(_+=me(-245,-332,t)*(1-me(-330,-500,t))*(10+32*Sr(e*.007,i*.004))),t>-90&&t<450){let v=Math.abs(n-oi(t))+(a-.5)*3;_=le(_,Math.min(_,-1.12+.3*v+.008*v*v+.4*(l-.5)),(1-me(310,450,t))*me(-90,-26,t)*(1-me(14,42,v)))}return _}var Td=(n,t)=>tt(n,t)<.68;function Uh(n,t){let e=tt(n,t);return e>150?"High snowfields":e>82?"Alpine ridge":e<0?"Open water":e<2?"Water\u2019s edge":Ue(n*.008+31,t*.008)>.54?"Fir forest":n>180?"Golden steppe":"Wildflower meadow"}var Wi=[["First Light",0,0,0],["Willow Run",63,70,-.42],["West Bluff",-212,-106,1.23],["Crown Peak",-93,-625,3.15],["Sunlit Pass",336,-318,-1.15],["South Wood",-75,185,0],["Loch Sentinel",-117,129,1.93]],$a=(n,t)=>n>-1480&&n<-100&&t>-290&&t<760&&Math.sqrt(n*n*.68+(t+155)**2)>250&&tt(n,t)<0;function Xi(n,t){let e=Math.round(n/68),i=Math.round(t/68),r=[];for(let s=e-2;s<=e+2;s++)for(let o=i-2;o<=i+2;o++){let a=s*68+36*ce(s,o)-18,l=o*68+36*ce(o,s+26)-18;!s&&!o&&(a=-5,l=-5);let c=tt(a,l);c>.5&&r.push({id:s+":"+o,x:a,z:l,y:c,d:Math.hypot(a-n,l-t)})}return r.sort((s,o)=>s.d-o.d)}var dn=96,Ja=(n,t)=>Ue(n*.25,t*.25),qi=(n,t)=>{let e=ce(n,t)*2147483647|0;return()=>(e=Math.imul(e,1664525)+1013904223>>>0)/4294967296},Mn=(n,t)=>Ue(n*.008+31,t*.008);function Ka(n,t,e=qi(n+658,t),i=395){let r=[],s=n*dn,o=t*dn;function a(l,c,h,u,d,f,g=!1){r.push({x:l,y:c,z:h,size:u,angle:d,shade:f,planted:g,radius:.045+u*.013})}for(let l=0;l<i;l++){let c=s+e()*dn,h=o+e()*dn,u=e(),d=e(),f=e()*Math.PI,g=e(),x=Mn(c,h);if(u>Math.max(h<-240?.48:.11,(x-.29)*1.8)||Math.abs(c)<5+Math.max(0,-h)*.67&&h>-58&&h<12)continue;let m=tt(c,h);if(m<1.3||m>108+g*23||Math.hypot(c-63,h-70)<6)continue;let p=5+d*10+3*x;a(c,m-.59,h,p,f,g)}if(n===0&&t===-1||n===-1&&t===-1)for(let[l,c,h]of[[-6.5,-3.7,12],[-8.4,-4.8,8],[7.2,-4.4,11],[8.6,-3.7,14],[6.9,-6.3,6.3],[-9.3,-6.6,15]])Math.floor(l/dn)===n&&a(l,tt(l,c)-.32,c,h,0,.55,!0);return r}var kx=["north","northeast","east","southeast","south","southwest","west","northwest"];function hs(n,t){return(Math.atan2(n,-t)*180/Math.PI+360)%360}var us=n=>kx[Math.round(n/45)%8];function Ed(n,t){return t>-26&&t<310&&Math.abs(n-oi(t))<14}var Ad=(n,t)=>$a(n,t)?{name:"Loch Sentinel"}:{};function Cd(n,t,e=40){if(tt(n,t)<0)return{distance:0,bearing:null,toward:"here",flowing:Ed(n,t),...Ad(n,t)};for(let i=2;i<=e;i+=2){let r=Math.max(16,Math.ceil(i*1.6)),s=null;for(let o=0;o<r;o++){let a=o/r*Math.PI*2,l=Math.sin(a)*i,c=-Math.cos(a)*i;if(tt(n+l,t+c)<0){let h=hs(l,c);s||(s={distance:i,bearing:Math.round(h),toward:us(h),flowing:Ed(n+l,t+c),...Ad(n+l,t+c)})}}if(s)return s}return null}function Fh(n){let t=7.25+Math.max(0,n)*24/18e6,e=1+Math.floor(t/24),i=t%24,r=i<5?"night":i<7?"dawn":i<11?"morning":i<14?"midday":i<17?"afternoon":i<19?"dusk":"night";return{day:e,hour:i,phase:r}}var Rd=({day:n,hour:t})=>((n-1)*24+t-7.25)*18e6/24;function Id({day:n,hour:t,phase:e}){let i=Math.floor(t*60+1e-8)%1440,r=l=>String(l).padStart(2,"0"),s=Bx({day:n,hour:t}),a=t<5||t>=19?` \xB7 ${s}`:/^(full|new)/.test(s)?` \xB7 ${s} tonight`:"";return`Day ${n} \xB7 ${r(Math.floor(i/60))}:${r(i%60)} \xB7 ${e}${a}`}function Pd(n,t=Date.now,e=()=>performance.now()){let i;return{sample(r,s){if(!Number.isFinite(r)||r<0)return;let o=e(),a=Math.max(0,o-s);if(i!==void 0&&a>2e3)return;let l=o-r-a/2;(i===void 0||Math.abs(l-i)>250)&&(i=l)},read(){return Fh(i===void 0?t()-n:e()-i)}}}var zh=8,Dd=10,Ox=["full moon","waning gibbous","last quarter","waning crescent","new moon","waxing crescent","first quarter","waxing gibbous"],Nh=(n,t)=>(n%t+t)%t,Bx=({day:n,hour:t})=>Ox[Nh((t<5?n-1:n)-Dd,zh)];function Vx({day:n,hour:t}){let e=Nh(n-1+t/24-Dd,zh)/zh,i=Ld(Nh(t-24*e,24)),r=(1+Math.cos(2*Math.PI*e))/2,s=Math.min(1,Math.max(0,(.06-i.y)/.26));return{x:-i.x,y:-i.y,z:-i.z,age:e,lit:r,light:r*s*s*(3-2*s)}}function Ld(n){let t=(n-6)*Math.PI/12,e=Math.sin(t),i=r=>(r=Math.min(1,Math.max(0,r)),r*r*(3-2*r));return{x:Math.cos(t),y:.95*e,z:1.1*e-.88,dusk:1-i(Math.abs(e)/.44),night:1-i((e+.26)/.33)}}function Gx({day:n,hour:t}){return((n-1)*24+t-7.25)*18e6/24e3*95e-5%10}function Ud(n,t=0){let e=t===1?17.5:t===2?7.25:n.hour;return{...Ld(e),drift:Gx(n),moon:Vx({day:n.day,hour:e})}}var _o=1e3,ds={wolf:{name:"a wolf howling",slot:480*_o,chance:.6,reach:2400,shy:260,long:9,hours:[18.5,6.75]},pack:{name:"wolves howling together",reach:2400,shy:260,long:28,hours:[18.5,6.75]},owl:{name:"an owl calling",slot:80*_o,chance:.12,reach:480,shy:14,long:4,hours:[19,5.5],cell:170,share:.75},thrush:{name:"a thrush singing",slot:42*_o,chance:.55,reach:170,shy:8,long:10,hours:[4.75,8.5,16.5,19.25],cell:110,share:.6}},yo=[[-620,-420],[620,-520],[520,420],[-250,700],[-900,-300]],Hx=(n,t)=>{for(let e=0;e<n.length;e+=2){let[i,r]=[n[e],n[e+1]];if(i<r?t>=i&&t<r:t>=i||t<r)return!0}return!1},kh=["wolf","owl","thrush"],pn=(n,t,e,i)=>ce(t*31+i,kh.indexOf(n)*7919+e);function Wx(n,t,e){let{cell:i,share:r}=ds[n],s=kh.indexOf(n)*101;if(ce(t+s,e-s)>r)return null;for(let o=0;o<6;o++){let a=(t+.1+.8*ce(t*13+o,e+57))*i,l=(e+.1+.8*ce(t+91,e*13+o+s))*i,c=tt(a,l);if(c>1.3&&c<105&&Mn(a,l)>.52)return{x:a,y:c+7,z:l,who:(t&1023)<<10|e&1023}}return null}var fs=new Map;function Xx(n,t,e){let{cell:i,reach:r}=ds[n],s=[];for(let o=Math.floor((t-r)/i);o<=Math.floor((t+r)/i);o++)for(let a=Math.floor((e-r)/i);a<=Math.floor((e+r)/i);a++){let l=n+o+","+a;fs.has(l)||(fs.size>4e3&&fs.clear(),fs.set(l,Wx(n,o,a))),fs.get(l)&&s.push(fs.get(l))}return s}function*qx(n){let{slot:t,chance:e}=ds.wolf;if(pn("wolf",n,0,0)>e)return;let i=n*t+pn("wolf",n,0,1)*t*.75,r=Math.floor(pn("wolf",n,0,2)*yo.length),s=1+Math.floor(pn("wolf",n,0,3)*3.4);for(let o=0;o<s;o++){let[a,l]=yo[r],c=(pn("wolf",n,o,4)-.5)*90,h=(pn("wolf",n,o,5)-.5)*90;yield{at:i,x:a+c,y:tt(a+c,l+h)+1,z:l+h,id:`wolf:${n}:${o}`},i+=(10+9*pn("wolf",n,o,6))*_o,pn("wolf",n,o,7)<.45&&(r=(r+1+Math.floor(pn("wolf",n,o,8)*(yo.length-1)))%yo.length)}if(pn("wolf",n,0,10)<.3){let[o,a]=yo[r];yield{at:i+4*_o,x:o,y:tt(o,a)+1,z:a,id:`wolf:${n}:pack`,kind:"pack"}}}function Yx(n,t){let{reach:e,shy:i}=ds[n];return t>=e||t<i?0:(1-t/e)**1.4}function zd(n,t,e,i){let r=[];function s(o,a,l){if(a.at<=n||a.at>t||a.at<0||!Hx(ds[o].hours,Fh(a.at).hour))return;let c=Math.hypot(a.x-e,a.z-i),h=Yx(o,c);h>.03&&r.push({...a,kind:o,d:c,loud:h,seed:l})}for(let o of kh){let{slot:a,chance:l}=ds[o];for(let c=Math.max(0,Math.floor(n/a)-1);c<=Math.floor(t/a);c++)if(o==="wolf")for(let h of qx(c))s(h.kind||o,h,pn("wolf",c,1,9));else for(let h of Xx(o,e,i))pn(o,c,h.who,0)>l||s(o,{at:(c+.85*pn(o,c,h.who,1))*a,x:h.x,y:h.y,z:h.z,id:`${o}:${c}:${h.who}`},pn(o,c,h.who,2))}return r.sort((o,a)=>o.at-a.at)}function Oh(n,t,e){let i=n.createBuffer(1,Math.floor(n.sampleRate*t),n.sampleRate);return e(i.getChannelData(0),n.sampleRate),i}function ps(n,t){let e=t.x-n.x,i=t.z-n.z,r=Math.cos(n.yaw),s=Math.sin(n.yaw);return{x:e*r-i*s,y:(t.y??0)-(n.y??0),z:e*s+i*r}}function Nd(n){let t=n.createPanner(),e=n.createGain();t.panningModel="HRTF",t.distanceModel="inverse",t.refDistance=1.8,t.rolloffFactor=1.3,e.gain.value=0;let i=Oh(n,11,(s,o)=>{for(let a=0;a<90;a++){let l=Math.floor(Math.random()*(s.length-o*.06)),c=.12+.75*Math.random()**4,h=o*(.0015+.009*Math.random());for(let u=0;u<h*6;u++)s[l+u]+=(Math.random()*2-1)*c*Math.exp(-u/h)}}),r=Oh(n,7,s=>{let o=0;for(let a=0;a<s.length;a++)o+=(Math.random()*2-1-o)*.022,s[a]=o*(1.7+.5*Math.sin(a/s.length*Math.PI*6))});for(let[s,o]of[[i,.8],[r,.75]]){let a=n.createBufferSource(),l=n.createGain();a.buffer=s,a.loop=!0,l.gain.value=o,a.connect(l).connect(e),a.start()}return e.connect(t).connect(n.destination),{out:t,gain:e,audio:n}}function Qa(n,t="sounds/squirrel.ogg",e=2.5){let i=n.createPanner(),r=n.createGain();return i.panningModel="HRTF",i.distanceModel="inverse",i.refDistance=e,i.rolloffFactor=1.2,r.gain.value=0,r.connect(i).connect(n.destination),fetch(t).then(s=>s.ok?s.arrayBuffer():Promise.reject(s.status)).then(s=>n.decodeAudioData(s)).then(s=>{let o=n.createBufferSource();o.buffer=Oh(n,$x(s.duration),a=>Jx(a,s)),o.loop=!0,o.connect(r),o.start()}).catch(()=>{}),{out:i,gain:r,audio:n}}var Zx=[{rate:1,rest:1.1},{rate:1.05,rest:.6},{rate:.96,rest:2.2},{rate:1.02,rest:1.6}],Fd=n=>n>8?[{rate:1,rest:.8}]:Zx,$x=n=>Fd(n).reduce((t,{rate:e,rest:i})=>t+n/e+i,0);function Jx(n,t){let e=0,i=t.getChannelData(0),r=t.sampleRate;for(let{rate:s,rest:o}of Fd(i.length/r)){let a=Math.floor((i.length-1)/s),l=r*.03;for(let c=0;c<a&&e+c<n.length;c++){let h=c*s,u=Math.floor(h),d=Math.min(1,c/l,(a-c)/l);n[e+c]=(i[u]+(i[u+1]-i[u])*(h-u))*d}e+=a+Math.floor(o*r)}}var Si={count:12,long:1.4,reach:1.9,beat:.85};function kd(n=Math.random){let t=null,e=0,i=-1/0,r=-1;return(s,o)=>{let a=t?Math.hypot(s.x-t.x,s.y-t.y,s.z-t.z):0;return s.under&&!t?.under&&(e=Si.reach),t={x:s.x,y:s.y,z:s.z,under:s.under},!s.under||a>5||(e=Math.min(e+a,Si.reach),!a||e<Si.reach||o-i<Si.beat)?null:(e=0,i=o,r=(r+1+Math.floor(n()*(Si.count-1)))%Si.count,r)}}function Od(n){if(!(n>0))return{shallow:0,deep:0};let t=me(2.5,13,n);return{shallow:1-.65*t,deep:t}}var ja=new Map;async function Bd(n,t,e,i,r,s=6){try{ja.has(t)||ja.set(t,fetch(t).then(h=>h.ok?h.arrayBuffer():Promise.reject(h.status)).then(h=>n.decodeAudioData(h)));let o=n.createBufferSource(),a=n.createGain(),l=n.createPanner(),c=ps(e,i);o.buffer=await ja.get(t),l.panningModel="HRTF",l.distanceModel="inverse",l.refDistance=s,l.rolloffFactor=1.2,l.positionX.value=c.x,l.positionY.value=c.y,l.positionZ.value=c.z,a.gain.value=r,o.connect(a).connect(l).connect(n.destination),o.onended=()=>l.disconnect(),o.start()}catch{ja.delete(t)}}function ms({out:n,gain:t,audio:e},i,r,s){let o=e.currentTime;if(t.gain.setTargetAtTime(r?s*(i.under?.12:.9):0,o,.25),!r)return;let a=ps(i,r);n.positionX.setTargetAtTime(a.x,o,.06),n.positionY.setTargetAtTime(a.y,o,.06),n.positionZ.setTargetAtTime(a.z,o,.06)}var Vd=n=>me(4.8,6,n)*(1-me(18,19.4,n))*(1-.5*me(8,11,n));var vo=30,Tr=-1.31,ai=1.62;function Bh(n,t){Object.assign(n,{y:Math.max(t,Tr),vy:0,air:vo,swimming:t<Tr,under:!1,airborne:!1,crouch:0})}function Gd(n,t,e,{jump:i=!1,up:r=!1,down:s=!1,crouch:o=!1}={}){let l=Math.max(0,-t)>-Tr,c=Math.max(t,Tr);if(Number.isFinite(n.y)||Bh(n,t),i&&!n.airborne&&!n.swimming&&!l&&t>-.65&&(n.vy=5.35,n.airborne=!0),n.airborne&&(n.y+=n.vy*e-5.6*e*e,n.vy-=11.2*e,n.y<=c&&n.vy<=0&&(n.y=c,n.vy=0,n.airborne=!1)),n.swimming=l&&!n.airborne,!n.airborne)if(n.swimming){let h=r?3.6:s?-2.65:0;n.y=Dt(Math.min(n.y,Tr)+h*e,t,Tr),!r&&!s&&n.y>-ai&&(n.y=Math.min(Tr,n.y+e*1.2))}else n.y=t;return n.crouch+=((o&&t>-.48&&!n.airborne?1:0)-n.crouch)*(1-Math.exp(-e*15)),n.under=n.swimming&&n.y+ai<0,n.air=Dt(n.air+e*(n.under?-1:8),0,vo),n.air<=0}var tc=Math.PI*2,Wd=n=>n*n*(3-2*n);function Hd(n,t){if(t<=n[0][0])return n[0][1];for(let e=1;e<n.length;e++)if(t<n[e][0]){let[i,r]=n[e-1],[s,o]=n[e];return r+(o-r)*Wd((t-i)/(s-i))}return n.at(-1)[1]}function Mo(n,t,e,{seconds:i,pitch:r,loud:s,tones:o,throat:a,waver:l=0,speed:c=5,breath:h=0,rough:u=0,wander:d=6e-4},f){let g=Math.floor(i*t),x=Math.floor(e*t),m=f()*tc,p=o.slice(),_=0,y=0,v=0,E=0,M=0;for(let T=0;T<g&&x+T<n.length;T++){let C=T/t;y+=(f()-.5)*d-y*4e-4,M+=(f()*2-1-M)*.004;let w=Hd(r,C)*(1+l*Math.sin(tc*c*C+m)+y+M*u*.12);if(_+=tc*w/t,a&&T%64===0)for(let R=0;R<o.length;R++){p[R]=0;for(let[U,k,W]of a)p[R]+=o[R]*W*Math.exp(-(((w*(R+1)-U)/k)**2))}let b=0;for(let R=0;R<o.length;R++)w*(R+1)<t*.46&&(b+=p[R]*Math.sin(_*(R+1)+M*u*(R+1)*4));v+=(f()*2-1-v)*.25,E+=(v-E)*.2,n[x+T]+=(b*(1+M*u*5)+(v-E*.5)*h)*Hd(s,C)}}var ec=(n,t)=>new Float32Array(Math.floor(n*t));function gs(n,t=.9){let e=0;for(let i of n)e=Math.max(e,Math.abs(i));if(e)for(let i=0;i<n.length;i++)n[i]*=t/e;return n}function Xd(n,t){let e=560*(.86+.28*t()),i=.4+.2*t(),r=2.7+1.5*t(),s=i+r,o=s+1.4+.5*t(),a=[[0,e*.5],[i,e]],l=ec(o+.1,n);for(let c=i+.5;c<s;c+=.35+.5*t())a.push([c,e*(1+(t()-.5)*.1-.05*(c-i)/r)]);return a.push([s,e*.93],[o,e*.45]),Mo(l,n,0,{seconds:o,pitch:a,loud:[[0,0],[i*.5,.4],[i+.3,.9],[i+r*.5,1],[s,.7],[o,0]],tones:[1,.55,.35,.16,.07],throat:[[430,300,1],[980,380,.6],[1900,600,.35]],waver:.003,speed:4.5,breath:.05,rough:.35,wander:.002},t),gs(l)}function qd(n,t){let e=300+60*t(),i=ec(4,n);for(let[r,s,o,a]of[[0,.34,1,.75],[.62,.13,1.02,.6],[.82,.42,1.06,1],[1.85,.44,1,.9],[2.85,.5,.98,.85]])Mo(i,n,r,{seconds:s,pitch:[[0,e*o*.93],[s*.3,e*o],[s,e*o*.92]],loud:[[0,0],[s*.22,a],[s*.65,a*.8],[s,0]],tones:[1,.1,.03],breath:.1},t);return gs(i)}function Yd(n,t){let e=ec(10,n),i=0;for(let r=0;r<3;r++){let s=[1950,2650,2250,3e3][Math.floor(t()*4)]*(.96+.08*t()),o=.42+.2*t();Mo(e,n,i,{seconds:o,pitch:[[0,s*.99],[.06,s],[o,s*.995]],loud:[[0,0],[.09,.7],[o*.7,.8],[o,0]],tones:[1,.04],breath:.02},t);let a=i+o-.02,l=[1.5,1.26,1.68,1.34,1.89,1.41],c=5+Math.floor(t()*4);for(let h=0;h<c;h++){let u=s*l[Math.floor(t()*6)],d=u*(t()<.5?1.16:.84),f=.07+.13*t(),g=(.35+.5*t())*(1-h/(c+2));Mo(e,n,a,{seconds:f,pitch:[[0,u],[f*.45,d],[f,u*1.02]],loud:[[0,0],[f*.35,g],[f,0]],tones:[1,.05],waver:.012,speed:27+14*t(),breath:.02},t),t()<.6&&Mo(e,n,a+.015,{seconds:f,pitch:[[0,d*1.26],[f,u*1.31]],loud:[[0,0],[f*.5,g*.4],[f,0]],tones:[1]},t),a+=f*(.75+.5*t())}i+=2.7+.8*t()}return gs(e)}function Zd(n,t,e){let i=Math.floor(t*.8),r=Math.floor(n*t),s=new Float32Array(r+i);e(s,t);for(let o=0;o<i;o++){let a=o/i;s[o]=s[o]*Math.sqrt(a)+s[r+o]*Math.sqrt(1-a)}return gs(s.slice(0,r),.8)}var $d=(n,t)=>Zd(11,n,e=>{let i=0,r=0;for(let s=0;s<e.length;s++)i+=(t()*2-1-i)*.16,r+=(i-r)*.03,e[s]=(i-r)*(.34+.07*Math.sin(s/n*1.9)+.05*Math.sin(s/n*5.3));for(let s=0;s<e.length/n*46;s++){let o=Math.floor(t()*(e.length-n*.12)),a=320+1250*t()**1.8,l=n*(.006+.02*t()),c=.03+.2*t()**3,h=(.15+.5*t())/(l*5),u=0;for(let d=0;d<l*5;d++)u+=tc*a*(1+h*d)/n,e[o+d]+=Math.sin(u)*c*Math.min(1,d/(n*.0015))*Math.exp(-d/l)}}),Jd=(n,t)=>Zd(17,n,e=>{let i=0;for(;i<e.length/n-1;){let r=.4+.6*t(),s=1.5+.9*t(),o=0,a=0;for(let l=0;l<s*n;l++){let c=Math.floor(i*n)+l;if(c>=e.length)break;let h=l/(s*n),u=h<.3?Wd(h/.3):(1-(h-.3)/.7)**2;o+=(t()*2-1-o)*(.05+.16*u),a+=(o-a)*.02,e[c]+=(o-a)*u*r}i+=1.5+1.7*t()}});function Vh(n,t,e=3.2){let i=ec(e,n),r=0;for(let o=0;o<i.length;o++){let a=o/n;r+=(t()*2-1-r)*(.5*Math.exp(-a*1.6)+.05)*(22050/n),i[o]=r*Math.exp(-a*2.1)*Math.min(1,a/.03)}for(let o=0;o<7;o++){let a=Math.floor((.22+1.9*t())*n),l=1.1*Math.exp(-a/n);for(let c=0;c<n*.03&&a+c<i.length;c++)i[a+c]+=(t()*2-1)*l*Math.exp(-c/(n*.008))}let s=0;for(let o of i)s+=o*o;for(let o=0;o<i.length;o++)i[o]/=Math.sqrt(s);return i}var nc=22050,Kd={wolf:Xd,owl:qd,thrush:Yd},jd=[["wolf","wolf-denali.mp3",0,4.4],["wolf","wolf-denali.mp3",0,8.38],["pack","wolves-fws.ogg",0,28.3],["thrush","thrush-yosemite.ogg",0,99]],Kx={wolf:{gain:.17,echo:.4,dulls:900},pack:{gain:.2,echo:.3,dulls:900},owl:{gain:.36,echo:.22,dulls:260},thrush:{gain:.26,echo:.3,dulls:240}};function Qd(n,t=()=>1){let e=n.createBiquadFilter(),i=n.createGain(),r=n.createConvolver(),s=Math.random;e.type="lowpass",e.frequency.value=2e4,i.connect(e).connect(n.destination);let o=(D,F=nc)=>{let H=n.createBuffer(D.length,D[0].length,F);return D.forEach((P,X)=>H.copyToChannel(P,X)),H},a=Object.fromEntries(["wind","streams","animals"].map(D=>[D,n.createGain()]));for(let D in a)a[D].connect(i);r.normalize=!1;let l=n.sampleRate;r.buffer=o([Vh(l,s),Vh(l,s)],l),r.connect(a.animals);let c=()=>{let D=n.createPanner();return D.panningModel="HRTF",D.rolloffFactor=0,D};function h(D,F,H,P=.06){let X=ps(F,H),$=Math.hypot(X.x,X.y,X.z)||1,et=n.currentTime;D.positionX.setTargetAtTime(X.x/$,et,P),D.positionY.setTargetAtTime(X.y/$,et,P),D.positionZ.setTargetAtTime(X.z/$,et,P)}function u(D,F){let H=n.createBufferSource(),P=n.createGain();return H.buffer=o([D]),H.loop=!0,P.gain.value=0,H.connect(P).connect(F),H.start(0,s()*H.buffer.duration),P}let d=new Float32Array(nc*9);for(let D=0;D<d.length;D++)d[D]=s()-.5;let f=[{type:"lowpass",hz:300,sway:.4,every:9.2},{type:"bandpass",hz:1150,sway:.35,every:6.1}].map(({type:D,hz:F,sway:H,every:P})=>{let X=n.createBiquadFilter(),$=n.createOscillator(),et=n.createGain();return X.type=D,X.frequency.value=F,X.Q.value=.5,$.frequency.value=1/P,et.gain.value=F*H,$.connect(et).connect(X.frequency),$.start(),X.connect(a.wind),u(d,X)}),g=[{flowing:!0,make:$d,reach:38,gain:.5},{flowing:!1,make:Jd,reach:16,gain:.3}].map(D=>{let F=c();return F.connect(a.streams),{...D,p:F,level:u(D.make(nc,s),F)}}),x=(D,F)=>fetch("sounds/"+D).then(H=>H.ok?H.arrayBuffer():Promise.reject(H.status)).then(H=>n.decodeAudioData(H)).then(H=>{let P=n.createBufferSource(),X=n.createGain();return X.gain.value=0,P.buffer=H,P.loop=!0,P.connect(X).connect(F),P.start(0,s()*H.duration),X}).catch(()=>null),m=null,p=null,_=null;x("forest-day.ogg",a.animals).then(D=>m=D),x("underwater.ogg",n.destination).then(D=>p=D),x("deep.ogg",n.destination).then(D=>_=D);let y={wolf:[],owl:[],thrush:[],pack:[]},v=[1,2,3].flatMap(()=>Object.keys(Kd));function E(){let D=v.shift();D&&(y[D].push(o([Kd[D](nc,s)])),setTimeout(E,120))}E();function M(D,F,H){let P=D.sampleRate,X=Math.floor(F*P),$=Math.min(D.length-X,Math.floor(H*P)),et=new Float32Array($),pt=P*.12;for(let Rt=0;Rt<D.numberOfChannels;Rt++){let qt=D.getChannelData(Rt);for(let It=0;It<$;It++)et[It]+=qt[X+It]}gs(et);for(let Rt=0;Rt<$;Rt++)et[Rt]*=Math.min(1,Rt/pt,($-1-Rt)/(pt*3));return o([et],P)}let T={wolf:[],thrush:[],pack:[]};for(let D of new Set(jd.map(F=>F[1])))fetch("sounds/"+D).then(F=>F.ok?F.arrayBuffer():Promise.reject(F.status)).then(F=>n.decodeAudioData(F)).then(F=>{for(let[H,P,X,$]of jd)P===D&&T[H].push(M(F,X,$))}).catch(()=>{});let C=new Set;function w(D,F){let H=T[D.kind]?.length?T[D.kind]:y[D.kind].length?y[D.kind]:D.kind==="pack"?y.wolf:[];if(!H.length)return;let{gain:P,echo:X,dulls:$}=Kx[D.kind],et=n.createBufferSource(),pt=n.createBiquadFilter(),Rt=n.createGain(),qt=n.createGain(),It=c();et.buffer=H[Math.floor(D.at%1009/1009*H.length)],et.playbackRate.value=.94+.12*((D.seed*7+D.at%977/977)%1),pt.type="lowpass",pt.frequency.value=Math.max(900,9e3/(1+D.d/$)),Rt.gain.value=P*D.loud,qt.gain.value=P*D.loud*X*(.5+Math.min(1,D.d/900)),et.connect(pt),pt.connect(Rt).connect(It).connect(a.animals),pt.connect(qt).connect(r);let Z={p:It,at:D};C.add(Z),h(It,F,D,.001),et.onended=()=>{C.delete(Z),It.disconnect(),qt.disconnect()},et.start()}let b=null,R=kd(s);fetch("sounds/strokes.ogg").then(D=>D.ok?D.arrayBuffer():Promise.reject(D.status)).then(D=>n.decodeAudioData(D)).then(D=>b=D).catch(()=>{});function U(D){let F=n.createBufferSource(),H=n.createGain();F.buffer=b,F.playbackRate.value=.94+.12*s(),H.gain.value=1.5*t("streams")*(.7+.3*s()),F.connect(H).connect(n.destination),F.onended=()=>H.disconnect(),F.start(0,D*Si.long,Si.long-.02)}let k=null,W=0;return{calling:C,real:T,draw(D,F){for(let{p:Z,at:Q}of C)h(Z,D,Q);let H=n.currentTime,P=R(D,H);P!==null&&b&&n.state==="running"&&U(P);for(let Z in a)a[Z].gain.setTargetAtTime(t(Z),H,.08);if(H<W||n.state!=="running")return;W=H+.25,e.frequency.setTargetAtTime(D.under?420:2e4,H,.12),i.gain.setTargetAtTime(D.under?.5:1,H,.12);let X=Od(D.under?-(D.y+ai):0),$=D.under?.4:.12;p?.gain.setTargetAtTime(1.4*X.shallow*t("streams"),H,$),_?.gain.setTargetAtTime(1.6*X.deep*t("streams"),H,$);let et=tt(D.x,D.z),pt=et>1?me(.42,.62,Mn(D.x,D.z)):0,Rt=me(30,130,et);f[0].gain.setTargetAtTime(.12+.2*Rt,H,1.5),f[1].gain.setTargetAtTime(.012+.075*pt+.06*Rt,H,1.5),m?.gain.setTargetAtTime(.75*Vd(F.hour)*(.12+.88*pt)*(1-Rt),H,2);let qt=Cd(D.x,D.z);for(let Z of g){let Q=qt&&qt.flowing===Z.flowing?Math.max(0,1-qt.distance/Z.reach):0;if(Z.level.gain.setTargetAtTime(Z.gain*Q**1.7,H,.4),Q){let gt=(qt.bearing??0)*Math.PI/180,zt=Math.max(qt.distance,.01);h(Z.p,D,{x:D.x+Math.sin(gt)*zt,y:(D.y??0)-1,z:D.z-Math.cos(gt)*zt},.3)}}let It=Rd(F);if((k===null||It<k-1e3||It-k>4e3)&&(k=It-250),It>k){for(let Z of zd(k,It,D.x,D.z))w(Z,D);k=It}}}}var jx=60,Qx=n=>Math.max(0,Math.min(1,3.2/Math.max(n,3.2)))*Math.max(0,Math.min(1,(jx-n)/15)),wo=16e3;function ty(n,t=wo){let e=new DataView(new ArrayBuffer(44+n.length*2)),i=(r,s)=>[...s].forEach((o,a)=>e.setUint8(r+a,o.charCodeAt(0)));return i(0,"RIFF"),e.setUint32(4,36+n.length*2,!0),i(8,"WAVEfmt "),e.setUint32(16,16,!0),e.setUint16(20,1,!0),e.setUint16(22,1,!0),e.setUint32(24,t,!0),e.setUint32(28,t*2,!0),e.setUint16(32,2,!0),e.setUint16(34,16,!0),i(36,"data"),e.setUint32(40,n.length*2,!0),n.forEach((r,s)=>e.setInt16(44+s*2,Math.max(-1,Math.min(1,r))*32767,!0)),e.buffer}function ey(n,t=wo){if(n.length<t*.3)return!1;let e=Math.floor(t/20),i=0;for(let r=0;r+e<=n.length;r+=e){let s=0;for(let o=r;o<r+e;o++)s+=n[o]**2;Math.sqrt(s/e)>.008&&i++}return i>=4}function tp(n,t=wo){let e=0,i=0;for(let r of n)e=Math.max(e,Math.abs(r)),i+=r*r;return{seconds:n.length/t,loud:Math.sqrt(i/(n.length||1)),peak:e}}function ny(n){let{peak:t}=tp(n),e=t>.001?Math.min(20,.85/t):1;return e>1.05?n.map(i=>i*e):n}async function iy(n,{limit:t=4e3,every:e=40,enough:i=3,sleep:r=s=>new Promise(o=>setTimeout(o,s))}={}){let s=0;for(let o=0;o<t;o+=e){if(s=n().some(a=>a!==0)?s+1:0,s>=i)return!0;await r(e)}return!1}function ep({say:n,toast:t,mark:e,loud:i=()=>1}){let r=new Map,s=new Map,o,a;function l(v,E){if(!o)return;let M=(s.get(v.id)||Promise.resolve()).then(()=>c(v,E)).catch(()=>{});s.set(v.id,M)}async function c(v,E){let M=await fetch("/trail/voice/"+encodeURIComponent(E));if(!M.ok)return;let T=await o.decodeAudioData(await M.arrayBuffer());if(o.state!=="running")return;let C=o.createBufferSource(),w=o.createGain(),b=o.createPanner();b.panningModel="HRTF",b.rolloffFactor=0,w.gain.value=0,C.buffer=T,C.connect(w).connect(b).connect(o.destination);let R={speaker:v,gain:w,side:b};r.set(E,R),h(R,.001),await new Promise(U=>{C.onended=U,C.start()}),r.delete(E),b.disconnect()}function h({speaker:v,gain:E,side:M},T=.08){if(!a)return;let C=v.at(),w=ps(a,C),b=Math.hypot(w.x,w.y,w.z)||1,R=o.currentTime;E.gain.setTargetAtTime(1.1*i()*Qx(b)*(a.under?.25:1),R,T),M.positionX.setTargetAtTime(w.x/b,R,T),M.positionY.setTargetAtTime(w.y/b,R,T),M.positionZ.setTargetAtTime(w.z/b,R,T)}let u;function d(v,E){let M=o?.state==="running"?o:u||=new AudioContext,T=M.createOscillator(),C=M.createGain(),w=M.currentTime;T.frequency.setValueAtTime(v,w),T.frequency.linearRampToValueAtTime(E,w+.07),C.gain.setValueAtTime(0,w),C.gain.linearRampToValueAtTime(.09,w+.008),C.gain.linearRampToValueAtTime(0,w+.08),T.connect(C).connect(M.destination),T.start(w),T.stop(w+.09)}let f=!1,g=!1,x="",m=null;async function p(){if(f||g)return;f=!0;let v;try{v=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:!0,noiseSuppression:!0,autoGainControl:!0}})}catch{return f=!1,t("The browser needs your OK to use the microphone")}let E=()=>v.getTracks().forEach(k=>k.stop());if(x=v.getAudioTracks()[0]?.label||"unnamed",!f)return E();e("One moment\u2026");let M=o||(u||=new AudioContext),T=M.createAnalyser(),C=M.createMediaStreamSource(v),w=new Float32Array(T.fftSize);await M.resume(),C.connect(T);let b=await iy(()=>f?(T.getFloatTimeDomainData(w),w):[1]);if(C.disconnect(),!f||!b){E(),e(""),f=!1,b||t("No sound from the microphone. Is it muted?");return}let R=new MediaRecorder(v),U=[];R.ondataavailable=k=>U.push(k.data),R.onstop=async()=>{E(),d(660,440),e(""),g=!0;try{await y(new Blob(U,{type:R.mimeType}))}catch{t("I couldn\u2019t catch that. Try once more, or press T to type")}g=!1,e("")},R.onstart=()=>{d(620,930),e("Listening \xB7 let go of V when you\u2019re done")},R.start(),m=R,setTimeout(()=>m===R&&_(),28e3)}function _(){f=!1;let v=m;m=null,v?.state==="recording"&&setTimeout(()=>v.state==="recording"&&v.stop(),400)}async function y(v){let E=o||new AudioContext,M=await E.decodeAudioData(await v.arrayBuffer());o||E.close();let T=new OfflineAudioContext(1,Math.max(1,Math.ceil(M.duration*wo)),wo),C=T.createBufferSource();C.buffer=M,C.connect(T.destination),C.start();let w=(await T.startRendering()).getChannelData(0),b=tp(w);if(console.info("Microphone:",x,b.seconds.toFixed(1)+" s, loudness "+b.loud.toFixed(3)+", peak "+b.peak.toFixed(2)),!ey(w))return t("I didn\u2019t hear anything. Hold V while you talk");e("\u2026");let R=await fetch("/trail/hear",{method:"POST",headers:{"Content-Type":"audio/wav"},body:ty(ny(w))});if(R.status===404)return t("This shore has no ears yet. Press T to type");if(!R.ok)throw Error();let{text:U}=await R.json();for(;U;){let k=U.length<=200?U:U.slice(0,U.lastIndexOf(" ",200)+1||200);n(k.trim()),U=U.slice(k.length),U&&await new Promise(W=>setTimeout(W,700))}}return{press:p,release:_,heard:l,listen:v=>o=v,draw(v){a=v;for(let E of r.values())h(E)}}}var Cp=0,wu=1,Rp=2;var bu=1,Ip=2,pi=3,Di=0,hn=1,Re=2,Ni=0,Pr=1,or=2,Su=3,Tu=4,Pp=5,er=100,Dp=101,Lp=102,Up=103,zp=104,Np=200,Fp=201,kp=202,Op=203,Cc=204,Rc=205,Bp=206,Vp=207,Gp=208,Hp=209,Wp=210,Xp=211,qp=212,Yp=213,Zp=214,Qc=0,tl=1,el=2,Dr=3,nl=4,il=5,rl=6,sl=7,Eu=0,$p=1,Jp=2,Fi=0,Kp=1,jp=2,Qp=3,t0=4,e0=5,n0=6,i0=7;var Au=300,Fr=301,kr=302,ol=303,al=304,na=306,zs=1e3,Qi=1001,Ic=1002,mn=1003,r0=1004;var ia=1005;var Xe=1006,cl=1007;var ar=1008,ra=1008,Yn=1009,Cu=1010,Ru=1011,Xs=1012,ll=1013,cr=1014,Zn=1015,qs=1016,hl=1017,ul=1018,Ys=1020,Iu=35902,Pu=35899,Du=1021,Lu=1022,Nn=1023,Ns=1026,Zs=1027,fl=1028,dl=1029,Uu=1030,pl=1031;var ml=1033,sa=33776,oa=33777,aa=33778,ca=33779,gl=35840,xl=35841,yl=35842,_l=35843,vl=36196,Ml=37492,wl=37496,bl=37808,Sl=37809,Tl=37810,El=37811,Al=37812,Cl=37813,Rl=37814,Il=37815,Pl=37816,Dl=37817,Ll=37818,Ul=37819,zl=37820,Nl=37821,Fl=36492,kl=36494,Ol=36495,Bl=36283,Vl=36284,Gl=36285,Hl=36286;var Lo=2300,Pc=2301,Ac=2302,pu=2400,mu=2401,gu=2402;var s0=3200,o0=3201;var zu=0,a0=1,$n="",cn="srgb",Lr="srgb-linear",Uo="linear",he="srgb";var Ir=7680;var xu=519,c0=512,l0=513,h0=514,Nu=515,u0=516,f0=517,d0=518,p0=519,Dc=35044,Wl=35048;var Fu="300 es",Xn=2e3,zo=2001;var Li=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let r=i[t];if(r!==void 0){let s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,t);t.target=null}}},je=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Gh=Math.PI/180,Lc=180/Math.PI;function tr(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(je[n&255]+je[n>>8&255]+je[n>>16&255]+je[n>>24&255]+"-"+je[t&255]+je[t>>8&255]+"-"+je[t>>16&15|64]+je[t>>24&255]+"-"+je[e&63|128]+je[e>>8&255]+"-"+je[e>>16&255]+je[e>>24&255]+je[i&255]+je[i>>8&255]+je[i>>16&255]+je[i>>24&255]).toLowerCase()}function jt(n,t,e){return Math.max(t,Math.min(e,n))}function ry(n,t){return(n%t+t)%t}function Hh(n,t,e){return(1-e)*n+e*t}function li(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function ge(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var kt=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6],this.y=r[1]*e+r[4]*i+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(jt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(jt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),r=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*i-o*r+t.x,this.y=s*r+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Sn=class{constructor(t=0,e=0,i=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=r}static slerpFlat(t,e,i,r,s,o,a){let l=i[r+0],c=i[r+1],h=i[r+2],u=i[r+3],d=s[o+0],f=s[o+1],g=s[o+2],x=s[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=x;return}if(u!==x||l!==d||c!==f||h!==g){let m=1-a,p=l*d+c*f+h*g+u*x,_=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){let E=Math.sqrt(y),M=Math.atan2(E,p*_);m=Math.sin(m*M)/E,a=Math.sin(a*M)/E}let v=a*_;if(l=l*m+d*v,c=c*m+f*v,h=h*m+g*v,u=u*m+x*v,m===1-a){let E=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=E,c*=E,h*=E,u*=E}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,r,s,o){let a=i[r],l=i[r+1],c=i[r+2],h=i[r+3],u=s[o],d=s[o+1],f=s[o+2],g=s[o+3];return t[e]=a*g+h*u+l*f-c*d,t[e+1]=l*g+h*d+c*u-a*f,t[e+2]=c*g+h*f+a*d-l*u,t[e+3]=h*g-a*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,r){return this._x=t,this._y=e,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,r=t._y,s=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(r/2),u=a(s/2),d=l(i/2),f=l(r/2),g=l(s/2);switch(o){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,r=Math.sin(i);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],r=e[4],s=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=i+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(s-c)*f,this._z=(o-r)*f}else if(i>a&&i>u){let f=2*Math.sqrt(1+i-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(r+o)/f,this._z=(s+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-i-u);this._w=(s-c)/f,this._x=(r+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-i-a);this._w=(o-r)/f,this._x=(s+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(jt(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let r=Math.min(1,e/i);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,r=t._y,s=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+r*c-s*l,this._y=r*h+o*l+s*a-i*c,this._z=s*h+o*c+i*l-r*a,this._w=o*h-i*a-r*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,r=this._y,s=this._z,o=this._w,a=o*t._w+i*t._x+r*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*i+e*this._x,this._y=f*r+e*this._y,this._z=f*s+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=o*u+this._w*d,this._x=i*u+this._x*d,this._y=r*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(np.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(np.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6]*r,this.y=s[1]*e+s[4]*i+s[7]*r,this.z=s[2]*e+s[5]*i+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,r=this.z,s=t.elements,o=1/(s[3]*e+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*e+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*e+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,r=this.z,s=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*r-a*i),h=2*(a*e-s*r),u=2*(s*i-o*e);return this.x=e+l*c+o*u-a*h,this.y=i+l*h+a*c-s*u,this.z=r+l*u+s*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*i+s[8]*r,this.y=s[1]*e+s[5]*i+s[9]*r,this.z=s[2]*e+s[6]*i+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this.z=jt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this.z=jt(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(jt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,r=t.y,s=t.z,o=e.x,a=e.y,l=e.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Wh.copy(this).projectOnVector(t),this.sub(Wh)}reflect(t){return this.sub(Wh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(jt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,r=this.z-t.z;return e*e+i*i+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let r=Math.sin(e)*t;return this.x=r*Math.sin(i),this.y=Math.cos(e)*t,this.z=r*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Wh=new z,np=new Sn,Wt=class n{constructor(t,e,i,r,s,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,r,s,o,a,l,c)}set(t,e,i,r,s,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=r,h[2]=a,h[3]=e,h[4]=s,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,r=e.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],g=i[8],x=r[0],m=r[3],p=r[6],_=r[1],y=r[4],v=r[7],E=r[2],M=r[5],T=r[8];return s[0]=o*x+a*_+l*E,s[3]=o*m+a*y+l*M,s[6]=o*p+a*v+l*T,s[1]=c*x+h*_+u*E,s[4]=c*m+h*y+u*M,s[7]=c*p+h*v+u*T,s[2]=d*x+f*_+g*E,s[5]=d*m+f*y+g*M,s[8]=d*p+f*v+g*T,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*s*h+i*a*l+r*s*c-r*o*l}invert(){let t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,d=a*l-h*s,f=c*s-o*l,g=e*u+i*d+r*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=u*x,t[1]=(r*c-h*i)*x,t[2]=(a*i-r*o)*x,t[3]=d*x,t[4]=(h*e-r*l)*x,t[5]=(r*s-a*e)*x,t[6]=f*x,t[7]=(i*l-c*e)*x,t[8]=(o*e-i*s)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,r,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-r*c,r*l,-r*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Xh.makeScale(t,e)),this}rotate(t){return this.premultiply(Xh.makeRotation(-t)),this}translate(t,e){return this.premultiply(Xh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let r=0;r<9;r++)if(e[r]!==i[r])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Xh=new Wt;function ku(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function No(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function m0(){let n=No("canvas");return n.style.display="block",n}var ip={};function Fs(n){n in ip||(ip[n]=!0,console.warn(n))}function g0(n,t,e){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:i()}}setTimeout(s,e)})}var rp=new Wt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),sp=new Wt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function sy(){let n={enabled:!0,workingColorSpace:Lr,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===he&&(r.r=Pi(r.r),r.g=Pi(r.g),r.b=Pi(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===he&&(r.r=Us(r.r),r.g=Us(r.g),r.b=Us(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===$n?Uo:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Fs("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Fs("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(r,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Lr]:{primaries:t,whitePoint:i,transfer:Uo,toXYZ:rp,fromXYZ:sp,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:cn},outputColorSpaceConfig:{drawingBufferColorSpace:cn}},[cn]:{primaries:t,whitePoint:i,transfer:he,toXYZ:rp,fromXYZ:sp,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:cn}}}),n}var te=sy();function Pi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Us(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var xs,Uc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{xs===void 0&&(xs=No("canvas")),xs.width=t.width,xs.height=t.height;let r=xs.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),i=xs}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=No("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let r=i.getImageData(0,0,t.width,t.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Pi(s[o]/255)*255;return i.putImageData(r,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Pi(e[i]/255)*255):e[i]=Pi(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},oy=0,ks=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:oy++}),this.uuid=tr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(qh(r[o].image)):s.push(qh(r[o]))}else s=qh(r);i.url=s}return e||(t.images[this.uuid]=i),i}};function qh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Uc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var ay=0,Yh=new z,ln=class n extends Li{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Qi,r=Qi,s=Xe,o=ar,a=Nn,l=Yn,c=n.DEFAULT_ANISOTROPY,h=$n){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ay++}),this.uuid=tr(),this.name="",this.source=new ks(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new kt(0,0),this.repeat=new kt(1,1),this.center=new kt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Wt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Yh).x}get height(){return this.source.getSize(Yh).y}get depth(){return this.source.getSize(Yh).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Au)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case zs:t.x=t.x-Math.floor(t.x);break;case Qi:t.x=t.x<0?0:1;break;case Ic:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case zs:t.y=t.y-Math.floor(t.y);break;case Qi:t.y=t.y<0?0:1;break;case Ic:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ln.DEFAULT_IMAGE=null;ln.DEFAULT_MAPPING=Au;ln.DEFAULT_ANISOTROPY=1;var re=class n{constructor(t=0,e=0,i=0,r=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,r){return this.x=t,this.y=e,this.z=i,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,r=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*e+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*e+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*e+o[7]*i+o[11]*r+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,r,s,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(c+1)/2,v=(f+1)/2,E=(p+1)/2,M=(h+d)/4,T=(u+x)/4,C=(g+m)/4;return y>v&&y>E?y<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(y),r=M/i,s=T/i):v>E?v<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(v),i=M/r,s=C/r):E<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(E),i=T/s,r=C/s),this.set(i,r,s,e),this}let _=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(m-g)/_,this.y=(u-x)/_,this.z=(d-h)/_,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this.z=jt(this.z,t.z,e.z),this.w=jt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this.z=jt(this.z,t,e),this.w=jt(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(jt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},zc=class extends Li{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Xe,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new re(0,0,t,e),this.scissorTest=!1,this.viewport=new re(0,0,t,e);let r={width:t,height:e,depth:i.depth},s=new ln(r);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){let e={minFilter:Xe,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=t,this.textures[r].image.height=e,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let r=Object.assign({},t.textures[e].image);this.textures[e].source=new ks(r)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Un=class extends zc{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Fo=class extends ln{constructor(t=null,e=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:r},this.magFilter=mn,this.minFilter=mn,this.wrapR=Qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Nc=class extends ln{constructor(t=null,e=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:r},this.magFilter=mn,this.minFilter=mn,this.wrapR=Qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var hi=class{constructor(t=new z(1/0,1/0,1/0),e=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Gn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Gn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Gn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let s=i.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Gn):Gn.fromBufferAttribute(s,o),Gn.applyMatrix4(t.matrixWorld),this.expandByPoint(Gn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ic.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ic.copy(i.boundingBox)),ic.applyMatrix4(t.matrixWorld),this.union(ic)}let r=t.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Gn),Gn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(bo),rc.subVectors(this.max,bo),ys.subVectors(t.a,bo),_s.subVectors(t.b,bo),vs.subVectors(t.c,bo),Yi.subVectors(_s,ys),Zi.subVectors(vs,_s),Er.subVectors(ys,vs);let e=[0,-Yi.z,Yi.y,0,-Zi.z,Zi.y,0,-Er.z,Er.y,Yi.z,0,-Yi.x,Zi.z,0,-Zi.x,Er.z,0,-Er.x,-Yi.y,Yi.x,0,-Zi.y,Zi.x,0,-Er.y,Er.x,0];return!Zh(e,ys,_s,vs,rc)||(e=[1,0,0,0,1,0,0,0,1],!Zh(e,ys,_s,vs,rc))?!1:(sc.crossVectors(Yi,Zi),e=[sc.x,sc.y,sc.z],Zh(e,ys,_s,vs,rc))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Gn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Gn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ti[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ti[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ti[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ti[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ti[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ti[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ti[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ti[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ti),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ti=[new z,new z,new z,new z,new z,new z,new z,new z],Gn=new z,ic=new hi,ys=new z,_s=new z,vs=new z,Yi=new z,Zi=new z,Er=new z,bo=new z,rc=new z,sc=new z,Ar=new z;function Zh(n,t,e,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){Ar.fromArray(n,s);let a=r.x*Math.abs(Ar.x)+r.y*Math.abs(Ar.y)+r.z*Math.abs(Ar.z),l=t.dot(Ar),c=e.dot(Ar),h=i.dot(Ar);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var cy=new hi,So=new z,$h=new z,Ui=class{constructor(t=new z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):cy.setFromPoints(t).getCenter(i);let r=0;for(let s=0,o=t.length;s<o;s++)r=Math.max(r,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;So.subVectors(t,this.center);let e=So.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),r=(i-this.radius)*.5;this.center.addScaledVector(So,r/i),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):($h.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(So.copy(t.center).add($h)),this.expandByPoint(So.copy(t.center).sub($h))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Ei=new z,Jh=new z,oc=new z,$i=new z,Kh=new z,ac=new z,jh=new z,ko=class{constructor(t=new z,e=new z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ei)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ei.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ei.copy(this.origin).addScaledVector(this.direction,e),Ei.distanceToSquared(t))}distanceSqToSegment(t,e,i,r){Jh.copy(t).add(e).multiplyScalar(.5),oc.copy(e).sub(t).normalize(),$i.copy(this.origin).sub(Jh);let s=t.distanceTo(e)*.5,o=-this.direction.dot(oc),a=$i.dot(this.direction),l=-$i.dot(oc),c=$i.lengthSq(),h=Math.abs(1-o*o),u,d,f,g;if(h>0)if(u=o*l-a,d=o*a-l,g=s*h,u>=0)if(d>=-g)if(d<=g){let x=1/h;u*=x,d*=x,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=s,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-s,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-o*s+a)),d=u>0?-s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-s,-l),s),f=d*(d+2*l)+c):(u=Math.max(0,-(o*s+a)),d=u>0?s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c);else d=o>0?-s:s,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Jh).addScaledVector(oc,d),f}intersectSphere(t,e){Ei.subVectors(t.center,this.origin);let i=Ei.dot(this.direction),r=Ei.dot(Ei)-i*i,s=t.radius*t.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,r,s,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,r=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,r=(t.min.x-d.x)*c),h>=0?(s=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(s=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,e)}intersectsBox(t){return this.intersectBox(t,Ei)!==null}intersectTriangle(t,e,i,r,s){Kh.subVectors(e,t),ac.subVectors(i,t),jh.crossVectors(Kh,ac);let o=this.direction.dot(jh),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;$i.subVectors(this.origin,t);let l=a*this.direction.dot(ac.crossVectors($i,ac));if(l<0)return null;let c=a*this.direction.dot(Kh.cross($i));if(c<0||l+c>o)return null;let h=-a*$i.dot(jh);return h<0?null:this.at(h/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ve=class n{constructor(t,e,i,r,s,o,a,l,c,h,u,d,f,g,x,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,r,s,o,a,l,c,h,u,d,f,g,x,m)}set(t,e,i,r,s,o,a,l,c,h,u,d,f,g,x,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=r,p[1]=s,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,r=1/Ms.setFromMatrixColumn(t,0).length(),s=1/Ms.setFromMatrixColumn(t,1).length(),o=1/Ms.setFromMatrixColumn(t,2).length();return e[0]=i[0]*r,e[1]=i[1]*r,e[2]=i[2]*r,e[3]=0,e[4]=i[4]*s,e[5]=i[5]*s,e[6]=i[6]*s,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,r=t.y,s=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){let d=o*h,f=o*u,g=a*h,x=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+g*c,e[5]=d-x*c,e[9]=-a*l,e[2]=x-d*c,e[6]=g+f*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,g=c*h,x=c*u;e[0]=d+x*a,e[4]=g*a-f,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-g,e[6]=x+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,g=c*h,x=c*u;e[0]=d-x*a,e[4]=-o*u,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*h,e[9]=x-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*h,f=o*u,g=a*h,x=a*u;e[0]=l*h,e[4]=g*c-f,e[8]=d*c+x,e[1]=l*u,e[5]=x*c+d,e[9]=f*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,f=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=x-d*u,e[8]=g*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*u+g,e[10]=d-x*u}else if(t.order==="XZY"){let d=o*l,f=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+x,e[5]=o*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=a*h,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ly,t,hy)}lookAt(t,e,i){let r=this.elements;return wn.subVectors(t,e),wn.lengthSq()===0&&(wn.z=1),wn.normalize(),Ji.crossVectors(i,wn),Ji.lengthSq()===0&&(Math.abs(i.z)===1?wn.x+=1e-4:wn.z+=1e-4,wn.normalize(),Ji.crossVectors(i,wn)),Ji.normalize(),cc.crossVectors(wn,Ji),r[0]=Ji.x,r[4]=cc.x,r[8]=wn.x,r[1]=Ji.y,r[5]=cc.y,r[9]=wn.y,r[2]=Ji.z,r[6]=cc.z,r[10]=wn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,r=e.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],g=i[2],x=i[6],m=i[10],p=i[14],_=i[3],y=i[7],v=i[11],E=i[15],M=r[0],T=r[4],C=r[8],w=r[12],b=r[1],R=r[5],U=r[9],k=r[13],W=r[2],D=r[6],F=r[10],H=r[14],P=r[3],X=r[7],$=r[11],et=r[15];return s[0]=o*M+a*b+l*W+c*P,s[4]=o*T+a*R+l*D+c*X,s[8]=o*C+a*U+l*F+c*$,s[12]=o*w+a*k+l*H+c*et,s[1]=h*M+u*b+d*W+f*P,s[5]=h*T+u*R+d*D+f*X,s[9]=h*C+u*U+d*F+f*$,s[13]=h*w+u*k+d*H+f*et,s[2]=g*M+x*b+m*W+p*P,s[6]=g*T+x*R+m*D+p*X,s[10]=g*C+x*U+m*F+p*$,s[14]=g*w+x*k+m*H+p*et,s[3]=_*M+y*b+v*W+E*P,s[7]=_*T+y*R+v*D+E*X,s[11]=_*C+y*U+v*F+E*$,s[15]=_*w+y*k+v*H+E*et,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],r=t[8],s=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],x=t[7],m=t[11],p=t[15];return g*(+s*l*u-r*c*u-s*a*d+i*c*d+r*a*f-i*l*f)+x*(+e*l*f-e*c*d+s*o*d-r*o*f+r*c*h-s*l*h)+m*(+e*c*u-e*a*f-s*o*u+i*o*f+s*a*h-i*c*h)+p*(-r*a*h-e*l*u+e*a*d+r*o*u-i*o*d+i*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],x=t[13],m=t[14],p=t[15],_=u*m*c-x*d*c+x*l*f-a*m*f-u*l*p+a*d*p,y=g*d*c-h*m*c-g*l*f+o*m*f+h*l*p-o*d*p,v=h*x*c-g*u*c+g*a*f-o*x*f-h*a*p+o*u*p,E=g*u*l-h*x*l-g*a*d+o*x*d+h*a*m-o*u*m,M=e*_+i*y+r*v+s*E;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/M;return t[0]=_*T,t[1]=(x*d*s-u*m*s-x*r*f+i*m*f+u*r*p-i*d*p)*T,t[2]=(a*m*s-x*l*s+x*r*c-i*m*c-a*r*p+i*l*p)*T,t[3]=(u*l*s-a*d*s-u*r*c+i*d*c+a*r*f-i*l*f)*T,t[4]=y*T,t[5]=(h*m*s-g*d*s+g*r*f-e*m*f-h*r*p+e*d*p)*T,t[6]=(g*l*s-o*m*s-g*r*c+e*m*c+o*r*p-e*l*p)*T,t[7]=(o*d*s-h*l*s+h*r*c-e*d*c-o*r*f+e*l*f)*T,t[8]=v*T,t[9]=(g*u*s-h*x*s-g*i*f+e*x*f+h*i*p-e*u*p)*T,t[10]=(o*x*s-g*a*s+g*i*c-e*x*c-o*i*p+e*a*p)*T,t[11]=(h*a*s-o*u*s-h*i*c+e*u*c+o*i*f-e*a*f)*T,t[12]=E*T,t[13]=(h*x*r-g*u*r+g*i*d-e*x*d-h*i*m+e*u*m)*T,t[14]=(g*a*r-o*x*r-g*i*l+e*x*l+o*i*m-e*a*m)*T,t[15]=(o*u*r-h*a*r+h*i*l-e*u*l-o*i*d+e*a*d)*T,this}scale(t){let e=this.elements,i=t.x,r=t.y,s=t.z;return e[0]*=i,e[4]*=r,e[8]*=s,e[1]*=i,e[5]*=r,e[9]*=s,e[2]*=i,e[6]*=r,e[10]*=s,e[3]*=i,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,r))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),r=Math.sin(e),s=1-i,o=t.x,a=t.y,l=t.z,c=s*o,h=s*a;return this.set(c*o+i,c*a-r*l,c*l+r*a,0,c*a+r*l,h*a+i,h*l-r*o,0,c*l-r*a,h*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,r,s,o){return this.set(1,i,s,0,t,1,o,0,e,r,1,0,0,0,0,1),this}compose(t,e,i){let r=this.elements,s=e._x,o=e._y,a=e._z,l=e._w,c=s+s,h=o+o,u=a+a,d=s*c,f=s*h,g=s*u,x=o*h,m=o*u,p=a*u,_=l*c,y=l*h,v=l*u,E=i.x,M=i.y,T=i.z;return r[0]=(1-(x+p))*E,r[1]=(f+v)*E,r[2]=(g-y)*E,r[3]=0,r[4]=(f-v)*M,r[5]=(1-(d+p))*M,r[6]=(m+_)*M,r[7]=0,r[8]=(g+y)*T,r[9]=(m-_)*T,r[10]=(1-(d+x))*T,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,i){let r=this.elements,s=Ms.set(r[0],r[1],r[2]).length(),o=Ms.set(r[4],r[5],r[6]).length(),a=Ms.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),t.x=r[12],t.y=r[13],t.z=r[14],Hn.copy(this);let c=1/s,h=1/o,u=1/a;return Hn.elements[0]*=c,Hn.elements[1]*=c,Hn.elements[2]*=c,Hn.elements[4]*=h,Hn.elements[5]*=h,Hn.elements[6]*=h,Hn.elements[8]*=u,Hn.elements[9]*=u,Hn.elements[10]*=u,e.setFromRotationMatrix(Hn),i.x=s,i.y=o,i.z=a,this}makePerspective(t,e,i,r,s,o,a=Xn,l=!1){let c=this.elements,h=2*s/(e-t),u=2*s/(i-r),d=(e+t)/(e-t),f=(i+r)/(i-r),g,x;if(l)g=s/(o-s),x=o*s/(o-s);else if(a===Xn)g=-(o+s)/(o-s),x=-2*o*s/(o-s);else if(a===zo)g=-o/(o-s),x=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,r,s,o,a=Xn,l=!1){let c=this.elements,h=2/(e-t),u=2/(i-r),d=-(e+t)/(e-t),f=-(i+r)/(i-r),g,x;if(l)g=1/(o-s),x=o/(o-s);else if(a===Xn)g=-2/(o-s),x=-(o+s)/(o-s);else if(a===zo)g=-1/(o-s),x=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let r=0;r<16;r++)if(e[r]!==i[r])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Ms=new z,Hn=new ve,ly=new z(0,0,0),hy=new z(1,1,1),Ji=new z,cc=new z,wn=new z,op=new ve,ap=new Sn,qn=class n{constructor(t=0,e=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,r=this._order){return this._x=t,this._y=e,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let r=t.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],h=r[9],u=r[2],d=r[6],f=r[10];switch(e){case"XYZ":this._y=Math.asin(jt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-jt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(jt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-jt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(jt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-jt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return op.makeRotationFromQuaternion(t),this.setFromRotationMatrix(op,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ap.setFromEuler(this),this.setFromQuaternion(ap,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};qn.DEFAULT_ORDER="XYZ";var Oo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},uy=0,cp=new z,ws=new Sn,Ai=new ve,lc=new z,To=new z,fy=new z,dy=new Sn,lp=new z(1,0,0),hp=new z(0,1,0),up=new z(0,0,1),fp={type:"added"},py={type:"removed"},bs={type:"childadded",child:null},Qh={type:"childremoved",child:null},fe=class n extends Li{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:uy++}),this.uuid=tr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new z,e=new qn,i=new Sn,r=new z(1,1,1);function s(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new ve},normalMatrix:{value:new Wt}}),this.matrix=new ve,this.matrixWorld=new ve,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Oo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ws.setFromAxisAngle(t,e),this.quaternion.multiply(ws),this}rotateOnWorldAxis(t,e){return ws.setFromAxisAngle(t,e),this.quaternion.premultiply(ws),this}rotateX(t){return this.rotateOnAxis(lp,t)}rotateY(t){return this.rotateOnAxis(hp,t)}rotateZ(t){return this.rotateOnAxis(up,t)}translateOnAxis(t,e){return cp.copy(t).applyQuaternion(this.quaternion),this.position.add(cp.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(lp,t)}translateY(t){return this.translateOnAxis(hp,t)}translateZ(t){return this.translateOnAxis(up,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ai.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?lc.copy(t):lc.set(t,e,i);let r=this.parent;this.updateWorldMatrix(!0,!1),To.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ai.lookAt(To,lc,this.up):Ai.lookAt(lc,To,this.up),this.quaternion.setFromRotationMatrix(Ai),r&&(Ai.extractRotation(r.matrixWorld),ws.setFromRotationMatrix(Ai),this.quaternion.premultiply(ws.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(fp),bs.child=t,this.dispatchEvent(bs),bs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(py),Qh.child=t,this.dispatchEvent(Qh),Qh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ai.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ai.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ai),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(fp),bs.child=t,this.dispatchEvent(bs),bs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,r=this.children.length;i<r;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(To,t,fy),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(To,dy,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(t),r.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];s(t.shapes,u)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(t.materials,this.material[l]));r.material=a}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];r.animations.push(s(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=r,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let r=t.children[i];this.add(r.clone())}return this}};fe.DEFAULT_UP=new z(0,1,0);fe.DEFAULT_MATRIX_AUTO_UPDATE=!0;fe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Wn=new z,Ci=new z,tu=new z,Ri=new z,Ss=new z,Ts=new z,dp=new z,eu=new z,nu=new z,iu=new z,ru=new re,su=new re,ou=new re,Ii=class n{constructor(t=new z,e=new z,i=new z){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,r){r.subVectors(i,e),Wn.subVectors(t,e),r.cross(Wn);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,i,r,s){Wn.subVectors(r,e),Ci.subVectors(i,e),tu.subVectors(t,e);let o=Wn.dot(Wn),a=Wn.dot(Ci),l=Wn.dot(tu),c=Ci.dot(Ci),h=Ci.dot(tu),u=o*c-a*a;if(u===0)return s.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,g=(o*h-a*l)*d;return s.set(1-f-g,g,f)}static containsPoint(t,e,i,r){return this.getBarycoord(t,e,i,r,Ri)===null?!1:Ri.x>=0&&Ri.y>=0&&Ri.x+Ri.y<=1}static getInterpolation(t,e,i,r,s,o,a,l){return this.getBarycoord(t,e,i,r,Ri)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Ri.x),l.addScaledVector(o,Ri.y),l.addScaledVector(a,Ri.z),l)}static getInterpolatedAttribute(t,e,i,r,s,o){return ru.setScalar(0),su.setScalar(0),ou.setScalar(0),ru.fromBufferAttribute(t,e),su.fromBufferAttribute(t,i),ou.fromBufferAttribute(t,r),o.setScalar(0),o.addScaledVector(ru,s.x),o.addScaledVector(su,s.y),o.addScaledVector(ou,s.z),o}static isFrontFacing(t,e,i,r){return Wn.subVectors(i,e),Ci.subVectors(t,e),Wn.cross(Ci).dot(r)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,r){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,i,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Wn.subVectors(this.c,this.b),Ci.subVectors(this.a,this.b),Wn.cross(Ci).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,r,s){return n.getInterpolation(t,this.a,this.b,this.c,e,i,r,s)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,r=this.b,s=this.c,o,a;Ss.subVectors(r,i),Ts.subVectors(s,i),eu.subVectors(t,i);let l=Ss.dot(eu),c=Ts.dot(eu);if(l<=0&&c<=0)return e.copy(i);nu.subVectors(t,r);let h=Ss.dot(nu),u=Ts.dot(nu);if(h>=0&&u<=h)return e.copy(r);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(i).addScaledVector(Ss,o);iu.subVectors(t,s);let f=Ss.dot(iu),g=Ts.dot(iu);if(g>=0&&f<=g)return e.copy(s);let x=f*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(i).addScaledVector(Ts,a);let m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return dp.subVectors(s,r),a=(u-h)/(u-h+(f-g)),e.copy(r).addScaledVector(dp,a);let p=1/(m+x+d);return o=x*p,a=d*p,e.copy(i).addScaledVector(Ss,o).addScaledVector(Ts,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},x0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ki={h:0,s:0,l:0},hc={h:0,s:0,l:0};function au(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var bt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=cn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,te.colorSpaceToWorking(this,e),this}setRGB(t,e,i,r=te.workingColorSpace){return this.r=t,this.g=e,this.b=i,te.colorSpaceToWorking(this,r),this}setHSL(t,e,i,r=te.workingColorSpace){if(t=ry(t,1),e=jt(e,0,1),i=jt(i,0,1),e===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+e):i+e-i*e,o=2*i-s;this.r=au(o,s,t+1/3),this.g=au(o,s,t),this.b=au(o,s,t-1/3)}return te.colorSpaceToWorking(this,r),this}setStyle(t,e=cn){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=cn){let i=x0[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Pi(t.r),this.g=Pi(t.g),this.b=Pi(t.b),this}copyLinearToSRGB(t){return this.r=Us(t.r),this.g=Us(t.g),this.b=Us(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=cn){return te.workingToColorSpace(Qe.copy(this),t),Math.round(jt(Qe.r*255,0,255))*65536+Math.round(jt(Qe.g*255,0,255))*256+Math.round(jt(Qe.b*255,0,255))}getHexString(t=cn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=te.workingColorSpace){te.workingToColorSpace(Qe.copy(this),e);let i=Qe.r,r=Qe.g,s=Qe.b,o=Math.max(i,r,s),a=Math.min(i,r,s),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(r-s)/u+(r<s?6:0);break;case r:l=(s-i)/u+2;break;case s:l=(i-r)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=te.workingColorSpace){return te.workingToColorSpace(Qe.copy(this),e),t.r=Qe.r,t.g=Qe.g,t.b=Qe.b,t}getStyle(t=cn){te.workingToColorSpace(Qe.copy(this),t);let e=Qe.r,i=Qe.g,r=Qe.b;return t!==cn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(t,e,i){return this.getHSL(Ki),this.setHSL(Ki.h+t,Ki.s+e,Ki.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Ki),t.getHSL(hc);let i=Hh(Ki.h,hc.h,e),r=Hh(Ki.s,hc.s,e),s=Hh(Ki.l,hc.l,e);return this.setHSL(i,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*i+s[6]*r,this.g=s[1]*e+s[4]*i+s[7]*r,this.b=s[2]*e+s[5]*i+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Qe=new bt;bt.NAMES=x0;var my=0,ui=class extends Li{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:my++}),this.uuid=tr(),this.name="",this.type="Material",this.blending=Pr,this.side=Di,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Cc,this.blendDst=Rc,this.blendEquation=er,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new bt(0,0,0),this.blendAlpha=0,this.depthFunc=Dr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=xu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ir,this.stencilZFail=Ir,this.stencilZPass=Ir,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Pr&&(i.blending=this.blending),this.side!==Di&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Cc&&(i.blendSrc=this.blendSrc),this.blendDst!==Rc&&(i.blendDst=this.blendDst),this.blendEquation!==er&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Dr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==xu&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ir&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ir&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ir&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(e){let s=r(t.textures),o=r(t.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let r=e.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=e[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},tn=class extends ui{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qn,this.combine=Eu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var ze=new z,uc=new kt,gy=0,ue=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:gy++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Dc,this.updateRanges=[],this.gpuType=Zn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[i+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)uc.fromBufferAttribute(this,e),uc.applyMatrix3(t),this.setXY(e,uc.x,uc.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)ze.fromBufferAttribute(this,e),ze.applyMatrix3(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)ze.fromBufferAttribute(this,e),ze.applyMatrix4(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)ze.fromBufferAttribute(this,e),ze.applyNormalMatrix(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)ze.fromBufferAttribute(this,e),ze.transformDirection(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=li(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=ge(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=li(e,this.array)),e}setX(t,e){return this.normalized&&(e=ge(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=li(e,this.array)),e}setY(t,e){return this.normalized&&(e=ge(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=li(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ge(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=li(e,this.array)),e}setW(t,e){return this.normalized&&(e=ge(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=ge(e,this.array),i=ge(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,r){return t*=this.itemSize,this.normalized&&(e=ge(e,this.array),i=ge(i,this.array),r=ge(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this}setXYZW(t,e,i,r,s){return t*=this.itemSize,this.normalized&&(e=ge(e,this.array),i=ge(i,this.array),r=ge(r,this.array),s=ge(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Dc&&(t.usage=this.usage),t}};var Bo=class extends ue{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Vo=class extends ue{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Vt=class extends ue{constructor(t,e,i){super(new Float32Array(t),e,i)}},xy=0,Ln=new ve,cu=new fe,Es=new z,bn=new hi,Eo=new hi,Ve=new z,se=class n extends Li{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:xy++}),this.uuid=tr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ku(t)?Vo:Bo)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new Wt().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Ln.makeRotationFromQuaternion(t),this.applyMatrix4(Ln),this}rotateX(t){return Ln.makeRotationX(t),this.applyMatrix4(Ln),this}rotateY(t){return Ln.makeRotationY(t),this.applyMatrix4(Ln),this}rotateZ(t){return Ln.makeRotationZ(t),this.applyMatrix4(Ln),this}translate(t,e,i){return Ln.makeTranslation(t,e,i),this.applyMatrix4(Ln),this}scale(t,e,i){return Ln.makeScale(t,e,i),this.applyMatrix4(Ln),this}lookAt(t){return cu.lookAt(t),cu.updateMatrix(),this.applyMatrix4(cu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Es).negate(),this.translate(Es.x,Es.y,Es.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let r=0,s=t.length;r<s;r++){let o=t[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Vt(i,3))}else{let i=Math.min(t.length,e.count);for(let r=0;r<i;r++){let s=t[r];e.setXYZ(r,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new hi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,r=e.length;i<r;i++){let s=e[i];bn.setFromBufferAttribute(s),this.morphTargetsRelative?(Ve.addVectors(this.boundingBox.min,bn.min),this.boundingBox.expandByPoint(Ve),Ve.addVectors(this.boundingBox.max,bn.max),this.boundingBox.expandByPoint(Ve)):(this.boundingBox.expandByPoint(bn.min),this.boundingBox.expandByPoint(bn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ui);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(t){let i=this.boundingSphere.center;if(bn.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){let a=e[s];Eo.setFromBufferAttribute(a),this.morphTargetsRelative?(Ve.addVectors(bn.min,Eo.min),bn.expandByPoint(Ve),Ve.addVectors(bn.max,Eo.max),bn.expandByPoint(Ve)):(bn.expandByPoint(Eo.min),bn.expandByPoint(Eo.max))}bn.getCenter(i);let r=0;for(let s=0,o=t.count;s<o;s++)Ve.fromBufferAttribute(t,s),r=Math.max(r,i.distanceToSquared(Ve));if(e)for(let s=0,o=e.length;s<o;s++){let a=e[s],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Ve.fromBufferAttribute(a,c),l&&(Es.fromBufferAttribute(t,c),Ve.add(Es)),r=Math.max(r,i.distanceToSquared(Ve))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,r=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ue(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let C=0;C<i.count;C++)a[C]=new z,l[C]=new z;let c=new z,h=new z,u=new z,d=new kt,f=new kt,g=new kt,x=new z,m=new z;function p(C,w,b){c.fromBufferAttribute(i,C),h.fromBufferAttribute(i,w),u.fromBufferAttribute(i,b),d.fromBufferAttribute(s,C),f.fromBufferAttribute(s,w),g.fromBufferAttribute(s,b),h.sub(c),u.sub(c),f.sub(d),g.sub(d);let R=1/(f.x*g.y-g.x*f.y);isFinite(R)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(R),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(R),a[C].add(x),a[w].add(x),a[b].add(x),l[C].add(m),l[w].add(m),l[b].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let C=0,w=_.length;C<w;++C){let b=_[C],R=b.start,U=b.count;for(let k=R,W=R+U;k<W;k+=3)p(t.getX(k+0),t.getX(k+1),t.getX(k+2))}let y=new z,v=new z,E=new z,M=new z;function T(C){E.fromBufferAttribute(r,C),M.copy(E);let w=a[C];y.copy(w),y.sub(E.multiplyScalar(E.dot(w))).normalize(),v.crossVectors(M,w);let R=v.dot(l[C])<0?-1:1;o.setXYZW(C,y.x,y.y,y.z,R)}for(let C=0,w=_.length;C<w;++C){let b=_[C],R=b.start,U=b.count;for(let k=R,W=R+U;k<W;k+=3)T(t.getX(k+0)),T(t.getX(k+1)),T(t.getX(k+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new ue(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let r=new z,s=new z,o=new z,a=new z,l=new z,c=new z,h=new z,u=new z;if(t)for(let d=0,f=t.count;d<f;d+=3){let g=t.getX(d+0),x=t.getX(d+1),m=t.getX(d+2);r.fromBufferAttribute(e,g),s.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),h.subVectors(o,s),u.subVectors(r,s),h.cross(u),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,m),a.add(h),l.add(h),c.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)r.fromBufferAttribute(e,d+0),s.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,s),u.subVectors(r,s),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Ve.fromBufferAttribute(t,e),Ve.normalize(),t.setXYZ(e,Ve.x,Ve.y,Ve.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,g=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*h;for(let p=0;p<h;p++)d[g++]=c[f++]}return new ue(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,r=this.attributes;for(let a in r){let l=r[a],c=t(l,i);e.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,i);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(r[l]=h,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let r=t.attributes;for(let c in r){let h=r[c];this.setAttribute(c,h.clone(e))}let s=t.morphAttributes;for(let c in s){let h=[],u=s[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},pp=new ve,Cr=new ko,fc=new Ui,mp=new z,dc=new z,pc=new z,mc=new z,lu=new z,gc=new z,gp=new z,xc=new z,Lt=class extends fe{constructor(t=new se,e=new tn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let r=e[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(r,t);let a=this.morphTargetInfluences;if(s&&a){gc.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=a[l],u=s[l];h!==0&&(lu.fromBufferAttribute(u,t),o?gc.addScaledVector(lu,h):gc.addScaledVector(lu.sub(e),h))}e.add(gc)}return e}raycast(t,e){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),fc.copy(i.boundingSphere),fc.applyMatrix4(s),Cr.copy(t.ray).recast(t.near),!(fc.containsPoint(Cr.origin)===!1&&(Cr.intersectSphere(fc,mp)===null||Cr.origin.distanceToSquared(mp)>(t.far-t.near)**2))&&(pp.copy(s).invert(),Cr.copy(t.ray).applyMatrix4(pp),!(i.boundingBox!==null&&Cr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Cr)))}_computeIntersections(t,e,i){let r,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=o[m.materialIndex],_=Math.max(m.start,f.start),y=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let v=_,E=y;v<E;v+=3){let M=a.getX(v),T=a.getX(v+1),C=a.getX(v+2);r=yc(this,p,t,i,c,h,u,M,T,C),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=m.materialIndex,e.push(r))}}else{let g=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let _=a.getX(m),y=a.getX(m+1),v=a.getX(m+2);r=yc(this,o,t,i,c,h,u,_,y,v),r&&(r.faceIndex=Math.floor(m/3),e.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=o[m.materialIndex],_=Math.max(m.start,f.start),y=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let v=_,E=y;v<E;v+=3){let M=v,T=v+1,C=v+2;r=yc(this,p,t,i,c,h,u,M,T,C),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=m.materialIndex,e.push(r))}}else{let g=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let _=m,y=m+1,v=m+2;r=yc(this,o,t,i,c,h,u,_,y,v),r&&(r.faceIndex=Math.floor(m/3),e.push(r))}}}};function yy(n,t,e,i,r,s,o,a){let l;if(t.side===hn?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,t.side===Di,a),l===null)return null;xc.copy(a),xc.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(xc);return c<e.near||c>e.far?null:{distance:c,point:xc.clone(),object:n}}function yc(n,t,e,i,r,s,o,a,l,c){n.getVertexPosition(a,dc),n.getVertexPosition(l,pc),n.getVertexPosition(c,mc);let h=yy(n,t,e,i,dc,pc,mc,gp);if(h){let u=new z;Ii.getBarycoord(gp,dc,pc,mc,u),r&&(h.uv=Ii.getInterpolatedAttribute(r,a,l,c,u,new kt)),s&&(h.uv1=Ii.getInterpolatedAttribute(s,a,l,c,u,new kt)),o&&(h.normal=Ii.getInterpolatedAttribute(o,a,l,c,u,new z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new z,materialIndex:0};Ii.getNormal(dc,pc,mc,d.normal),h.face=d,h.barycoord=u}return h}var qe=class n extends se{constructor(t=1,e=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,i,e,t,o,s,0),g("z","y","x",1,-1,i,e,-t,o,s,1),g("x","z","y",1,1,t,i,e,r,o,2),g("x","z","y",1,-1,t,i,-e,r,o,3),g("x","y","z",1,-1,t,e,i,r,s,4),g("x","y","z",-1,-1,t,e,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new Vt(c,3)),this.setAttribute("normal",new Vt(h,3)),this.setAttribute("uv",new Vt(u,2));function g(x,m,p,_,y,v,E,M,T,C,w){let b=v/T,R=E/C,U=v/2,k=E/2,W=M/2,D=T+1,F=C+1,H=0,P=0,X=new z;for(let $=0;$<F;$++){let et=$*R-k;for(let pt=0;pt<D;pt++){let Rt=pt*b-U;X[x]=Rt*_,X[m]=et*y,X[p]=W,c.push(X.x,X.y,X.z),X[x]=0,X[m]=0,X[p]=M>0?1:-1,h.push(X.x,X.y,X.z),u.push(pt/T),u.push(1-$/C),H+=1}}for(let $=0;$<C;$++)for(let et=0;et<T;et++){let pt=d+et+D*$,Rt=d+et+D*($+1),qt=d+(et+1)+D*($+1),It=d+(et+1)+D*$;l.push(pt,Rt,It),l.push(Rt,qt,It),P+=6}a.addGroup(f,P,w),f+=P,d+=H}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Or(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let r=n[e][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=r.clone():Array.isArray(r)?t[e][i]=r.slice():t[e][i]=r}}return t}function en(n){let t={};for(let e=0;e<n.length;e++){let i=Or(n[e]);for(let r in i)t[r]=i[r]}return t}function _y(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Ou(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:te.workingColorSpace}var y0={clone:Or,merge:en},vy=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,My=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ne=class extends ui{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=vy,this.fragmentShader=My,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Or(t.uniforms),this.uniformsGroups=_y(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?e.uniforms[r]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[r]={type:"m4",value:o.toArray()}:e.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},Go=class extends fe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ve,this.projectionMatrix=new ve,this.projectionMatrixInverse=new ve,this.coordinateSystem=Xn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ji=new z,xp=new kt,yp=new kt,We=class extends Go{constructor(t=50,e=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Lc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Gh*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Lc*2*Math.atan(Math.tan(Gh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){ji.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ji.x,ji.y).multiplyScalar(-t/ji.z),ji.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ji.x,ji.y).multiplyScalar(-t/ji.z)}getViewSize(t,e){return this.getViewBounds(t,xp,yp),e.subVectors(yp,xp)}setViewOffset(t,e,i,r,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Gh*.5*this.fov)/this.zoom,i=2*e,r=this.aspect*i,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,e-=o.offsetY*i/c,r*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},As=-90,Cs=1,Fc=class extends fe{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new We(As,Cs,t,e);r.layers=this.layers,this.add(r);let s=new We(As,Cs,t,e);s.layers=this.layers,this.add(s);let o=new We(As,Cs,t,e);o.layers=this.layers,this.add(o);let a=new We(As,Cs,t,e);a.layers=this.layers,this.add(a);let l=new We(As,Cs,t,e);l.layers=this.layers,this.add(l);let c=new We(As,Cs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,r,s,o,a,l]=e;for(let c of e)this.remove(c);if(t===Xn)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===zo)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,r),t.render(e,s),t.setRenderTarget(i,1,r),t.render(e,o),t.setRenderTarget(i,2,r),t.render(e,a),t.setRenderTarget(i,3,r),t.render(e,l),t.setRenderTarget(i,4,r),t.render(e,c),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,r),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Ho=class extends ln{constructor(t=[],e=Fr,i,r,s,o,a,l,c,h){super(t,e,i,r,s,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},kc=class extends Un{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},r=[i,i,i,i,i,i];this.texture=new Ho(r),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new qe(5,5,5),s=new Ne({name:"CubemapFromEquirect",uniforms:Or(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:hn,blending:Ni});s.uniforms.tEquirect.value=e;let o=new Lt(r,s),a=e.minFilter;return e.minFilter===ar&&(e.minFilter=Xe),new Fc(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,r=!0){let s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,r);t.setRenderTarget(s)}},Ft=class extends fe{constructor(){super(),this.isGroup=!0,this.type="Group"}},wy={type:"move"},Os=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ft,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ft,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ft,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let r=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,i),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=e.getPose(t.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(wy)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Ft;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}};var Wo=class extends fe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new qn,this.environmentIntensity=1,this.environmentRotation=new qn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Xo=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Dc,this.updateRanges=[],this.version=0,this.uuid=tr()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let r=0,s=this.stride;r<s;r++)this.array[t+r]=e.array[i+r];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=tr()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=tr()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},an=new z,Bs=class n{constructor(t,e,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)an.fromBufferAttribute(this,e),an.applyMatrix4(t),this.setXYZ(e,an.x,an.y,an.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)an.fromBufferAttribute(this,e),an.applyNormalMatrix(t),this.setXYZ(e,an.x,an.y,an.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)an.fromBufferAttribute(this,e),an.transformDirection(t),this.setXYZ(e,an.x,an.y,an.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=li(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=ge(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=ge(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ge(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ge(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ge(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=li(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=li(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=li(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=li(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=ge(e,this.array),i=ge(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ge(e,this.array),i=ge(i,this.array),r=ge(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=r,this}setXYZW(t,e,i,r,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ge(e,this.array),i=ge(i,this.array),r=ge(r,this.array),s=ge(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=r,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[r+s])}return new ue(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},nr=class extends ui{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new bt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Rs,Ao=new z,Is=new z,Ps=new z,Ds=new kt,Co=new kt,_0=new ve,_c=new z,Ro=new z,vc=new z,_p=new kt,hu=new kt,vp=new kt,fi=class extends fe{constructor(t=new nr){if(super(),this.isSprite=!0,this.type="Sprite",Rs===void 0){Rs=new se;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Xo(e,5);Rs.setIndex([0,1,2,0,2,3]),Rs.setAttribute("position",new Bs(i,3,0,!1)),Rs.setAttribute("uv",new Bs(i,2,3,!1))}this.geometry=Rs,this.material=t,this.center=new kt(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Is.setFromMatrixScale(this.matrixWorld),_0.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ps.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Is.multiplyScalar(-Ps.z);let i=this.material.rotation,r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));let o=this.center;Mc(_c.set(-.5,-.5,0),Ps,o,Is,r,s),Mc(Ro.set(.5,-.5,0),Ps,o,Is,r,s),Mc(vc.set(.5,.5,0),Ps,o,Is,r,s),_p.set(0,0),hu.set(1,0),vp.set(1,1);let a=t.ray.intersectTriangle(_c,Ro,vc,!1,Ao);if(a===null&&(Mc(Ro.set(-.5,.5,0),Ps,o,Is,r,s),hu.set(0,1),a=t.ray.intersectTriangle(_c,vc,Ro,!1,Ao),a===null))return;let l=t.ray.origin.distanceTo(Ao);l<t.near||l>t.far||e.push({distance:l,point:Ao.clone(),uv:Ii.getInterpolation(Ao,_c,Ro,vc,_p,hu,vp,new kt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Mc(n,t,e,i,r,s){Ds.subVectors(n,e).addScalar(.5).multiply(i),r!==void 0?(Co.x=s*Ds.x-r*Ds.y,Co.y=r*Ds.x+s*Ds.y):Co.copy(Ds),n.copy(t),n.x+=Co.x,n.y+=Co.y,n.applyMatrix4(_0)}var di=class extends ln{constructor(t=null,e=1,i=1,r,s,o,a,l,c=mn,h=mn,u,d){super(null,o,a,l,c,h,r,s,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ir=class extends ue{constructor(t,e,i,r=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ls=new ve,Mp=new ve,wc=[],wp=new hi,by=new ve,Io=new Lt,Po=new Ui,zn=class extends Lt{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ir(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,by)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new hi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ls),wp.copy(t.boundingBox).applyMatrix4(Ls),this.boundingBox.union(wp)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ui),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ls),Po.copy(t.boundingSphere).applyMatrix4(Ls),this.boundingSphere.union(Po)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=t*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(t,e){let i=this.matrixWorld,r=this.count;if(Io.geometry=this.geometry,Io.material=this.material,Io.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Po.copy(this.boundingSphere),Po.applyMatrix4(i),t.ray.intersectsSphere(Po)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Ls),Mp.multiplyMatrices(i,Ls),Io.matrixWorld=Mp,Io.raycast(t,wc);for(let o=0,a=wc.length;o<a;o++){let l=wc[o];l.instanceId=s,l.object=this,e.push(l)}wc.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new ir(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new di(new Float32Array(r*this.count),r,this.count,fl,Zn));let s=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=r*t;s[l]=a,s.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},uu=new z,Sy=new z,Ty=new Wt,ci=class{constructor(t=new z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,r){return this.normal.set(t,e,i),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let r=uu.subVectors(i,e).cross(Sy.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(uu),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let s=-(t.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:e.copy(t.start).addScaledVector(i,s)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Ty.getNormalMatrix(t),r=this.coplanarPoint(uu).applyMatrix4(t),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Rr=new Ui,Ey=new kt(.5,.5),bc=new z,Vs=class{constructor(t=new ci,e=new ci,i=new ci,r=new ci,s=new ci,o=new ci){this.planes=[t,e,i,r,s,o]}set(t,e,i,r,s,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Xn,i=!1){let r=this.planes,s=t.elements,o=s[0],a=s[1],l=s[2],c=s[3],h=s[4],u=s[5],d=s[6],f=s[7],g=s[8],x=s[9],m=s[10],p=s[11],_=s[12],y=s[13],v=s[14],E=s[15];if(r[0].setComponents(c-o,f-h,p-g,E-_).normalize(),r[1].setComponents(c+o,f+h,p+g,E+_).normalize(),r[2].setComponents(c+a,f+u,p+x,E+y).normalize(),r[3].setComponents(c-a,f-u,p-x,E-y).normalize(),i)r[4].setComponents(l,d,m,v).normalize(),r[5].setComponents(c-l,f-d,p-m,E-v).normalize();else if(r[4].setComponents(c-l,f-d,p-m,E-v).normalize(),e===Xn)r[5].setComponents(c+l,f+d,p+m,E+v).normalize();else if(e===zo)r[5].setComponents(l,d,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Rr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Rr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Rr)}intersectsSprite(t){Rr.center.set(0,0,0);let e=Ey.distanceTo(t.center);return Rr.radius=.7071067811865476+e,Rr.applyMatrix4(t.matrixWorld),this.intersectsSphere(Rr)}intersectsSphere(t){let e=this.planes,i=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let r=e[i];if(bc.x=r.normal.x>0?t.max.x:t.min.x,bc.y=r.normal.y>0?t.max.y:t.min.y,bc.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(bc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Oc=class extends ui{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new bt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},bp=new ve,yu=new ko,Sc=new Ui,Tc=new z,qo=class extends fe{constructor(t=new se,e=new Oc){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let i=this.geometry,r=this.matrixWorld,s=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Sc.copy(i.boundingSphere),Sc.applyMatrix4(r),Sc.radius+=s,t.ray.intersectsSphere(Sc)===!1)return;bp.copy(r).invert(),yu.copy(t.ray).applyMatrix4(bp);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,u=i.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let g=d,x=f;g<x;g++){let m=c.getX(g);Tc.fromBufferAttribute(u,m),Sp(Tc,m,l,r,t,e,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let g=d,x=f;g<x;g++)Tc.fromBufferAttribute(u,g),Sp(Tc,g,l,r,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let r=e[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Sp(n,t,e,i,r,s,o){let a=yu.distanceSqToPoint(n);if(a<e){let l=new z;yu.closestPointToPoint(n,l),l.applyMatrix4(i);let c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var zi=class extends ln{constructor(t,e,i,r,s,o,a,l,c){super(t,e,i,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Yo=class extends ln{constructor(t,e,i=cr,r,s,o,a=mn,l=mn,c,h=Ns,u=1){if(h!==Ns&&h!==Zs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,r,s,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ks(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Zo=class extends ln{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var Ur=class n extends se{constructor(t=1,e=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:r},e=Math.max(3,e);let s=[],o=[],a=[],l=[],c=new z,h=new kt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=i+u/e*r;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new Vt(o,3)),this.setAttribute("normal",new Vt(a,3)),this.setAttribute("uv",new Vt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},we=class n extends se{constructor(t=1,e=1,i=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let h=[],u=[],d=[],f=[],g=0,x=[],m=i/2,p=0;_(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new Vt(u,3)),this.setAttribute("normal",new Vt(d,3)),this.setAttribute("uv",new Vt(f,2));function _(){let v=new z,E=new z,M=0,T=(e-t)/i;for(let C=0;C<=s;C++){let w=[],b=C/s,R=b*(e-t)+t;for(let U=0;U<=r;U++){let k=U/r,W=k*l+a,D=Math.sin(W),F=Math.cos(W);E.x=R*D,E.y=-b*i+m,E.z=R*F,u.push(E.x,E.y,E.z),v.set(D,T,F).normalize(),d.push(v.x,v.y,v.z),f.push(k,1-b),w.push(g++)}x.push(w)}for(let C=0;C<r;C++)for(let w=0;w<s;w++){let b=x[w][C],R=x[w+1][C],U=x[w+1][C+1],k=x[w][C+1];(t>0||w!==0)&&(h.push(b,R,k),M+=3),(e>0||w!==s-1)&&(h.push(R,U,k),M+=3)}c.addGroup(p,M,0),p+=M}function y(v){let E=g,M=new kt,T=new z,C=0,w=v===!0?t:e,b=v===!0?1:-1;for(let U=1;U<=r;U++)u.push(0,m*b,0),d.push(0,b,0),f.push(.5,.5),g++;let R=g;for(let U=0;U<=r;U++){let W=U/r*l+a,D=Math.cos(W),F=Math.sin(W);T.x=w*F,T.y=m*b,T.z=w*D,u.push(T.x,T.y,T.z),d.push(0,b,0),M.x=D*.5+.5,M.y=F*.5*b+.5,f.push(M.x,M.y),g++}for(let U=0;U<r;U++){let k=E+U,W=R+U;v===!0?h.push(W,W+1,k):h.push(W+1,W,k),C+=3}c.addGroup(p,C,v===!0?1:2),p+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Gs=class n extends we{constructor(t=1,e=1,i=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,t,e,i,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},$o=class n extends se{constructor(t=[],e=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:r};let s=[],o=[];a(r),c(i),h(),this.setAttribute("position",new Vt(s,3)),this.setAttribute("normal",new Vt(s.slice(),3)),this.setAttribute("uv",new Vt(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let y=new z,v=new z,E=new z;for(let M=0;M<e.length;M+=3)f(e[M+0],y),f(e[M+1],v),f(e[M+2],E),l(y,v,E,_)}function l(_,y,v,E){let M=E+1,T=[];for(let C=0;C<=M;C++){T[C]=[];let w=_.clone().lerp(v,C/M),b=y.clone().lerp(v,C/M),R=M-C;for(let U=0;U<=R;U++)U===0&&C===M?T[C][U]=w:T[C][U]=w.clone().lerp(b,U/R)}for(let C=0;C<M;C++)for(let w=0;w<2*(M-C)-1;w++){let b=Math.floor(w/2);w%2===0?(d(T[C][b+1]),d(T[C+1][b]),d(T[C][b])):(d(T[C][b+1]),d(T[C+1][b+1]),d(T[C+1][b]))}}function c(_){let y=new z;for(let v=0;v<s.length;v+=3)y.x=s[v+0],y.y=s[v+1],y.z=s[v+2],y.normalize().multiplyScalar(_),s[v+0]=y.x,s[v+1]=y.y,s[v+2]=y.z}function h(){let _=new z;for(let y=0;y<s.length;y+=3){_.x=s[y+0],_.y=s[y+1],_.z=s[y+2];let v=m(_)/2/Math.PI+.5,E=p(_)/Math.PI+.5;o.push(v,1-E)}g(),u()}function u(){for(let _=0;_<o.length;_+=6){let y=o[_+0],v=o[_+2],E=o[_+4],M=Math.max(y,v,E),T=Math.min(y,v,E);M>.9&&T<.1&&(y<.2&&(o[_+0]+=1),v<.2&&(o[_+2]+=1),E<.2&&(o[_+4]+=1))}}function d(_){s.push(_.x,_.y,_.z)}function f(_,y){let v=_*3;y.x=t[v+0],y.y=t[v+1],y.z=t[v+2]}function g(){let _=new z,y=new z,v=new z,E=new z,M=new kt,T=new kt,C=new kt;for(let w=0,b=0;w<s.length;w+=9,b+=6){_.set(s[w+0],s[w+1],s[w+2]),y.set(s[w+3],s[w+4],s[w+5]),v.set(s[w+6],s[w+7],s[w+8]),M.set(o[b+0],o[b+1]),T.set(o[b+2],o[b+3]),C.set(o[b+4],o[b+5]),E.copy(_).add(y).add(v).divideScalar(3);let R=m(E);x(M,b+0,_,R),x(T,b+2,y,R),x(C,b+4,v,R)}}function x(_,y,v,E){E<0&&_.x===1&&(o[y]=_.x-1),v.x===0&&v.z===0&&(o[y]=E/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function p(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.details)}},Jo=class n extends $o{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,r=1/i,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-i,0,-r,i,0,r,-i,0,r,i,-r,-i,0,-r,i,0,r,-i,0,r,i,0,-i,0,-r,i,0,-r,-i,0,r,i,0,r],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var Ko=class n extends $o{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var Tn=class n extends se{constructor(t=1,e=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:r};let s=t/2,o=e/2,a=Math.floor(i),l=Math.floor(r),c=a+1,h=l+1,u=t/a,d=e/l,f=[],g=[],x=[],m=[];for(let p=0;p<h;p++){let _=p*d-o;for(let y=0;y<c;y++){let v=y*u-s;g.push(v,-_,0),x.push(0,0,1),m.push(y/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let _=0;_<a;_++){let y=_+c*p,v=_+c*(p+1),E=_+1+c*(p+1),M=_+1+c*p;f.push(y,v,M),f.push(v,E,M)}this.setIndex(f),this.setAttribute("position",new Vt(g,3)),this.setAttribute("normal",new Vt(x,3)),this.setAttribute("uv",new Vt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},jo=class n extends se{constructor(t=.5,e=1,i=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:o},i=Math.max(3,i),r=Math.max(1,r);let a=[],l=[],c=[],h=[],u=t,d=(e-t)/r,f=new z,g=new kt;for(let x=0;x<=r;x++){for(let m=0;m<=i;m++){let p=s+m/i*o;f.x=u*Math.cos(p),f.y=u*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,h.push(g.x,g.y)}u+=d}for(let x=0;x<r;x++){let m=x*(i+1);for(let p=0;p<i;p++){let _=p+m,y=_,v=_+i+1,E=_+i+2,M=_+1;a.push(y,v,M),a.push(v,E,M)}}this.setIndex(a),this.setAttribute("position",new Vt(l,3)),this.setAttribute("normal",new Vt(c,3)),this.setAttribute("uv",new Vt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Ye=class n extends se{constructor(t=1,e=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new z,d=new z,f=[],g=[],x=[],m=[];for(let p=0;p<=i;p++){let _=[],y=p/i,v=0;p===0&&o===0?v=.5/e:p===i&&l===Math.PI&&(v=-.5/e);for(let E=0;E<=e;E++){let M=E/e;u.x=-t*Math.cos(r+M*s)*Math.sin(o+y*a),u.y=t*Math.cos(o+y*a),u.z=t*Math.sin(r+M*s)*Math.sin(o+y*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),m.push(M+v,1-y),_.push(c++)}h.push(_)}for(let p=0;p<i;p++)for(let _=0;_<e;_++){let y=h[p][_+1],v=h[p][_],E=h[p+1][_],M=h[p+1][_+1];(p!==0||o>0)&&f.push(y,v,M),(p!==i-1||l<Math.PI)&&f.push(v,E,M)}this.setIndex(f),this.setAttribute("position",new Vt(g,3)),this.setAttribute("normal",new Vt(x,3)),this.setAttribute("uv",new Vt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var xe=class extends ui{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new bt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=zu,this.normalScale=new kt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Bc=class extends ui{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=s0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Vc=class extends ui{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ec(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Ay(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var zr=class{constructor(t,e,i,r){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,r=e[i],s=e[i-1];n:{t:{let o;e:{i:if(!(t<r)){for(let a=i+2;;){if(r===void 0){if(t<s)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=r,r=e[++i],t<r)break t}o=e.length;break e}if(!(t>=s)){let a=e[1];t<a&&(i=2,s=a);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=s,s=e[--i-1],t>=s)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(r=e[i],s=e[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,t,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=t*r;for(let o=0;o!==r;++o)e[o]=i[s+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Gc=class extends zr{constructor(t,e,i,r){super(t,e,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:pu,endingEnd:pu}}intervalChanged_(t,e,i){let r=this.parameterPositions,s=t-2,o=t+1,a=r[s],l=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case mu:s=t,a=2*e-i;break;case gu:s=r.length-2,a=e+r[s]-r[s+1];break;default:s=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case mu:o=t,l=2*i-e;break;case gu:o=1,l=i+r[1]-r[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(t,e,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(i-e)/(r-e),x=g*g,m=x*g,p=-d*m+2*d*x-d*g,_=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*g+1,y=(-1-f)*m+(1.5+f)*x+.5*g,v=f*m-f*x;for(let E=0;E!==a;++E)s[E]=p*o[h+E]+_*o[c+E]+y*o[l+E]+v*o[u+E];return s}},Hc=class extends zr{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t,e,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(r-e),u=1-h;for(let d=0;d!==a;++d)s[d]=o[c+d]*u+o[l+d]*h;return s}},Wc=class extends zr{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t){return this.copySampleValue_(t-1)}},En=class{constructor(t,e,i,r){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ec(e,this.TimeBufferType),this.values=Ec(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Ec(t.times,Array),values:Ec(t.values,Array)};let r=t.getInterpolation();r!==t.DefaultInterpolation&&(i.interpolation=r)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Wc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Hc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Gc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Lo:e=this.InterpolantFactoryMethodDiscrete;break;case Pc:e=this.InterpolantFactoryMethodLinear;break;case Ac:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Lo;case this.InterpolantFactoryMethodLinear:return Pc;case this.InterpolantFactoryMethodSmooth:return Ac}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,r=e.length;i!==r;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,r=e.length;i!==r;++i)e[i]*=t}return this}trim(t,e){let i=this.times,r=i.length,s=0,o=r-1;for(;s!==r&&i[s]<t;)++s;for(;o!==-1&&i[o]>e;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,r=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==s;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(r!==void 0&&Ay(r))for(let a=0,l=r.length;a!==l;++a){let c=r[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Ac,s=t.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(r)l=!0;else{let u=a*i,d=u-i,f=u+i;for(let g=0;g!==i;++g){let x=e[u+g];if(x!==e[d+g]||x!==e[f+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*i,d=o*i;for(let f=0;f!==i;++f)e[d+f]=e[u+f]}++o}}if(s>0){t[o]=t[s];for(let a=s*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,r=new i(this.name,t,e);return r.createInterpolant=this.createInterpolant,r}};En.prototype.ValueTypeName="";En.prototype.TimeBufferType=Float32Array;En.prototype.ValueBufferType=Float32Array;En.prototype.DefaultInterpolation=Pc;var rr=class extends En{constructor(t,e,i){super(t,e,i)}};rr.prototype.ValueTypeName="bool";rr.prototype.ValueBufferType=Array;rr.prototype.DefaultInterpolation=Lo;rr.prototype.InterpolantFactoryMethodLinear=void 0;rr.prototype.InterpolantFactoryMethodSmooth=void 0;var Xc=class extends En{constructor(t,e,i,r){super(t,e,i,r)}};Xc.prototype.ValueTypeName="color";var qc=class extends En{constructor(t,e,i,r){super(t,e,i,r)}};qc.prototype.ValueTypeName="number";var Yc=class extends zr{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t,e,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(r-e),c=t*a;for(let h=c+a;c!==h;c+=4)Sn.slerpFlat(s,0,o,c-a,o,c,l);return s}},Qo=class extends En{constructor(t,e,i,r){super(t,e,i,r)}InterpolantFactoryMethodLinear(t){return new Yc(this.times,this.values,this.getValueSize(),t)}};Qo.prototype.ValueTypeName="quaternion";Qo.prototype.InterpolantFactoryMethodSmooth=void 0;var sr=class extends En{constructor(t,e,i){super(t,e,i)}};sr.prototype.ValueTypeName="string";sr.prototype.ValueBufferType=Array;sr.prototype.DefaultInterpolation=Lo;sr.prototype.InterpolantFactoryMethodLinear=void 0;sr.prototype.InterpolantFactoryMethodSmooth=void 0;var Zc=class extends En{constructor(t,e,i,r){super(t,e,i,r)}};Zc.prototype.ValueTypeName="vector";var $c=class{constructor(t,e,i){let r=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){a++,s===!1&&r.onStart!==void 0&&r.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},v0=new $c,Jc=class{constructor(t){this.manager=t!==void 0?t:v0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(r,s){i.load(t,r,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Jc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Hs=class extends fe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new bt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},ta=class extends Hs{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(fe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new bt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},fu=new ve,Tp=new z,Ep=new z,Kc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new kt(512,512),this.mapType=Yn,this.map=null,this.mapPass=null,this.matrix=new ve,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Vs,this._frameExtents=new kt(1,1),this._viewportCount=1,this._viewports=[new re(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;Tp.setFromMatrixPosition(t.matrixWorld),e.position.copy(Tp),Ep.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ep),e.updateMatrixWorld(),fu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(fu,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(fu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Ap=new ve,Do=new z,du=new z,_u=class extends Kc{constructor(){super(new We(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new kt(4,2),this._viewportCount=6,this._viewports=[new re(2,1,1,1),new re(0,1,1,1),new re(3,1,1,1),new re(1,1,1,1),new re(3,0,1,1),new re(1,0,1,1)],this._cubeDirections=[new z(1,0,0),new z(-1,0,0),new z(0,0,1),new z(0,0,-1),new z(0,1,0),new z(0,-1,0)],this._cubeUps=[new z(0,1,0),new z(0,1,0),new z(0,1,0),new z(0,1,0),new z(0,0,1),new z(0,0,-1)]}updateMatrices(t,e=0){let i=this.camera,r=this.matrix,s=t.distance||i.far;s!==i.far&&(i.far=s,i.updateProjectionMatrix()),Do.setFromMatrixPosition(t.matrixWorld),i.position.copy(Do),du.copy(i.position),du.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(du),i.updateMatrixWorld(),r.makeTranslation(-Do.x,-Do.y,-Do.z),Ap.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ap,i.coordinateSystem,i.reversedDepth)}},Nr=class extends Hs{constructor(t,e,i=0,r=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new _u}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},ea=class extends Go{constructor(t=-1,e=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-t,o=i+t,a=r+e,l=r-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},vu=class extends Kc{constructor(){super(new ea(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ws=class extends Hs{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(fe.DEFAULT_UP),this.updateMatrix(),this.target=new fe,this.shadow=new vu}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var jc=class extends We{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Bu="\\[\\]\\.:\\/",Cy=new RegExp("["+Bu+"]","g"),Vu="[^"+Bu+"]",Ry="[^"+Bu.replace("\\.","")+"]",Iy=/((?:WC+[\/:])*)/.source.replace("WC",Vu),Py=/(WCOD+)?/.source.replace("WCOD",Ry),Dy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Vu),Ly=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Vu),Uy=new RegExp("^"+Iy+Py+Dy+Ly+"$"),zy=["material","materials","bones","map"],Mu=class{constructor(t,e,i){let r=i||Se.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,r)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Se=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Cy,"")}static parseTrackName(t){let e=Uy.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);zy.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},r=i(t.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)t[e++]=i[r]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,r=e.propertyName,s=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[r];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Se.Composite=Mu;Se.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Se.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Se.prototype.GetterByBindingType=[Se.prototype._getValue_direct,Se.prototype._getValue_array,Se.prototype._getValue_arrayElement,Se.prototype._getValue_toArray];Se.prototype.SetterByBindingTypeAndVersioning=[[Se.prototype._setValue_direct,Se.prototype._setValue_direct_setNeedsUpdate,Se.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_array,Se.prototype._setValue_array_setNeedsUpdate,Se.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_arrayElement,Se.prototype._setValue_arrayElement_setNeedsUpdate,Se.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_fromArray,Se.prototype._setValue_fromArray_setNeedsUpdate,Se.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var XS=new Float32Array(1);function Gu(n,t,e,i){let r=Ny(i);switch(e){case Du:return n*t;case fl:return n*t/r.components*r.byteLength;case dl:return n*t/r.components*r.byteLength;case Uu:return n*t*2/r.components*r.byteLength;case pl:return n*t*2/r.components*r.byteLength;case Lu:return n*t*3/r.components*r.byteLength;case Nn:return n*t*4/r.components*r.byteLength;case ml:return n*t*4/r.components*r.byteLength;case sa:case oa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case aa:case ca:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case xl:case _l:return Math.max(n,16)*Math.max(t,8)/4;case gl:case yl:return Math.max(n,8)*Math.max(t,8)/2;case vl:case Ml:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case wl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case bl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Sl:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Tl:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case El:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Al:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Cl:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Rl:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Il:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Pl:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Dl:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Ll:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Ul:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case zl:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Nl:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Fl:case kl:case Ol:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Bl:case Vl:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Gl:case Hl:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Ny(n){switch(n){case Yn:case Cu:return{byteLength:1,components:1};case Xs:case Ru:case qs:return{byteLength:2,components:1};case hl:case ul:return{byteLength:2,components:4};case cr:case ll:case Zn:return{byteLength:4,components:1};case Iu:case Pu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function W0(){let n=null,t=!1,e=null,i=null;function r(s,o){e(s,o),i=n.requestAnimationFrame(r)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(r),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){n=s}}}function Vy(n){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){let h=l.array,u=l.updateRanges;if(n.bindBuffer(c,a),u.length===0)n.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){let g=u[d],x=u[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){let x=u[f];n.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var Gy=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Hy=`#ifdef USE_ALPHAHASH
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
#endif`,Wy=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Xy=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,qy=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Yy=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Zy=`#ifdef USE_AOMAP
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
#endif`,$y=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Jy=`#ifdef USE_BATCHING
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
#endif`,Ky=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,jy=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Qy=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,t_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,e_=`#ifdef USE_IRIDESCENCE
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
#endif`,n_=`#ifdef USE_BUMPMAP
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
#endif`,i_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,r_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,s_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,o_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,a_=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,c_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,l_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,h_=`#if defined( USE_COLOR_ALPHA )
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
#endif`,u_=`#define PI 3.141592653589793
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
} // validated`,f_=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,d_=`vec3 transformedNormal = objectNormal;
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
#endif`,p_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,m_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,g_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,x_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,y_="gl_FragColor = linearToOutputTexel( gl_FragColor );",__=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,v_=`#ifdef USE_ENVMAP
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
#endif`,M_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,w_=`#ifdef USE_ENVMAP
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
#endif`,b_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,S_=`#ifdef USE_ENVMAP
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
#endif`,T_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,E_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,A_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,C_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,R_=`#ifdef USE_GRADIENTMAP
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
}`,I_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,P_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,D_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,L_=`uniform bool receiveShadow;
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
#endif`,U_=`#ifdef USE_ENVMAP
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
#endif`,z_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,N_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,F_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,k_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,O_=`PhysicalMaterial material;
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
#endif`,B_=`struct PhysicalMaterial {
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
}`,V_=`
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
#endif`,G_=`#if defined( RE_IndirectDiffuse )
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
#endif`,H_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,W_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,X_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,q_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Y_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Z_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,$_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,J_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,K_=`#if defined( USE_POINTS_UV )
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
#endif`,j_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Q_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,tv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ev=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,nv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,iv=`#ifdef USE_MORPHTARGETS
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
#endif`,rv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ov=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,av=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,hv=`#ifdef USE_NORMALMAP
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
#endif`,uv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,fv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,dv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,pv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,mv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,gv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,xv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,yv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,_v=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,vv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Mv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,wv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,bv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Sv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Tv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ev=`float getShadowMask() {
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
}`,Av=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Cv=`#ifdef USE_SKINNING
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
#endif`,Rv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Iv=`#ifdef USE_SKINNING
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
#endif`,Pv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Dv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Lv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Uv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,zv=`#ifdef USE_TRANSMISSION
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
#endif`,Nv=`#ifdef USE_TRANSMISSION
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
#endif`,Fv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ov=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Vv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Gv=`uniform sampler2D t2D;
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
}`,Hv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wv=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Xv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Yv=`#include <common>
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
}`,Zv=`#if DEPTH_PACKING == 3200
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
}`,$v=`#define DISTANCE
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
}`,Jv=`#define DISTANCE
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
}`,Kv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,jv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qv=`uniform float scale;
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
}`,t1=`uniform vec3 diffuse;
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
}`,e1=`#include <common>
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
}`,n1=`uniform vec3 diffuse;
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
}`,i1=`#define LAMBERT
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
}`,r1=`#define LAMBERT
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
}`,s1=`#define MATCAP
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
}`,o1=`#define MATCAP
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
}`,a1=`#define NORMAL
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
}`,c1=`#define NORMAL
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
}`,l1=`#define PHONG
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
}`,h1=`#define PHONG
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
}`,u1=`#define STANDARD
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
}`,f1=`#define STANDARD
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
}`,d1=`#define TOON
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
}`,p1=`#define TOON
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
}`,m1=`uniform float size;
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
}`,g1=`uniform vec3 diffuse;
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
}`,x1=`#include <common>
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
}`,y1=`uniform vec3 color;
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
}`,_1=`uniform float rotation;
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
}`,v1=`uniform vec3 diffuse;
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
}`,Zt={alphahash_fragment:Gy,alphahash_pars_fragment:Hy,alphamap_fragment:Wy,alphamap_pars_fragment:Xy,alphatest_fragment:qy,alphatest_pars_fragment:Yy,aomap_fragment:Zy,aomap_pars_fragment:$y,batching_pars_vertex:Jy,batching_vertex:Ky,begin_vertex:jy,beginnormal_vertex:Qy,bsdfs:t_,iridescence_fragment:e_,bumpmap_pars_fragment:n_,clipping_planes_fragment:i_,clipping_planes_pars_fragment:r_,clipping_planes_pars_vertex:s_,clipping_planes_vertex:o_,color_fragment:a_,color_pars_fragment:c_,color_pars_vertex:l_,color_vertex:h_,common:u_,cube_uv_reflection_fragment:f_,defaultnormal_vertex:d_,displacementmap_pars_vertex:p_,displacementmap_vertex:m_,emissivemap_fragment:g_,emissivemap_pars_fragment:x_,colorspace_fragment:y_,colorspace_pars_fragment:__,envmap_fragment:v_,envmap_common_pars_fragment:M_,envmap_pars_fragment:w_,envmap_pars_vertex:b_,envmap_physical_pars_fragment:U_,envmap_vertex:S_,fog_vertex:T_,fog_pars_vertex:E_,fog_fragment:A_,fog_pars_fragment:C_,gradientmap_pars_fragment:R_,lightmap_pars_fragment:I_,lights_lambert_fragment:P_,lights_lambert_pars_fragment:D_,lights_pars_begin:L_,lights_toon_fragment:z_,lights_toon_pars_fragment:N_,lights_phong_fragment:F_,lights_phong_pars_fragment:k_,lights_physical_fragment:O_,lights_physical_pars_fragment:B_,lights_fragment_begin:V_,lights_fragment_maps:G_,lights_fragment_end:H_,logdepthbuf_fragment:W_,logdepthbuf_pars_fragment:X_,logdepthbuf_pars_vertex:q_,logdepthbuf_vertex:Y_,map_fragment:Z_,map_pars_fragment:$_,map_particle_fragment:J_,map_particle_pars_fragment:K_,metalnessmap_fragment:j_,metalnessmap_pars_fragment:Q_,morphinstance_vertex:tv,morphcolor_vertex:ev,morphnormal_vertex:nv,morphtarget_pars_vertex:iv,morphtarget_vertex:rv,normal_fragment_begin:sv,normal_fragment_maps:ov,normal_pars_fragment:av,normal_pars_vertex:cv,normal_vertex:lv,normalmap_pars_fragment:hv,clearcoat_normal_fragment_begin:uv,clearcoat_normal_fragment_maps:fv,clearcoat_pars_fragment:dv,iridescence_pars_fragment:pv,opaque_fragment:mv,packing:gv,premultiplied_alpha_fragment:xv,project_vertex:yv,dithering_fragment:_v,dithering_pars_fragment:vv,roughnessmap_fragment:Mv,roughnessmap_pars_fragment:wv,shadowmap_pars_fragment:bv,shadowmap_pars_vertex:Sv,shadowmap_vertex:Tv,shadowmask_pars_fragment:Ev,skinbase_vertex:Av,skinning_pars_vertex:Cv,skinning_vertex:Rv,skinnormal_vertex:Iv,specularmap_fragment:Pv,specularmap_pars_fragment:Dv,tonemapping_fragment:Lv,tonemapping_pars_fragment:Uv,transmission_fragment:zv,transmission_pars_fragment:Nv,uv_pars_fragment:Fv,uv_pars_vertex:kv,uv_vertex:Ov,worldpos_vertex:Bv,background_vert:Vv,background_frag:Gv,backgroundCube_vert:Hv,backgroundCube_frag:Wv,cube_vert:Xv,cube_frag:qv,depth_vert:Yv,depth_frag:Zv,distanceRGBA_vert:$v,distanceRGBA_frag:Jv,equirect_vert:Kv,equirect_frag:jv,linedashed_vert:Qv,linedashed_frag:t1,meshbasic_vert:e1,meshbasic_frag:n1,meshlambert_vert:i1,meshlambert_frag:r1,meshmatcap_vert:s1,meshmatcap_frag:o1,meshnormal_vert:a1,meshnormal_frag:c1,meshphong_vert:l1,meshphong_frag:h1,meshphysical_vert:u1,meshphysical_frag:f1,meshtoon_vert:d1,meshtoon_frag:p1,points_vert:m1,points_frag:g1,shadow_vert:x1,shadow_frag:y1,sprite_vert:_1,sprite_frag:v1},ht={common:{diffuse:{value:new bt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Wt}},envmap:{envMap:{value:null},envMapRotation:{value:new Wt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Wt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Wt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Wt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Wt},normalScale:{value:new kt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Wt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Wt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Wt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Wt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new bt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new bt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0},uvTransform:{value:new Wt}},sprite:{diffuse:{value:new bt(16777215)},opacity:{value:1},center:{value:new kt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}}},mi={basic:{uniforms:en([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.fog]),vertexShader:Zt.meshbasic_vert,fragmentShader:Zt.meshbasic_frag},lambert:{uniforms:en([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,ht.lights,{emissive:{value:new bt(0)}}]),vertexShader:Zt.meshlambert_vert,fragmentShader:Zt.meshlambert_frag},phong:{uniforms:en([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,ht.lights,{emissive:{value:new bt(0)},specular:{value:new bt(1118481)},shininess:{value:30}}]),vertexShader:Zt.meshphong_vert,fragmentShader:Zt.meshphong_frag},standard:{uniforms:en([ht.common,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.roughnessmap,ht.metalnessmap,ht.fog,ht.lights,{emissive:{value:new bt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag},toon:{uniforms:en([ht.common,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.gradientmap,ht.fog,ht.lights,{emissive:{value:new bt(0)}}]),vertexShader:Zt.meshtoon_vert,fragmentShader:Zt.meshtoon_frag},matcap:{uniforms:en([ht.common,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,{matcap:{value:null}}]),vertexShader:Zt.meshmatcap_vert,fragmentShader:Zt.meshmatcap_frag},points:{uniforms:en([ht.points,ht.fog]),vertexShader:Zt.points_vert,fragmentShader:Zt.points_frag},dashed:{uniforms:en([ht.common,ht.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Zt.linedashed_vert,fragmentShader:Zt.linedashed_frag},depth:{uniforms:en([ht.common,ht.displacementmap]),vertexShader:Zt.depth_vert,fragmentShader:Zt.depth_frag},normal:{uniforms:en([ht.common,ht.bumpmap,ht.normalmap,ht.displacementmap,{opacity:{value:1}}]),vertexShader:Zt.meshnormal_vert,fragmentShader:Zt.meshnormal_frag},sprite:{uniforms:en([ht.sprite,ht.fog]),vertexShader:Zt.sprite_vert,fragmentShader:Zt.sprite_frag},background:{uniforms:{uvTransform:{value:new Wt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Zt.background_vert,fragmentShader:Zt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Wt}},vertexShader:Zt.backgroundCube_vert,fragmentShader:Zt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Zt.cube_vert,fragmentShader:Zt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Zt.equirect_vert,fragmentShader:Zt.equirect_frag},distanceRGBA:{uniforms:en([ht.common,ht.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Zt.distanceRGBA_vert,fragmentShader:Zt.distanceRGBA_frag},shadow:{uniforms:en([ht.lights,ht.fog,{color:{value:new bt(0)},opacity:{value:1}}]),vertexShader:Zt.shadow_vert,fragmentShader:Zt.shadow_frag}};mi.physical={uniforms:en([mi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Wt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Wt},clearcoatNormalScale:{value:new kt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Wt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Wt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Wt},sheen:{value:0},sheenColor:{value:new bt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Wt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Wt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Wt},transmissionSamplerSize:{value:new kt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Wt},attenuationDistance:{value:0},attenuationColor:{value:new bt(0)},specularColor:{value:new bt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Wt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Wt},anisotropyVector:{value:new kt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Wt}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag};var Xl={r:0,b:0,g:0},Br=new qn,M1=new ve;function w1(n,t,e,i,r,s,o){let a=new bt(0),l=s===!0?0:1,c,h,u=null,d=0,f=null;function g(y){let v=y.isScene===!0?y.background:null;return v&&v.isTexture&&(v=(y.backgroundBlurriness>0?e:t).get(v)),v}function x(y){let v=!1,E=g(y);E===null?p(a,l):E&&E.isColor&&(p(E,1),v=!0);let M=n.xr.getEnvironmentBlendMode();M==="additive"?i.buffers.color.setClear(0,0,0,1,o):M==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(y,v){let E=g(v);E&&(E.isCubeTexture||E.mapping===na)?(h===void 0&&(h=new Lt(new qe(1,1,1),new Ne({name:"BackgroundCubeMaterial",uniforms:Or(mi.backgroundCube.uniforms),vertexShader:mi.backgroundCube.vertexShader,fragmentShader:mi.backgroundCube.fragmentShader,side:hn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(M,T,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),Br.copy(v.backgroundRotation),Br.x*=-1,Br.y*=-1,Br.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(Br.y*=-1,Br.z*=-1),h.material.uniforms.envMap.value=E,h.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(M1.makeRotationFromEuler(Br)),h.material.toneMapped=te.getTransfer(E.colorSpace)!==he,(u!==E||d!==E.version||f!==n.toneMapping)&&(h.material.needsUpdate=!0,u=E,d=E.version,f=n.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):E&&E.isTexture&&(c===void 0&&(c=new Lt(new Tn(2,2),new Ne({name:"BackgroundMaterial",uniforms:Or(mi.background.uniforms),vertexShader:mi.background.vertexShader,fragmentShader:mi.background.fragmentShader,side:Di,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=E,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=te.getTransfer(E.colorSpace)!==he,E.matrixAutoUpdate===!0&&E.updateMatrix(),c.material.uniforms.uvTransform.value.copy(E.matrix),(u!==E||d!==E.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,u=E,d=E.version,f=n.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function p(y,v){y.getRGB(Xl,Ou(n)),i.buffers.color.setClear(Xl.r,Xl.g,Xl.b,v,o)}function _(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,v=1){a.set(y),l=v,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,p(a,l)},render:x,addToRenderList:m,dispose:_}}function b1(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=d(null),s=r,o=!1;function a(b,R,U,k,W){let D=!1,F=u(k,U,R);s!==F&&(s=F,c(s.object)),D=f(b,k,U,W),D&&g(b,k,U,W),W!==null&&t.update(W,n.ELEMENT_ARRAY_BUFFER),(D||o)&&(o=!1,v(b,R,U,k),W!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(W).buffer))}function l(){return n.createVertexArray()}function c(b){return n.bindVertexArray(b)}function h(b){return n.deleteVertexArray(b)}function u(b,R,U){let k=U.wireframe===!0,W=i[b.id];W===void 0&&(W={},i[b.id]=W);let D=W[R.id];D===void 0&&(D={},W[R.id]=D);let F=D[k];return F===void 0&&(F=d(l()),D[k]=F),F}function d(b){let R=[],U=[],k=[];for(let W=0;W<e;W++)R[W]=0,U[W]=0,k[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:U,attributeDivisors:k,object:b,attributes:{},index:null}}function f(b,R,U,k){let W=s.attributes,D=R.attributes,F=0,H=U.getAttributes();for(let P in H)if(H[P].location>=0){let $=W[P],et=D[P];if(et===void 0&&(P==="instanceMatrix"&&b.instanceMatrix&&(et=b.instanceMatrix),P==="instanceColor"&&b.instanceColor&&(et=b.instanceColor)),$===void 0||$.attribute!==et||et&&$.data!==et.data)return!0;F++}return s.attributesNum!==F||s.index!==k}function g(b,R,U,k){let W={},D=R.attributes,F=0,H=U.getAttributes();for(let P in H)if(H[P].location>=0){let $=D[P];$===void 0&&(P==="instanceMatrix"&&b.instanceMatrix&&($=b.instanceMatrix),P==="instanceColor"&&b.instanceColor&&($=b.instanceColor));let et={};et.attribute=$,$&&$.data&&(et.data=$.data),W[P]=et,F++}s.attributes=W,s.attributesNum=F,s.index=k}function x(){let b=s.newAttributes;for(let R=0,U=b.length;R<U;R++)b[R]=0}function m(b){p(b,0)}function p(b,R){let U=s.newAttributes,k=s.enabledAttributes,W=s.attributeDivisors;U[b]=1,k[b]===0&&(n.enableVertexAttribArray(b),k[b]=1),W[b]!==R&&(n.vertexAttribDivisor(b,R),W[b]=R)}function _(){let b=s.newAttributes,R=s.enabledAttributes;for(let U=0,k=R.length;U<k;U++)R[U]!==b[U]&&(n.disableVertexAttribArray(U),R[U]=0)}function y(b,R,U,k,W,D,F){F===!0?n.vertexAttribIPointer(b,R,U,W,D):n.vertexAttribPointer(b,R,U,k,W,D)}function v(b,R,U,k){x();let W=k.attributes,D=U.getAttributes(),F=R.defaultAttributeValues;for(let H in D){let P=D[H];if(P.location>=0){let X=W[H];if(X===void 0&&(H==="instanceMatrix"&&b.instanceMatrix&&(X=b.instanceMatrix),H==="instanceColor"&&b.instanceColor&&(X=b.instanceColor)),X!==void 0){let $=X.normalized,et=X.itemSize,pt=t.get(X);if(pt===void 0)continue;let Rt=pt.buffer,qt=pt.type,It=pt.bytesPerElement,Z=qt===n.INT||qt===n.UNSIGNED_INT||X.gpuType===ll;if(X.isInterleavedBufferAttribute){let Q=X.data,gt=Q.stride,zt=X.offset;if(Q.isInstancedInterleavedBuffer){for(let At=0;At<P.locationSize;At++)p(P.location+At,Q.meshPerAttribute);b.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let At=0;At<P.locationSize;At++)m(P.location+At);n.bindBuffer(n.ARRAY_BUFFER,Rt);for(let At=0;At<P.locationSize;At++)y(P.location+At,et/P.locationSize,qt,$,gt*It,(zt+et/P.locationSize*At)*It,Z)}else{if(X.isInstancedBufferAttribute){for(let Q=0;Q<P.locationSize;Q++)p(P.location+Q,X.meshPerAttribute);b.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let Q=0;Q<P.locationSize;Q++)m(P.location+Q);n.bindBuffer(n.ARRAY_BUFFER,Rt);for(let Q=0;Q<P.locationSize;Q++)y(P.location+Q,et/P.locationSize,qt,$,et*It,et/P.locationSize*Q*It,Z)}}else if(F!==void 0){let $=F[H];if($!==void 0)switch($.length){case 2:n.vertexAttrib2fv(P.location,$);break;case 3:n.vertexAttrib3fv(P.location,$);break;case 4:n.vertexAttrib4fv(P.location,$);break;default:n.vertexAttrib1fv(P.location,$)}}}}_()}function E(){C();for(let b in i){let R=i[b];for(let U in R){let k=R[U];for(let W in k)h(k[W].object),delete k[W];delete R[U]}delete i[b]}}function M(b){if(i[b.id]===void 0)return;let R=i[b.id];for(let U in R){let k=R[U];for(let W in k)h(k[W].object),delete k[W];delete R[U]}delete i[b.id]}function T(b){for(let R in i){let U=i[R];if(U[b.id]===void 0)continue;let k=U[b.id];for(let W in k)h(k[W].object),delete k[W];delete U[b.id]}}function C(){w(),o=!0,s!==r&&(s=r,c(s.object))}function w(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:C,resetDefaultState:w,dispose:E,releaseStatesOfGeometry:M,releaseStatesOfProgram:T,initAttributes:x,enableAttribute:m,disableUnusedAttributes:_}}function S1(n,t,e){let i;function r(c){i=c}function s(c,h){n.drawArrays(i,c,h),e.update(h,i,1)}function o(c,h,u){u!==0&&(n.drawArraysInstanced(i,c,h,u),e.update(h,i,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];e.update(f,i,1)}function l(c,h,u,d){if(u===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)o(c[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(i,c,0,h,0,d,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*d[x];e.update(g,i,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function T1(n,t,e,i){let r;function s(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){let T=t.get("EXT_texture_filter_anisotropic");r=n.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(T){return!(T!==Nn&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){let C=T===qs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==Yn&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==Zn&&!C)}function l(T){if(T==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=g>0,M=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:_,maxVaryings:y,maxFragmentUniforms:v,vertexTextures:E,maxSamples:M}}function E1(n){let t=this,e=null,i=0,r=!1,s=!1,o=new ci,a=new Wt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||r;return r=d,i=u.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=n.get(u);if(!r||g===null||g.length===0||s&&!m)s?h(null):c();else{let _=s?0:i,y=_*4,v=p.clippingState||null;l.value=v,v=h(g,d,y,f);for(let E=0;E!==y;++E)v[E]=e[E];p.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,f,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let p=f+x*4,_=d.matrixWorldInverse;a.getNormalMatrix(_),(m===null||m.length<p)&&(m=new Float32Array(p));for(let y=0,v=f;y!==x;++y,v+=4)o.copy(u[y]).applyMatrix4(_,a),o.normal.toArray(m,v),m[v+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function A1(n){let t=new WeakMap;function e(o,a){return a===ol?o.mapping=Fr:a===al&&(o.mapping=kr),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===ol||a===al)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new kc(l.height);return c.fromEquirectangularTexture(n,o),t.set(o,c),o.addEventListener("dispose",r),e(c.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function s(){t=new WeakMap}return{get:i,dispose:s}}var Js=4,M0=[.125,.215,.35,.446,.526,.582],Hr=20,Hu=new ea,w0=new bt,Wu=null,Xu=0,qu=0,Yu=!1,Gr=(1+Math.sqrt(5))/2,$s=1/Gr,b0=[new z(-Gr,$s,0),new z(Gr,$s,0),new z(-$s,0,Gr),new z($s,0,Gr),new z(0,Gr,-$s),new z(0,Gr,$s),new z(-1,1,-1),new z(1,1,-1),new z(-1,1,1),new z(1,1,1)],C1=new z,Zl=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,r=100,s={}){let{size:o=256,position:a=C1}=s;Wu=this._renderer.getRenderTarget(),Xu=this._renderer.getActiveCubeFace(),qu=this._renderer.getActiveMipmapLevel(),Yu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,r,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=E0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=T0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Wu,Xu,qu),this._renderer.xr.enabled=Yu,t.scissorTest=!1,ql(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Fr||t.mapping===kr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Wu=this._renderer.getRenderTarget(),Xu=this._renderer.getActiveCubeFace(),qu=this._renderer.getActiveMipmapLevel(),Yu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Xe,minFilter:Xe,generateMipmaps:!1,type:qs,format:Nn,colorSpace:Lr,depthBuffer:!1},r=S0(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=S0(t,e,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=R1(s)),this._blurMaterial=I1(s,t,e)}return r}_compileMaterial(t){let e=new Lt(this._lodPlanes[0],t);this._renderer.compile(e,Hu)}_sceneToCubeUV(t,e,i,r,s){let l=new We(90,1,e,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(w0),u.toneMapping=Fi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(r),u.clearDepth(),u.setRenderTarget(null));let x=new tn({name:"PMREM.Background",side:hn,depthWrite:!1,depthTest:!1}),m=new Lt(new qe,x),p=!1,_=t.background;_?_.isColor&&(x.color.copy(_),t.background=null,p=!0):(x.color.copy(w0),p=!0);for(let y=0;y<6;y++){let v=y%3;v===0?(l.up.set(0,c[y],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+h[y],s.y,s.z)):v===1?(l.up.set(0,0,c[y]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+h[y],s.z)):(l.up.set(0,c[y],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+h[y]));let E=this._cubeSize;ql(r,v*E,y>2?E:0,E,E),u.setRenderTarget(r),p&&u.render(m,l),u.render(t,l)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=f,u.autoClear=d,t.background=_}_textureToCubeUV(t,e){let i=this._renderer,r=t.mapping===Fr||t.mapping===kr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=E0()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=T0());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new Lt(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;let l=this._cubeSize;ql(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,Hu)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=b0[(r-s-1)%b0.length];this._blur(t,s-1,s,o,a)}e.autoClear=i}_blur(t,e,i,r,s){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,r,"latitudinal",s),this._halfBlur(o,t,i,i,r,"longitudinal",s)}_halfBlur(t,e,i,r,s,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Lt(this._lodPlanes[r],c),d=c.uniforms,f=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*Hr-1),x=s/g,m=isFinite(s)?1+Math.floor(h*x):Hr;m>Hr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Hr}`);let p=[],_=0;for(let T=0;T<Hr;++T){let C=T/x,w=Math.exp(-C*C/2);p.push(w),T===0?_+=w:T<m&&(_+=2*w)}for(let T=0;T<p.length;T++)p[T]=p[T]/_;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:y}=this;d.dTheta.value=g,d.mipInt.value=y-i;let v=this._sizeLods[r],E=3*v*(r>y-Js?r-y+Js:0),M=4*(this._cubeSize-v);ql(e,E,M,3*v,2*v),l.setRenderTarget(e),l.render(u,Hu)}};function R1(n){let t=[],e=[],i=[],r=n,s=n-Js+1+M0.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);e.push(a);let l=1/a;o>n-Js?l=M0[o-n+Js-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,x=3,m=2,p=1,_=new Float32Array(x*g*f),y=new Float32Array(m*g*f),v=new Float32Array(p*g*f);for(let M=0;M<f;M++){let T=M%3*2/3-1,C=M>2?0:-1,w=[T,C,0,T+2/3,C,0,T+2/3,C+1,0,T,C,0,T+2/3,C+1,0,T,C+1,0];_.set(w,x*g*M),y.set(d,m*g*M);let b=[M,M,M,M,M,M];v.set(b,p*g*M)}let E=new se;E.setAttribute("position",new ue(_,x)),E.setAttribute("uv",new ue(y,m)),E.setAttribute("faceIndex",new ue(v,p)),t.push(E),r>Js&&r--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function S0(n,t,e){let i=new Un(n,t,e);return i.texture.mapping=na,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function ql(n,t,e,i,r){n.viewport.set(t,e,i,r),n.scissor.set(t,e,i,r)}function I1(n,t,e){let i=new Float32Array(Hr),r=new z(0,1,0);return new Ne({name:"SphericalGaussianBlur",defines:{n:Hr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:rf(),fragmentShader:`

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
		`,blending:Ni,depthTest:!1,depthWrite:!1})}function T0(){return new Ne({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:rf(),fragmentShader:`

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
		`,blending:Ni,depthTest:!1,depthWrite:!1})}function E0(){return new Ne({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:rf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ni,depthTest:!1,depthWrite:!1})}function rf(){return`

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
	`}function P1(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===ol||l===al,h=l===Fr||l===kr;if(c||h){let u=t.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new Zl(n)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return c&&f&&f.height>0||h&&f&&r(f)?(e===null&&(e=new Zl(n)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function r(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function s(a){let l=a.target;l.removeEventListener("dispose",s);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function D1(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return t[i]=r,r}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let r=e(i);return r===null&&Fs("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function L1(n,t,e,i){let r={},s=new WeakMap;function o(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete r[d.id];let f=s.get(d);f&&(t.remove(f),s.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return r[d.id]===!0||(d.addEventListener("dispose",o),r[d.id]=!0,e.memory.geometries++),d}function l(u){let d=u.attributes;for(let f in d)t.update(d[f],n.ARRAY_BUFFER)}function c(u){let d=[],f=u.index,g=u.attributes.position,x=0;if(f!==null){let _=f.array;x=f.version;for(let y=0,v=_.length;y<v;y+=3){let E=_[y+0],M=_[y+1],T=_[y+2];d.push(E,M,M,T,T,E)}}else if(g!==void 0){let _=g.array;x=g.version;for(let y=0,v=_.length/3-1;y<v;y+=3){let E=y+0,M=y+1,T=y+2;d.push(E,M,M,T,T,E)}}else return;let m=new(ku(d)?Vo:Bo)(d,1);m.version=x;let p=s.get(u);p&&t.remove(p),s.set(u,m)}function h(u){let d=s.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return s.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function U1(n,t,e){let i;function r(d){i=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function l(d,f){n.drawElements(i,f,s,d*o),e.update(f,i,1)}function c(d,f,g){g!==0&&(n.drawElementsInstanced(i,f,s,d*o,g),e.update(f,i,g))}function h(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,s,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,i,1)}function u(d,f,g,x){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/o,f[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(i,f,0,s,d,0,x,0,g);let p=0;for(let _=0;_<g;_++)p+=f[_]*x[_];e.update(p,i,1)}}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function z1(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(s/3);break;case n.LINES:e.lines+=a*(s/2);break;case n.LINE_STRIP:e.lines+=a*(s-1);break;case n.LINE_LOOP:e.lines+=a*s;break;case n.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:i}}function N1(n,t,e){let i=new WeakMap,r=new re;function s(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(a);if(d===void 0||d.count!==u){let w=function(){T.dispose(),i.delete(a),a.removeEventListener("dispose",w)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],y=0;f===!0&&(y=1),g===!0&&(y=2),x===!0&&(y=3);let v=a.attributes.position.count*y,E=1;v>t.maxTextureSize&&(E=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let M=new Float32Array(v*E*4*u),T=new Fo(M,v,E,u);T.type=Zn,T.needsUpdate=!0;let C=y*4;for(let b=0;b<u;b++){let R=m[b],U=p[b],k=_[b],W=v*E*4*b;for(let D=0;D<R.count;D++){let F=D*C;f===!0&&(r.fromBufferAttribute(R,D),M[W+F+0]=r.x,M[W+F+1]=r.y,M[W+F+2]=r.z,M[W+F+3]=0),g===!0&&(r.fromBufferAttribute(U,D),M[W+F+4]=r.x,M[W+F+5]=r.y,M[W+F+6]=r.z,M[W+F+7]=0),x===!0&&(r.fromBufferAttribute(k,D),M[W+F+8]=r.x,M[W+F+9]=r.y,M[W+F+10]=r.z,M[W+F+11]=k.itemSize===4?r.w:1)}}d={count:u,texture:T,size:new kt(v,E)},i.set(a,d),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let g=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:s}}function F1(n,t,e,i){let r=new WeakMap;function s(l){let c=i.render.frame,h=l.geometry,u=t.get(l,h);if(r.get(u)!==c&&(t.update(u),r.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;r.get(d)!==c&&(d.update(),r.set(d,c))}return u}function o(){r=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:o}}var X0=new ln,A0=new Yo(1,1),q0=new Fo,Y0=new Nc,Z0=new Ho,C0=[],R0=[],I0=new Float32Array(16),P0=new Float32Array(9),D0=new Float32Array(4);function js(n,t,e){let i=n[0];if(i<=0||i>0)return n;let r=t*e,s=C0[r];if(s===void 0&&(s=new Float32Array(r),C0[r]=s),t!==0){i.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(s,a)}return s}function Fe(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function ke(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Jl(n,t){let e=R0[t];e===void 0&&(e=new Int32Array(t),R0[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function k1(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function O1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fe(e,t))return;n.uniform2fv(this.addr,t),ke(e,t)}}function B1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Fe(e,t))return;n.uniform3fv(this.addr,t),ke(e,t)}}function V1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fe(e,t))return;n.uniform4fv(this.addr,t),ke(e,t)}}function G1(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Fe(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),ke(e,t)}else{if(Fe(e,i))return;D0.set(i),n.uniformMatrix2fv(this.addr,!1,D0),ke(e,i)}}function H1(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Fe(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),ke(e,t)}else{if(Fe(e,i))return;P0.set(i),n.uniformMatrix3fv(this.addr,!1,P0),ke(e,i)}}function W1(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Fe(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),ke(e,t)}else{if(Fe(e,i))return;I0.set(i),n.uniformMatrix4fv(this.addr,!1,I0),ke(e,i)}}function X1(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function q1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fe(e,t))return;n.uniform2iv(this.addr,t),ke(e,t)}}function Y1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Fe(e,t))return;n.uniform3iv(this.addr,t),ke(e,t)}}function Z1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fe(e,t))return;n.uniform4iv(this.addr,t),ke(e,t)}}function $1(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function J1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fe(e,t))return;n.uniform2uiv(this.addr,t),ke(e,t)}}function K1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Fe(e,t))return;n.uniform3uiv(this.addr,t),ke(e,t)}}function j1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fe(e,t))return;n.uniform4uiv(this.addr,t),ke(e,t)}}function Q1(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(A0.compareFunction=Nu,s=A0):s=X0,e.setTexture2D(t||s,r)}function tM(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTexture3D(t||Y0,r)}function eM(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTextureCube(t||Z0,r)}function nM(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTexture2DArray(t||q0,r)}function iM(n){switch(n){case 5126:return k1;case 35664:return O1;case 35665:return B1;case 35666:return V1;case 35674:return G1;case 35675:return H1;case 35676:return W1;case 5124:case 35670:return X1;case 35667:case 35671:return q1;case 35668:case 35672:return Y1;case 35669:case 35673:return Z1;case 5125:return $1;case 36294:return J1;case 36295:return K1;case 36296:return j1;case 35678:case 36198:case 36298:case 36306:case 35682:return Q1;case 35679:case 36299:case 36307:return tM;case 35680:case 36300:case 36308:case 36293:return eM;case 36289:case 36303:case 36311:case 36292:return nM}}function rM(n,t){n.uniform1fv(this.addr,t)}function sM(n,t){let e=js(t,this.size,2);n.uniform2fv(this.addr,e)}function oM(n,t){let e=js(t,this.size,3);n.uniform3fv(this.addr,e)}function aM(n,t){let e=js(t,this.size,4);n.uniform4fv(this.addr,e)}function cM(n,t){let e=js(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function lM(n,t){let e=js(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function hM(n,t){let e=js(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function uM(n,t){n.uniform1iv(this.addr,t)}function fM(n,t){n.uniform2iv(this.addr,t)}function dM(n,t){n.uniform3iv(this.addr,t)}function pM(n,t){n.uniform4iv(this.addr,t)}function mM(n,t){n.uniform1uiv(this.addr,t)}function gM(n,t){n.uniform2uiv(this.addr,t)}function xM(n,t){n.uniform3uiv(this.addr,t)}function yM(n,t){n.uniform4uiv(this.addr,t)}function _M(n,t,e){let i=this.cache,r=t.length,s=Jl(e,r);Fe(i,s)||(n.uniform1iv(this.addr,s),ke(i,s));for(let o=0;o!==r;++o)e.setTexture2D(t[o]||X0,s[o])}function vM(n,t,e){let i=this.cache,r=t.length,s=Jl(e,r);Fe(i,s)||(n.uniform1iv(this.addr,s),ke(i,s));for(let o=0;o!==r;++o)e.setTexture3D(t[o]||Y0,s[o])}function MM(n,t,e){let i=this.cache,r=t.length,s=Jl(e,r);Fe(i,s)||(n.uniform1iv(this.addr,s),ke(i,s));for(let o=0;o!==r;++o)e.setTextureCube(t[o]||Z0,s[o])}function wM(n,t,e){let i=this.cache,r=t.length,s=Jl(e,r);Fe(i,s)||(n.uniform1iv(this.addr,s),ke(i,s));for(let o=0;o!==r;++o)e.setTexture2DArray(t[o]||q0,s[o])}function bM(n){switch(n){case 5126:return rM;case 35664:return sM;case 35665:return oM;case 35666:return aM;case 35674:return cM;case 35675:return lM;case 35676:return hM;case 5124:case 35670:return uM;case 35667:case 35671:return fM;case 35668:case 35672:return dM;case 35669:case 35673:return pM;case 5125:return mM;case 36294:return gM;case 36295:return xM;case 36296:return yM;case 35678:case 36198:case 36298:case 36306:case 35682:return _M;case 35679:case 36299:case 36307:return vM;case 35680:case 36300:case 36308:case 36293:return MM;case 36289:case 36303:case 36311:case 36292:return wM}}var $u=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=iM(e.type)}},Ju=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=bM(e.type)}},Ku=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(t,e[a.id],i)}}},Zu=/(\w+)(\])?(\[|\.)?/g;function L0(n,t){n.seq.push(t),n.map[t.id]=t}function SM(n,t,e){let i=n.name,r=i.length;for(Zu.lastIndex=0;;){let s=Zu.exec(i),o=Zu.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){L0(e,c===void 0?new $u(a,n,t):new Ju(a,n,t));break}else{let u=e.map[a];u===void 0&&(u=new Ku(a),L0(e,u)),e=u}}}var Ks=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let s=t.getActiveUniform(e,r),o=t.getUniformLocation(e,s.name);SM(s,o,this)}}setValue(t,e,i,r){let s=this.map[e];s!==void 0&&s.setValue(t,i,r)}setOptional(t,e,i){let r=e[i];r!==void 0&&this.setValue(t,i,r)}static upload(t,e,i,r){for(let s=0,o=e.length;s!==o;++s){let a=e[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,r)}}static seqWithValue(t,e){let i=[];for(let r=0,s=t.length;r!==s;++r){let o=t[r];o.id in e&&i.push(o)}return i}};function U0(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var TM=37297,EM=0;function AM(n,t){let e=n.split(`
`),i=[],r=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=r;o<s;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var z0=new Wt;function CM(n){te._getMatrix(z0,te.workingColorSpace,n);let t=`mat3( ${z0.elements.map(e=>e.toFixed(4))} )`;switch(te.getTransfer(n)){case Uo:return[t,"LinearTransferOETF"];case he:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function N0(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=(n.getShaderInfoLog(t)||"").trim();if(i&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+AM(n.getShaderSource(t),a)}else return s}function RM(n,t){let e=CM(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function IM(n,t){let e;switch(t){case Kp:e="Linear";break;case jp:e="Reinhard";break;case Qp:e="Cineon";break;case t0:e="ACESFilmic";break;case n0:e="AgX";break;case i0:e="Neutral";break;case e0:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Yl=new z;function PM(){te.getLuminanceCoefficients(Yl);let n=Yl.x.toFixed(4),t=Yl.y.toFixed(4),e=Yl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function DM(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(la).join(`
`)}function LM(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function UM(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(t,r),o=s.name,a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function la(n){return n!==""}function F0(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function k0(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var zM=/^[ \t]*#include +<([\w\d./]+)>/gm;function ju(n){return n.replace(zM,FM)}var NM=new Map;function FM(n,t){let e=Zt[t];if(e===void 0){let i=NM.get(t);if(i!==void 0)e=Zt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return ju(e)}var kM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function O0(n){return n.replace(kM,OM)}function OM(n,t,e,i){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function B0(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function BM(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===bu?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Ip?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===pi&&(t="SHADOWMAP_TYPE_VSM"),t}function VM(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Fr:case kr:t="ENVMAP_TYPE_CUBE";break;case na:t="ENVMAP_TYPE_CUBE_UV";break}return t}function GM(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===kr&&(t="ENVMAP_MODE_REFRACTION"),t}function HM(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Eu:t="ENVMAP_BLENDING_MULTIPLY";break;case $p:t="ENVMAP_BLENDING_MIX";break;case Jp:t="ENVMAP_BLENDING_ADD";break}return t}function WM(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function XM(n,t,e,i){let r=n.getContext(),s=e.defines,o=e.vertexShader,a=e.fragmentShader,l=BM(e),c=VM(e),h=GM(e),u=HM(e),d=WM(e),f=DM(e),g=LM(s),x=r.createProgram(),m,p,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(la).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(la).join(`
`),p.length>0&&(p+=`
`)):(m=[B0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(la).join(`
`),p=[B0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Fi?"#define TONE_MAPPING":"",e.toneMapping!==Fi?Zt.tonemapping_pars_fragment:"",e.toneMapping!==Fi?IM("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Zt.colorspace_pars_fragment,RM("linearToOutputTexel",e.outputColorSpace),PM(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(la).join(`
`)),o=ju(o),o=F0(o,e),o=k0(o,e),a=ju(a),a=F0(a,e),a=k0(a,e),o=O0(o),a=O0(a),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Fu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Fu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=_+m+o,v=_+p+a,E=U0(r,r.VERTEX_SHADER,y),M=U0(r,r.FRAGMENT_SHADER,v);r.attachShader(x,E),r.attachShader(x,M),e.index0AttributeName!==void 0?r.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function T(R){if(n.debug.checkShaderErrors){let U=r.getProgramInfoLog(x)||"",k=r.getShaderInfoLog(E)||"",W=r.getShaderInfoLog(M)||"",D=U.trim(),F=k.trim(),H=W.trim(),P=!0,X=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(P=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,x,E,M);else{let $=N0(r,E,"vertex"),et=N0(r,M,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+D+`
`+$+`
`+et)}else D!==""?console.warn("THREE.WebGLProgram: Program Info Log:",D):(F===""||H==="")&&(X=!1);X&&(R.diagnostics={runnable:P,programLog:D,vertexShader:{log:F,prefix:m},fragmentShader:{log:H,prefix:p}})}r.deleteShader(E),r.deleteShader(M),C=new Ks(r,x),w=UM(r,x)}let C;this.getUniforms=function(){return C===void 0&&T(this),C};let w;this.getAttributes=function(){return w===void 0&&T(this),w};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=r.getProgramParameter(x,TM)),b},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=EM++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=E,this.fragmentShader=M,this}var qM=0,Qu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,r=this._getShaderStage(e),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new tf(t),e.set(t,i)),i}},tf=class{constructor(t){this.id=qM++,this.code=t,this.usedTimes=0}};function YM(n,t,e,i,r,s,o){let a=new Oo,l=new Qu,c=new Set,h=[],u=r.logarithmicDepthBuffer,d=r.vertexTextures,f=r.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(w){return c.add(w),w===0?"uv":`uv${w}`}function m(w,b,R,U,k){let W=U.fog,D=k.geometry,F=w.isMeshStandardMaterial?U.environment:null,H=(w.isMeshStandardMaterial?e:t).get(w.envMap||F),P=H&&H.mapping===na?H.image.height:null,X=g[w.type];w.precision!==null&&(f=r.getMaxPrecision(w.precision),f!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",f,"instead."));let $=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,et=$!==void 0?$.length:0,pt=0;D.morphAttributes.position!==void 0&&(pt=1),D.morphAttributes.normal!==void 0&&(pt=2),D.morphAttributes.color!==void 0&&(pt=3);let Rt,qt,It,Z;if(X){let ae=mi[X];Rt=ae.vertexShader,qt=ae.fragmentShader}else Rt=w.vertexShader,qt=w.fragmentShader,l.update(w),It=l.getVertexShaderID(w),Z=l.getFragmentShaderID(w);let Q=n.getRenderTarget(),gt=n.state.buffers.depth.getReversed(),zt=k.isInstancedMesh===!0,At=k.isBatchedMesh===!0,Qt=!!w.map,Ke=!!w.matcap,L=!!H,Te=!!w.aoMap,Ht=!!w.lightMap,Ot=!!w.bumpMap,vt=!!w.normalMap,Ee=!!w.displacementMap,Mt=!!w.emissiveMap,Yt=!!w.metalnessMap,Be=!!w.roughnessMap,De=w.anisotropy>0,I=w.clearcoat>0,S=w.dispersion>0,G=w.iridescence>0,K=w.sheen>0,nt=w.transmission>0,J=De&&!!w.anisotropyMap,Et=I&&!!w.clearcoatMap,ct=I&&!!w.clearcoatNormalMap,wt=I&&!!w.clearcoatRoughnessMap,St=G&&!!w.iridescenceMap,st=G&&!!w.iridescenceThicknessMap,dt=K&&!!w.sheenColorMap,Nt=K&&!!w.sheenRoughnessMap,Tt=!!w.specularMap,ut=!!w.specularColorMap,Xt=!!w.specularIntensityMap,N=nt&&!!w.transmissionMap,ot=nt&&!!w.thicknessMap,lt=!!w.gradientMap,xt=!!w.alphaMap,it=w.alphaTest>0,j=!!w.alphaHash,_t=!!w.extensions,Gt=Fi;w.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(Gt=n.toneMapping);let Me={shaderID:X,shaderType:w.type,shaderName:w.name,vertexShader:Rt,fragmentShader:qt,defines:w.defines,customVertexShaderID:It,customFragmentShaderID:Z,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:f,batching:At,batchingColor:At&&k._colorsTexture!==null,instancing:zt,instancingColor:zt&&k.instanceColor!==null,instancingMorph:zt&&k.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:Q===null?n.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:Lr,alphaToCoverage:!!w.alphaToCoverage,map:Qt,matcap:Ke,envMap:L,envMapMode:L&&H.mapping,envMapCubeUVHeight:P,aoMap:Te,lightMap:Ht,bumpMap:Ot,normalMap:vt,displacementMap:d&&Ee,emissiveMap:Mt,normalMapObjectSpace:vt&&w.normalMapType===a0,normalMapTangentSpace:vt&&w.normalMapType===zu,metalnessMap:Yt,roughnessMap:Be,anisotropy:De,anisotropyMap:J,clearcoat:I,clearcoatMap:Et,clearcoatNormalMap:ct,clearcoatRoughnessMap:wt,dispersion:S,iridescence:G,iridescenceMap:St,iridescenceThicknessMap:st,sheen:K,sheenColorMap:dt,sheenRoughnessMap:Nt,specularMap:Tt,specularColorMap:ut,specularIntensityMap:Xt,transmission:nt,transmissionMap:N,thicknessMap:ot,gradientMap:lt,opaque:w.transparent===!1&&w.blending===Pr&&w.alphaToCoverage===!1,alphaMap:xt,alphaTest:it,alphaHash:j,combine:w.combine,mapUv:Qt&&x(w.map.channel),aoMapUv:Te&&x(w.aoMap.channel),lightMapUv:Ht&&x(w.lightMap.channel),bumpMapUv:Ot&&x(w.bumpMap.channel),normalMapUv:vt&&x(w.normalMap.channel),displacementMapUv:Ee&&x(w.displacementMap.channel),emissiveMapUv:Mt&&x(w.emissiveMap.channel),metalnessMapUv:Yt&&x(w.metalnessMap.channel),roughnessMapUv:Be&&x(w.roughnessMap.channel),anisotropyMapUv:J&&x(w.anisotropyMap.channel),clearcoatMapUv:Et&&x(w.clearcoatMap.channel),clearcoatNormalMapUv:ct&&x(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:wt&&x(w.clearcoatRoughnessMap.channel),iridescenceMapUv:St&&x(w.iridescenceMap.channel),iridescenceThicknessMapUv:st&&x(w.iridescenceThicknessMap.channel),sheenColorMapUv:dt&&x(w.sheenColorMap.channel),sheenRoughnessMapUv:Nt&&x(w.sheenRoughnessMap.channel),specularMapUv:Tt&&x(w.specularMap.channel),specularColorMapUv:ut&&x(w.specularColorMap.channel),specularIntensityMapUv:Xt&&x(w.specularIntensityMap.channel),transmissionMapUv:N&&x(w.transmissionMap.channel),thicknessMapUv:ot&&x(w.thicknessMap.channel),alphaMapUv:xt&&x(w.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(vt||De),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!D.attributes.uv&&(Qt||xt),fog:!!W,useFog:w.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:gt,skinning:k.isSkinnedMesh===!0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:et,morphTextureStride:pt,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:Gt,decodeVideoTexture:Qt&&w.map.isVideoTexture===!0&&te.getTransfer(w.map.colorSpace)===he,decodeVideoTextureEmissive:Mt&&w.emissiveMap.isVideoTexture===!0&&te.getTransfer(w.emissiveMap.colorSpace)===he,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Re,flipSided:w.side===hn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:_t&&w.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(_t&&w.extensions.multiDraw===!0||At)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Me.vertexUv1s=c.has(1),Me.vertexUv2s=c.has(2),Me.vertexUv3s=c.has(3),c.clear(),Me}function p(w){let b=[];if(w.shaderID?b.push(w.shaderID):(b.push(w.customVertexShaderID),b.push(w.customFragmentShaderID)),w.defines!==void 0)for(let R in w.defines)b.push(R),b.push(w.defines[R]);return w.isRawShaderMaterial===!1&&(_(b,w),y(b,w),b.push(n.outputColorSpace)),b.push(w.customProgramCacheKey),b.join()}function _(w,b){w.push(b.precision),w.push(b.outputColorSpace),w.push(b.envMapMode),w.push(b.envMapCubeUVHeight),w.push(b.mapUv),w.push(b.alphaMapUv),w.push(b.lightMapUv),w.push(b.aoMapUv),w.push(b.bumpMapUv),w.push(b.normalMapUv),w.push(b.displacementMapUv),w.push(b.emissiveMapUv),w.push(b.metalnessMapUv),w.push(b.roughnessMapUv),w.push(b.anisotropyMapUv),w.push(b.clearcoatMapUv),w.push(b.clearcoatNormalMapUv),w.push(b.clearcoatRoughnessMapUv),w.push(b.iridescenceMapUv),w.push(b.iridescenceThicknessMapUv),w.push(b.sheenColorMapUv),w.push(b.sheenRoughnessMapUv),w.push(b.specularMapUv),w.push(b.specularColorMapUv),w.push(b.specularIntensityMapUv),w.push(b.transmissionMapUv),w.push(b.thicknessMapUv),w.push(b.combine),w.push(b.fogExp2),w.push(b.sizeAttenuation),w.push(b.morphTargetsCount),w.push(b.morphAttributeCount),w.push(b.numDirLights),w.push(b.numPointLights),w.push(b.numSpotLights),w.push(b.numSpotLightMaps),w.push(b.numHemiLights),w.push(b.numRectAreaLights),w.push(b.numDirLightShadows),w.push(b.numPointLightShadows),w.push(b.numSpotLightShadows),w.push(b.numSpotLightShadowsWithMaps),w.push(b.numLightProbes),w.push(b.shadowMapType),w.push(b.toneMapping),w.push(b.numClippingPlanes),w.push(b.numClipIntersection),w.push(b.depthPacking)}function y(w,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),b.gradientMap&&a.enable(22),w.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),w.push(a.mask)}function v(w){let b=g[w.type],R;if(b){let U=mi[b];R=y0.clone(U.uniforms)}else R=w.uniforms;return R}function E(w,b){let R;for(let U=0,k=h.length;U<k;U++){let W=h[U];if(W.cacheKey===b){R=W,++R.usedTimes;break}}return R===void 0&&(R=new XM(n,b,w,s),h.push(R)),R}function M(w){if(--w.usedTimes===0){let b=h.indexOf(w);h[b]=h[h.length-1],h.pop(),w.destroy()}}function T(w){l.remove(w)}function C(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:E,releaseProgram:M,releaseShaderCache:T,programs:h,dispose:C}}function ZM(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,l){n.get(o)[a]=l}function s(){n=new WeakMap}return{has:t,get:e,remove:i,update:r,dispose:s}}function $M(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function V0(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function G0(){let n=[],t=0,e=[],i=[],r=[];function s(){t=0,e.length=0,i.length=0,r.length=0}function o(u,d,f,g,x,m){let p=n[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},n[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=x,p.group=m),t++,p}function a(u,d,f,g,x,m){let p=o(u,d,f,g,x,m);f.transmission>0?i.push(p):f.transparent===!0?r.push(p):e.push(p)}function l(u,d,f,g,x,m){let p=o(u,d,f,g,x,m);f.transmission>0?i.unshift(p):f.transparent===!0?r.unshift(p):e.unshift(p)}function c(u,d){e.length>1&&e.sort(u||$M),i.length>1&&i.sort(d||V0),r.length>1&&r.sort(d||V0)}function h(){for(let u=t,d=n.length;u<d;u++){let f=n[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:i,transparent:r,init:s,push:a,unshift:l,finish:h,sort:c}}function JM(){let n=new WeakMap;function t(i,r){let s=n.get(i),o;return s===void 0?(o=new G0,n.set(i,[o])):r>=s.length?(o=new G0,s.push(o)):o=s[r],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function KM(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new z,color:new bt};break;case"SpotLight":e={position:new z,direction:new z,color:new bt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new z,color:new bt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new z,skyColor:new bt,groundColor:new bt};break;case"RectAreaLight":e={color:new bt,position:new z,halfWidth:new z,halfHeight:new z};break}return n[t.id]=e,e}}}function jM(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var QM=0;function tw(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function ew(n){let t=new KM,e=jM(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new z);let r=new z,s=new ve,o=new ve;function a(c){let h=0,u=0,d=0;for(let w=0;w<9;w++)i.probe[w].set(0,0,0);let f=0,g=0,x=0,m=0,p=0,_=0,y=0,v=0,E=0,M=0,T=0;c.sort(tw);for(let w=0,b=c.length;w<b;w++){let R=c[w],U=R.color,k=R.intensity,W=R.distance,D=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=U.r*k,u+=U.g*k,d+=U.b*k;else if(R.isLightProbe){for(let F=0;F<9;F++)i.probe[F].addScaledVector(R.sh.coefficients[F],k);T++}else if(R.isDirectionalLight){let F=t.get(R);if(F.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let H=R.shadow,P=e.get(R);P.shadowIntensity=H.intensity,P.shadowBias=H.bias,P.shadowNormalBias=H.normalBias,P.shadowRadius=H.radius,P.shadowMapSize=H.mapSize,i.directionalShadow[f]=P,i.directionalShadowMap[f]=D,i.directionalShadowMatrix[f]=R.shadow.matrix,_++}i.directional[f]=F,f++}else if(R.isSpotLight){let F=t.get(R);F.position.setFromMatrixPosition(R.matrixWorld),F.color.copy(U).multiplyScalar(k),F.distance=W,F.coneCos=Math.cos(R.angle),F.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),F.decay=R.decay,i.spot[x]=F;let H=R.shadow;if(R.map&&(i.spotLightMap[E]=R.map,E++,H.updateMatrices(R),R.castShadow&&M++),i.spotLightMatrix[x]=H.matrix,R.castShadow){let P=e.get(R);P.shadowIntensity=H.intensity,P.shadowBias=H.bias,P.shadowNormalBias=H.normalBias,P.shadowRadius=H.radius,P.shadowMapSize=H.mapSize,i.spotShadow[x]=P,i.spotShadowMap[x]=D,v++}x++}else if(R.isRectAreaLight){let F=t.get(R);F.color.copy(U).multiplyScalar(k),F.halfWidth.set(R.width*.5,0,0),F.halfHeight.set(0,R.height*.5,0),i.rectArea[m]=F,m++}else if(R.isPointLight){let F=t.get(R);if(F.color.copy(R.color).multiplyScalar(R.intensity),F.distance=R.distance,F.decay=R.decay,R.castShadow){let H=R.shadow,P=e.get(R);P.shadowIntensity=H.intensity,P.shadowBias=H.bias,P.shadowNormalBias=H.normalBias,P.shadowRadius=H.radius,P.shadowMapSize=H.mapSize,P.shadowCameraNear=H.camera.near,P.shadowCameraFar=H.camera.far,i.pointShadow[g]=P,i.pointShadowMap[g]=D,i.pointShadowMatrix[g]=R.shadow.matrix,y++}i.point[g]=F,g++}else if(R.isHemisphereLight){let F=t.get(R);F.skyColor.copy(R.color).multiplyScalar(k),F.groundColor.copy(R.groundColor).multiplyScalar(k),i.hemi[p]=F,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ht.LTC_FLOAT_1,i.rectAreaLTC2=ht.LTC_FLOAT_2):(i.rectAreaLTC1=ht.LTC_HALF_1,i.rectAreaLTC2=ht.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let C=i.hash;(C.directionalLength!==f||C.pointLength!==g||C.spotLength!==x||C.rectAreaLength!==m||C.hemiLength!==p||C.numDirectionalShadows!==_||C.numPointShadows!==y||C.numSpotShadows!==v||C.numSpotMaps!==E||C.numLightProbes!==T)&&(i.directional.length=f,i.spot.length=x,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=_,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=v+E-M,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=M,i.numLightProbes=T,C.directionalLength=f,C.pointLength=g,C.spotLength=x,C.rectAreaLength=m,C.hemiLength=p,C.numDirectionalShadows=_,C.numPointShadows=y,C.numSpotShadows=v,C.numSpotMaps=E,C.numLightProbes=T,i.version=QM++)}function l(c,h){let u=0,d=0,f=0,g=0,x=0,m=h.matrixWorldInverse;for(let p=0,_=c.length;p<_;p++){let y=c[p];if(y.isDirectionalLight){let v=i.directional[u];v.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(m),u++}else if(y.isSpotLight){let v=i.spot[f];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(m),f++}else if(y.isRectAreaLight){let v=i.rectArea[g];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),o.identity(),s.copy(y.matrixWorld),s.premultiply(m),o.extractRotation(s),v.halfWidth.set(y.width*.5,0,0),v.halfHeight.set(0,y.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(y.isPointLight){let v=i.point[d];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),d++}else if(y.isHemisphereLight){let v=i.hemi[x];v.direction.setFromMatrixPosition(y.matrixWorld),v.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:i}}function H0(n){let t=new ew(n),e=[],i=[];function r(h){c.camera=h,e.length=0,i.length=0}function s(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function nw(n){let t=new WeakMap;function e(r,s=0){let o=t.get(r),a;return o===void 0?(a=new H0(n),t.set(r,[a])):s>=o.length?(a=new H0(n),o.push(a)):a=o[s],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var iw=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,rw=`uniform sampler2D shadow_pass;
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
}`;function sw(n,t,e){let i=new Vs,r=new kt,s=new kt,o=new re,a=new Bc({depthPacking:o0}),l=new Vc,c={},h=e.maxTextureSize,u={[Di]:hn,[hn]:Di,[Re]:Re},d=new Ne({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new kt},radius:{value:4}},vertexShader:iw,fragmentShader:rw}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new se;g.setAttribute("position",new ue(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Lt(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=bu;let p=this.type;this.render=function(M,T,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;let w=n.getRenderTarget(),b=n.getActiveCubeFace(),R=n.getActiveMipmapLevel(),U=n.state;U.setBlending(Ni),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let k=p!==pi&&this.type===pi,W=p===pi&&this.type!==pi;for(let D=0,F=M.length;D<F;D++){let H=M[D],P=H.shadow;if(P===void 0){console.warn("THREE.WebGLShadowMap:",H,"has no shadow.");continue}if(P.autoUpdate===!1&&P.needsUpdate===!1)continue;r.copy(P.mapSize);let X=P.getFrameExtents();if(r.multiply(X),s.copy(P.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/X.x),r.x=s.x*X.x,P.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/X.y),r.y=s.y*X.y,P.mapSize.y=s.y)),P.map===null||k===!0||W===!0){let et=this.type!==pi?{minFilter:mn,magFilter:mn}:{};P.map!==null&&P.map.dispose(),P.map=new Un(r.x,r.y,et),P.map.texture.name=H.name+".shadowMap",P.camera.updateProjectionMatrix()}n.setRenderTarget(P.map),n.clear();let $=P.getViewportCount();for(let et=0;et<$;et++){let pt=P.getViewport(et);o.set(s.x*pt.x,s.y*pt.y,s.x*pt.z,s.y*pt.w),U.viewport(o),P.updateMatrices(H,et),i=P.getFrustum(),v(T,C,P.camera,H,this.type)}P.isPointLightShadow!==!0&&this.type===pi&&_(P,C),P.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(w,b,R)};function _(M,T){let C=t.update(x);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,f.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new Un(r.x,r.y)),d.uniforms.shadow_pass.value=M.map.texture,d.uniforms.resolution.value=M.mapSize,d.uniforms.radius.value=M.radius,n.setRenderTarget(M.mapPass),n.clear(),n.renderBufferDirect(T,null,C,d,x,null),f.uniforms.shadow_pass.value=M.mapPass.texture,f.uniforms.resolution.value=M.mapSize,f.uniforms.radius.value=M.radius,n.setRenderTarget(M.map),n.clear(),n.renderBufferDirect(T,null,C,f,x,null)}function y(M,T,C,w){let b=null,R=C.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(R!==void 0)b=R;else if(b=C.isPointLight===!0?l:a,n.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){let U=b.uuid,k=T.uuid,W=c[U];W===void 0&&(W={},c[U]=W);let D=W[k];D===void 0&&(D=b.clone(),W[k]=D,T.addEventListener("dispose",E)),b=D}if(b.visible=T.visible,b.wireframe=T.wireframe,w===pi?b.side=T.shadowSide!==null?T.shadowSide:T.side:b.side=T.shadowSide!==null?T.shadowSide:u[T.side],b.alphaMap=T.alphaMap,b.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,b.map=T.map,b.clipShadows=T.clipShadows,b.clippingPlanes=T.clippingPlanes,b.clipIntersection=T.clipIntersection,b.displacementMap=T.displacementMap,b.displacementScale=T.displacementScale,b.displacementBias=T.displacementBias,b.wireframeLinewidth=T.wireframeLinewidth,b.linewidth=T.linewidth,C.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let U=n.properties.get(b);U.light=C}return b}function v(M,T,C,w,b){if(M.visible===!1)return;if(M.layers.test(T.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&b===pi)&&(!M.frustumCulled||i.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,M.matrixWorld);let k=t.update(M),W=M.material;if(Array.isArray(W)){let D=k.groups;for(let F=0,H=D.length;F<H;F++){let P=D[F],X=W[P.materialIndex];if(X&&X.visible){let $=y(M,X,w,b);M.onBeforeShadow(n,M,T,C,k,$,P),n.renderBufferDirect(C,null,k,$,M,P),M.onAfterShadow(n,M,T,C,k,$,P)}}}else if(W.visible){let D=y(M,W,w,b);M.onBeforeShadow(n,M,T,C,k,D,null),n.renderBufferDirect(C,null,k,D,M,null),M.onAfterShadow(n,M,T,C,k,D,null)}}let U=M.children;for(let k=0,W=U.length;k<W;k++)v(U[k],T,C,w,b)}function E(M){M.target.removeEventListener("dispose",E);for(let C in c){let w=c[C],b=M.target.uuid;b in w&&(w[b].dispose(),delete w[b])}}}var ow={[Qc]:tl,[el]:rl,[nl]:sl,[Dr]:il,[tl]:Qc,[rl]:el,[sl]:nl,[il]:Dr};function aw(n,t){function e(){let N=!1,ot=new re,lt=null,xt=new re(0,0,0,0);return{setMask:function(it){lt!==it&&!N&&(n.colorMask(it,it,it,it),lt=it)},setLocked:function(it){N=it},setClear:function(it,j,_t,Gt,Me){Me===!0&&(it*=Gt,j*=Gt,_t*=Gt),ot.set(it,j,_t,Gt),xt.equals(ot)===!1&&(n.clearColor(it,j,_t,Gt),xt.copy(ot))},reset:function(){N=!1,lt=null,xt.set(-1,0,0,0)}}}function i(){let N=!1,ot=!1,lt=null,xt=null,it=null;return{setReversed:function(j){if(ot!==j){let _t=t.get("EXT_clip_control");j?_t.clipControlEXT(_t.LOWER_LEFT_EXT,_t.ZERO_TO_ONE_EXT):_t.clipControlEXT(_t.LOWER_LEFT_EXT,_t.NEGATIVE_ONE_TO_ONE_EXT),ot=j;let Gt=it;it=null,this.setClear(Gt)}},getReversed:function(){return ot},setTest:function(j){j?Q(n.DEPTH_TEST):gt(n.DEPTH_TEST)},setMask:function(j){lt!==j&&!N&&(n.depthMask(j),lt=j)},setFunc:function(j){if(ot&&(j=ow[j]),xt!==j){switch(j){case Qc:n.depthFunc(n.NEVER);break;case tl:n.depthFunc(n.ALWAYS);break;case el:n.depthFunc(n.LESS);break;case Dr:n.depthFunc(n.LEQUAL);break;case nl:n.depthFunc(n.EQUAL);break;case il:n.depthFunc(n.GEQUAL);break;case rl:n.depthFunc(n.GREATER);break;case sl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}xt=j}},setLocked:function(j){N=j},setClear:function(j){it!==j&&(ot&&(j=1-j),n.clearDepth(j),it=j)},reset:function(){N=!1,lt=null,xt=null,it=null,ot=!1}}}function r(){let N=!1,ot=null,lt=null,xt=null,it=null,j=null,_t=null,Gt=null,Me=null;return{setTest:function(ae){N||(ae?Q(n.STENCIL_TEST):gt(n.STENCIL_TEST))},setMask:function(ae){ot!==ae&&!N&&(n.stencilMask(ae),ot=ae)},setFunc:function(ae,bi,si){(lt!==ae||xt!==bi||it!==si)&&(n.stencilFunc(ae,bi,si),lt=ae,xt=bi,it=si)},setOp:function(ae,bi,si){(j!==ae||_t!==bi||Gt!==si)&&(n.stencilOp(ae,bi,si),j=ae,_t=bi,Gt=si)},setLocked:function(ae){N=ae},setClear:function(ae){Me!==ae&&(n.clearStencil(ae),Me=ae)},reset:function(){N=!1,ot=null,lt=null,xt=null,it=null,j=null,_t=null,Gt=null,Me=null}}}let s=new e,o=new i,a=new r,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,f=[],g=null,x=!1,m=null,p=null,_=null,y=null,v=null,E=null,M=null,T=new bt(0,0,0),C=0,w=!1,b=null,R=null,U=null,k=null,W=null,D=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,H=0,P=n.getParameter(n.VERSION);P.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(P)[1]),F=H>=1):P.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(P)[1]),F=H>=2);let X=null,$={},et=n.getParameter(n.SCISSOR_BOX),pt=n.getParameter(n.VIEWPORT),Rt=new re().fromArray(et),qt=new re().fromArray(pt);function It(N,ot,lt,xt){let it=new Uint8Array(4),j=n.createTexture();n.bindTexture(N,j),n.texParameteri(N,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(N,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let _t=0;_t<lt;_t++)N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY?n.texImage3D(ot,0,n.RGBA,1,1,xt,0,n.RGBA,n.UNSIGNED_BYTE,it):n.texImage2D(ot+_t,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,it);return j}let Z={};Z[n.TEXTURE_2D]=It(n.TEXTURE_2D,n.TEXTURE_2D,1),Z[n.TEXTURE_CUBE_MAP]=It(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z[n.TEXTURE_2D_ARRAY]=It(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Z[n.TEXTURE_3D]=It(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Q(n.DEPTH_TEST),o.setFunc(Dr),Ot(!1),vt(wu),Q(n.CULL_FACE),Te(Ni);function Q(N){h[N]!==!0&&(n.enable(N),h[N]=!0)}function gt(N){h[N]!==!1&&(n.disable(N),h[N]=!1)}function zt(N,ot){return u[N]!==ot?(n.bindFramebuffer(N,ot),u[N]=ot,N===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=ot),N===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=ot),!0):!1}function At(N,ot){let lt=f,xt=!1;if(N){lt=d.get(ot),lt===void 0&&(lt=[],d.set(ot,lt));let it=N.textures;if(lt.length!==it.length||lt[0]!==n.COLOR_ATTACHMENT0){for(let j=0,_t=it.length;j<_t;j++)lt[j]=n.COLOR_ATTACHMENT0+j;lt.length=it.length,xt=!0}}else lt[0]!==n.BACK&&(lt[0]=n.BACK,xt=!0);xt&&n.drawBuffers(lt)}function Qt(N){return g!==N?(n.useProgram(N),g=N,!0):!1}let Ke={[er]:n.FUNC_ADD,[Dp]:n.FUNC_SUBTRACT,[Lp]:n.FUNC_REVERSE_SUBTRACT};Ke[Up]=n.MIN,Ke[zp]=n.MAX;let L={[Np]:n.ZERO,[Fp]:n.ONE,[kp]:n.SRC_COLOR,[Cc]:n.SRC_ALPHA,[Wp]:n.SRC_ALPHA_SATURATE,[Gp]:n.DST_COLOR,[Bp]:n.DST_ALPHA,[Op]:n.ONE_MINUS_SRC_COLOR,[Rc]:n.ONE_MINUS_SRC_ALPHA,[Hp]:n.ONE_MINUS_DST_COLOR,[Vp]:n.ONE_MINUS_DST_ALPHA,[Xp]:n.CONSTANT_COLOR,[qp]:n.ONE_MINUS_CONSTANT_COLOR,[Yp]:n.CONSTANT_ALPHA,[Zp]:n.ONE_MINUS_CONSTANT_ALPHA};function Te(N,ot,lt,xt,it,j,_t,Gt,Me,ae){if(N===Ni){x===!0&&(gt(n.BLEND),x=!1);return}if(x===!1&&(Q(n.BLEND),x=!0),N!==Pp){if(N!==m||ae!==w){if((p!==er||v!==er)&&(n.blendEquation(n.FUNC_ADD),p=er,v=er),ae)switch(N){case Pr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case or:n.blendFunc(n.ONE,n.ONE);break;case Su:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Tu:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case Pr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case or:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Su:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Tu:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}_=null,y=null,E=null,M=null,T.set(0,0,0),C=0,m=N,w=ae}return}it=it||ot,j=j||lt,_t=_t||xt,(ot!==p||it!==v)&&(n.blendEquationSeparate(Ke[ot],Ke[it]),p=ot,v=it),(lt!==_||xt!==y||j!==E||_t!==M)&&(n.blendFuncSeparate(L[lt],L[xt],L[j],L[_t]),_=lt,y=xt,E=j,M=_t),(Gt.equals(T)===!1||Me!==C)&&(n.blendColor(Gt.r,Gt.g,Gt.b,Me),T.copy(Gt),C=Me),m=N,w=!1}function Ht(N,ot){N.side===Re?gt(n.CULL_FACE):Q(n.CULL_FACE);let lt=N.side===hn;ot&&(lt=!lt),Ot(lt),N.blending===Pr&&N.transparent===!1?Te(Ni):Te(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),s.setMask(N.colorWrite);let xt=N.stencilWrite;a.setTest(xt),xt&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Mt(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?Q(n.SAMPLE_ALPHA_TO_COVERAGE):gt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ot(N){b!==N&&(N?n.frontFace(n.CW):n.frontFace(n.CCW),b=N)}function vt(N){N!==Cp?(Q(n.CULL_FACE),N!==R&&(N===wu?n.cullFace(n.BACK):N===Rp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):gt(n.CULL_FACE),R=N}function Ee(N){N!==U&&(F&&n.lineWidth(N),U=N)}function Mt(N,ot,lt){N?(Q(n.POLYGON_OFFSET_FILL),(k!==ot||W!==lt)&&(n.polygonOffset(ot,lt),k=ot,W=lt)):gt(n.POLYGON_OFFSET_FILL)}function Yt(N){N?Q(n.SCISSOR_TEST):gt(n.SCISSOR_TEST)}function Be(N){N===void 0&&(N=n.TEXTURE0+D-1),X!==N&&(n.activeTexture(N),X=N)}function De(N,ot,lt){lt===void 0&&(X===null?lt=n.TEXTURE0+D-1:lt=X);let xt=$[lt];xt===void 0&&(xt={type:void 0,texture:void 0},$[lt]=xt),(xt.type!==N||xt.texture!==ot)&&(X!==lt&&(n.activeTexture(lt),X=lt),n.bindTexture(N,ot||Z[N]),xt.type=N,xt.texture=ot)}function I(){let N=$[X];N!==void 0&&N.type!==void 0&&(n.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function S(){try{n.compressedTexImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function G(){try{n.compressedTexImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function K(){try{n.texSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function nt(){try{n.texSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function J(){try{n.compressedTexSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Et(){try{n.compressedTexSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ct(){try{n.texStorage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function wt(){try{n.texStorage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function St(){try{n.texImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function st(){try{n.texImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function dt(N){Rt.equals(N)===!1&&(n.scissor(N.x,N.y,N.z,N.w),Rt.copy(N))}function Nt(N){qt.equals(N)===!1&&(n.viewport(N.x,N.y,N.z,N.w),qt.copy(N))}function Tt(N,ot){let lt=c.get(ot);lt===void 0&&(lt=new WeakMap,c.set(ot,lt));let xt=lt.get(N);xt===void 0&&(xt=n.getUniformBlockIndex(ot,N.name),lt.set(N,xt))}function ut(N,ot){let xt=c.get(ot).get(N);l.get(ot)!==xt&&(n.uniformBlockBinding(ot,xt,N.__bindingPointIndex),l.set(ot,xt))}function Xt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},X=null,$={},u={},d=new WeakMap,f=[],g=null,x=!1,m=null,p=null,_=null,y=null,v=null,E=null,M=null,T=new bt(0,0,0),C=0,w=!1,b=null,R=null,U=null,k=null,W=null,Rt.set(0,0,n.canvas.width,n.canvas.height),qt.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:Q,disable:gt,bindFramebuffer:zt,drawBuffers:At,useProgram:Qt,setBlending:Te,setMaterial:Ht,setFlipSided:Ot,setCullFace:vt,setLineWidth:Ee,setPolygonOffset:Mt,setScissorTest:Yt,activeTexture:Be,bindTexture:De,unbindTexture:I,compressedTexImage2D:S,compressedTexImage3D:G,texImage2D:St,texImage3D:st,updateUBOMapping:Tt,uniformBlockBinding:ut,texStorage2D:ct,texStorage3D:wt,texSubImage2D:K,texSubImage3D:nt,compressedTexSubImage2D:J,compressedTexSubImage3D:Et,scissor:dt,viewport:Nt,reset:Xt}}function cw(n,t,e,i,r,s,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new kt,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,S){return f?new OffscreenCanvas(I,S):No("canvas")}function x(I,S,G){let K=1,nt=De(I);if((nt.width>G||nt.height>G)&&(K=G/Math.max(nt.width,nt.height)),K<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let J=Math.floor(K*nt.width),Et=Math.floor(K*nt.height);u===void 0&&(u=g(J,Et));let ct=S?g(J,Et):u;return ct.width=J,ct.height=Et,ct.getContext("2d").drawImage(I,0,0,J,Et),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+J+"x"+Et+")."),ct}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),I;return I}function m(I){return I.generateMipmaps}function p(I){n.generateMipmap(I)}function _(I){return I.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?n.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(I,S,G,K,nt=!1){if(I!==null){if(n[I]!==void 0)return n[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let J=S;if(S===n.RED&&(G===n.FLOAT&&(J=n.R32F),G===n.HALF_FLOAT&&(J=n.R16F),G===n.UNSIGNED_BYTE&&(J=n.R8)),S===n.RED_INTEGER&&(G===n.UNSIGNED_BYTE&&(J=n.R8UI),G===n.UNSIGNED_SHORT&&(J=n.R16UI),G===n.UNSIGNED_INT&&(J=n.R32UI),G===n.BYTE&&(J=n.R8I),G===n.SHORT&&(J=n.R16I),G===n.INT&&(J=n.R32I)),S===n.RG&&(G===n.FLOAT&&(J=n.RG32F),G===n.HALF_FLOAT&&(J=n.RG16F),G===n.UNSIGNED_BYTE&&(J=n.RG8)),S===n.RG_INTEGER&&(G===n.UNSIGNED_BYTE&&(J=n.RG8UI),G===n.UNSIGNED_SHORT&&(J=n.RG16UI),G===n.UNSIGNED_INT&&(J=n.RG32UI),G===n.BYTE&&(J=n.RG8I),G===n.SHORT&&(J=n.RG16I),G===n.INT&&(J=n.RG32I)),S===n.RGB_INTEGER&&(G===n.UNSIGNED_BYTE&&(J=n.RGB8UI),G===n.UNSIGNED_SHORT&&(J=n.RGB16UI),G===n.UNSIGNED_INT&&(J=n.RGB32UI),G===n.BYTE&&(J=n.RGB8I),G===n.SHORT&&(J=n.RGB16I),G===n.INT&&(J=n.RGB32I)),S===n.RGBA_INTEGER&&(G===n.UNSIGNED_BYTE&&(J=n.RGBA8UI),G===n.UNSIGNED_SHORT&&(J=n.RGBA16UI),G===n.UNSIGNED_INT&&(J=n.RGBA32UI),G===n.BYTE&&(J=n.RGBA8I),G===n.SHORT&&(J=n.RGBA16I),G===n.INT&&(J=n.RGBA32I)),S===n.RGB&&(G===n.UNSIGNED_INT_5_9_9_9_REV&&(J=n.RGB9_E5),G===n.UNSIGNED_INT_10F_11F_11F_REV&&(J=n.R11F_G11F_B10F)),S===n.RGBA){let Et=nt?Uo:te.getTransfer(K);G===n.FLOAT&&(J=n.RGBA32F),G===n.HALF_FLOAT&&(J=n.RGBA16F),G===n.UNSIGNED_BYTE&&(J=Et===he?n.SRGB8_ALPHA8:n.RGBA8),G===n.UNSIGNED_SHORT_4_4_4_4&&(J=n.RGBA4),G===n.UNSIGNED_SHORT_5_5_5_1&&(J=n.RGB5_A1)}return(J===n.R16F||J===n.R32F||J===n.RG16F||J===n.RG32F||J===n.RGBA16F||J===n.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function v(I,S){let G;return I?S===null||S===cr||S===Ys?G=n.DEPTH24_STENCIL8:S===Zn?G=n.DEPTH32F_STENCIL8:S===Xs&&(G=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===cr||S===Ys?G=n.DEPTH_COMPONENT24:S===Zn?G=n.DEPTH_COMPONENT32F:S===Xs&&(G=n.DEPTH_COMPONENT16),G}function E(I,S){return m(I)===!0||I.isFramebufferTexture&&I.minFilter!==mn&&I.minFilter!==Xe?Math.log2(Math.max(S.width,S.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?S.mipmaps.length:1}function M(I){let S=I.target;S.removeEventListener("dispose",M),C(S),S.isVideoTexture&&h.delete(S)}function T(I){let S=I.target;S.removeEventListener("dispose",T),b(S)}function C(I){let S=i.get(I);if(S.__webglInit===void 0)return;let G=I.source,K=d.get(G);if(K){let nt=K[S.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&w(I),Object.keys(K).length===0&&d.delete(G)}i.remove(I)}function w(I){let S=i.get(I);n.deleteTexture(S.__webglTexture);let G=I.source,K=d.get(G);delete K[S.__cacheKey],o.memory.textures--}function b(I){let S=i.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),i.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(S.__webglFramebuffer[K]))for(let nt=0;nt<S.__webglFramebuffer[K].length;nt++)n.deleteFramebuffer(S.__webglFramebuffer[K][nt]);else n.deleteFramebuffer(S.__webglFramebuffer[K]);S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer[K])}else{if(Array.isArray(S.__webglFramebuffer))for(let K=0;K<S.__webglFramebuffer.length;K++)n.deleteFramebuffer(S.__webglFramebuffer[K]);else n.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&n.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let K=0;K<S.__webglColorRenderbuffer.length;K++)S.__webglColorRenderbuffer[K]&&n.deleteRenderbuffer(S.__webglColorRenderbuffer[K]);S.__webglDepthRenderbuffer&&n.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let G=I.textures;for(let K=0,nt=G.length;K<nt;K++){let J=i.get(G[K]);J.__webglTexture&&(n.deleteTexture(J.__webglTexture),o.memory.textures--),i.remove(G[K])}i.remove(I)}let R=0;function U(){R=0}function k(){let I=R;return I>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+r.maxTextures),R+=1,I}function W(I){let S=[];return S.push(I.wrapS),S.push(I.wrapT),S.push(I.wrapR||0),S.push(I.magFilter),S.push(I.minFilter),S.push(I.anisotropy),S.push(I.internalFormat),S.push(I.format),S.push(I.type),S.push(I.generateMipmaps),S.push(I.premultiplyAlpha),S.push(I.flipY),S.push(I.unpackAlignment),S.push(I.colorSpace),S.join()}function D(I,S){let G=i.get(I);if(I.isVideoTexture&&Yt(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&G.__version!==I.version){let K=I.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(G,I,S);return}}else I.isExternalTexture&&(G.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,G.__webglTexture,n.TEXTURE0+S)}function F(I,S){let G=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&G.__version!==I.version){Z(G,I,S);return}e.bindTexture(n.TEXTURE_2D_ARRAY,G.__webglTexture,n.TEXTURE0+S)}function H(I,S){let G=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&G.__version!==I.version){Z(G,I,S);return}e.bindTexture(n.TEXTURE_3D,G.__webglTexture,n.TEXTURE0+S)}function P(I,S){let G=i.get(I);if(I.version>0&&G.__version!==I.version){Q(G,I,S);return}e.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture,n.TEXTURE0+S)}let X={[zs]:n.REPEAT,[Qi]:n.CLAMP_TO_EDGE,[Ic]:n.MIRRORED_REPEAT},$={[mn]:n.NEAREST,[r0]:n.NEAREST_MIPMAP_NEAREST,[ia]:n.NEAREST_MIPMAP_LINEAR,[Xe]:n.LINEAR,[cl]:n.LINEAR_MIPMAP_NEAREST,[ar]:n.LINEAR_MIPMAP_LINEAR},et={[c0]:n.NEVER,[p0]:n.ALWAYS,[l0]:n.LESS,[Nu]:n.LEQUAL,[h0]:n.EQUAL,[d0]:n.GEQUAL,[u0]:n.GREATER,[f0]:n.NOTEQUAL};function pt(I,S){if(S.type===Zn&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===Xe||S.magFilter===cl||S.magFilter===ia||S.magFilter===ar||S.minFilter===Xe||S.minFilter===cl||S.minFilter===ia||S.minFilter===ar)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(I,n.TEXTURE_WRAP_S,X[S.wrapS]),n.texParameteri(I,n.TEXTURE_WRAP_T,X[S.wrapT]),(I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY)&&n.texParameteri(I,n.TEXTURE_WRAP_R,X[S.wrapR]),n.texParameteri(I,n.TEXTURE_MAG_FILTER,$[S.magFilter]),n.texParameteri(I,n.TEXTURE_MIN_FILTER,$[S.minFilter]),S.compareFunction&&(n.texParameteri(I,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(I,n.TEXTURE_COMPARE_FUNC,et[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===mn||S.minFilter!==ia&&S.minFilter!==ar||S.type===Zn&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){let G=t.get("EXT_texture_filter_anisotropic");n.texParameterf(I,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,r.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function Rt(I,S){let G=!1;I.__webglInit===void 0&&(I.__webglInit=!0,S.addEventListener("dispose",M));let K=S.source,nt=d.get(K);nt===void 0&&(nt={},d.set(K,nt));let J=W(S);if(J!==I.__cacheKey){nt[J]===void 0&&(nt[J]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,G=!0),nt[J].usedTimes++;let Et=nt[I.__cacheKey];Et!==void 0&&(nt[I.__cacheKey].usedTimes--,Et.usedTimes===0&&w(S)),I.__cacheKey=J,I.__webglTexture=nt[J].texture}return G}function qt(I,S,G){return Math.floor(Math.floor(I/G)/S)}function It(I,S,G,K){let J=I.updateRanges;if(J.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,S.width,S.height,G,K,S.data);else{J.sort((st,dt)=>st.start-dt.start);let Et=0;for(let st=1;st<J.length;st++){let dt=J[Et],Nt=J[st],Tt=dt.start+dt.count,ut=qt(Nt.start,S.width,4),Xt=qt(dt.start,S.width,4);Nt.start<=Tt+1&&ut===Xt&&qt(Nt.start+Nt.count-1,S.width,4)===ut?dt.count=Math.max(dt.count,Nt.start+Nt.count-dt.start):(++Et,J[Et]=Nt)}J.length=Et+1;let ct=n.getParameter(n.UNPACK_ROW_LENGTH),wt=n.getParameter(n.UNPACK_SKIP_PIXELS),St=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,S.width);for(let st=0,dt=J.length;st<dt;st++){let Nt=J[st],Tt=Math.floor(Nt.start/4),ut=Math.ceil(Nt.count/4),Xt=Tt%S.width,N=Math.floor(Tt/S.width),ot=ut,lt=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Xt),n.pixelStorei(n.UNPACK_SKIP_ROWS,N),e.texSubImage2D(n.TEXTURE_2D,0,Xt,N,ot,lt,G,K,S.data)}I.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,ct),n.pixelStorei(n.UNPACK_SKIP_PIXELS,wt),n.pixelStorei(n.UNPACK_SKIP_ROWS,St)}}function Z(I,S,G){let K=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(K=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&(K=n.TEXTURE_3D);let nt=Rt(I,S),J=S.source;e.bindTexture(K,I.__webglTexture,n.TEXTURE0+G);let Et=i.get(J);if(J.version!==Et.__version||nt===!0){e.activeTexture(n.TEXTURE0+G);let ct=te.getPrimaries(te.workingColorSpace),wt=S.colorSpace===$n?null:te.getPrimaries(S.colorSpace),St=S.colorSpace===$n||ct===wt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,St);let st=x(S.image,!1,r.maxTextureSize);st=Be(S,st);let dt=s.convert(S.format,S.colorSpace),Nt=s.convert(S.type),Tt=y(S.internalFormat,dt,Nt,S.colorSpace,S.isVideoTexture);pt(K,S);let ut,Xt=S.mipmaps,N=S.isVideoTexture!==!0,ot=Et.__version===void 0||nt===!0,lt=J.dataReady,xt=E(S,st);if(S.isDepthTexture)Tt=v(S.format===Zs,S.type),ot&&(N?e.texStorage2D(n.TEXTURE_2D,1,Tt,st.width,st.height):e.texImage2D(n.TEXTURE_2D,0,Tt,st.width,st.height,0,dt,Nt,null));else if(S.isDataTexture)if(Xt.length>0){N&&ot&&e.texStorage2D(n.TEXTURE_2D,xt,Tt,Xt[0].width,Xt[0].height);for(let it=0,j=Xt.length;it<j;it++)ut=Xt[it],N?lt&&e.texSubImage2D(n.TEXTURE_2D,it,0,0,ut.width,ut.height,dt,Nt,ut.data):e.texImage2D(n.TEXTURE_2D,it,Tt,ut.width,ut.height,0,dt,Nt,ut.data);S.generateMipmaps=!1}else N?(ot&&e.texStorage2D(n.TEXTURE_2D,xt,Tt,st.width,st.height),lt&&It(S,st,dt,Nt)):e.texImage2D(n.TEXTURE_2D,0,Tt,st.width,st.height,0,dt,Nt,st.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){N&&ot&&e.texStorage3D(n.TEXTURE_2D_ARRAY,xt,Tt,Xt[0].width,Xt[0].height,st.depth);for(let it=0,j=Xt.length;it<j;it++)if(ut=Xt[it],S.format!==Nn)if(dt!==null)if(N){if(lt)if(S.layerUpdates.size>0){let _t=Gu(ut.width,ut.height,S.format,S.type);for(let Gt of S.layerUpdates){let Me=ut.data.subarray(Gt*_t/ut.data.BYTES_PER_ELEMENT,(Gt+1)*_t/ut.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,it,0,0,Gt,ut.width,ut.height,1,dt,Me)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,it,0,0,0,ut.width,ut.height,st.depth,dt,ut.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,it,Tt,ut.width,ut.height,st.depth,0,ut.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else N?lt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,it,0,0,0,ut.width,ut.height,st.depth,dt,Nt,ut.data):e.texImage3D(n.TEXTURE_2D_ARRAY,it,Tt,ut.width,ut.height,st.depth,0,dt,Nt,ut.data)}else{N&&ot&&e.texStorage2D(n.TEXTURE_2D,xt,Tt,Xt[0].width,Xt[0].height);for(let it=0,j=Xt.length;it<j;it++)ut=Xt[it],S.format!==Nn?dt!==null?N?lt&&e.compressedTexSubImage2D(n.TEXTURE_2D,it,0,0,ut.width,ut.height,dt,ut.data):e.compressedTexImage2D(n.TEXTURE_2D,it,Tt,ut.width,ut.height,0,ut.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):N?lt&&e.texSubImage2D(n.TEXTURE_2D,it,0,0,ut.width,ut.height,dt,Nt,ut.data):e.texImage2D(n.TEXTURE_2D,it,Tt,ut.width,ut.height,0,dt,Nt,ut.data)}else if(S.isDataArrayTexture)if(N){if(ot&&e.texStorage3D(n.TEXTURE_2D_ARRAY,xt,Tt,st.width,st.height,st.depth),lt)if(S.layerUpdates.size>0){let it=Gu(st.width,st.height,S.format,S.type);for(let j of S.layerUpdates){let _t=st.data.subarray(j*it/st.data.BYTES_PER_ELEMENT,(j+1)*it/st.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,j,st.width,st.height,1,dt,Nt,_t)}S.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,st.width,st.height,st.depth,dt,Nt,st.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Tt,st.width,st.height,st.depth,0,dt,Nt,st.data);else if(S.isData3DTexture)N?(ot&&e.texStorage3D(n.TEXTURE_3D,xt,Tt,st.width,st.height,st.depth),lt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,st.width,st.height,st.depth,dt,Nt,st.data)):e.texImage3D(n.TEXTURE_3D,0,Tt,st.width,st.height,st.depth,0,dt,Nt,st.data);else if(S.isFramebufferTexture){if(ot)if(N)e.texStorage2D(n.TEXTURE_2D,xt,Tt,st.width,st.height);else{let it=st.width,j=st.height;for(let _t=0;_t<xt;_t++)e.texImage2D(n.TEXTURE_2D,_t,Tt,it,j,0,dt,Nt,null),it>>=1,j>>=1}}else if(Xt.length>0){if(N&&ot){let it=De(Xt[0]);e.texStorage2D(n.TEXTURE_2D,xt,Tt,it.width,it.height)}for(let it=0,j=Xt.length;it<j;it++)ut=Xt[it],N?lt&&e.texSubImage2D(n.TEXTURE_2D,it,0,0,dt,Nt,ut):e.texImage2D(n.TEXTURE_2D,it,Tt,dt,Nt,ut);S.generateMipmaps=!1}else if(N){if(ot){let it=De(st);e.texStorage2D(n.TEXTURE_2D,xt,Tt,it.width,it.height)}lt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,dt,Nt,st)}else e.texImage2D(n.TEXTURE_2D,0,Tt,dt,Nt,st);m(S)&&p(K),Et.__version=J.version,S.onUpdate&&S.onUpdate(S)}I.__version=S.version}function Q(I,S,G){if(S.image.length!==6)return;let K=Rt(I,S),nt=S.source;e.bindTexture(n.TEXTURE_CUBE_MAP,I.__webglTexture,n.TEXTURE0+G);let J=i.get(nt);if(nt.version!==J.__version||K===!0){e.activeTexture(n.TEXTURE0+G);let Et=te.getPrimaries(te.workingColorSpace),ct=S.colorSpace===$n?null:te.getPrimaries(S.colorSpace),wt=S.colorSpace===$n||Et===ct?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,wt);let St=S.isCompressedTexture||S.image[0].isCompressedTexture,st=S.image[0]&&S.image[0].isDataTexture,dt=[];for(let j=0;j<6;j++)!St&&!st?dt[j]=x(S.image[j],!0,r.maxCubemapSize):dt[j]=st?S.image[j].image:S.image[j],dt[j]=Be(S,dt[j]);let Nt=dt[0],Tt=s.convert(S.format,S.colorSpace),ut=s.convert(S.type),Xt=y(S.internalFormat,Tt,ut,S.colorSpace),N=S.isVideoTexture!==!0,ot=J.__version===void 0||K===!0,lt=nt.dataReady,xt=E(S,Nt);pt(n.TEXTURE_CUBE_MAP,S);let it;if(St){N&&ot&&e.texStorage2D(n.TEXTURE_CUBE_MAP,xt,Xt,Nt.width,Nt.height);for(let j=0;j<6;j++){it=dt[j].mipmaps;for(let _t=0;_t<it.length;_t++){let Gt=it[_t];S.format!==Nn?Tt!==null?N?lt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,_t,0,0,Gt.width,Gt.height,Tt,Gt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,_t,Xt,Gt.width,Gt.height,0,Gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):N?lt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,_t,0,0,Gt.width,Gt.height,Tt,ut,Gt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,_t,Xt,Gt.width,Gt.height,0,Tt,ut,Gt.data)}}}else{if(it=S.mipmaps,N&&ot){it.length>0&&xt++;let j=De(dt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,xt,Xt,j.width,j.height)}for(let j=0;j<6;j++)if(st){N?lt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,dt[j].width,dt[j].height,Tt,ut,dt[j].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Xt,dt[j].width,dt[j].height,0,Tt,ut,dt[j].data);for(let _t=0;_t<it.length;_t++){let Me=it[_t].image[j].image;N?lt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,_t+1,0,0,Me.width,Me.height,Tt,ut,Me.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,_t+1,Xt,Me.width,Me.height,0,Tt,ut,Me.data)}}else{N?lt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,Tt,ut,dt[j]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Xt,Tt,ut,dt[j]);for(let _t=0;_t<it.length;_t++){let Gt=it[_t];N?lt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,_t+1,0,0,Tt,ut,Gt.image[j]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,_t+1,Xt,Tt,ut,Gt.image[j])}}}m(S)&&p(n.TEXTURE_CUBE_MAP),J.__version=nt.version,S.onUpdate&&S.onUpdate(S)}I.__version=S.version}function gt(I,S,G,K,nt,J){let Et=s.convert(G.format,G.colorSpace),ct=s.convert(G.type),wt=y(G.internalFormat,Et,ct,G.colorSpace),St=i.get(S),st=i.get(G);if(st.__renderTarget=S,!St.__hasExternalTextures){let dt=Math.max(1,S.width>>J),Nt=Math.max(1,S.height>>J);nt===n.TEXTURE_3D||nt===n.TEXTURE_2D_ARRAY?e.texImage3D(nt,J,wt,dt,Nt,S.depth,0,Et,ct,null):e.texImage2D(nt,J,wt,dt,Nt,0,Et,ct,null)}e.bindFramebuffer(n.FRAMEBUFFER,I),Mt(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,K,nt,st.__webglTexture,0,Ee(S)):(nt===n.TEXTURE_2D||nt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,K,nt,st.__webglTexture,J),e.bindFramebuffer(n.FRAMEBUFFER,null)}function zt(I,S,G){if(n.bindRenderbuffer(n.RENDERBUFFER,I),S.depthBuffer){let K=S.depthTexture,nt=K&&K.isDepthTexture?K.type:null,J=v(S.stencilBuffer,nt),Et=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ct=Ee(S);Mt(S)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ct,J,S.width,S.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,ct,J,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,J,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Et,n.RENDERBUFFER,I)}else{let K=S.textures;for(let nt=0;nt<K.length;nt++){let J=K[nt],Et=s.convert(J.format,J.colorSpace),ct=s.convert(J.type),wt=y(J.internalFormat,Et,ct,J.colorSpace),St=Ee(S);G&&Mt(S)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,St,wt,S.width,S.height):Mt(S)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,St,wt,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,wt,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function At(I,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,I),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let K=i.get(S.depthTexture);K.__renderTarget=S,(!K.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),D(S.depthTexture,0);let nt=K.__webglTexture,J=Ee(S);if(S.depthTexture.format===Ns)Mt(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,nt,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,nt,0);else if(S.depthTexture.format===Zs)Mt(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,nt,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,nt,0);else throw new Error("Unknown depthTexture format")}function Qt(I){let S=i.get(I),G=I.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==I.depthTexture){let K=I.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),K){let nt=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,K.removeEventListener("dispose",nt)};K.addEventListener("dispose",nt),S.__depthDisposeCallback=nt}S.__boundDepthTexture=K}if(I.depthTexture&&!S.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");let K=I.texture.mipmaps;K&&K.length>0?At(S.__webglFramebuffer[0],I):At(S.__webglFramebuffer,I)}else if(G){S.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[K]),S.__webglDepthbuffer[K]===void 0)S.__webglDepthbuffer[K]=n.createRenderbuffer(),zt(S.__webglDepthbuffer[K],I,!1);else{let nt=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,J=S.__webglDepthbuffer[K];n.bindRenderbuffer(n.RENDERBUFFER,J),n.framebufferRenderbuffer(n.FRAMEBUFFER,nt,n.RENDERBUFFER,J)}}else{let K=I.texture.mipmaps;if(K&&K.length>0?e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=n.createRenderbuffer(),zt(S.__webglDepthbuffer,I,!1);else{let nt=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,J=S.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,J),n.framebufferRenderbuffer(n.FRAMEBUFFER,nt,n.RENDERBUFFER,J)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Ke(I,S,G){let K=i.get(I);S!==void 0&&gt(K.__webglFramebuffer,I,I.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),G!==void 0&&Qt(I)}function L(I){let S=I.texture,G=i.get(I),K=i.get(S);I.addEventListener("dispose",T);let nt=I.textures,J=I.isWebGLCubeRenderTarget===!0,Et=nt.length>1;if(Et||(K.__webglTexture===void 0&&(K.__webglTexture=n.createTexture()),K.__version=S.version,o.memory.textures++),J){G.__webglFramebuffer=[];for(let ct=0;ct<6;ct++)if(S.mipmaps&&S.mipmaps.length>0){G.__webglFramebuffer[ct]=[];for(let wt=0;wt<S.mipmaps.length;wt++)G.__webglFramebuffer[ct][wt]=n.createFramebuffer()}else G.__webglFramebuffer[ct]=n.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){G.__webglFramebuffer=[];for(let ct=0;ct<S.mipmaps.length;ct++)G.__webglFramebuffer[ct]=n.createFramebuffer()}else G.__webglFramebuffer=n.createFramebuffer();if(Et)for(let ct=0,wt=nt.length;ct<wt;ct++){let St=i.get(nt[ct]);St.__webglTexture===void 0&&(St.__webglTexture=n.createTexture(),o.memory.textures++)}if(I.samples>0&&Mt(I)===!1){G.__webglMultisampledFramebuffer=n.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let ct=0;ct<nt.length;ct++){let wt=nt[ct];G.__webglColorRenderbuffer[ct]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,G.__webglColorRenderbuffer[ct]);let St=s.convert(wt.format,wt.colorSpace),st=s.convert(wt.type),dt=y(wt.internalFormat,St,st,wt.colorSpace,I.isXRRenderTarget===!0),Nt=Ee(I);n.renderbufferStorageMultisample(n.RENDERBUFFER,Nt,dt,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ct,n.RENDERBUFFER,G.__webglColorRenderbuffer[ct])}n.bindRenderbuffer(n.RENDERBUFFER,null),I.depthBuffer&&(G.__webglDepthRenderbuffer=n.createRenderbuffer(),zt(G.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(J){e.bindTexture(n.TEXTURE_CUBE_MAP,K.__webglTexture),pt(n.TEXTURE_CUBE_MAP,S);for(let ct=0;ct<6;ct++)if(S.mipmaps&&S.mipmaps.length>0)for(let wt=0;wt<S.mipmaps.length;wt++)gt(G.__webglFramebuffer[ct][wt],I,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,wt);else gt(G.__webglFramebuffer[ct],I,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0);m(S)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Et){for(let ct=0,wt=nt.length;ct<wt;ct++){let St=nt[ct],st=i.get(St),dt=n.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(dt=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(dt,st.__webglTexture),pt(dt,St),gt(G.__webglFramebuffer,I,St,n.COLOR_ATTACHMENT0+ct,dt,0),m(St)&&p(dt)}e.unbindTexture()}else{let ct=n.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ct=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(ct,K.__webglTexture),pt(ct,S),S.mipmaps&&S.mipmaps.length>0)for(let wt=0;wt<S.mipmaps.length;wt++)gt(G.__webglFramebuffer[wt],I,S,n.COLOR_ATTACHMENT0,ct,wt);else gt(G.__webglFramebuffer,I,S,n.COLOR_ATTACHMENT0,ct,0);m(S)&&p(ct),e.unbindTexture()}I.depthBuffer&&Qt(I)}function Te(I){let S=I.textures;for(let G=0,K=S.length;G<K;G++){let nt=S[G];if(m(nt)){let J=_(I),Et=i.get(nt).__webglTexture;e.bindTexture(J,Et),p(J),e.unbindTexture()}}}let Ht=[],Ot=[];function vt(I){if(I.samples>0){if(Mt(I)===!1){let S=I.textures,G=I.width,K=I.height,nt=n.COLOR_BUFFER_BIT,J=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Et=i.get(I),ct=S.length>1;if(ct)for(let St=0;St<S.length;St++)e.bindFramebuffer(n.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+St,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Et.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+St,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Et.__webglMultisampledFramebuffer);let wt=I.texture.mipmaps;wt&&wt.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Et.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Et.__webglFramebuffer);for(let St=0;St<S.length;St++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(nt|=n.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(nt|=n.STENCIL_BUFFER_BIT)),ct){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Et.__webglColorRenderbuffer[St]);let st=i.get(S[St]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,st,0)}n.blitFramebuffer(0,0,G,K,0,0,G,K,nt,n.NEAREST),l===!0&&(Ht.length=0,Ot.length=0,Ht.push(n.COLOR_ATTACHMENT0+St),I.depthBuffer&&I.resolveDepthBuffer===!1&&(Ht.push(J),Ot.push(J),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Ot)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ht))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ct)for(let St=0;St<S.length;St++){e.bindFramebuffer(n.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+St,n.RENDERBUFFER,Et.__webglColorRenderbuffer[St]);let st=i.get(S[St]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Et.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+St,n.TEXTURE_2D,st,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Et.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&l){let S=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[S])}}}function Ee(I){return Math.min(r.maxSamples,I.samples)}function Mt(I){let S=i.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Yt(I){let S=o.render.frame;h.get(I)!==S&&(h.set(I,S),I.update())}function Be(I,S){let G=I.colorSpace,K=I.format,nt=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||G!==Lr&&G!==$n&&(te.getTransfer(G)===he?(K!==Nn||nt!==Yn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),S}function De(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=k,this.resetTextureUnits=U,this.setTexture2D=D,this.setTexture2DArray=F,this.setTexture3D=H,this.setTextureCube=P,this.rebindTextures=Ke,this.setupRenderTarget=L,this.updateRenderTargetMipmap=Te,this.updateMultisampleRenderTarget=vt,this.setupDepthRenderbuffer=Qt,this.setupFrameBufferTexture=gt,this.useMultisampledRTT=Mt}function lw(n,t){function e(i,r=$n){let s,o=te.getTransfer(r);if(i===Yn)return n.UNSIGNED_BYTE;if(i===hl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===ul)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Iu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Pu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Cu)return n.BYTE;if(i===Ru)return n.SHORT;if(i===Xs)return n.UNSIGNED_SHORT;if(i===ll)return n.INT;if(i===cr)return n.UNSIGNED_INT;if(i===Zn)return n.FLOAT;if(i===qs)return n.HALF_FLOAT;if(i===Du)return n.ALPHA;if(i===Lu)return n.RGB;if(i===Nn)return n.RGBA;if(i===Ns)return n.DEPTH_COMPONENT;if(i===Zs)return n.DEPTH_STENCIL;if(i===fl)return n.RED;if(i===dl)return n.RED_INTEGER;if(i===Uu)return n.RG;if(i===pl)return n.RG_INTEGER;if(i===ml)return n.RGBA_INTEGER;if(i===sa||i===oa||i===aa||i===ca)if(o===he)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===sa)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===oa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===aa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ca)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===sa)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===oa)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===aa)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ca)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===gl||i===xl||i===yl||i===_l)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===gl)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===xl)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===yl)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===_l)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===vl||i===Ml||i===wl)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(i===vl||i===Ml)return o===he?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===wl)return o===he?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===bl||i===Sl||i===Tl||i===El||i===Al||i===Cl||i===Rl||i===Il||i===Pl||i===Dl||i===Ll||i===Ul||i===zl||i===Nl)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(i===bl)return o===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Sl)return o===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Tl)return o===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===El)return o===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Al)return o===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Cl)return o===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Rl)return o===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Il)return o===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Pl)return o===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Dl)return o===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ll)return o===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ul)return o===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===zl)return o===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Nl)return o===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Fl||i===kl||i===Ol)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(i===Fl)return o===he?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===kl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ol)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Bl||i===Vl||i===Gl||i===Hl)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(i===Bl)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Vl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Gl)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Hl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ys?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var hw=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,uw=`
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

}`,ef=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Zo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Ne({vertexShader:hw,fragmentShader:uw,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Lt(new Tn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},nf=class extends Li{constructor(t,e){super();let i=this,r=null,s=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null,x=typeof XRWebGLBinding<"u",m=new ef,p={},_=e.getContextAttributes(),y=null,v=null,E=[],M=[],T=new kt,C=null,w=new We;w.viewport=new re;let b=new We;b.viewport=new re;let R=[w,b],U=new jc,k=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let Q=E[Z];return Q===void 0&&(Q=new Os,E[Z]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(Z){let Q=E[Z];return Q===void 0&&(Q=new Os,E[Z]=Q),Q.getGripSpace()},this.getHand=function(Z){let Q=E[Z];return Q===void 0&&(Q=new Os,E[Z]=Q),Q.getHandSpace()};function D(Z){let Q=M.indexOf(Z.inputSource);if(Q===-1)return;let gt=E[Q];gt!==void 0&&(gt.update(Z.inputSource,Z.frame,c||o),gt.dispatchEvent({type:Z.type,data:Z.inputSource}))}function F(){r.removeEventListener("select",D),r.removeEventListener("selectstart",D),r.removeEventListener("selectend",D),r.removeEventListener("squeeze",D),r.removeEventListener("squeezestart",D),r.removeEventListener("squeezeend",D),r.removeEventListener("end",F),r.removeEventListener("inputsourceschange",H);for(let Z=0;Z<E.length;Z++){let Q=M[Z];Q!==null&&(M[Z]=null,E[Z].disconnect(Q))}k=null,W=null,m.reset();for(let Z in p)delete p[Z];t.setRenderTarget(y),f=null,d=null,u=null,r=null,v=null,It.stop(),i.isPresenting=!1,t.setPixelRatio(C),t.setSize(T.width,T.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){s=Z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(r,e)),u},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(Z){if(r=Z,r!==null){if(y=t.getRenderTarget(),r.addEventListener("select",D),r.addEventListener("selectstart",D),r.addEventListener("selectend",D),r.addEventListener("squeeze",D),r.addEventListener("squeezestart",D),r.addEventListener("squeezeend",D),r.addEventListener("end",F),r.addEventListener("inputsourceschange",H),_.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(T),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let gt=null,zt=null,At=null;_.depth&&(At=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,gt=_.stencil?Zs:Ns,zt=_.stencil?Ys:cr);let Qt={colorFormat:e.RGBA8,depthFormat:At,scaleFactor:s};u=this.getBinding(),d=u.createProjectionLayer(Qt),r.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),v=new Un(d.textureWidth,d.textureHeight,{format:Nn,type:Yn,depthTexture:new Yo(d.textureWidth,d.textureHeight,zt,void 0,void 0,void 0,void 0,void 0,void 0,gt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let gt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(r,e,gt),r.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new Un(f.framebufferWidth,f.framebufferHeight,{format:Nn,type:Yn,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),It.setContext(r),It.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function H(Z){for(let Q=0;Q<Z.removed.length;Q++){let gt=Z.removed[Q],zt=M.indexOf(gt);zt>=0&&(M[zt]=null,E[zt].disconnect(gt))}for(let Q=0;Q<Z.added.length;Q++){let gt=Z.added[Q],zt=M.indexOf(gt);if(zt===-1){for(let Qt=0;Qt<E.length;Qt++)if(Qt>=M.length){M.push(gt),zt=Qt;break}else if(M[Qt]===null){M[Qt]=gt,zt=Qt;break}if(zt===-1)break}let At=E[zt];At&&At.connect(gt)}}let P=new z,X=new z;function $(Z,Q,gt){P.setFromMatrixPosition(Q.matrixWorld),X.setFromMatrixPosition(gt.matrixWorld);let zt=P.distanceTo(X),At=Q.projectionMatrix.elements,Qt=gt.projectionMatrix.elements,Ke=At[14]/(At[10]-1),L=At[14]/(At[10]+1),Te=(At[9]+1)/At[5],Ht=(At[9]-1)/At[5],Ot=(At[8]-1)/At[0],vt=(Qt[8]+1)/Qt[0],Ee=Ke*Ot,Mt=Ke*vt,Yt=zt/(-Ot+vt),Be=Yt*-Ot;if(Q.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(Be),Z.translateZ(Yt),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),At[10]===-1)Z.projectionMatrix.copy(Q.projectionMatrix),Z.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{let De=Ke+Yt,I=L+Yt,S=Ee-Be,G=Mt+(zt-Be),K=Te*L/I*De,nt=Ht*L/I*De;Z.projectionMatrix.makePerspective(S,G,K,nt,De,I),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function et(Z,Q){Q===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(Q.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(r===null)return;let Q=Z.near,gt=Z.far;m.texture!==null&&(m.depthNear>0&&(Q=m.depthNear),m.depthFar>0&&(gt=m.depthFar)),U.near=b.near=w.near=Q,U.far=b.far=w.far=gt,(k!==U.near||W!==U.far)&&(r.updateRenderState({depthNear:U.near,depthFar:U.far}),k=U.near,W=U.far),U.layers.mask=Z.layers.mask|6,w.layers.mask=U.layers.mask&3,b.layers.mask=U.layers.mask&5;let zt=Z.parent,At=U.cameras;et(U,zt);for(let Qt=0;Qt<At.length;Qt++)et(At[Qt],zt);At.length===2?$(U,w,b):U.projectionMatrix.copy(w.projectionMatrix),pt(Z,U,zt)};function pt(Z,Q,gt){gt===null?Z.matrix.copy(Q.matrixWorld):(Z.matrix.copy(gt.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(Q.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(Q.projectionMatrix),Z.projectionMatrixInverse.copy(Q.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Lc*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(Z){l=Z,d!==null&&(d.fixedFoveation=Z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(U)},this.getCameraTexture=function(Z){return p[Z]};let Rt=null;function qt(Z,Q){if(h=Q.getViewerPose(c||o),g=Q,h!==null){let gt=h.views;f!==null&&(t.setRenderTargetFramebuffer(v,f.framebuffer),t.setRenderTarget(v));let zt=!1;gt.length!==U.cameras.length&&(U.cameras.length=0,zt=!0);for(let L=0;L<gt.length;L++){let Te=gt[L],Ht=null;if(f!==null)Ht=f.getViewport(Te);else{let vt=u.getViewSubImage(d,Te);Ht=vt.viewport,L===0&&(t.setRenderTargetTextures(v,vt.colorTexture,vt.depthStencilTexture),t.setRenderTarget(v))}let Ot=R[L];Ot===void 0&&(Ot=new We,Ot.layers.enable(L),Ot.viewport=new re,R[L]=Ot),Ot.matrix.fromArray(Te.transform.matrix),Ot.matrix.decompose(Ot.position,Ot.quaternion,Ot.scale),Ot.projectionMatrix.fromArray(Te.projectionMatrix),Ot.projectionMatrixInverse.copy(Ot.projectionMatrix).invert(),Ot.viewport.set(Ht.x,Ht.y,Ht.width,Ht.height),L===0&&(U.matrix.copy(Ot.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),zt===!0&&U.cameras.push(Ot)}let At=r.enabledFeatures;if(At&&At.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){u=i.getBinding();let L=u.getDepthInformation(gt[0]);L&&L.isValid&&L.texture&&m.init(L,r.renderState)}if(At&&At.includes("camera-access")&&x){t.state.unbindTexture(),u=i.getBinding();for(let L=0;L<gt.length;L++){let Te=gt[L].camera;if(Te){let Ht=p[Te];Ht||(Ht=new Zo,p[Te]=Ht);let Ot=u.getCameraImage(Te);Ht.sourceTexture=Ot}}}}for(let gt=0;gt<E.length;gt++){let zt=M[gt],At=E[gt];zt!==null&&At!==void 0&&At.update(zt,Q,c||o)}Rt&&Rt(Z,Q),Q.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Q}),g=null}let It=new W0;It.setAnimationLoop(qt),this.setAnimationLoop=function(Z){Rt=Z},this.dispose=function(){}}},Vr=new qn,fw=new ve;function dw(n,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,Ou(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function r(m,p,_,y,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),u(m,p)):p.isMeshPhongMaterial?(s(m,p),h(m,p)):p.isMeshStandardMaterial?(s(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,v)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),x(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,_,y):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===hn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===hn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let _=t.get(p),y=_.envMap,v=_.envMapRotation;y&&(m.envMap.value=y,Vr.copy(v),Vr.x*=-1,Vr.y*=-1,Vr.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Vr.y*=-1,Vr.z*=-1),m.envMapRotation.value.setFromMatrix4(fw.makeRotationFromEuler(Vr)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,_,y){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*_,m.scale.value=y*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,_){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===hn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let _=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function pw(n,t,e,i){let r={},s={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,y){let v=y.program;i.uniformBlockBinding(_,v)}function c(_,y){let v=r[_.id];v===void 0&&(g(_),v=h(_),r[_.id]=v,_.addEventListener("dispose",m));let E=y.program;i.updateUBOMapping(_,E);let M=t.render.frame;s[_.id]!==M&&(d(_),s[_.id]=M)}function h(_){let y=u();_.__bindingPointIndex=y;let v=n.createBuffer(),E=_.__size,M=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,E,M),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,y,v),v}function u(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(_){let y=r[_.id],v=_.uniforms,E=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let M=0,T=v.length;M<T;M++){let C=Array.isArray(v[M])?v[M]:[v[M]];for(let w=0,b=C.length;w<b;w++){let R=C[w];if(f(R,M,w,E)===!0){let U=R.__offset,k=Array.isArray(R.value)?R.value:[R.value],W=0;for(let D=0;D<k.length;D++){let F=k[D],H=x(F);typeof F=="number"||typeof F=="boolean"?(R.__data[0]=F,n.bufferSubData(n.UNIFORM_BUFFER,U+W,R.__data)):F.isMatrix3?(R.__data[0]=F.elements[0],R.__data[1]=F.elements[1],R.__data[2]=F.elements[2],R.__data[3]=0,R.__data[4]=F.elements[3],R.__data[5]=F.elements[4],R.__data[6]=F.elements[5],R.__data[7]=0,R.__data[8]=F.elements[6],R.__data[9]=F.elements[7],R.__data[10]=F.elements[8],R.__data[11]=0):(F.toArray(R.__data,W),W+=H.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,U,R.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(_,y,v,E){let M=_.value,T=y+"_"+v;if(E[T]===void 0)return typeof M=="number"||typeof M=="boolean"?E[T]=M:E[T]=M.clone(),!0;{let C=E[T];if(typeof M=="number"||typeof M=="boolean"){if(C!==M)return E[T]=M,!0}else if(C.equals(M)===!1)return C.copy(M),!0}return!1}function g(_){let y=_.uniforms,v=0,E=16;for(let T=0,C=y.length;T<C;T++){let w=Array.isArray(y[T])?y[T]:[y[T]];for(let b=0,R=w.length;b<R;b++){let U=w[b],k=Array.isArray(U.value)?U.value:[U.value];for(let W=0,D=k.length;W<D;W++){let F=k[W],H=x(F),P=v%E,X=P%H.boundary,$=P+X;v+=X,$!==0&&E-$<H.storage&&(v+=E-$),U.__data=new Float32Array(H.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=v,v+=H.storage}}}let M=v%E;return M>0&&(v+=E-M),_.__size=v,_.__cache={},this}function x(_){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=48,y.storage=48):_.isMatrix4?(y.boundary=64,y.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),y}function m(_){let y=_.target;y.removeEventListener("dispose",m);let v=o.indexOf(y.__bindingPointIndex);o.splice(v,1),n.deleteBuffer(r[y.id]),delete r[y.id],delete s[y.id]}function p(){for(let _ in r)n.deleteBuffer(r[_]);o=[],r={},s={}}return{bind:l,update:c,dispose:p}}var $l=class{constructor(t={}){let{canvas:e=m0(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,_=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Fi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,E=!1;this._outputColorSpace=cn;let M=0,T=0,C=null,w=-1,b=null,R=new re,U=new re,k=null,W=new bt(0),D=0,F=e.width,H=e.height,P=1,X=null,$=null,et=new re(0,0,F,H),pt=new re(0,0,F,H),Rt=!1,qt=new Vs,It=!1,Z=!1,Q=new ve,gt=new z,zt=new re,At={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Qt=!1;function Ke(){return C===null?P:1}let L=i;function Te(A,O){return e.getContext(A,O)}try{let A={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",lt,!1),e.addEventListener("webglcontextrestored",xt,!1),e.addEventListener("webglcontextcreationerror",it,!1),L===null){let O="webgl2";if(L=Te(O,A),L===null)throw Te(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let Ht,Ot,vt,Ee,Mt,Yt,Be,De,I,S,G,K,nt,J,Et,ct,wt,St,st,dt,Nt,Tt,ut,Xt;function N(){Ht=new D1(L),Ht.init(),Tt=new lw(L,Ht),Ot=new T1(L,Ht,t,Tt),vt=new aw(L,Ht),Ot.reversedDepthBuffer&&d&&vt.buffers.depth.setReversed(!0),Ee=new z1(L),Mt=new ZM,Yt=new cw(L,Ht,vt,Mt,Ot,Tt,Ee),Be=new A1(v),De=new P1(v),I=new Vy(L),ut=new b1(L,I),S=new L1(L,I,Ee,ut),G=new F1(L,S,I,Ee),st=new N1(L,Ot,Yt),ct=new E1(Mt),K=new YM(v,Be,De,Ht,Ot,ut,ct),nt=new dw(v,Mt),J=new JM,Et=new nw(Ht),St=new w1(v,Be,De,vt,G,f,l),wt=new sw(v,G,Ot),Xt=new pw(L,Ee,Ot,vt),dt=new S1(L,Ht,Ee),Nt=new U1(L,Ht,Ee),Ee.programs=K.programs,v.capabilities=Ot,v.extensions=Ht,v.properties=Mt,v.renderLists=J,v.shadowMap=wt,v.state=vt,v.info=Ee}N();let ot=new nf(v,L);this.xr=ot,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let A=Ht.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=Ht.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return P},this.setPixelRatio=function(A){A!==void 0&&(P=A,this.setSize(F,H,!1))},this.getSize=function(A){return A.set(F,H)},this.setSize=function(A,O,q=!0){if(ot.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}F=A,H=O,e.width=Math.floor(A*P),e.height=Math.floor(O*P),q===!0&&(e.style.width=A+"px",e.style.height=O+"px"),this.setViewport(0,0,A,O)},this.getDrawingBufferSize=function(A){return A.set(F*P,H*P).floor()},this.setDrawingBufferSize=function(A,O,q){F=A,H=O,P=q,e.width=Math.floor(A*q),e.height=Math.floor(O*q),this.setViewport(0,0,A,O)},this.getCurrentViewport=function(A){return A.copy(R)},this.getViewport=function(A){return A.copy(et)},this.setViewport=function(A,O,q,Y){A.isVector4?et.set(A.x,A.y,A.z,A.w):et.set(A,O,q,Y),vt.viewport(R.copy(et).multiplyScalar(P).round())},this.getScissor=function(A){return A.copy(pt)},this.setScissor=function(A,O,q,Y){A.isVector4?pt.set(A.x,A.y,A.z,A.w):pt.set(A,O,q,Y),vt.scissor(U.copy(pt).multiplyScalar(P).round())},this.getScissorTest=function(){return Rt},this.setScissorTest=function(A){vt.setScissorTest(Rt=A)},this.setOpaqueSort=function(A){X=A},this.setTransparentSort=function(A){$=A},this.getClearColor=function(A){return A.copy(St.getClearColor())},this.setClearColor=function(){St.setClearColor(...arguments)},this.getClearAlpha=function(){return St.getClearAlpha()},this.setClearAlpha=function(){St.setClearAlpha(...arguments)},this.clear=function(A=!0,O=!0,q=!0){let Y=0;if(A){let B=!1;if(C!==null){let rt=C.texture.format;B=rt===ml||rt===pl||rt===dl}if(B){let rt=C.texture.type,ft=rt===Yn||rt===cr||rt===Xs||rt===Ys||rt===hl||rt===ul,yt=St.getClearColor(),mt=St.getClearAlpha(),Ut=yt.r,Bt=yt.g,Ct=yt.b;ft?(g[0]=Ut,g[1]=Bt,g[2]=Ct,g[3]=mt,L.clearBufferuiv(L.COLOR,0,g)):(x[0]=Ut,x[1]=Bt,x[2]=Ct,x[3]=mt,L.clearBufferiv(L.COLOR,0,x))}else Y|=L.COLOR_BUFFER_BIT}O&&(Y|=L.DEPTH_BUFFER_BIT),q&&(Y|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",lt,!1),e.removeEventListener("webglcontextrestored",xt,!1),e.removeEventListener("webglcontextcreationerror",it,!1),St.dispose(),J.dispose(),Et.dispose(),Mt.dispose(),Be.dispose(),De.dispose(),G.dispose(),ut.dispose(),Xt.dispose(),K.dispose(),ot.dispose(),ot.removeEventListener("sessionstart",si),ot.removeEventListener("sessionend",yd),wr.stop()};function lt(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function xt(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let A=Ee.autoReset,O=wt.enabled,q=wt.autoUpdate,Y=wt.needsUpdate,B=wt.type;N(),Ee.autoReset=A,wt.enabled=O,wt.autoUpdate=q,wt.needsUpdate=Y,wt.type=B}function it(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function j(A){let O=A.target;O.removeEventListener("dispose",j),_t(O)}function _t(A){Gt(A),Mt.remove(A)}function Gt(A){let O=Mt.get(A).programs;O!==void 0&&(O.forEach(function(q){K.releaseProgram(q)}),A.isShaderMaterial&&K.releaseShaderCache(A))}this.renderBufferDirect=function(A,O,q,Y,B,rt){O===null&&(O=At);let ft=B.isMesh&&B.matrixWorld.determinant()<0,yt=Dx(A,O,q,Y,B);vt.setMaterial(Y,ft);let mt=q.index,Ut=1;if(Y.wireframe===!0){if(mt=S.getWireframeAttribute(q),mt===void 0)return;Ut=2}let Bt=q.drawRange,Ct=q.attributes.position,Jt=Bt.start*Ut,pe=(Bt.start+Bt.count)*Ut;rt!==null&&(Jt=Math.max(Jt,rt.start*Ut),pe=Math.min(pe,(rt.start+rt.count)*Ut)),mt!==null?(Jt=Math.max(Jt,0),pe=Math.min(pe,mt.count)):Ct!=null&&(Jt=Math.max(Jt,0),pe=Math.min(pe,Ct.count));let Ie=pe-Jt;if(Ie<0||Ie===1/0)return;ut.setup(B,Y,yt,q,mt);let be,_e=dt;if(mt!==null&&(be=I.get(mt),_e=Nt,_e.setIndex(be)),B.isMesh)Y.wireframe===!0?(vt.setLineWidth(Y.wireframeLinewidth*Ke()),_e.setMode(L.LINES)):_e.setMode(L.TRIANGLES);else if(B.isLine){let Pt=Y.linewidth;Pt===void 0&&(Pt=1),vt.setLineWidth(Pt*Ke()),B.isLineSegments?_e.setMode(L.LINES):B.isLineLoop?_e.setMode(L.LINE_LOOP):_e.setMode(L.LINE_STRIP)}else B.isPoints?_e.setMode(L.POINTS):B.isSprite&&_e.setMode(L.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)Fs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),_e.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(Ht.get("WEBGL_multi_draw"))_e.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{let Pt=B._multiDrawStarts,Ae=B._multiDrawCounts,ee=B._multiDrawCount,_n=mt?I.get(mt).bytesPerElement:1,ls=Mt.get(Y).currentProgram.getUniforms();for(let vn=0;vn<ee;vn++)ls.setValue(L,"_gl_DrawID",vn),_e.render(Pt[vn]/_n,Ae[vn])}else if(B.isInstancedMesh)_e.renderInstances(Jt,Ie,B.count);else if(q.isInstancedBufferGeometry){let Pt=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Ae=Math.min(q.instanceCount,Pt);_e.renderInstances(Jt,Ie,Ae)}else _e.render(Jt,Ie)};function Me(A,O,q){A.transparent===!0&&A.side===Re&&A.forceSinglePass===!1?(A.side=hn,A.needsUpdate=!0,Za(A,O,q),A.side=Di,A.needsUpdate=!0,Za(A,O,q),A.side=Re):Za(A,O,q)}this.compile=function(A,O,q=null){q===null&&(q=A),p=Et.get(q),p.init(O),y.push(p),q.traverseVisible(function(B){B.isLight&&B.layers.test(O.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),A!==q&&A.traverseVisible(function(B){B.isLight&&B.layers.test(O.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),p.setupLights();let Y=new Set;return A.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;let rt=B.material;if(rt)if(Array.isArray(rt))for(let ft=0;ft<rt.length;ft++){let yt=rt[ft];Me(yt,q,B),Y.add(yt)}else Me(rt,q,B),Y.add(rt)}),p=y.pop(),Y},this.compileAsync=function(A,O,q=null){let Y=this.compile(A,O,q);return new Promise(B=>{function rt(){if(Y.forEach(function(ft){Mt.get(ft).currentProgram.isReady()&&Y.delete(ft)}),Y.size===0){B(A);return}setTimeout(rt,10)}Ht.get("KHR_parallel_shader_compile")!==null?rt():setTimeout(rt,10)})};let ae=null;function bi(A){ae&&ae(A)}function si(){wr.stop()}function yd(){wr.start()}let wr=new W0;wr.setAnimationLoop(bi),typeof self<"u"&&wr.setContext(self),this.setAnimationLoop=function(A){ae=A,ot.setAnimationLoop(A),A===null?wr.stop():wr.start()},ot.addEventListener("sessionstart",si),ot.addEventListener("sessionend",yd),this.render=function(A,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),ot.enabled===!0&&ot.isPresenting===!0&&(ot.cameraAutoUpdate===!0&&ot.updateCamera(O),O=ot.getCamera()),A.isScene===!0&&A.onBeforeRender(v,A,O,C),p=Et.get(A,y.length),p.init(O),y.push(p),Q.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),qt.setFromProjectionMatrix(Q,Xn,O.reversedDepth),Z=this.localClippingEnabled,It=ct.init(this.clippingPlanes,Z),m=J.get(A,_.length),m.init(),_.push(m),ot.enabled===!0&&ot.isPresenting===!0){let rt=v.xr.getDepthSensingMesh();rt!==null&&Ph(rt,O,-1/0,v.sortObjects)}Ph(A,O,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(X,$),Qt=ot.enabled===!1||ot.isPresenting===!1||ot.hasDepthSensing()===!1,Qt&&St.addToRenderList(m,A),this.info.render.frame++,It===!0&&ct.beginShadows();let q=p.state.shadowsArray;wt.render(q,A,O),It===!0&&ct.endShadows(),this.info.autoReset===!0&&this.info.reset();let Y=m.opaque,B=m.transmissive;if(p.setupLights(),O.isArrayCamera){let rt=O.cameras;if(B.length>0)for(let ft=0,yt=rt.length;ft<yt;ft++){let mt=rt[ft];vd(Y,B,A,mt)}Qt&&St.render(A);for(let ft=0,yt=rt.length;ft<yt;ft++){let mt=rt[ft];_d(m,A,mt,mt.viewport)}}else B.length>0&&vd(Y,B,A,O),Qt&&St.render(A),_d(m,A,O);C!==null&&T===0&&(Yt.updateMultisampleRenderTarget(C),Yt.updateRenderTargetMipmap(C)),A.isScene===!0&&A.onAfterRender(v,A,O),ut.resetDefaultState(),w=-1,b=null,y.pop(),y.length>0?(p=y[y.length-1],It===!0&&ct.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,_.pop(),_.length>0?m=_[_.length-1]:m=null};function Ph(A,O,q,Y){if(A.visible===!1)return;if(A.layers.test(O.layers)){if(A.isGroup)q=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(O);else if(A.isLight)p.pushLight(A),A.castShadow&&p.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||qt.intersectsSprite(A)){Y&&zt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Q);let ft=G.update(A),yt=A.material;yt.visible&&m.push(A,ft,yt,q,zt.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||qt.intersectsObject(A))){let ft=G.update(A),yt=A.material;if(Y&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),zt.copy(A.boundingSphere.center)):(ft.boundingSphere===null&&ft.computeBoundingSphere(),zt.copy(ft.boundingSphere.center)),zt.applyMatrix4(A.matrixWorld).applyMatrix4(Q)),Array.isArray(yt)){let mt=ft.groups;for(let Ut=0,Bt=mt.length;Ut<Bt;Ut++){let Ct=mt[Ut],Jt=yt[Ct.materialIndex];Jt&&Jt.visible&&m.push(A,ft,Jt,q,zt.z,Ct)}}else yt.visible&&m.push(A,ft,yt,q,zt.z,null)}}let rt=A.children;for(let ft=0,yt=rt.length;ft<yt;ft++)Ph(rt[ft],O,q,Y)}function _d(A,O,q,Y){let B=A.opaque,rt=A.transmissive,ft=A.transparent;p.setupLightsView(q),It===!0&&ct.setGlobalState(v.clippingPlanes,q),Y&&vt.viewport(R.copy(Y)),B.length>0&&Ya(B,O,q),rt.length>0&&Ya(rt,O,q),ft.length>0&&Ya(ft,O,q),vt.buffers.depth.setTest(!0),vt.buffers.depth.setMask(!0),vt.buffers.color.setMask(!0),vt.setPolygonOffset(!1)}function vd(A,O,q,Y){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Y.id]===void 0&&(p.state.transmissionRenderTarget[Y.id]=new Un(1,1,{generateMipmaps:!0,type:Ht.has("EXT_color_buffer_half_float")||Ht.has("EXT_color_buffer_float")?qs:Yn,minFilter:ar,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:te.workingColorSpace}));let rt=p.state.transmissionRenderTarget[Y.id],ft=Y.viewport||R;rt.setSize(ft.z*v.transmissionResolutionScale,ft.w*v.transmissionResolutionScale);let yt=v.getRenderTarget(),mt=v.getActiveCubeFace(),Ut=v.getActiveMipmapLevel();v.setRenderTarget(rt),v.getClearColor(W),D=v.getClearAlpha(),D<1&&v.setClearColor(16777215,.5),v.clear(),Qt&&St.render(q);let Bt=v.toneMapping;v.toneMapping=Fi;let Ct=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),p.setupLightsView(Y),It===!0&&ct.setGlobalState(v.clippingPlanes,Y),Ya(A,q,Y),Yt.updateMultisampleRenderTarget(rt),Yt.updateRenderTargetMipmap(rt),Ht.has("WEBGL_multisampled_render_to_texture")===!1){let Jt=!1;for(let pe=0,Ie=O.length;pe<Ie;pe++){let be=O[pe],_e=be.object,Pt=be.geometry,Ae=be.material,ee=be.group;if(Ae.side===Re&&_e.layers.test(Y.layers)){let _n=Ae.side;Ae.side=hn,Ae.needsUpdate=!0,Md(_e,q,Y,Pt,Ae,ee),Ae.side=_n,Ae.needsUpdate=!0,Jt=!0}}Jt===!0&&(Yt.updateMultisampleRenderTarget(rt),Yt.updateRenderTargetMipmap(rt))}v.setRenderTarget(yt,mt,Ut),v.setClearColor(W,D),Ct!==void 0&&(Y.viewport=Ct),v.toneMapping=Bt}function Ya(A,O,q){let Y=O.isScene===!0?O.overrideMaterial:null;for(let B=0,rt=A.length;B<rt;B++){let ft=A[B],yt=ft.object,mt=ft.geometry,Ut=ft.group,Bt=ft.material;Bt.allowOverride===!0&&Y!==null&&(Bt=Y),yt.layers.test(q.layers)&&Md(yt,O,q,mt,Bt,Ut)}}function Md(A,O,q,Y,B,rt){A.onBeforeRender(v,O,q,Y,B,rt),A.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),B.onBeforeRender(v,O,q,Y,A,rt),B.transparent===!0&&B.side===Re&&B.forceSinglePass===!1?(B.side=hn,B.needsUpdate=!0,v.renderBufferDirect(q,O,Y,B,A,rt),B.side=Di,B.needsUpdate=!0,v.renderBufferDirect(q,O,Y,B,A,rt),B.side=Re):v.renderBufferDirect(q,O,Y,B,A,rt),A.onAfterRender(v,O,q,Y,B,rt)}function Za(A,O,q){O.isScene!==!0&&(O=At);let Y=Mt.get(A),B=p.state.lights,rt=p.state.shadowsArray,ft=B.state.version,yt=K.getParameters(A,B.state,rt,O,q),mt=K.getProgramCacheKey(yt),Ut=Y.programs;Y.environment=A.isMeshStandardMaterial?O.environment:null,Y.fog=O.fog,Y.envMap=(A.isMeshStandardMaterial?De:Be).get(A.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&A.envMap===null?O.environmentRotation:A.envMapRotation,Ut===void 0&&(A.addEventListener("dispose",j),Ut=new Map,Y.programs=Ut);let Bt=Ut.get(mt);if(Bt!==void 0){if(Y.currentProgram===Bt&&Y.lightsStateVersion===ft)return bd(A,yt),Bt}else yt.uniforms=K.getUniforms(A),A.onBeforeCompile(yt,v),Bt=K.acquireProgram(yt,mt),Ut.set(mt,Bt),Y.uniforms=yt.uniforms;let Ct=Y.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ct.clippingPlanes=ct.uniform),bd(A,yt),Y.needsLights=Ux(A),Y.lightsStateVersion=ft,Y.needsLights&&(Ct.ambientLightColor.value=B.state.ambient,Ct.lightProbe.value=B.state.probe,Ct.directionalLights.value=B.state.directional,Ct.directionalLightShadows.value=B.state.directionalShadow,Ct.spotLights.value=B.state.spot,Ct.spotLightShadows.value=B.state.spotShadow,Ct.rectAreaLights.value=B.state.rectArea,Ct.ltc_1.value=B.state.rectAreaLTC1,Ct.ltc_2.value=B.state.rectAreaLTC2,Ct.pointLights.value=B.state.point,Ct.pointLightShadows.value=B.state.pointShadow,Ct.hemisphereLights.value=B.state.hemi,Ct.directionalShadowMap.value=B.state.directionalShadowMap,Ct.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Ct.spotShadowMap.value=B.state.spotShadowMap,Ct.spotLightMatrix.value=B.state.spotLightMatrix,Ct.spotLightMap.value=B.state.spotLightMap,Ct.pointShadowMap.value=B.state.pointShadowMap,Ct.pointShadowMatrix.value=B.state.pointShadowMatrix),Y.currentProgram=Bt,Y.uniformsList=null,Bt}function wd(A){if(A.uniformsList===null){let O=A.currentProgram.getUniforms();A.uniformsList=Ks.seqWithValue(O.seq,A.uniforms)}return A.uniformsList}function bd(A,O){let q=Mt.get(A);q.outputColorSpace=O.outputColorSpace,q.batching=O.batching,q.batchingColor=O.batchingColor,q.instancing=O.instancing,q.instancingColor=O.instancingColor,q.instancingMorph=O.instancingMorph,q.skinning=O.skinning,q.morphTargets=O.morphTargets,q.morphNormals=O.morphNormals,q.morphColors=O.morphColors,q.morphTargetsCount=O.morphTargetsCount,q.numClippingPlanes=O.numClippingPlanes,q.numIntersection=O.numClipIntersection,q.vertexAlphas=O.vertexAlphas,q.vertexTangents=O.vertexTangents,q.toneMapping=O.toneMapping}function Dx(A,O,q,Y,B){O.isScene!==!0&&(O=At),Yt.resetTextureUnits();let rt=O.fog,ft=Y.isMeshStandardMaterial?O.environment:null,yt=C===null?v.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Lr,mt=(Y.isMeshStandardMaterial?De:Be).get(Y.envMap||ft),Ut=Y.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,Bt=!!q.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Ct=!!q.morphAttributes.position,Jt=!!q.morphAttributes.normal,pe=!!q.morphAttributes.color,Ie=Fi;Y.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Ie=v.toneMapping);let be=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,_e=be!==void 0?be.length:0,Pt=Mt.get(Y),Ae=p.state.lights;if(It===!0&&(Z===!0||A!==b)){let on=A===b&&Y.id===w;ct.setState(Y,A,on)}let ee=!1;Y.version===Pt.__version?(Pt.needsLights&&Pt.lightsStateVersion!==Ae.state.version||Pt.outputColorSpace!==yt||B.isBatchedMesh&&Pt.batching===!1||!B.isBatchedMesh&&Pt.batching===!0||B.isBatchedMesh&&Pt.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&Pt.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&Pt.instancing===!1||!B.isInstancedMesh&&Pt.instancing===!0||B.isSkinnedMesh&&Pt.skinning===!1||!B.isSkinnedMesh&&Pt.skinning===!0||B.isInstancedMesh&&Pt.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Pt.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Pt.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Pt.instancingMorph===!1&&B.morphTexture!==null||Pt.envMap!==mt||Y.fog===!0&&Pt.fog!==rt||Pt.numClippingPlanes!==void 0&&(Pt.numClippingPlanes!==ct.numPlanes||Pt.numIntersection!==ct.numIntersection)||Pt.vertexAlphas!==Ut||Pt.vertexTangents!==Bt||Pt.morphTargets!==Ct||Pt.morphNormals!==Jt||Pt.morphColors!==pe||Pt.toneMapping!==Ie||Pt.morphTargetsCount!==_e)&&(ee=!0):(ee=!0,Pt.__version=Y.version);let _n=Pt.currentProgram;ee===!0&&(_n=Za(Y,O,B));let ls=!1,vn=!1,xo=!1,Ce=_n.getUniforms(),Pn=Pt.uniforms;if(vt.useProgram(_n.program)&&(ls=!0,vn=!0,xo=!0),Y.id!==w&&(w=Y.id,vn=!0),ls||b!==A){vt.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),Ce.setValue(L,"projectionMatrix",A.projectionMatrix),Ce.setValue(L,"viewMatrix",A.matrixWorldInverse);let fn=Ce.map.cameraPosition;fn!==void 0&&fn.setValue(L,gt.setFromMatrixPosition(A.matrixWorld)),Ot.logarithmicDepthBuffer&&Ce.setValue(L,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&Ce.setValue(L,"isOrthographic",A.isOrthographicCamera===!0),b!==A&&(b=A,vn=!0,xo=!0)}if(B.isSkinnedMesh){Ce.setOptional(L,B,"bindMatrix"),Ce.setOptional(L,B,"bindMatrixInverse");let on=B.skeleton;on&&(on.boneTexture===null&&on.computeBoneTexture(),Ce.setValue(L,"boneTexture",on.boneTexture,Yt))}B.isBatchedMesh&&(Ce.setOptional(L,B,"batchingTexture"),Ce.setValue(L,"batchingTexture",B._matricesTexture,Yt),Ce.setOptional(L,B,"batchingIdTexture"),Ce.setValue(L,"batchingIdTexture",B._indirectTexture,Yt),Ce.setOptional(L,B,"batchingColorTexture"),B._colorsTexture!==null&&Ce.setValue(L,"batchingColorTexture",B._colorsTexture,Yt));let Dn=q.morphAttributes;if((Dn.position!==void 0||Dn.normal!==void 0||Dn.color!==void 0)&&st.update(B,q,_n),(vn||Pt.receiveShadow!==B.receiveShadow)&&(Pt.receiveShadow=B.receiveShadow,Ce.setValue(L,"receiveShadow",B.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(Pn.envMap.value=mt,Pn.flipEnvMap.value=mt.isCubeTexture&&mt.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&O.environment!==null&&(Pn.envMapIntensity.value=O.environmentIntensity),vn&&(Ce.setValue(L,"toneMappingExposure",v.toneMappingExposure),Pt.needsLights&&Lx(Pn,xo),rt&&Y.fog===!0&&nt.refreshFogUniforms(Pn,rt),nt.refreshMaterialUniforms(Pn,Y,P,H,p.state.transmissionRenderTarget[A.id]),Ks.upload(L,wd(Pt),Pn,Yt)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(Ks.upload(L,wd(Pt),Pn,Yt),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&Ce.setValue(L,"center",B.center),Ce.setValue(L,"modelViewMatrix",B.modelViewMatrix),Ce.setValue(L,"normalMatrix",B.normalMatrix),Ce.setValue(L,"modelMatrix",B.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){let on=Y.uniformsGroups;for(let fn=0,Dh=on.length;fn<Dh;fn++){let br=on[fn];Xt.update(br,_n),Xt.bind(br,_n)}}return _n}function Lx(A,O){A.ambientLightColor.needsUpdate=O,A.lightProbe.needsUpdate=O,A.directionalLights.needsUpdate=O,A.directionalLightShadows.needsUpdate=O,A.pointLights.needsUpdate=O,A.pointLightShadows.needsUpdate=O,A.spotLights.needsUpdate=O,A.spotLightShadows.needsUpdate=O,A.rectAreaLights.needsUpdate=O,A.hemisphereLights.needsUpdate=O}function Ux(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(A,O,q){let Y=Mt.get(A);Y.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),Mt.get(A.texture).__webglTexture=O,Mt.get(A.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:q,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,O){let q=Mt.get(A);q.__webglFramebuffer=O,q.__useDefaultFramebuffer=O===void 0};let zx=L.createFramebuffer();this.setRenderTarget=function(A,O=0,q=0){C=A,M=O,T=q;let Y=!0,B=null,rt=!1,ft=!1;if(A){let mt=Mt.get(A);if(mt.__useDefaultFramebuffer!==void 0)vt.bindFramebuffer(L.FRAMEBUFFER,null),Y=!1;else if(mt.__webglFramebuffer===void 0)Yt.setupRenderTarget(A);else if(mt.__hasExternalTextures)Yt.rebindTextures(A,Mt.get(A.texture).__webglTexture,Mt.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Ct=A.depthTexture;if(mt.__boundDepthTexture!==Ct){if(Ct!==null&&Mt.has(Ct)&&(A.width!==Ct.image.width||A.height!==Ct.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Yt.setupDepthRenderbuffer(A)}}let Ut=A.texture;(Ut.isData3DTexture||Ut.isDataArrayTexture||Ut.isCompressedArrayTexture)&&(ft=!0);let Bt=Mt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Bt[O])?B=Bt[O][q]:B=Bt[O],rt=!0):A.samples>0&&Yt.useMultisampledRTT(A)===!1?B=Mt.get(A).__webglMultisampledFramebuffer:Array.isArray(Bt)?B=Bt[q]:B=Bt,R.copy(A.viewport),U.copy(A.scissor),k=A.scissorTest}else R.copy(et).multiplyScalar(P).floor(),U.copy(pt).multiplyScalar(P).floor(),k=Rt;if(q!==0&&(B=zx),vt.bindFramebuffer(L.FRAMEBUFFER,B)&&Y&&vt.drawBuffers(A,B),vt.viewport(R),vt.scissor(U),vt.setScissorTest(k),rt){let mt=Mt.get(A.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+O,mt.__webglTexture,q)}else if(ft){let mt=O;for(let Ut=0;Ut<A.textures.length;Ut++){let Bt=Mt.get(A.textures[Ut]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+Ut,Bt.__webglTexture,q,mt)}}else if(A!==null&&q!==0){let mt=Mt.get(A.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,mt.__webglTexture,q)}w=-1},this.readRenderTargetPixels=function(A,O,q,Y,B,rt,ft,yt=0){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let mt=Mt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&ft!==void 0&&(mt=mt[ft]),mt){vt.bindFramebuffer(L.FRAMEBUFFER,mt);try{let Ut=A.textures[yt],Bt=Ut.format,Ct=Ut.type;if(!Ot.textureFormatReadable(Bt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ot.textureTypeReadable(Ct)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=A.width-Y&&q>=0&&q<=A.height-B&&(A.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+yt),L.readPixels(O,q,Y,B,Tt.convert(Bt),Tt.convert(Ct),rt))}finally{let Ut=C!==null?Mt.get(C).__webglFramebuffer:null;vt.bindFramebuffer(L.FRAMEBUFFER,Ut)}}},this.readRenderTargetPixelsAsync=async function(A,O,q,Y,B,rt,ft,yt=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let mt=Mt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&ft!==void 0&&(mt=mt[ft]),mt)if(O>=0&&O<=A.width-Y&&q>=0&&q<=A.height-B){vt.bindFramebuffer(L.FRAMEBUFFER,mt);let Ut=A.textures[yt],Bt=Ut.format,Ct=Ut.type;if(!Ot.textureFormatReadable(Bt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ot.textureTypeReadable(Ct))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Jt=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Jt),L.bufferData(L.PIXEL_PACK_BUFFER,rt.byteLength,L.STREAM_READ),A.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+yt),L.readPixels(O,q,Y,B,Tt.convert(Bt),Tt.convert(Ct),0);let pe=C!==null?Mt.get(C).__webglFramebuffer:null;vt.bindFramebuffer(L.FRAMEBUFFER,pe);let Ie=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await g0(L,Ie,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Jt),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,rt),L.deleteBuffer(Jt),L.deleteSync(Ie),rt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,O=null,q=0){let Y=Math.pow(2,-q),B=Math.floor(A.image.width*Y),rt=Math.floor(A.image.height*Y),ft=O!==null?O.x:0,yt=O!==null?O.y:0;Yt.setTexture2D(A,0),L.copyTexSubImage2D(L.TEXTURE_2D,q,0,0,ft,yt,B,rt),vt.unbindTexture()};let Nx=L.createFramebuffer(),Fx=L.createFramebuffer();this.copyTextureToTexture=function(A,O,q=null,Y=null,B=0,rt=null){rt===null&&(B!==0?(Fs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),rt=B,B=0):rt=0);let ft,yt,mt,Ut,Bt,Ct,Jt,pe,Ie,be=A.isCompressedTexture?A.mipmaps[rt]:A.image;if(q!==null)ft=q.max.x-q.min.x,yt=q.max.y-q.min.y,mt=q.isBox3?q.max.z-q.min.z:1,Ut=q.min.x,Bt=q.min.y,Ct=q.isBox3?q.min.z:0;else{let Dn=Math.pow(2,-B);ft=Math.floor(be.width*Dn),yt=Math.floor(be.height*Dn),A.isDataArrayTexture?mt=be.depth:A.isData3DTexture?mt=Math.floor(be.depth*Dn):mt=1,Ut=0,Bt=0,Ct=0}Y!==null?(Jt=Y.x,pe=Y.y,Ie=Y.z):(Jt=0,pe=0,Ie=0);let _e=Tt.convert(O.format),Pt=Tt.convert(O.type),Ae;O.isData3DTexture?(Yt.setTexture3D(O,0),Ae=L.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(Yt.setTexture2DArray(O,0),Ae=L.TEXTURE_2D_ARRAY):(Yt.setTexture2D(O,0),Ae=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,O.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,O.unpackAlignment);let ee=L.getParameter(L.UNPACK_ROW_LENGTH),_n=L.getParameter(L.UNPACK_IMAGE_HEIGHT),ls=L.getParameter(L.UNPACK_SKIP_PIXELS),vn=L.getParameter(L.UNPACK_SKIP_ROWS),xo=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,be.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,be.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Ut),L.pixelStorei(L.UNPACK_SKIP_ROWS,Bt),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Ct);let Ce=A.isDataArrayTexture||A.isData3DTexture,Pn=O.isDataArrayTexture||O.isData3DTexture;if(A.isDepthTexture){let Dn=Mt.get(A),on=Mt.get(O),fn=Mt.get(Dn.__renderTarget),Dh=Mt.get(on.__renderTarget);vt.bindFramebuffer(L.READ_FRAMEBUFFER,fn.__webglFramebuffer),vt.bindFramebuffer(L.DRAW_FRAMEBUFFER,Dh.__webglFramebuffer);for(let br=0;br<mt;br++)Ce&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Mt.get(A).__webglTexture,B,Ct+br),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Mt.get(O).__webglTexture,rt,Ie+br)),L.blitFramebuffer(Ut,Bt,ft,yt,Jt,pe,ft,yt,L.DEPTH_BUFFER_BIT,L.NEAREST);vt.bindFramebuffer(L.READ_FRAMEBUFFER,null),vt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(B!==0||A.isRenderTargetTexture||Mt.has(A)){let Dn=Mt.get(A),on=Mt.get(O);vt.bindFramebuffer(L.READ_FRAMEBUFFER,Nx),vt.bindFramebuffer(L.DRAW_FRAMEBUFFER,Fx);for(let fn=0;fn<mt;fn++)Ce?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Dn.__webglTexture,B,Ct+fn):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Dn.__webglTexture,B),Pn?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,on.__webglTexture,rt,Ie+fn):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,on.__webglTexture,rt),B!==0?L.blitFramebuffer(Ut,Bt,ft,yt,Jt,pe,ft,yt,L.COLOR_BUFFER_BIT,L.NEAREST):Pn?L.copyTexSubImage3D(Ae,rt,Jt,pe,Ie+fn,Ut,Bt,ft,yt):L.copyTexSubImage2D(Ae,rt,Jt,pe,Ut,Bt,ft,yt);vt.bindFramebuffer(L.READ_FRAMEBUFFER,null),vt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else Pn?A.isDataTexture||A.isData3DTexture?L.texSubImage3D(Ae,rt,Jt,pe,Ie,ft,yt,mt,_e,Pt,be.data):O.isCompressedArrayTexture?L.compressedTexSubImage3D(Ae,rt,Jt,pe,Ie,ft,yt,mt,_e,be.data):L.texSubImage3D(Ae,rt,Jt,pe,Ie,ft,yt,mt,_e,Pt,be):A.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,rt,Jt,pe,ft,yt,_e,Pt,be.data):A.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,rt,Jt,pe,be.width,be.height,_e,be.data):L.texSubImage2D(L.TEXTURE_2D,rt,Jt,pe,ft,yt,_e,Pt,be);L.pixelStorei(L.UNPACK_ROW_LENGTH,ee),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,_n),L.pixelStorei(L.UNPACK_SKIP_PIXELS,ls),L.pixelStorei(L.UNPACK_SKIP_ROWS,vn),L.pixelStorei(L.UNPACK_SKIP_IMAGES,xo),rt===0&&O.generateMipmaps&&L.generateMipmap(Ae),vt.unbindTexture()},this.initRenderTarget=function(A){Mt.get(A).__webglFramebuffer===void 0&&Yt.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Yt.setTextureCube(A,0):A.isData3DTexture?Yt.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Yt.setTexture2DArray(A,0):Yt.setTexture2D(A,0),vt.unbindTexture()},this.resetState=function(){M=0,T=0,C=null,vt.reset(),ut.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Xn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=te._getDrawingBufferColorSpace(t),e.unpackColorSpace=te._getUnpackColorSpace()}};function Fn(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),s={},o={},a=n[0].morphTargetsRelative,l=new se,c=0;for(let h=0;h<n.length;++h){let u=n[h],d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;s[f]===void 0&&(s[f]=[]),s[f].push(u.attributes[f]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!r.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(t){let f;if(e)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(e){let h=0,u=[];for(let d=0;d<n.length;++d){let f=n[d].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+h);h+=n[d].attributes.position.count}l.setIndex(u)}for(let h in s){let u=$0(s[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let x=0;x<o[h].length;++x)f.push(o[h][x][d]);let g=$0(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function $0(n){let t,e,i,r=-1,s=0;for(let c=0;c<n.length;++c){let h=n[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=h.gpuType),r!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*e}let o=new t(s),a=new ue(o,e,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let d=0,f=h.count;d<f;d++)for(let g=0;g<e;g++){let x=h.getComponent(d,g);a.setComponent(d+u,g,x)}}else o.set(h.array,l);l+=h.count*e}return r!==void 0&&(a.gpuType=r),a}var Wr=13081186,Xr=15721160,Kl=9067059,J0=2760474,mw=new xe({vertexColors:!0,roughness:.95});function jl(n,t){let e=new bt(t),i=new Float32Array(n.attributes.position.count*3);for(let r=0;r<i.length;r+=3)e.toArray(i,r);return n.setAttribute("color",new ue(i,3)),n}var Jn=(n,t,e,i,r,s,o)=>jl(new Ye(1,12,9),n).scale(r,s,o).translate(t,e,i);function sf(n,t,e,i,r=i){let s=new z(...t),o=new z(...e),a=o.clone().sub(s),l=jl(new we(r,i,a.length(),7),n);return l.applyQuaternion(new Sn().setFromUnitVectors(new z(0,1,0),a.normalize())),l.translate(...s.add(o).multiplyScalar(.5).toArray())}function ha(n,t,e,i,r,s){return jl(new Gs(.02,r,5),n).rotateX(s).rotateZ(-t*5).translate(t,e,i)}function ua(n,t){let e=new Lt(Fn(t),mw);return e.layers.set(1),n.add(e),e}function K0(){let n=new Ft,t=new Ft;n.add(t);let e=[Jn(Wr,0,.27,.01,.092,.095,.2),Jn(Wr,0,.285,-.13,.088,.1,.09),Jn(Xr,0,.245,-.165,.066,.08,.062),Jn(Kl,0,.325,.04,.065,.048,.13)];for(let d=0;d<16;d++)e.push(ha(d%3?Wr:Kl,.07*Math.sin(d*2.4),.35-.018*(d%3),-.14+.022*d,.065,.95));for(let d=0;d<7;d++)e.push(ha(Xr,.05*Math.sin(d*1.9),.2,-.19+.012*d,.06,Math.PI-.3));ua(t,e);let i=new Ft;i.position.set(0,.32,.18),t.add(i),ua(i,[sf(Wr,[0,0,0],[0,.12,.055],.024,.017),Jn(Xr,0,.145,.055,.026,.045,.026)]);let r=new Ft;r.position.set(0,.35,-.17),t.add(r);let s=[sf(Wr,[0,-.06,.03],[0,.05,-.02],.066,.056),Jn(Wr,0,.09,-.045,.076,.07,.078),Jn(Xr,0,.064,-.125,.04,.034,.055),Jn(J0,0,.082,-.18,.017,.013,.012)];for(let d of[-1,1])s.push(Jn(J0,d*.034,.108,-.108,.012,.013,.009),Jn(16777215,d*.031,.113,-.116,.003,.003,.002)),s.push(ha(Xr,d*.035,.138,-.105,.045,-.9),ha(Xr,d*.026,.035,-.135,.06,Math.PI+.35),ha(Kl,d*.06,.14,-.03,.05,.3));ua(r,s);let o=[-1,1].map(d=>{let f=new Ft;return f.position.set(d*.055,.142,-.03),r.add(f),ua(f,[jl(new Gs(.032,.085,6),Kl).scale(1,1,.45).translate(0,.036,0)]),f}),a=[[-.055,-.12],[.055,-.12],[-.058,.13],[.058,.13]].map(([d,f])=>{let g=new Ft;return g.position.set(d,.22,f),t.add(g),ua(g,[sf(Wr,[0,.02,0],[0,-.17,0],.03,.02),Jn(Xr,0,-.2,-.012,.025,.02,.034)]),g}),l=0,c=0,h=0,u=0;return n.pose=(d,f,g)=>{let x=1-Math.exp(-f*8),m=d.mood==="alert"||d.mood==="uneasy",p=d.mood==="working",_=d.mood==="lying down",y=d.swimming?2.4:d.pace||0;l+=f*(y?5+y*3.1:0),c+=((_?1:0)-c)*(1-Math.exp(-f*3)),h+=((m?1:0)-h)*x,u+=((d.mood==="here"&&Math.sin(g*.6)>.75?.42:0)-u)*x,t.position.y=-.135*c+Math.abs(Math.sin(l))*Math.min(.045,y*.008)+.004*Math.sin(g*2.2),a.forEach((E,M)=>{E.rotation.x=Math.min(.75,y*.17)*Math.sin(l+(M===0||M===3?0:Math.PI))+c*(M<2?1.45:-1.45)}),r.rotation.set(d.mood==="uneasy"?-.25:d.mood==="reporting"?.45:p?-.6+.12*Math.sin(g*6):-.42*c+.1*h+.05*Math.sin(g*.9),0,u),r.position.y=.35-.05*c,o[0].rotation.set(.1-.15*h,0,.35-.3*h),o[1].rotation.set(-1.5+1.15*h+.12*Math.sin(l),0,-.5+.2*h);let v=d.mood==="happy"?17:m?0:_?3:9;i.rotation.set(d.mood==="uneasy"?1.7:c*.9,0,m?0:(d.mood==="happy"?.85:.42)*Math.sin(g*v)),t.rotation.z=d.mood==="happy"?.09*Math.sin(g*17):0},n}function th(){let n=null;return{hear(t,e){let i=e-t;n===null||Math.abs(i-n)>5e3?n=i:n=i<n?n+(i-n)*.25:n+Math.min(1,(i-n)*.005)},then:t=>t-(n??0)-800}}function Ql(n=14,t=n){let e=[],i=-1/0,r=-1/0;return{get last(){return e.at(-1)},push(s,o){if(s<=i)return;i=s;let a=e.at(-1),l={t:s,x:o.x,y:o.y??0,z:o.z,yaw:o.yaw??0,d:o};if(!a)return void(e=[l]);let c=Math.hypot(l.x-a.x,l.z-a.z);if(c>45)return void(e=[l]);let h=s-a.t>1200;(h||r>a.t)&&e.push({...a,t:Math.max(h?s-250:0,r,a.t+1)}),l.t=Math.min(s+2500,Math.max(s,e.at(-1).t+1,e.at(-1).t+c/(h?t:n)*1e3)),l.t<=e.at(-1).t&&(l.t=e.at(-1).t+1),e.push(l),e.length>24&&e.shift()},read(s){if(!e.length)return null;for(r=s;e.length>3&&e[2].t<s;)e.shift();let o=e.findIndex(x=>x.t>s);if(o<=0){let x=o===0?e[0]:e.at(-1);return{...x.d,x:x.x,y:x.y,z:x.z,yaw:x.yaw,pace:0}}let a=e[o-1],l=e[o],c=l.t-a.t,h=(s-a.t)/c,u=(x,m,p,_)=>{let y=m&&(p[x]-m[x])/(p.t-m.t),v=_&&(_[x]-p[x])/(_.t-p.t);return m===void 0?v:_===void 0?y:y*v<=0?0:2*y*v/(y+v)},d={...a.d},f=0,g=0;for(let x of["x","y","z"]){let m=u(x,e[o-2],a,l)*c,p=u(x,a,l,e[o+1])*c,_=l[x]-a[x];d[x]=a[x]+m*h+(3*_-2*m-p)*h*h+(m+p-2*_)*h*h*h;let y=(m+2*(3*_-2*m-p)*h+3*(m+p-2*_)*h*h)/c*1e3;x==="x"&&(f=y),x==="z"&&(g=y)}return d.yaw=a.yaw+Math.atan2(Math.sin(l.yaw-a.yaw),Math.cos(l.yaw-a.yaw))*h,d.pace=Math.hypot(f,g),d}}}function gi(n){let t=th(),e=new Map,i=-1/0;return{feed(r,s,o=performance.now()){if(s<i-5e3)e.clear();else if(s<i+100)return;i=s,t.hear(s,o);let a=new Set;for(let l of r){a.add(l.id),e.has(l.id)||e.set(l.id,{track:Ql(n)});let c=e.get(l.id);c.gone&&Object.assign(c,{track:Ql(n),gone:null}),c.track.push(s,l)}for(let[l,c]of e)a.has(l)||(c.gone??=s)},list(r=performance.now()){let s=t.then(r),o=[];for(let[a,l]of e)l.gone&&s>l.gone?e.delete(a):o.push(l.track.read(s));return o}}}function j0(n,t,e){let i=new Map,r=gi(),s=[],o=0,a=()=>s.find(c=>Math.hypot(c.x-t.x,c.z-t.z)<2.2);function l(c,h){let u=!1,d=new Set;s=r.list();for(let f of s){d.add(f.id);let g=i.get(f.id);g||(g=K0(),g.position.set(f.x,f.y,f.z),g.rotation.y=f.yaw,i.set(f.id,g),n.add(g)),g.position.x=f.x,g.position.z=f.z,g.position.y=f.swimming?f.y+.03*Math.sin(h*5):e(g.position.x,g.position.z);let x=Math.atan2(Math.sin(f.yaw-g.rotation.y),Math.cos(f.yaw-g.rotation.y));g.rotation.y+=Dt(x,-1.5,1.5)*(1-Math.exp(-c*8));let m=Math.hypot(g.position.x-t.x,g.position.z-t.z);g.visible=m<160,u||=m<80,g.visible&&g.pose(f,c,h)}for(let[f,g]of i)d.has(f)||(n.remove(g),i.delete(f));o=u?Math.floor(h*4):0}return{update:(c,h=performance.now())=>r.feed(c||[],h),draw:l,near:a,get stamp(){return o}}}var lr=.32,fa=new Map;function qr(n,t,e){let i=[],r=Math.floor((n-e)/dn),s=Math.floor((t-e)/dn),o=Math.floor((n+e)/dn),a=Math.floor((t+e)/dn);for(let l=r;l<=o;l++)for(let c=s;c<=a;c++){let h=l+","+c,u=fa.get(h);u||(u=Ka(l,c),fa.size>=32&&fa.delete(fa.keys().next().value),fa.set(h,u));for(let d of u)Math.abs(d.x-n)<=e&&Math.abs(d.z-t)<=e&&i.push(d)}return i}function eh(n,t,e,i,r,s){let o=i*i+r*r,a=1,l=null;if(o>1e-14)for(let c of n){let h=c.x-t,u=c.z-e,d=h*i+u*r;if(d<=0)continue;let f=c.radius+s,g=h*r-u*i,x=f*f*o-g*g;if(x<=0)continue;let m=(d-Math.sqrt(x))/o;m<a&&(a=Math.max(0,m),l=c)}return{fraction:a,tree:l}}function Q0(n,t,e,i,r,s,o){for(let a of n){let l=a.w+s,c=a.d+s,h=a.x-t,u=a.z-e,d=(h-Math.sign(i)*l)/i,f=(u-Math.sign(r)*c)/r;i&&d>=0&&d<o&&Math.abs(u-r*d)<=c&&(o=d),r&&f>=0&&f<o&&Math.abs(h-i*f)<=l&&(o=f)}return o}function tm(n,t,e,i,r){let s=qr(n,t,Math.hypot(e,i)+1);return eh(s,n,t,e,i,lr).fraction===1&&Q0(r,n,t,e,i,lr,1)===1}function em(n,t,e,i,r=[]){let s=eh(qr(n,t,Math.hypot(e,i)+.6),n,t,e,i,.19).fraction;return Q0(r,n,t,e,i,.19,s)}function gw(n,t,e,i){let r=n.x,s=n.z,o=t,a=e;for(let l of i){let c=l.w+lr,h=l.d+lr;Math.abs(l.x-r)>=c&&Math.abs(l.x-r-o)<c&&Math.abs(l.z-s)<h&&(o=0),Math.abs(l.z-s)>=h&&Math.abs(l.z-s-a)<h&&Math.abs(l.x-r-o)<c&&(a=0)}return[o,a]}function xw(n,t){let e=0;if(!t.airborne&&!t.swimming){let i=Ja(t.x,t.z);if(i>.74){let r=tt(t.x,t.z);r>.75&&r<85&&(e=.16*me(.74,.96,i))}}for(let i of n){let r=Math.hypot(i.x-t.x,i.z-t.z),s=i.size*.18+.32;if(r>=s)continue;let o=(t.airborne?t.y:tt(t.x,t.z))+1.78-.54*(t.crouch||0),a=i.y+.125*i.size,l=me(a-.35,a+.35,o);e=Math.max(e,.41*l*(1-me(i.radius+lr,s,r)))}return e}function Qs(n,t,e,i=[],r=()=>!1){let s=Math.hypot(t,e),o=qr(n.x,n.z,s+3.6),a=Math.ceil(s/.2),l=n.x,c=n.z,h=!1,u=0,d=!1,f=!1;for(let g=0;g<a;g++){let x=r(n.x,n.z)?0:xw(o,n);f||=x>0;let m=t*(1-x)/a,p=e*(1-x)/a;for(let _=0;_<3;_++){let{fraction:y,tree:v}=eh(o,n.x,n.z,m,p,lr),E=v?Math.max(0,y-1e-6):1,[M,T]=gw(n,m*E,p*E,i);if(M!==m*E||T!==p*E){h=!0,d=!0,eh(o,n.x,n.z,M,T,lr).tree||(n.x+=M,n.z+=T,u+=Math.hypot(M,T));break}if(n.x+=m*E,n.z+=p*E,u+=Math.hypot(m,p)*E,!v)break;d=!0;let C=n.x-v.x,w=n.z-v.z,b=(p*C-m*w)*(1-E)/(C*C+w*w);if(m=-w*b,p=C*b,m*m+p*p<1e-14)break}}return!d&&!f&&(n.x=l+t,n.z=c+e,u=s),{distance:u,blocked:d,slowed:f,wall:h}}var nm=qr;function kn(n,t,e=1.8){let i=null,r=e;for(let s of qr(n,t,e+.5)){let o=Math.hypot(s.x-n,s.z-t)-s.radius;o<r&&(r=o,i=s)}return i}function im(n){let t=qr(n.x,n.z,4),e=(i,r)=>t.every(s=>Math.hypot(s.x-i,s.z-r)>=s.radius+lr);if(e(n.x,n.z))return n;for(let i=.1;i<=3;i+=.1)for(let r=0;r<24;r++){let s=r*Math.PI/12+n.yaw,o=n.x+i*Math.sin(s),a=n.z+i*Math.cos(s);if(e(o,a)&&tt(o,a)>.4)return{...n,x:o,z:a}}return n}function to(n,t,e,i=1.31,r=1.43){let s=Math.cos(e),o=Math.sin(e);return qr(n,t,2.4).every(a=>{let l=a.x-n,c=a.z-t,h=Math.max(0,Math.abs(s*l-o*c)-i),u=Math.max(0,Math.abs(o*l+s*c)-r);return Math.hypot(h,u)>a.radius})}var On=5,Yr=(n,t)=>{let e=tt(n,t);return e>.7&&e<82};function of(n,t){let e=_=>[Math.round(_.x/On),Math.round(_.z/On)],[i,r]=e(n),[s,o]=e(t),a=14,l=Math.min(i,s)-a,c=Math.max(i,s)+a,h=Math.min(r,o)-a,u=Math.max(r,o)+a,d=(_,y)=>_+","+y,f=new Map([[d(i,r),0]]),g=new Map,x=[[0,i,r]],m=new Set;for(;x.length;){let _=0;for(let M=1;M<x.length;M++)x[M][0]<x[_][0]&&(_=M);let[,y,v]=x.splice(_,1)[0],E=d(y,v);if(!m.has(E)){if(m.add(E),y===s&&v===o)break;for(let M=-1;M<=1;M++)for(let T=-1;T<=1;T++){let C=y+M,w=v+T,b=d(C,w);if(!M&&!T||C<l||C>c||w<h||w>u||m.has(b)||!Yr(C*On,w*On))continue;let R=Math.hypot(M,T)*On,U=Math.abs(tt(C*On,w*On)-tt(y*On,v*On))/R,k=f.get(E)+R*(1+9*U*U);k<(f.get(b)??1/0)&&(f.set(b,k),g.set(b,[y,v]),x.push([k+Math.hypot(C-s,w-o)*On,C,w]))}}}let p=[{x:t.x,z:t.z}];for(let _=g.get(d(s,o));_;_=g.get(d(..._)))p.unshift({x:_[0]*On,z:_[1]*On});return p[0]=p.length>1?{x:n.x,z:n.z}:p[0],yw(p)}function yw(n){for(let t=0;t<3;t++)n=n.map((e,i)=>i&&i<n.length-1?{x:(n[i-1].x+2*e.x+n[i+1].x)/4,z:(n[i-1].z+2*e.z+n[i+1].z)/4}:e);return n.map((t,e)=>{let i=e&&e<n.length-1&&kn(t.x,t.z,.8);if(!i)return t;let r=Math.hypot(t.x-i.x,t.z-i.z)||1,s=i.radius+1;return{x:i.x+(t.x-i.x)/r*s,z:i.z+(t.z-i.z)/r*s}})}var sm={x:-8,z:100},eo=[{x:-8,z:206},{x:-38,z:238}],om=n=>n===void 0?"feed":n<4.5||n>=22?"night":n<10||n>=16?"feed":"bed",_w,nh=()=>_w||=eo.map(n=>of(sm,n)),am=[{kind:"doe",room:.85,bold:!0,mark:!0},{kind:"doe",room:1.1,mother:!0},{kind:"buck",room:1.2},{kind:"doe",room:1.4},{kind:"fawn",room:1}],af=.25,cm=90,lf=-.4;function lm(n,t,e=1){let i=n<0?le(38,60,n/lf):le(38,10,n);return e*i*Dt(.55+.107*t,.55,1.8)}function hm(n,t,e,i){let r=Math.hypot(e-n,i-t);if(r>cm||r>45&&Mn((n+e)/2,(t+i)/2)>.54)return!1;let s=Math.max(0,tt(n,t))+1.4,o=Math.max(0,tt(e,i))+1.4,a=Math.ceil(r/4);for(let l=1;l<a;l++){let c=l/a;if(tt(le(n,e,c),le(t,i,c))>le(s,o,c))return!1}return!0}var vw=(n,t)=>n<8+3*Math.min(t,9);function Mw(n,t){let e=n.x;for(;e<n.x+160&&tt(e+.5,t)>0;)e+=.5;for(;tt(e+.02,t)>0;)e+=.02;return{x:e,z:t}}function um({home:n=sm,seed:t=947,known:e=[],hour:i}={}){let r={home:n,at:n,part:"feed",bed:0,seed:t>>>0,left:0,alarm:0,walls:[],known:new Map(e.map(([s,o])=>[s,Dt(Number(o)||0,lf,1)])),seen:new Map};return r.thirst=150+200*da(r),r.interest=30+60*da(r),r.deer=am.map((s,o)=>{let a=n.x+Math.sin(o*2.4)*(4+2*o),l=n.z+Math.cos(o*2.4)*(4+2*o);return{...s,id:o,x:a,z:l,y:tt(a,l),yaw:o*1.7,pace:0,mood:"grazing",goal:null,wait:o*2,heed:10,errand:null,file:null,lying:!1,up:0,rest:0}}),ww(r,i)}function ww(n,t){let e=om(t);if(n.alarm=0,n.startled=!1,e===n.part&&e==="feed")return n;n.part=e,n.at=e==="bed"?eo[n.bed]:n.home;for(let i of n.deer){let r=e==="feed"?{x:n.at.x+Math.sin(i.id*2.4)*(4+2*i.id),z:n.at.z+Math.cos(i.id*2.4)*(4+2*i.id)}:pa(n.at,i);Object.assign(i,r,{y:tt(r.x,r.z),goal:null,errand:null,file:null,lying:e!=="feed",mood:"grazing",rest:$e(n,120,900),up:0})}return n}function pa(n,t){let e=am.findIndex(i=>i.mother);if(t.kind==="fawn"){let i=pa(n,{id:e,kind:"doe"});return rm(i.x,i.z,1.7)}return rm(n.x,n.z,3.5+1.6*t.id,t.id*1.9)}function rm(n,t,e,i=0){for(let r=0;r<16;r++){let s=i+(r%2?-1:1)*Math.ceil(r/2)*.4,o={x:n+Math.sin(s)*e,z:t+Math.cos(s)*e};if(Yr(o.x,o.z)&&!kn(o.x,o.z,1))return o}return{x:n,z:t}}var bw=[1,4,0,3,2];function cf(n,t,e){n.at=t,e||=of(n.deer[1],t);for(let i of n.deer){let r=0;e.forEach((s,o)=>{Math.hypot(s.x-i.x,s.z-i.z)<Math.hypot(e[r].x-i.x,e[r].z-i.z)-.01&&(r=o)}),Object.assign(i,{file:{way:e,n:r,delay:bw.indexOf(i.id)*5+$e(n,0,2),time:60},goal:null,errand:null,lying:!1,up:0})}}function Sw(n,t){if(t===n.part)return;let e=n.part;n.part=t,t==="bed"?cf(n,eo[n.bed],nh()[n.bed]):e==="bed"&&(cf(n,n.home,nh()[n.bed].toReversed()),n.thirst=20)}function da(n){return n.seed=Math.imul(n.seed,1664525)+1013904223>>>0,n.seed/4294967296}var $e=(n,t,e)=>t+(e-t)*da(n),Tw=.1;function Zr(n,t,e,i,r,s,o=!1){let a=Math.atan2(t,e),l=tt(n.x,n.z),c=o?0:Math.min(4,i),h=(u,d)=>Yr(u,d)||o&&tt(u,d)>-.05||tt(u,d)>l&&l<.8;for(let u of[0,.5,-.5,1,-1,1.6,-1.6,2.4,-2.4]){let d=a+u,f=Math.sin(d),g=Math.cos(d);if(!(!h(n.x+f*c,n.z+g*c)&&c)&&h(n.x+f*i*r,n.z+g*i*r)){Qs(n,f*i*r,g*i*r,s),n.y=tt(n.x,n.z),n.yaw=Math.atan2(-f,-g),n.pace=i;return}}}function Ew(n,t,e){let i=new Set,r=new Map,s=null;for(let o of n.deer)o.sensed=null;for(let o of t){let a=o.id??o.key;i.add(a);let l=n.seen.get(a);l||n.seen.set(a,l={x:o.x,z:o.z,pace:0,rest:0});let c=Math.hypot(o.x-l.x,o.z-l.z);l.pace=c>40?0:l.pace+(c/e-l.pace)*(1-Math.exp(-e/2)),l.x=o.x,l.z=o.z,l.rest=o.seated&&l.pace<.6?l.rest+e:0;let h=le(1,.65,Dt(l.rest/600));if(o.under)continue;let u=n.known.get(o.key)||0,d=1/0,f=1/0;for(let g of n.deer){let x=Math.hypot(o.x-g.x,o.z-g.z);x>cm||!vw(x,l.pace)&&!hm(g.x,g.z,o.x,o.z)||(x<60&&(!g.sensed||x<g.sensed.d)&&(g.sensed={key:o.key,x:o.x,z:o.z,d:x,pace:l.pace,familiar:u}),d=Math.min(d,x),f=Math.min(f,x-lm(u,l.pace,g.room)*h*(g.lying?.8:1)))}d!==1/0&&(f<0?((!s||f<s.margin)&&(s={...o,margin:f}),r.set(o.key,Math.min(r.get(o.key)??0,l.pace>5?-.15:-.08))):l.pace<.6&&d<75&&!r.has(o.key)&&r.set(o.key,e/480))}if(n.alarm<=0)for(let[o,a]of r)n.known.set(o,Dt((n.known.get(o)||0)+a,lf,1));for(let o of n.seen.keys())i.has(o)||n.seen.delete(o);return s}function Aw(n,t,e){if(t.mood="grazing",t.lying){if((t.rest-=e)>0)return;t.lying=!1,t.up=$e(n,50,110),t.wait=$e(n,8,20)}let i=pa(n.at,t);if((t.up-=e)>0&&Math.hypot(i.x-t.x,i.z-t.z)<9){if(t.goal){let a=t.goal.x-t.x,l=t.goal.z-t.z;Math.hypot(a,l)<.5||(t.goal.time-=e)<0?t.goal=null:Zr(t,a,l,.6,e,n.walls)}else if((t.wait-=e)<0){let a=da(n)*Math.PI*2;t.goal={x:i.x+Math.sin(a)*3,z:i.z+Math.cos(a)*3,time:12},t.wait=$e(n,10,25)}return}let r=i.x-t.x,s=i.z-t.z,o=Math.hypot(r,s);if(o>.4&&t.up>-45)return Zr(t,r,s,Math.min(.9,o/e),e,n.walls);t.goal=null,t.lying=!0,t.rest=n.part==="night"?$e(n,240,600):$e(n,480,1e3)}function Cw(n,t){let e=da(n)*Math.PI*2,i=t.kind==="fawn"&&n.deer.find(c=>c.mother),r=n.at.x-t.x,s=n.at.z-t.z,o=Math.hypot(r,s);t.wait=$e(n,6,18);let a,l;if(i)a=i.x+Math.sin(e)*2.5,l=i.z+Math.cos(e)*2.5,t.wait*=.4;else if(o>18){let c=Math.min(14,o)/o;a=t.x+r*c+Math.sin(e)*3,l=t.z+s*c+Math.cos(e)*3,t.wait*=.3}else{let c=$e(n,3,14);a=n.at.x+Math.sin(e)*c,l=n.at.z+Math.cos(e)*c}Yr(a,l)&&(t.goal={x:a,z:l,time:30})}function Rw(n,t,e,i){n.alarm<=0&&Sw(n,om(i));let r=Ew(n,t,e);r?(n.alarm=$e(n,3.5,5),n.from={x:r.x,z:r.z},n.thirst=Math.max(n.thirst,90),n.startled=!0):n.alarm=Math.max(0,n.alarm-e),n.startled&&n.alarm<=0&&(n.startled=!1,n.part==="bed"&&cf(n,eo[n.bed=1-n.bed]));let s=n.deer.some(a=>a.file);if(n.alarm<=0&&n.part==="feed"&&!s&&(n.thirst-=e)<0){n.thirst=$e(n,420,780);for(let a of n.deer){let l=Mw(n.home,n.home.z+(a.id-2)*3.2);a.errand={...l,delay:$e(n,0,9),drink:$e(n,20,45),time:240},a.goal=null}}n.interest-=e,n.interest<-45&&(n.interest=$e(n,120,360));let o=n.deer.find(a=>a.sensed&&a.heed>0);for(let a of n.deer){if(a.pace=0,a.facing=null,n.alarm>0){a.mood="leaving",a.goal=a.errand=a.file=null,a.lying=!1,a.up=$e(n,40,120),a.wait=$e(n,2,6),Zr(a,a.x-n.from.x,a.z-n.from.z,a.kind==="fawn"?9.8:10.4,e,n.walls);continue}let l=a.sensed,c=l||o!==a&&o;if(a.heed=c?a.heed-e*(l?.pace>2&&a.heed>0?.3:1):Math.min(a.heed+e,8+a.id),l?.pace>2&&a.heed<-6&&(a.heed=$e(n,4,9)),c&&a.heed>0){a.mood=l?"watching":"alert",a.facing=l?l.key:null,a.lying||(a.yaw=Math.atan2(a.x-c.x,a.z-c.z));continue}if(a.file){let h=a.file,u=h.way[h.n];if(a.mood="grazing",(h.delay-=e)>0)continue;let d=u.x-a.x,f=u.z-a.z;Math.hypot(d,f)<1.6||(h.time-=e)<0?(h.time=30,++h.n>=h.way.length&&(a.file=null)):Zr(a,d,f,a.kind==="fawn"?1.25:1.15,e,n.walls);continue}if(n.part!=="feed"){Aw(n,a,e);continue}if(a.lying=!1,a.errand){let h=a.errand,u=h.x-a.x,d=h.z-a.z;if(a.mood="grazing",(h.delay-=e)>0)continue;(h.time-=e)<0?a.errand=null:Math.hypot(u,d)>Tw?Zr(a,u,d,Math.min(1.2,Math.hypot(u,d)/e),e,n.walls,Math.hypot(u,d)<6):(a.mood="drinking",a.yaw=-Math.PI/2,(h.drink-=e)<0&&(a.errand=null));continue}if(a.bold&&n.interest<0&&l&&l.familiar>.7&&l.pace<.2&&l.d<40){let h=l.x-a.x,u=l.z-a.z;a.facing=l.key,l.d>lm(l.familiar,0,1.4)+2?(a.mood="approaching",Zr(a,h,u,.7,e,n.walls)):(a.mood="watching",a.yaw=Math.atan2(-h,-u));continue}if(a.mood="grazing",a.goal){let h=a.goal.x-a.x,u=a.goal.z-a.z;Math.hypot(h,u)<.8||(a.goal.time-=e)<0?a.goal=null:Zr(a,h,u,.8,e,n.walls)}else(a.wait-=e)<0&&Cw(n,a)}}function fm(n,t,e,i){for(n.left=Math.min(10,n.left+Math.max(0,e));n.left>=af;)Rw(n,t,af,i),n.left-=af}var dm=(n,t)=>n.known.delete(t);var pm=n=>[...n.known].map(([t,e])=>[t,Math.round(e*1e3)/1e3]),mm=n=>n.deer.map(({id:t,kind:e,mark:i,x:r,z:s,y:o,yaw:a,pace:l,mood:c,lying:h})=>({id:t,kind:e,mark:i,x:r,z:s,y:o,yaw:a,pace:l,mood:c,...h&&{lying:h}}));var Iw=[.24,.17,.1];function Pw(n){let t=[],e=[],i=[],r=0;for(let s=1;s<n.length;s++){let o=n[s-1],a=n[s],l=Math.hypot(a.x-o.x,a.z-o.z),c=Math.max(1,Math.ceil(l/.8)),h=(a.z-o.z)/(l||1),u=-(a.x-o.x)/(l||1);for(let d=s===1?0:1;d<=c;d++){let f=o.x+(a.x-o.x)*d/c,g=o.z+(a.z-o.z)*d/c,x=Math.min(1,Math.min(r,400)/14),m=(.6+.35*Ue(f*.21,g*.21))*x,p=.22+.1*Ue(f*.6+9,g*.6);r+=l/c;for(let[y,v]of[[-p*2.1,0],[0,m],[p*2.1,0]]){let E=f+h*y,M=g+u*y;t.push(E,tt(E,M)+.06,M),e.push(...Iw,v)}let _=t.length/3/3-1;if(_){let y=(_-1)*3;for(let v of[0,1])i.push(y+v,y+v+1,y+v+3,y+v+1,y+v+4,y+v+3)}}}return[t,e,i]}function Dw({x:n,z:t},e){let i=[n,tt(n,t)+.04,t],r=[.42,.37,.2,.5],s=[],o=18;for(let a=0;a<o;a++){let l=a/o*Math.PI*2,c=e*(.85+.25*Ue(n+Math.cos(l)*2,t+Math.sin(l)*2)),h=n+Math.cos(l)*c*1.35,u=t+Math.sin(l)*c;i.push(h,tt(h,u)+.04,u),r.push(.42,.37,.2,0),s.push(0,1+(a+1)%o,1+a)}return[i,r,s]}function gm(n){let t=new xe({vertexColors:!0,transparent:!0,depthWrite:!1,roughness:1,polygonOffset:!0,polygonOffsetFactor:-8,polygonOffsetUnits:-8,side:Re}),e=([i,r,s])=>{let o=new se;o.setAttribute("position",new Vt(i,3)),o.setAttribute("color",new Vt(r,4)),o.setIndex(s),o.computeVertexNormals();let a=new Lt(o,t);a.layers.set(1),n.add(a)};for(let i of nh())e(Pw(i));for(let i of eo)for(let[r,s]of["doe","doe","buck","doe","fawn"].entries())e(Dw(pa(i,{id:r,kind:s}),s==="fawn"?.42:.68))}var $r=.25,uf=[{x:13,z:15},{x:-9,z:78},{x:16,z:110}],Lw=[[-6.5,-3.7],[8.6,-3.7],[1.9,12.6],[-13.5,129],[-9.9,143.5]],Uw,zw=()=>Uw||=Lw.map(([n,t])=>kn(n,t,1.5)).filter(Boolean);function xm(n,t,e){return n==="squirrel"?t>=6&&t<18.5:t>=5&&t<9.5||t>=16&&t<21.5?!0:e%2===0}var ym=n=>(n.seed=Math.imul(n.seed,1664525)+1013904223>>>0)/4294967296,Ge=(n,t,e)=>t+(e-t)*ym(n);function _m({hour:n=12,seed:t=412}={}){let e={seed:t,left:0,walls:[],seen:new Map,hour:n,snacks:[],tossed:0,fires:[],others:[]};return e.animals=[...uf.flatMap((i,r)=>[0,1].map(s=>({kind:"rabbit",home:i,n:s,id:`rabbit-${r}-${s}`}))),...zw().map((i,r)=>({kind:"squirrel",home:i,n:r,id:"squirrel-"+r}))],Nw(e,n)}function Nw(n,t){n.hour=t;for(let e of n.animals)Object.assign(e,{...Mm(n,e)||e.home,yaw:Ge(n,0,6),pace:0,up:0,mood:"feeding",goal:null,wait:Ge(n,0,8),heed:0,fear:null,after:null,treat:0}),e.hidden=!xm(e.kind,t,e.n),e.hidden&&vm(e),e.y=tt(e.x,e.z);return n}var vm=n=>Object.assign(n,{x:n.home.x,z:n.home.z,pace:0,up:0,goal:null});function Mm(n,t){let[e,i]=t.kind==="rabbit"?[1.5,8]:[1.4,6];for(let r=0;r<8;r++){let s=Ge(n,0,Math.PI*2),o=Ge(n,e,i),a=t.home.x+Math.sin(s)*o,l=t.home.z+Math.cos(s)*o;if(Yr(a,l)&&!kn(a,l,.5))return{x:a,z:l}}return null}var Fw=300,kw=12;function wm(n,t){if(t.under||t.swimming||t.airborne)return"Find your feet first";if(n.snacks.length>=kw)return"There are plenty on the ground already";let e=Ge(n,2.2,3),i=Ge(n,-.2,.2);for(let r of[0,.6,-.6,1.2,-1.2,1.9,-1.9,2.6,-2.6,Math.PI]){let s=t.yaw+i+r,o=t.x-Math.sin(s)*e,a=t.z-Math.cos(s)*e;if(!(tt(o,a)<.3||kn(o,a,.35)||n.fires.some(l=>Math.hypot(l.x-o,l.z-a)<1.5)))return n.snacks.push({id:"snack-"+ ++n.tossed,x:o,z:a,left:Fw}),"You toss a marshmallow. Now keep still"}return"It would only float away. Find some dry ground"}function Ow(n,t,e){let i=null;for(let r of n.snacks){let s=Math.hypot(r.x-t.x,r.z-t.z);s>13||i&&s>=i.d||e.some(o=>o.pace>.5&&Math.hypot(o.x-r.x,o.z-r.z)<9)||n.animals.some(o=>o!==t&&o.after===r.id)||(i={s:r,d:s})}return i?.s??null}function Bw(n,t){let e=null;for(let i of t){let r=Math.hypot(i.x-n.x,i.z-n.z);if(r>26)continue;let s=n.kind==="rabbit",o=n.after&&i.pace<.5?.9:i.dog?i.pace>.4?7.5:3:((s?4.4:3.2)+1.05*Math.min(9,i.pace))*i.ease,a=r-o;(!e||a<e.margin)&&(e={...i,d:r,margin:a})}return e}function hf(n,t,e,i,r){let s=e.x-t.x,o=e.z-t.z,a=Math.hypot(s,o);if(a<.05)return a;let l=Math.min(a,i*r),c=t.x,h=t.z;return Qs(t,s/a*l,o/a*l,n.walls),t.yaw=Math.atan2(-s,-o),t.pace=Math.hypot(t.x-c,t.z-h)/r,Math.hypot(e.x-t.x,e.z-t.z)}function Vw(n,t,e){for(let i of n.animals){i.pace=0;let r=xm(i.kind,n.hour,i.n),s=Bw(i,t);if(i.hidden){if((i.wait-=e)<0&&r&&!(s&&s.margin<3)&&(Object.assign(i,{hidden:!1,mood:"watchful",heed:4,wait:0}),i.kind==="squirrel")){let u=Ge(n,0,Math.PI*2);Object.assign(i,{x:i.home.x+Math.sin(u)*(i.home.radius+.05),z:i.home.z+Math.cos(u)*(i.home.radius+.05),yaw:u,up:5,mood:"coming down",den:i.home}),i.y=tt(i.home.x,i.home.z)+i.up}continue}if(i.kind==="squirrel"&&i.up>0){Hw(n,i,s,e);continue}if(i.mood!=="bolting"&&(s&&s.margin<0||!r)&&(i.fear=s&&s.margin<0?s.id:null,i.mood=i.fear?"bolting":"going home",i.goal=i.after=null,i.den=i.fear&&i.kind==="squirrel"?Gw(i,s):i.home),i.mood==="bolting"||i.mood==="going home"){let u=i.mood==="bolting"?i.kind==="rabbit"?8.5:7:1.4,d=i.den.radius??0;i.zig=((i.zig||0)+e*7)%(Math.PI*2);let f=Math.hypot(i.den.x-i.x,i.den.z-i.z),g=i.kind==="rabbit"&&i.fear&&f>2.5?Math.sin(i.zig)*1.1:0,x=(i.den.x-i.x)/(f||1),m=(i.den.z-i.z)/(f||1),p=i.fear&&s&&s.d<4.5&&f>1?(4.5-s.d)*1.6:0,_=Math.sign((s?.x-i.x)*m-(s?.z-i.z)*x)||1,y=p&&(s.x-i.x)*x+(s.z-i.z)*m>0?p:0,v={x:i.den.x+m*g,z:i.den.z-x*g};y&&Object.assign(v,{x:i.x+x*1.5-m*_*y,z:i.z+m*1.5+x*_*y}),hf(n,i,v,u,e);let E=Math.hypot(i.den.x-i.x,i.den.z-i.z);if(i.y=tt(i.x,i.z),i.long=(i.long||0)+e,E-d<.55||i.long>15){if(i.long=0,i.kind==="squirrel"){let M=Math.atan2(i.x-i.den.x,i.z-i.den.z);i.x=i.den.x+Math.sin(M)*(d+.05),i.z=i.den.z+Math.cos(M)*(d+.05),i.yaw=M,i.up=.1,i.top=i.fear||i.treat>0?Ge(n,1.9,2.8):6,i.wait=Ge(n,12,26),i.mood="climbing"}else vm(i),i.hidden=!0,i.wait=i.fear?Ge(n,45,110):Ge(n,20,60);i.kind==="rabbit"&&(i.fear=null)}continue}let o=Ow(n,i,t);if(i.after=o?.id??null,o){let u=Math.hypot(o.x-i.x,o.z-i.z);if(i.nerve=(i.nerve??0)-e,u<.3){if(n.snacks=n.snacks.filter(d=>d!==o),i.after=i.goal=null,i.treat=Ge(n,9,16),i.kind==="squirrel"){i.mood="going home",i.den=i.home;continue}}else if(i.nerve>0){i.mood="creeping",hf(n,i,o,1.7,e),i.y=tt(i.x,i.z);continue}else{i.mood="wondering",s&&(i.yaw=Math.atan2(i.x-s.x,i.z-s.z)),i.nerve<-Ge(n,.5,s&&s.d<4?3:1.6)&&(i.nerve=Ge(n,.4,.9));continue}}if(i.treat>0){i.treat-=e,i.mood="eating";continue}if(s&&s.margin<6&&i.heed>-5){if(i.heed-=e,i.heed>0){i.mood="watchful",i.yaw=Math.atan2(i.x-s.x,i.z-s.z);continue}}else(!s||s.margin>=6)&&(i.heed=Math.min(6,i.heed+e));if(i.goal){i.mood="feeding";let u=hf(n,i,i.goal,i.kind==="rabbit"?1.5:2.2,e);i.y=tt(i.x,i.z),(u<.2||(i.goal.time-=e)<0)&&(i.goal=null);continue}if((i.wait-=e)>0||(i.wait=Ge(n,2.5,9),i.mood=ym(n)<.18?"washing":"feeding",i.mood==="washing"))continue;let a=Mm(n,i);if(!a)continue;let l=a.x-i.x,c=a.z-i.z,h=Math.min(1,Ge(n,.8,2.4)/(Math.hypot(l,c)||1));i.goal={x:i.x+l*h,z:i.z+c*h,time:4}}}function Gw(n,t){let e=n.home,i=1/0;for(let r of nm(n.x,n.z,9)){if(r.radius<.12||r.y<0)continue;let s=Math.hypot(r.x-n.x,r.z-n.z),o=Math.hypot(r.x-t.x,r.z-t.z),a=s+Math.max(0,s+2.5-o)*4-(Math.hypot(r.x-n.home.x,r.z-n.home.z)<.01?2:0);a<i&&(i=a,e=r)}return e}function Hw(n,t,e,i){let r=tt(t.den.x,t.den.z);if(t.mood==="climbing"){if(t.up=Math.min(t.top,t.up+2.4*i),t.pace=2.4,t.up>=t.top){if(t.pace=0,t.treat>0)return t.mood="eating";if(!t.fear)return Object.assign(t,{hidden:!0,wait:Ge(n,20,60)},{x:t.home.x,z:t.home.z,up:0});t.mood="scolding"}}else if(t.mood==="eating")(t.treat-=i)<=0&&(t.mood="coming down");else if(t.mood==="scolding")(t.wait-=i)<0&&!(e&&e.margin<2)?t.mood="coming down":e&&(t.fear=e.id);else if(e&&e.margin<0)t.mood="climbing",t.wait=Ge(n,8,16);else if(t.up-=1.1*i,t.pace=1.1,t.up<=0){let s=Math.atan2(t.x-t.den.x,t.z-t.den.z),o=t.den.radius+.4;Object.assign(t,{up:0,x:t.den.x+Math.sin(s)*o,z:t.den.z+Math.cos(s)*o,mood:"feeding",fear:null,wait:1,heed:3})}t.y=le(tt(t.x,t.z),r,Dt(t.up))+t.up}function bm(n,t,e,i,r=n.hour){for(n.hour=r,n.left=Math.min(10,n.left+Math.max(0,i));n.left>=$r;){let s=new Set,o=[];for(let a of t){s.add(a.id);let l=n.seen.get(a.id);l||n.seen.set(a.id,l={x:a.x,z:a.z,pace:0,rest:0});let c=Math.hypot(a.x-l.x,a.z-l.z);l.pace=c>40?0:l.pace+(c/$r-l.pace)*(1-Math.exp(-$r/1.2)),l.x=a.x,l.z=a.z,l.rest=a.seated&&l.pace<.6?l.rest+$r:0,a.under||o.push({id:a.id,x:a.x,z:a.z,pace:l.pace,ease:le(1,.4,Dt(l.rest/300))})}for(let a of n.seen.keys())s.has(a)||n.seen.delete(a);for(let a of e)o.push({id:a.id,x:a.x,z:a.z,pace:a.pace,ease:1,dog:!0});n.others=o,n.snacks=n.snacks.filter(a=>(a.left-=$r)>0),Vw(n,o,$r),n.left-=$r}}var Sm=n=>n.animals.filter(t=>!t.hidden).map(({id:t,kind:e,x:i,z:r,y:s,yaw:o,pace:a,mood:l,up:c,treat:h})=>({id:t,kind:e,x:i,z:r,y:s,yaw:o,pace:a,mood:l,up:c,...h>0&&{treat:!0}})),Tm=n=>n.snacks.map(({id:t,x:e,z:i})=>({id:t,x:e,z:i}));var Ww=new xe({vertexColors:!0,roughness:.95});function Xw(n,t){let e=new bt(t),i=new Float32Array(n.attributes.position.count*3);for(let r=0;r<i.length;r+=3)e.toArray(i,r);return n.setAttribute("color",new ue(i,3)),n}var oe=(n,t,e,i,r,s,o)=>Xw(new Ye(1,12,9),n).scale(r,s,o).translate(t,e,i);function Jr(n,t){let e=new Lt(Fn(t),Ww);e.layers.set(1),n.add(e)}var Kr=(n,t,e,i)=>{let r=new Ft;return r.position.set(t,e,i),n.add(r),r},hr=9206370,qw=7168594,ff=15854816,no=1906452,ur=10112806,ih=15325629;function Yw(){let n=new Ft,t=Kr(n,0,.05,.07);Jr(t,[oe(hr,0,.06,0,.075,.08,.095),oe(hr,0,.055,-.1,.06,.064,.085),oe(ff,0,.02,-.06,.05,.036,.1),oe(qw,0,.105,-.02,.05,.036,.1),oe(ff,0,.075,.1,.034,.034,.03),oe(hr,-.05,-.028,-.03,.022,.02,.07),oe(hr,.05,-.028,-.03,.022,.02,.07)]);let e=Kr(t,0,0,-.15);Jr(e,[oe(hr,-.027,-.02,0,.014,.036,.016),oe(hr,.027,-.02,0,.014,.036,.016)]);let i=Kr(t,0,.1,-.17);i.name="head",Jr(i,[oe(hr,0,.012,-.01,.044,.046,.058),oe(ff,0,-.012,-.045,.026,.02,.024),oe(no,0,.002,-.069,.007,.006,.005),oe(no,-.038,.022,-.022,.009,.011,.011),oe(no,.038,.022,-.022,.009,.011,.011)]);let r=Kr(i,0,.045,.015);Jr(r,[-1,1].flatMap(l=>[oe(hr,l*.02,.055,0,.014,.062,.009),oe(13213836,l*.02,.055,-.006,.008,.046,.006)])),n.scale.setScalar(1.25);let s=0,o=0,a=0;return n.pose=(l,c,h)=>{let u=l.mood==="bolting",d=1-Math.exp(-c*9);s+=c*(l.pace>.2?u?17:11:0);let f=l.pace>.2?Math.abs(Math.sin(s/2)):0;o+=((["watchful","washing","wondering","eating"].includes(l.mood)?.95:0)-o)*d,a+=((u?1.25:l.mood==="watchful"?-.1:.45)-a)*d,t.position.y=.05+f*(u?.15:.07),t.rotation.x=o+(f?.3*Math.cos(s/2):0),i.rotation.x=-o*.85+(l.mood==="feeding"&&!l.pace?-.45+.05*Math.sin(h*13):0)+(l.mood==="washing"?-.35+.16*Math.sin(h*11):0),r.rotation.x=a+(l.mood==="watchful"?.08*Math.sin(h*2.1):0),e.position.y=l.mood==="washing"?.06+.02*Math.sin(h*11):0},n}function Zw(){let n=new Ft,t=Kr(n,0,.035,.04);Jr(t,[oe(ur,0,.035,0,.042,.046,.065),oe(ur,0,.035,-.07,.034,.036,.055),oe(ih,0,.012,-.04,.027,.022,.07),...[-1,1].flatMap(a=>[oe(ur,a*.034,0,.01,.014,.022,.03),oe(ur,a*.026,-.008,-.09,.009,.024,.011)])]);let e=Kr(t,0,.066,-.115);e.name="head",Jr(e,[oe(ur,0,0,-.005,.028,.027,.036),oe(ih,0,-.012,-.026,.015,.012,.015),oe(no,0,-.004,-.041,.005,.004,.004),oe(ih,-.022,.008,-.016,.009,.011,.011),oe(ih,.022,.008,-.016,.009,.011,.011),oe(no,-.026,.008,-.018,.007,.008,.008),oe(no,.026,.008,-.018,.007,.008,.008),oe(ur,-.017,.032,.008,.007,.015,.006),oe(ur,.017,.032,.008,.007,.015,.006)]);let i=Kr(t,0,.04,.06);Jr(i,Array.from({length:18},(a,l)=>{let c=l/17;return oe(c>.8?12085306:c>.5?10902062:ur,0,.03+.17*c,.03+.055*Math.sin(c*3.6),.02+.018*Math.sin(c*2.9),.03,.022+.014*Math.sin(c*2.9))})),n.scale.setScalar(1.45);let r=0,s=0,o=0;return n.pose=(a,l,c)=>{let h=1-Math.exp(-l*9),u=a.up>0;r+=l*(a.pace>.2?19:0);let d=a.pace>.2&&!u?Math.abs(Math.sin(r/2)):0;o+=((u?a.mood==="coming down"?-Math.PI/2:Math.PI/2:0)-o)*h,s+=((!u&&["watchful","washing","wondering"].includes(a.mood)?1.05:0)-s)*h,n.rotation.x=0,t.position.y=.035+d*.05,t.rotation.x=o+s+(d?.35*Math.cos(r/2):0),e.rotation.x=-s*.9+(a.mood==="feeding"&&!a.pace?-.4+.06*Math.sin(c*15):0)+(a.mood==="scolding"?.35:0)+(a.mood==="eating"?.25+.09*Math.sin(c*18):0),e.rotation.y=a.mood==="scolding"?.9*Math.sin(c*.9):0;let f=a.mood==="scolding"?Math.max(0,Math.sin(c*9))**3*(Math.sin(c*1.3)>-.5?1:0):0;i.rotation.x=(u?1.15:a.pace>.2?1.1:.05)-.75*f+.04*Math.sin(c*2)},n}function $w({x:n,z:t}){let e=new Ft,i=new Lt(new Ur(.15,18),new tn({color:854278}));i.rotation.x=-Math.PI/2+.35,i.scale.y=.75,i.position.set(0,.1,0);let r=new xe({color:5980976,roughness:1});for(let[s,o,a,l,c]of[[0,-.17,.27,.13,.13],[-.18,-.03,.1,.085,.17],[.18,-.03,.1,.085,.17],[.05,.27,.25,.035,.16]]){let h=new Lt(new Ye(1,10,8),r);h.position.set(s,.02,o),h.scale.set(a,l,c),e.add(h)}return e.add(i),e.position.set(n,tt(n,t),t),e.traverse(s=>s.layers.set(1)),e}var Jw=new we(.026,.028,.042,12),Kw=new xe({color:16774894,roughness:1});function Em(){let n=new Lt(Jw,Kw);return n.layers.set(1),n}function Am(n,t,e,i){let r=new Map,s=new Map,o=gi(),a=[],l=null,c=[],h=0,u=null,d=()=>1;for(let f of uf)n.add($w(f));return{start(f){f||(l=_m({hour:i()}))},update(f,g,x=performance.now()){f&&o.feed(f,x),g&&(a=g)},get solo(){return l},others:()=>l?.others??[],toss:()=>wm(l,t),listen(f,g){u??=Qa(f),d=g},get stamp(){return h},draw(f,g){l&&(l.walls=e(),bm(l,[{id:"you",x:t.x,z:t.z,under:t.under,seated:Number.isFinite(t.sit)}],[],f,i()),o.feed(Sm(l),performance.now()-l.left*1e3),a=Tm(l));let x=new Set;c=o.list();let m=!1;for(let _ of c){x.add(_.id);let y=r.get(_.id);y||(y=_.kind==="rabbit"?Yw():Zw(),y.position.set(_.x,_.y,_.z),y.rotation.y=_.yaw,r.set(_.id,y),n.add(y)),y.position.set(_.x,_.up>0?_.y:tt(_.x,_.z),_.z);let v=Math.atan2(Math.sin(_.yaw-y.rotation.y),Math.cos(_.yaw-y.rotation.y));y.rotation.y+=Dt(v,-1.5,1.5)*(1-Math.exp(-f*10));let E=Math.hypot(y.position.x-t.x,y.position.z-t.z);y.visible=E<75,m||=E<40,y.visible&&y.pose(_,f,g),y.held||(y.held=Em(),y.held.scale.setScalar(.7),y.held.rotation.z=Math.PI/2,y.held.position.set(0,_.kind==="rabbit"?-.035:-.03,_.kind==="rabbit"?-.075:-.05),y.children[0].children.find(M=>M.name==="head").add(y.held)),y.held.visible=!!_.treat}let p=new Set(a.map(_=>_.id));for(let _ of a){let y=s.get(_.id);y||(s.set(_.id,y=Em()),y.rotation.y=_.x*7,y.rotation.z=_.z%2>1?Math.PI/2:0,y.fall=1,n.add(y)),y.fall=Math.max(0,y.fall-f*2.4);let v=1-y.fall;y.position.set(_.x,tt(_.x,_.z)+.03+(v<.6?1.1*(1-(v/.6)**2):.12*Math.sin((v-.6)/.4*Math.PI)),_.z)}for(let[_,y]of s)p.has(_)||(n.remove(y),s.delete(_));for(let[_,y]of r)x.has(_)||(n.remove(y),y.traverse(v=>v.geometry?.dispose()),r.delete(_));if(u){let[_]=c.filter(v=>v.mood==="scolding").sort((v,E)=>Math.hypot(v.x-t.x,v.z-t.z)-Math.hypot(E.x-t.x,E.z-t.z)),y=_&&Math.hypot(_.x-t.x,_.z-t.z)<45;ms(u,t,y?_:null,.5*d())}h=m?Math.floor(g*8):0}}}function df(n,t){let e=Math.ceil(Math.hypot(t.x-n.x,t.z-n.z)/3);for(let i=1;i<e;i++){let r=i/e;if(tt(le(n.x,t.x,r),le(n.z,t.z,r))>le(n.y,t.y,r))return!1}return!0}var An={x:6,z:-36},jw=[[5.4,9.2],[16.4,19.2]],gf=n=>jw.some(([t,e])=>n>=t&&n<e),pf=.25,Qw=26,tb=22,Pm=n=>(n.seed=Math.imul(n.seed,1664525)+1013904223>>>0)/4294967296,fr=(n,t,e)=>t+(e-t)*Pm(n),Dm=(n,t)=>tt(n,t)<-.5;function Lm({hour:n=12,seed:t=88}={}){let e={seed:t,left:0,mode:"away",t:0,wait:0};return e.ducks=[0,1,2,3,4].map(i=>({id:"duck-"+i,n:i,kind:i===0||i===3?"drake":"hen",x:0,z:0,y:0,yaw:0,pace:0,mood:"paddling",wait:0,goal:null})),eb(e,n)}function eb(n,t){n.wait=0,n.t=0,n.mode=gf(t)?"here":"away";for(let e of n.ducks)Object.assign(e,rh(n),{y:0,yaw:fr(n,0,6),pace:0,mood:"paddling",wait:fr(n,0,6),goal:null});return n}function rh(n,t=An,e=13){for(let i=0;i<10;i++){let r=fr(n,0,Math.PI*2),s=fr(n,2,e),o=t.x+Math.sin(r)*s,a=t.z+Math.cos(r)*s;if(Dm(o,a)&&Math.hypot(o-An.x,a-An.z)<24)return{x:o,z:a}}return{x:An.x,z:An.z}}var mf=(n,t,e,i)=>(1-i)*(1-i)*n+2*i*(1-i)*t+i*i*e;function Cm(n,t){let e=(n.n%2?-1:1)*Math.ceil(n.n/2)*1.9*(1-t);return{x:mf(An.x+190,An.x-70,n.land.x,t)+e,y:Math.max(0,mf(52,24,0,t)),z:mf(An.z-270,An.z-170,n.land.z,t)+e*.6}}var Um=n=>{let t=tt(n.x,n.z);return t>0?{...n,y:Math.max(n.y,t+Math.min(9,1+t*.6))}:n};function Rm(n,t,e){t=Um(t);let i=t.x-n.x,r=t.z-n.z;Math.hypot(i,r)>.01&&(n.yaw=Math.atan2(-i,-r)),n.pace=Math.hypot(i,r)/e,Object.assign(n,t)}function Im(n,t){n.mode="going",n.t=0,n.heading=fr(n,-.7,.7),n.rush=!!t;let e=n.ducks.map(i=>i.n);if(t){let i=s=>Math.hypot(s.x-t.x,s.z-t.z),r=[...n.ducks].sort((s,o)=>i(s)-i(o));n.heading=Dt(Math.atan2(r[0].x-t.x,t.z-r[0].z),-1.3,1.3),e=n.ducks.map(s=>r.indexOf(s)*.4)}n.ducks.forEach((i,r)=>i.turn=e[r]*.3),n.wait=t?fr(n,240,420):0;for(let i of n.ducks)Object.assign(i,{mood:"flying",goal:null,from:{x:i.x,z:i.z}})}function nb(n,t,e,i){if(n.t+=e,n.mode==="away"){if(n.wait-=e,gf(i)&&n.wait<=0){n.mode="coming",n.t=0;for(let r of n.ducks)r.land=rh(n,An,8),Object.assign(r,Um(Cm(r,0)),{mood:"flying"})}return}if(n.mode==="coming"){let r=0;for(let s of n.ducks){let o=Dt((n.t-s.n*.45)/Qw);o>=1?(r++,s.mood==="flying"&&Object.assign(s,{mood:"landing",wait:1.6,y:0,x:s.land.x,z:s.land.z,pace:0})):Rm(s,Cm(s,o),e)}r===n.ducks.length&&(n.mode="here");return}if(n.mode==="going"){let r=0;for(let s of n.ducks){let o=Math.max(0,n.t-s.turn),a=(n.rush?6:3)*o+.42*o*o,l=n.heading+(s.n-2)*.03;o>=tb?r++:o>0&&Rm(s,{x:s.from.x+Math.sin(l)*a,z:s.from.z-Math.cos(l)*a,y:Math.max(0,(o-1)*1.1+.09*Math.max(0,o-1)**2)},e)}r===n.ducks.length&&(n.mode="away");return}if(!gf(i))return Im(n,!1);for(let r of n.ducks){r.pace=0,r.y=0;let s=null;for(let a of t){let l=Math.hypot(a.x-r.x,a.z-r.z),c=l-(5+1.1*Math.min(9,a.pace))*(a.dog?1:a.ease);(!s||c<s.margin)&&(s={...a,far:l,margin:c})}if(s&&s.margin<0){if(s.pace>5||s.far<3+1.2*s.pace)return Im(n,s);let a=r.x-s.x,l=r.z-s.z,c=Math.hypot(a,l)||1,h=r.x+a/c*4,u=r.z+l/c*4;r.goal=Dm(h,u)?{x:h,z:u}:rh(n),r.mood="edging away"}if(r.goal){let a=r.goal.x-r.x,l=r.goal.z-r.z,c=Math.hypot(a,l);if(c<.3)r.goal=null;else{let h=Math.min(c,(r.mood==="edging away"?1.3:.55)*e);r.x+=a/c*h,r.z+=l/c*h,r.yaw=Math.atan2(-a,-l),r.pace=h/e;continue}}if((r.wait-=e)>0)continue;let o=Pm(n);r.mood=o<.45?"paddling":o<.75?"dabbling":o<.88?"preening":"resting",r.wait=r.mood==="dabbling"?fr(n,3,7):fr(n,5,14),r.mood==="paddling"&&(r.goal=rh(n,n.ducks[0]===r?An:{x:le(n.ducks[0].x,An.x,.3),z:le(n.ducks[0].z,An.z,.3)},9))}}function zm(n,t,e,i){for(n.left=Math.min(10,n.left+Math.max(0,e));n.left>=pf;)nb(n,t,pf,i),n.left-=pf}var Nm=n=>n.mode==="away"?[]:n.ducks.map(({id:t,kind:e,x:i,y:r,z:s,yaw:o,pace:a,mood:l})=>({id:t,kind:e,x:i,y:r,z:s,yaw:o,pace:a,mood:l}));var ib=new jo(.85,1,40).rotateX(-Math.PI/2);function sh(n){let t=[];return{add(e,i,r,s){let o=new Lt(ib,new tn({color:15267572,transparent:!0,opacity:.5,depthWrite:!1}));o.position.set(e,.03,i),o.renderOrder=2,o.layers.set(1),n.add(o),t.push({m:o,age:0,size:r,life:s})},draw(e){for(let i=t.length-1;i>=0;i--){let r=t[i],s=(r.age+=e)/r.life;s>=1?(n.remove(r.m),r.m.material.dispose(),t.splice(i,1)):(r.m.scale.setScalar(.15+r.size*s),r.m.material.opacity=.42*(1-s))}}}}var rb=new xe({vertexColors:!0,roughness:.8});function sb(n,t){let e=new bt(t),i=new Float32Array(n.attributes.position.count*3);for(let r=0;r<i.length;r+=3)e.toArray(i,r);return n.setAttribute("color",new ue(i,3)),n}var gn=(n,t,e,i,r,s,o)=>sb(new Ye(1,14,10),n).scale(r,s,o).translate(t,e,i),xf=(n,t)=>{let e=new Lt(Fn(t),rb);return n.add(e),e},yf=(n,t,e,i)=>{let r=new Ft;return r.position.set(t,e,i),n.add(r),r};function ob(n){let t=new Ft,e=yf(t,0,.03,0),i=n==="drake",r=i?12170925:9071173,s=i?5910306:8215867,o=i?2054716:7295797;xf(e,[gn(r,0,.045,.02,.105,.085,.2),gn(s,0,.055,-.13,.088,.08,.085),gn(i?7168597:6243881,0,.1,.04,.085,.045,.17),gn(i?1645084:7032624,0,.075,.2,.05,.045,.06),gn(i?15789282:11045474,0,.09,.255,.032,.018,.05)]);let a=yf(e,0,.1,-.17);xf(a,[gn(o,0,.07,-.005,.034,.085,.036),...i?[gn(16052712,0,.012,0,.041,.012,.043)]:[],gn(o,0,.155,-.02,.043,.042,.055),gn(i?14202428:12154415,0,.142,-.095,.021,.01,.042),gn(986380,-.036,.166,-.04,.008,.009,.009),gn(986380,.036,.166,-.04,.008,.009,.009)]);let l=[-1,1].map(f=>{let g=yf(e,f*.07,.1,-.03);return xf(g,[gn(r,f*.15,0,.02,.16,.012,.085),gn(i?7827551:6572588,f*.34,0,.045,.13,.009,.058),gn(3100584,f*.17,.004,.085,.07,.01,.02)]),g});t.scale.setScalar(1.2);let c=0,h=0,u=0,d=0;return t.pose=(f,g,x)=>{let m=Number(f.id.slice(-1)),p=1-Math.exp(-g*6),_=f.mood==="flying",y=_&&f.y<9&&f.falling;c+=g*(y?9:34),h+=((_||f.mood==="landing"?1:0)-h)*p,l.forEach((v,E)=>{let M=E?1:-1;v.visible=h>.03,v.scale.x=Math.max(.05,h),v.rotation.z=M*(y||f.mood==="landing"?.45+.12*Math.sin(c):.15+.75*Math.sin(c+m))*h}),u+=((f.mood==="dabbling"?1:0)-u)*p*.6,d+=((f.mood==="preening"?1:0)-d)*p,e.rotation.x=-1.35*u+(f.mood==="landing"?.45:y?.3:0)+.05*u*Math.sin(x*4+m),e.position.y=.03+(_?0:.012*Math.sin(x*1.7+m*1.3))-.02*u,a.rotation.x=_?-.95*h:f.pace>.2?-.1+.07*Math.sin(x*6+m):f.mood==="resting"?.55:0,a.rotation.y=2.2*d+.15*d*Math.sin(x*9)},t}function Fm(n,t,e){let i=new Map,r=gi(40),s=sh(n),o=null,a=[],l=0,c=null,h=null,u=()=>1,d=!1,f=s.add;return{start(g){g||(o=Lm({hour:e()}))},update(g,x=performance.now()){g&&r.feed(g,x)},listen(g,x){c??=Qa(g,"sounds/ducks.ogg",11),h=g,u=x},get stamp(){return l},draw(g,x,m){o&&(zm(o,m(),g,e()),r.feed(Nm(o),performance.now()-o.left*1e3));let p=new Set;a=r.list();let _=1/0,y={x:0,y:0,z:0};for(let M of a){p.add(M.id);let T=i.get(M.id);T||(T=ob(M.kind),T.position.set(M.x,M.y,M.z),T.rotation.y=M.yaw,i.set(M.id,T),n.add(T));let C=T.position.y;T.position.set(M.x,M.y,M.z);let w=Math.atan2(Math.sin(M.yaw-T.rotation.y),Math.cos(M.yaw-T.rotation.y));if(T.rotation.y+=Dt(w,-1.2,1.2)*(1-Math.exp(-g*5)),T.pose({...M,falling:T.position.y<C-.002},g,x),M.mood==="landing"&&T.last!=="landing")for(let b of[1.1,2,3])f(M.x,M.z,b,1.4+b*.5);else M.mood!=="flying"&&M.pace>.3&&x-(T.wake||0)>.9&&(T.wake=x,f(T.position.x,T.position.z,.7,1.8));T.last=M.mood,_=Math.min(_,Math.hypot(T.position.x-t.x,T.position.z-t.z));for(let b of["x","y","z"])y[b]+=T.position[b]/a.length}for(let[M,T]of i)p.has(M)||(n.remove(T),T.traverse(C=>C.geometry?.dispose()),i.delete(M));s.draw(g);let v=a.filter(M=>M.mood==="flying").length>2&&y.y<3&&a.some(M=>M.mood!=="landing"&&M.y<1.5&&M.pace>2);v&&!d&&i.size&&h?.state==="running"&&a.every(M=>M.mood==="flying")&&Bd(h,"sounds/ducks-away.ogg",t,y,.9*u(),14),d=a.length?v||d&&a.every(M=>M.mood==="flying"):!1;let E=a.length&&a.every(M=>M.mood!=="flying");c&&ms(c,t,E&&_<160?y:null,.55*u()),l=_<200?Math.floor(x*8):0}}}var Je={bluegill:{x:-8,z:-29,reach:9},weeds:{x:-19,z:-32,reach:5},carp:{x:15,z:-33,reach:13},log:{x:-3,z:-46,yaw:.5,length:7},minnows:[{x:5,z:-25,reach:9},{x:-15,z:-26,reach:8}]},Om={minnows:{cruise:.45,dash:4.2,shy:1.6,lift:.9},bluegill:{cruise:.4,dash:4.6,shy:1.4,lift:1.5},bass:{cruise:.35,dash:5.5,shy:1.9,lift:.8},carp:{cruise:.3,dash:4.2,shy:2.3,lift:.22},catfish:{cruise:.28,dash:4,shy:1.6,lift:.2}},dr=.25,Mf=-.3,wf=n=>(n.seed=Math.imul(n.seed,1664525)+1013904223>>>0)/4294967296,Oe=(n,t,e)=>t+(e-t)*wf(n),ab=n=>n>=5&&n<8.5||n>=16.5&&n<20.5,Bm=n=>n>=21||n<5,oh=(n,t)=>tt(n,t)<-1.5;function Vm({hour:n=12,seed:t=61}={}){let e={seed:t,left:0,hour:n,seen:new Map,rises:[],rose:0,clock:0},i=(r,s)=>({id:r+"-"+s,kind:r,n:s,x:0,y:0,z:0,vx:0,vy:0,vz:0,yaw:0,pace:0,mood:"drifting",goal:null,wait:0,scare:0});return e.fish=[...[0,1].map(r=>i("minnows",r)),...Array.from({length:12},(r,s)=>i("bluegill",s)),...[0,1].map(r=>i("bass",r)),...[0,1,2].map(r=>i("carp",r)),...[0,1].map(r=>i("catfish",r))],cb(e,n)}var vf=n=>n.kind==="minnows"?Je.minnows[n.n]:n.kind==="bass"?Je.weeds:n.kind==="catfish"?Je.log:Je[n.kind],io=(n,t)=>tt(n,t),ro=(n,t,e,i=Om[n.kind].lift)=>Math.min(Mf,io(t,e)+i);function mr(n,t,e){for(let i=0;i<12;i++){let r=Oe(n,0,Math.PI*2),s=e*Math.sqrt(wf(n)),o=t.x+Math.sin(r)*s,a=t.z+Math.cos(r)*s;if(oh(o,a))return{x:o,z:a}}return{x:t.x,z:t.z}}var Gm=n=>{let t=n.n?1:-1,{x:e,z:i,yaw:r}=Je.log;return{x:e+Math.sin(r)*t*1.9+.75*Math.cos(r),z:i+Math.cos(r)*t*1.9-.75*Math.sin(r)}};function cb(n,t){n.hour=t,n.school={...mr(n,Je.bluegill,3),goal:null,wait:Oe(n,4,12),mood:"feeding"},n.rises=[];for(let e of n.fish){let i=vf(e),r=e.kind==="bluegill"?mr(n,n.school,1.4):e.kind==="catfish"&&!Bm(t)?Gm(e):mr(n,i,e.kind==="minnows"?3:i.reach||4);Object.assign(e,r,{y:ro(e,r.x,r.z),vx:0,vy:0,vz:0,yaw:Oe(n,0,6),pace:0,goal:null,wait:Oe(n,2,14),scare:0,burst:0,kiss:0,hunt:Oe(n,20,80),turn:Oe(n,0,6),out:Oe(n,.5,1.5),mood:"drifting"})}return n}function Cn(n,t,e,i,r=1.6){let s=t.x-n.x,o=t.y-n.y,a=t.z-n.z,l=Math.hypot(s,o,a),c=l<.05?0:Math.min(e,l/.7)/l,h=1-Math.exp(-i*r);n.vx+=(s*c-n.vx)*h,n.vy+=(o*c-n.vy)*h,n.vz+=(a*c-n.vz)*h;let u=n.x+n.vx*i,d=n.z+n.vz*i;oh(u,d)||(n.vx*=-.3,n.vz*=-.3,u=n.x,d=n.z,n.goal=null);let f={x:n.x,y:n.y,z:n.z};return n.x=u,n.z=d,n.y=Dt(n.y+n.vy*i,io(u,d)+.12,n.kiss?-.06:Mf),n.pace=Math.hypot(n.x-f.x,n.y-f.y,n.z-f.z)/i,Math.hypot(n.vx,n.vz)>.06&&(n.yaw=Math.atan2(-n.vx,-n.vz)),l}function _f(n,t,e){let i=t.x-e.x,r=t.z-e.z,s=(e.vx||0)*r-(e.vz||0)*i>0?-1:1,o=Math.atan2(i||.1,r)+s*1.25*Dt(((e.pace||0)-1)/2)+Oe(n,-.35,.35),a=Oe(n,5,8);for(let l of[0,.7,-.7,1.4,-1.4,2.2,-2.2]){let c=t.x+Math.sin(o+l)*a,h=t.z+Math.cos(o+l)*a;if(oh(c,h)){t.goal={x:c,z:h,y:le(t.y,ro(t,c,h),.7)};break}}t.kiss=0,t.mood="darting",t.burst=t.kind==="minnows"?4:0,t.scare=Oe(n,7,16)}var km=4;function lb(n,t,e,i){n.clock+=e,n.rises=n.rises.filter(c=>n.clock-c.at<20);let r=ab(i),s=Bm(i),o=n.fish.filter(c=>c.kind==="minnows"),a=t.find(c=>!c.dog&&c.rest>km&&Math.hypot(c.x-n.school.x,c.z-n.school.z)<14),l=n.school;if(l.wait-=e,a&&!s){let c=l.x-a.x,h=l.z-a.z,u=Math.hypot(c,h)||1;l.goal={x:a.x+c/u*2.3,z:a.z+h/u*2.3},l.y=a.y,l.mood="curious"}else l.mood==="curious"&&Object.assign(l,{goal:null,wait:2,mood:"feeding"}),l.y=null,!l.goal&&l.wait<=0&&!s&&Object.assign(l,{goal:mr(n,Je.bluegill,Je.bluegill.reach),mood:"drifting"});if(l.goal){let c=l.goal.x-l.x,h=l.goal.z-l.z,u=Math.hypot(c,h);if(u<.3)l.mood!=="curious"&&Object.assign(l,{goal:null,wait:Oe(n,8,26),mood:"feeding"});else{let d=Math.min(u,(l.mood==="curious"?.85:.32)*e),f=l.x+c/u*d,g=l.z+h/u*d;oh(f,g)?Object.assign(l,{x:f,z:g}):l.goal=null}}for(let c of n.fish){let h=Om[c.kind];c.burst=Math.max(0,(c.burst||0)-e);let u=null;for(let d of t){let f=Math.hypot(d.x-c.x,d.y-c.y,d.z-c.z),g=(d.rest>km?.5:1)*h.shy*(s?.8:1)+.95*Math.min(8,d.pace)+.13*Math.min(8,d.pace)**2+(c.kind==="minnows"?.8:0);f<g&&(!u||f-g<u.margin)&&(u={...d,margin:f-g})}if(u&&c.mood!=="darting"&&(_f(n,c,u),c.kind==="bluegill"))for(let d of n.fish)d.kind==="bluegill"&&d.mood!=="darting"&&Math.hypot(d.x-c.x,d.z-c.z)<1.6&&_f(n,d,u);if(c.mood==="darting"){(!c.goal||Cn(c,c.goal,h.dash,e,7)<.8)&&Object.assign(c,{mood:"hiding",goal:null});continue}if(c.mood==="hiding"){Cn(c,{x:c.x,z:c.z,y:ro(c,c.x,c.z)},h.cruise,e),(c.scare-=e)<=0&&Object.assign(c,{mood:"drifting",wait:0,goal:null});continue}if(c.wait-=e,c.kind==="bluegill"){if(c.turn+=e*(.1+.04*(c.n%4))*(c.n%2?1:-1),c.kiss>0){(Cn(c,{x:c.x,z:c.z,y:0},.9,e,3)<.12||(c.kiss-=e)<=0)&&(c.y>-.2&&n.rises.push({id:++n.rose,x:c.x,z:c.z,at:n.clock}),Object.assign(c,{kiss:0,wait:Oe(n,10,30)})),c.mood="rising";continue}if(r&&c.wait<=0&&wf(n)<.005){c.kiss=9;continue}let d=c.out*(s?.7:1),f=l.x+Math.sin(c.turn)*d,g=l.z+Math.cos(c.turn)*d,x=l.y===null?ro(c,f,g,s?.5:h.lift+.35*Math.sin(c.n*2.4)):Dt(l.y+.4*Math.sin(c.n*2.4),io(f,g)+.3,Mf),m=Cn(c,{x:f,z:g,y:x},l.mood==="curious"?1.3:h.cruise,e);c.mood=s?"resting":l.mood,l.mood==="curious"&&a&&m<.6&&(c.yaw=Math.atan2(c.x-a.x,c.z-a.z))}else if(c.kind==="minnows"){if(!c.goal&&c.wait<=0){let d=mr(n,vf(c),vf(c).reach);c.goal={...d,y:ro(c,d.x,d.z,Oe(n,.6,1.9))}}c.goal&&Cn(c,c.goal,h.cruise,e)<.5&&Object.assign(c,{goal:null,wait:Oe(n,2,9)}),c.goal||Cn(c,{x:c.x,y:c.y,z:c.z},h.cruise,e),c.mood="drifting"}else if(c.kind==="bass"){c.hunt-=e*(r?1:s?0:.35);let d=o.map(f=>({m:f,far:Math.hypot(f.x-c.x,f.z-c.z)})).sort((f,g)=>f.far-g.far)[0];if(c.mood==="stalking"){let f=Cn(c,d.m,.6,e);f<2.6?c.mood="lunging":f>34&&Object.assign(c,{mood:"cruising",goal:null,hunt:Oe(n,60,120)})}else if(c.mood==="lunging")Cn(c,d.m,h.dash,e,8)<1.1&&(_f(n,d.m,c),Object.assign(c,{mood:"cruising",goal:null,wait:0,hunt:Oe(n,90,200)}));else if(c.hunt<=0&&d.far<30)c.mood="stalking";else{if(!c.goal&&c.wait<=0){let f=mr(n,Je.weeds,Je.weeds.reach);c.goal={...f,y:ro(c,f.x,f.z)}}c.goal&&Cn(c,c.goal,h.cruise,e)<.4&&Object.assign(c,{goal:null,wait:Oe(n,20,60)}),c.mood=c.goal?"cruising":"hanging",c.goal||Cn(c,{x:c.x,y:c.y,z:c.z},h.cruise,e)}}else if(c.kind==="catfish"&&!s){let f=Gm(c),g=Cn(c,{...f,y:io(f.x,f.z)+.2},h.cruise*1.4,e);c.mood=g<.5?"resting":"going home",g<.5&&(c.yaw=Je.log.yaw+(c.n?.25:Math.PI-.25)),c.goal=null}else{if(!c.goal&&c.wait<=0){let f=c.kind==="carp"?mr(n,Je.carp,Je.carp.reach):mr(n,{x:0,z:-37},13);c.goal=f}c.goal?Cn(c,{...c.goal,y:io(c.x,c.z)+h.lift+(c.kind==="carp"?.15:0)},h.cruise,e)<.5&&Object.assign(c,{goal:null,wait:c.kind==="carp"?Oe(n,8,22):Oe(n,2,7)}):Cn(c,{x:c.x,z:c.z,y:io(c.x,c.z)+h.lift},h.cruise,e),c.mood=c.goal?c.kind==="carp"?"cruising":"prowling":c.kind==="carp"?"rooting":"prowling"}}}function Hm(n,t,e,i=n.hour){for(n.hour=i,n.left=Math.min(10,n.left+Math.max(0,e));n.left>=dr;){let r=[],s=new Set;for(let o of t){if(tt(o.x,o.z)>-.3||o.y>.3)continue;s.add(o.id);let a=o.dog?-.1:Math.min(-.2,o.y+1),l=n.seen.get(o.id);l||n.seen.set(o.id,l={x:o.x,y:a,z:o.z,pace:0,rest:0});let c=Math.hypot(o.x-l.x,a-l.y,o.z-l.z);l.pace=c>40?0:l.pace+(c/dr-l.pace)*(1-Math.exp(-dr/.25)),l.rest=l.pace<.35?l.rest+dr:0,Object.assign(l,{vx:(o.x-l.x)/dr,vz:(o.z-l.z)/dr,x:o.x,y:a,z:o.z}),r.push({id:o.id,dog:o.dog,...l})}for(let o of n.seen.keys())s.has(o)||n.seen.delete(o);lb(n,r,dr,i),n.left-=dr}}var pr=n=>Math.round(n*100)/100,Wm=n=>({fish:n.fish.map(({id:t,kind:e,x:i,y:r,z:s,yaw:o,pace:a,mood:l,burst:c})=>({id:t,kind:e,x:pr(i),y:pr(r),z:pr(s),yaw:pr(o),pace:pr(a),mood:l,...c>0&&{burst:pr(c)}})),rises:n.rises.map(({id:t,x:e,z:i})=>({id:t,x:pr(e),z:pr(i)}))});var ki=512,ma=new Uint8Array(ki*ki*4);for(let n=0;n<ki;n++)for(let t=0;t<ki;t++){let e=(n*ki+t)*4,i=0;for(let r=4;r<512;r*=2){let s=t*r/ki,o=n*r/ki,a=s|0,l=o|0,c=(a+1)%r,h=(l+1)%r,u=s-a,d=o-l;i+=((ce(a,l)*(1-u)+ce(c,l)*u)*(1-d)+(ce(a,h)*(1-u)+ce(c,h)*u)*d)*Math.pow(4/r,.72)}ma[e]=Math.min(255,i*123),ma[e+1]=ce(t,n)*255,ma[e+2]=ce(t+122,n+56)*255,ma[e+3]=255}var jr=new di(ma,ki,ki);jr.wrapS=jr.wrapT=zs;jr.magFilter=Xe;jr.minFilter=ra;jr.generateMipmaps=!0;jr.needsUpdate=!0;var ne={grain:{value:jr},time:{value:0},sun:{value:new z(.55,.287,-.79).normalize()},mirror:{value:null},size:{value:new kt},cloudDrift:{value:0},night:{value:0},moon:{value:new z(0,1,0)},moonAge:{value:0},moonlight:{value:1},dusk:{value:0},under:{value:0},fires:{value:[0,1,2].map(()=>new re(0,-999,0,0))}},Qr=`
uniform sampler2D grain;
uniform float time,dusk,night,under,moonAge,moonlight;
uniform vec3 sun,moon;
uniform vec4 fires[3];
vec3 firelight(vec3 c,vec3 p){
 vec3 s=vec3(0.);
 for(int i=0;i<3;i++){
  float d=distance(p,fires[i].xyz);
  s+=fires[i].w*(3.6/(1.+.24*d*d)+.42)*smoothstep(19.,2.,d);
 }
 return c*s*vec3(1.55,.72,.27);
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
`,Xm=`
varying vec3 wp;
void main(){
 wp=position;
 gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
}`;function ga(n,t=Xm){return new Ne({uniforms:ne,vertexShader:t,fragmentShader:Qr+`varying vec3 wp;
`+n,side:Re})}var bf=ga(`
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
}`,"varying vec3 wp;void main(){wp=cameraPosition+position;gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);gl_Position.z=gl_Position.w;}");bf.depthWrite=!1;var qm=ga(`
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
}`,"attribute float cover;varying vec3 wp,norm;varying float forest;void main(){wp=position;norm=normal;forest=cover;gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);}"),Ym=ga(`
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
}`,Xm.replace("wp=position","wp=position+vec3(cameraPosition.x,0.,cameraPosition.z)")),Sf=ga(`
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
 vec4 w=m*vec4(p,1.);wp=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`),Zm=ga(`
varying vec3 tint;varying float up;
void main(){gl_FragColor=vec4(mist(tint*(.75+.75*up),wp),1.);}`,`uniform float time;attribute vec3 tone;varying vec3 wp,tint;varying float up;void main(){
 vec4 w=modelMatrix*instanceMatrix*vec4(position,1.);
 up=position.y;tint=tone;
 float reach=up*up*length(instanceMatrix[1].xyz)*.16;
 w.x+=reach*(sin(time*.7+w.x*.5+w.z*.3+up*1.4)+.6);
 w.z+=reach*cos(time*.55+w.z*.6+up);
 wp=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`);var $t=n=>[(n>>16)/255,(n>>8&255)/255,(n&255)/255],nn=(n,t,e)=>n.map((i,r)=>le(i,t[r],Dt(e)));function ts(){let n=[],t=[],e=[],i=(r,s)=>(n.push(...r),t.push(...s),n.length/3-1);return{point:i,index:e,loft(r,s,o=30,a=18){let l=d=>{let f=1;for(;f<r.length-1&&r[f][0]<d;)f++;let g=r[Math.max(0,f-2)],x=r[f-1],m=r[f],p=r[Math.min(r.length-1,f+1)],_=(d-x[0])/(m[0]-x[0]);return[1,2,3].map(y=>Math.max(.002,.5*(2*x[y]+(m[y]-g[y])*_+(2*g[y]-5*x[y]+4*m[y]-p[y])*_*_+(3*x[y]-g[y]-3*m[y]+p[y])*_*_*_)))},c=r[0][0],h=r.at(-1)[0],u=n.length/3;for(let d=0;d<=o;d++){let f=le(c,h,d/o),[g,x,m]=l(f);for(let p=0;p<a;p++){let _=p/a*Math.PI*2,y=Math.sin(_);i([Math.cos(_)*g,y*(y>0?x:m),f],s(y,f))}}for(let d=0;d<o;d++)for(let f=0;f<a;f++){let g=u+d*a+f,x=u+d*a+(f+1)%a;e.push(g,g+a,x,x,g+a,x+a)}for(let[d,f]of[[0,1],[o,0]]){let g=d?h:c,x=i([0,0,g],s(0,g)),m=u+d*a;for(let p=0;p<a;p++)e.push(x,m+(f?p:(p+1)%a),m+(f?(p+1)%a:p))}return this},fin(r,s,o=s){let a=r.map((l,c)=>i(l,c?o:s));for(let l=1;l<a.length-1;l++)e.push(a[0],a[l],a[l+1]);return this},eye(r,s,o,a,l){for(let c of[-1,1])for(let[h,u,d]of[[a,0,l],[a*.6,a*.12,[.03,.03,.04]]]){let f=Array.from({length:10},(g,x)=>i([c*(r+u),s+h*Math.sin(x/10*Math.PI*2),o+h*Math.cos(x/10*Math.PI*2)],d));for(let g=1;g<9;g++)e.push(f[0],f[g],f[g+1])}return this},done(){let r=new se;return r.setAttribute("position",new Vt(n,3)),r.setAttribute("tone",new Vt(t,3)),r.setIndex(e),r.computeVertexNormals(),r}}}var Kn=(n,t,e,i)=>{for(let r of[-1,1])n.fin(t.map(([s,o,a])=>[r*s,o,a]),e,i)},$m={bluegill(){let n=$t(4148528),t=$t(8227410),e=$t(14719548),i=$t(12171658),r=$t(5003834),s=$t(1054780),o=$t(5211816),a=$t(6056517),l=$t(3753262),c=ts().loft([[-.49,.022,.028,.03],[-.44,.042,.06,.055],[-.32,.07,.14,.12],[-.15,.082,.205,.185],[0,.074,.195,.185],[.15,.048,.125,.12],[.27,.024,.06,.056],[.35,.013,.05,.046]],(h,u)=>{let d=h>0?nn(t,n,h*1.5):nn(t,u<-.05?e:i,-h*2.2);return u>-.18&&h>-.55&&(d=nn(d,r,.75*Dt(Math.sin(u*58)*2-.6))),u<-.26&&h<.05&&(d=nn(d,o,.55*Dt(1-Math.abs(h+.35)*3))),d},44,22);return Kn(c,Array.from({length:12},(h,u)=>[.089,.035+.036*Math.sin(u/12*Math.PI*2),-.2+.028*Math.cos(u/12*Math.PI*2)]),s),c.fin([[0,.17,-.16],[0,.27,-.1],[0,.285,.02],[0,.3,.12],[0,.22,.21],[0,.1,.19]],a,l),c.fin([[0,-.15,.05],[0,-.27,.1],[0,-.2,.21],[0,-.09,.2]],a,l),c.fin([[0,0,.32],[0,.12,.47],[0,.07,.5],[0,0,.46],[0,-.07,.5],[0,-.12,.47]],a,l),Kn(c,[[.075,-.05,-.2],[.13,0,-.08],[.15,-.07,-.03],[.1,-.11,-.1]],a,t),Kn(c,[[.03,-.17,-.12],[.06,-.27,-.04],[.02,-.18,0]],e,a),c.eye(.052,.035,-.385,.03,$t(13212234)).done()},bass(){let n=$t(3360043),t=$t(8360281),e=$t(15132367),i=$t(1845016),r=$t(5596735),s=$t(3556652),o=ts().loft([[-.5,.022,.016,.034],[-.43,.052,.05,.068],[-.3,.074,.093,.098],[-.12,.08,.122,.125],[.05,.07,.108,.115],[.2,.045,.07,.07],[.31,.022,.043,.04],[.38,.013,.045,.042]],(a,l)=>{let c=a>0?nn(t,n,a*1.7):nn(t,e,-a*2.4),h=.2+.1*Math.sin(l*70)+.06*Math.sin(l*131);return nn(c,i,Dt((h-Math.abs(a-.08))*9)*.85)},48,22);return Kn(o,[[.026,-.008,-.497],[.058,-.022,-.43],[.074,-.044,-.35],[.07,-.054,-.36],[.056,-.034,-.43]],i),o.fin([[0,.09,-.14],[0,.175,-.09],[0,.17,0],[0,.12,.05],[0,.09,.03]],r,s),o.fin([[0,.085,.06],[0,.185,.1],[0,.17,.18],[0,.06,.21]],r,s),o.fin([[0,-.08,.11],[0,-.16,.16],[0,-.13,.22],[0,-.05,.23]],r,s),o.fin([[0,0,.35],[0,.115,.48],[0,.08,.5],[0,0,.455],[0,-.08,.5],[0,-.11,.48]],r,s),Kn(o,[[.07,-.04,-.2],[.13,-.03,-.09],[.12,-.08,-.07]],r,t),Kn(o,[[.03,-.11,-.14],[.06,-.18,-.07],[.02,-.12,-.05]],r,e),o.eye(.056,.025,-.4,.017,$t(12160314)).done()},carp(){let n=$t(5917222),t=$t(11569726),e=$t(14862468),i=$t(8150826),r=$t(9067056),s=$t(5913122),o=ts().loft([[-.5,.018,.012,.022],[-.43,.052,.05,.05],[-.3,.078,.105,.08],[-.12,.09,.152,.105],[.05,.078,.128,.1],[.2,.05,.08,.07],[.31,.025,.05,.042],[.37,.014,.05,.042]],(a,l)=>{let c=a>0?nn(t,n,a*1.3):nn(t,e,-a*1.8);return l>-.27?nn(c,i,.5*Dt(Math.sin(l*150+Math.round(a*9)%2*Math.PI))):c},60,26);return o.fin([[0,.12,-.12],[0,.24,-.09],[0,.19,.02],[0,.17,.16],[0,.08,.18]],r,s),o.fin([[0,-.07,.15],[0,-.16,.2],[0,-.05,.25]],r,s),o.fin([[0,0,.34],[0,.15,.5],[0,.06,.47],[0,0,.43],[0,-.06,.47],[0,-.14,.5]],r,s),Kn(o,[[.07,-.06,-.24],[.15,-.09,-.13],[.09,-.1,-.12]],r,s),Kn(o,[[.04,-.09,-.05],[.09,-.15,.04],[.03,-.09,.04]],r,s),Kn(o,[[.02,-.02,-.47],[.045,-.06,-.48],[.024,-.026,-.455]],e,n),o.eye(.058,.03,-.4,.013,$t(14070876)).done()},catfish(){let n=$t(3093304),t=$t(6054495),e=$t(13617851),i=$t(4080454),r=ts().loft([[-.49,.065,.022,.026],[-.45,.088,.04,.04],[-.34,.105,.07,.06],[-.2,.088,.09,.08],[0,.066,.085,.078],[.2,.04,.06,.055],[.33,.018,.036,.034],[.39,.01,.034,.032]],(s,o)=>nn(s>-.1?nn(t,n,s*1.6+.2):nn(t,e,(-s-.1)*2.2),n,.35*Dt(Math.sin(o*43+s*7)*Math.sin(o*91)*2)),40,22);r.fin([[0,.08,-.16],[0,.19,-.1],[0,.085,-.06]],i),r.fin([[0,.05,.2],[0,.1,.27],[0,.04,.28]],i),r.fin([[0,-.06,.02],[0,-.13,.08],[0,-.11,.24],[0,-.03,.29]],i),r.fin([[0,0,.36],[0,.12,.5],[0,0,.44],[0,-.12,.5]],i),Kn(r,[[.085,-.03,-.26],[.19,-.05,-.15],[.09,-.05,-.16]],i);for(let[s,o,a,l,c,h]of[[.08,0,-.47,.24,-.03,-.33],[.035,.02,-.49,.07,.07,-.53],[.05,-.03,-.45,.1,-.09,-.44],[.025,-.03,-.46,.045,-.09,-.47]])Kn(r,[[s,o,a],[s,o+.006,a+.006],[l,c,h]],n);return r.eye(.085,.045,-.41,.009,$t(9210486)).done()},minnows(){let n=$t(4872780),t=$t(14871526),e=$t(4608604),i=ts().loft([[-.5,.012,.01,.012],[-.38,.042,.055,.05],[-.15,.052,.085,.08],[.1,.038,.06,.058],[.34,.012,.028,.028]],r=>r>.45?n:Math.abs(r-.2)<.16?e:t,10,12);return i.fin([[0,0,.32],[0,.09,.5],[0,0,.42],[0,-.09,.5]],n,t),i.fin([[0,.07,-.02],[0,.14,.05],[0,.05,.1]],n),i.eye(.036,.018,-.41,.019,t).done()}},Jm={bluegill:.24,bass:.62,carp:.78,catfish:.86,minnows:.085},Tf={bluegill:12,bass:2,carp:3,catfish:2,minnows:140},xn=(n,t)=>ce(n*7.13+t*31.7,n*1.91-t*11.3);function hb(){let n=ts(),t=$t(2375722),e=$t(9413448);for(let o=0;o<7;o++){let a=o*2.4,l=.08+.05*(o%3),c=.7+.3*xn(o,1),h=.02+.008*(o%2),u=null;for(let d=0;d<=7;d++){let f=d/7,g=Math.sin(a)*(.05+l*f*f*2),x=Math.cos(a)*(.05+l*f*f*2),m=h*Math.sin(Math.PI*(.18+.8*f)),p=nn(t,e,f),_=[-1,1].map(y=>n.point([g+y*m*Math.cos(a),f*c,x-y*m*Math.sin(a)],p));u&&n.index.push(u[0],u[1],_[0],_[0],u[1],_[1]),u=_}}let i=[];for(let o=0;i.length<230&&o<900;o++){let a=o%3<2,l=xn(o,2)*Math.PI*2,c=Math.sqrt(xn(o,3)),h=a?Je.weeds.x+Math.sin(l)*c*7:le(-34,32,xn(o,4)),u=a?Je.weeds.z+Math.cos(l)*c*6:le(-44,-19,xn(o,5)),d=-tt(h,u);d<1.6||!a&&xn(Math.floor(h/4),Math.floor(u/4))<.62||i.push({x:h,z:u,y:-d-.04,tall:Math.min(d-.5,.7+2.1*xn(o,6)),turn:l*3})}let r=new zn(n.done(),Zm,i.length),s=new fe;return i.forEach((o,a)=>{s.position.set(o.x,o.y,o.z),s.rotation.y=o.turn,s.scale.set(1.1,o.tall,1.1),s.updateMatrix(),r.setMatrixAt(a,s.matrix)}),r}function ub(){let{x:n,z:t,yaw:e,length:i}=Je.log,r=ts(),s=$t(3813158),o=$t(9074780),a=$t(5465658),l=(u,d)=>nn(nn(s,o,.5+.5*Math.sin(d*9+Math.round(u*6)*2.1)),a,u*1.2-.25);r.loft([[-.5,.05,.05,.05],[-.49,.062,.062,.062],[-.2,.056,.058,.056],[.1,.05,.051,.05],[.4,.04,.041,.04],[.5,.034,.035,.034]],(u,d)=>l(u,d*7),36,16);for(let[u,d,f,g]of[[-.12,1,.13,.1],[.14,-1,.15,.06],[.3,1,.06,.13]])for(let x=0;x<3;x++){let m=x*2.1;r.fin([[d*g,f,u+.03],[.012*Math.cos(m),.03+.012*Math.sin(m),u],[.012*Math.cos(m+2.1),.03+.012*Math.sin(m+2.1),u+.012]],o,s)}let c=new Lt(r.done(),Sf),h=u=>tt(n+Math.sin(e)*u*i*.5,t+Math.cos(e)*u*i*.5);return c.scale.setScalar(i),c.rotation.order="YXZ",c.rotation.set(-Math.atan2(h(1)-h(-1),i),e,0),c.position.set(n,(h(1)+h(-1))/2+.42,t),c}function Km(n,t,e){let i=gi(8),r=sh(n),s=new Ft,o=new Set,a=new Map,l=new fe,c={},h=null,u=[],d=!0,f=0;s.visible=!1,n.add(s);function g(){for(let y of Object.keys($m)){let v=$m[y](),E=new zn(v,Sf,Tf[y]);E.instanceMatrix.setUsage(Wl),v.setAttribute("swim",new ir(new Float32Array(Tf[y]*2),2).setUsage(Wl)),E.frustumCulled=!1,c[y]=E,s.add(E)}let _=hb();_.frustumCulled=!1,s.add(_,ub()),s.traverse(y=>y.layers.set(1))}let x=Array.from({length:Tf.minnows},(_,y)=>({school:"minnows-"+y%2,a:xn(y,1)*Math.PI*2,r:.25+1.15*Math.sqrt(xn(y,2)),h:xn(y,3)*2-1,k:1.6+1.8*xn(y,4),phase:xn(y,5)*9,x:null,y:0,z:0,yaw:0}));function m(_,y,v,E,M,T,C,w,b,R){l.position.set(v,E,M),l.rotation.set(C,T,0,"YXZ"),l.scale.setScalar(w),l.updateMatrix(),c[_].setMatrixAt(y,l.matrix),c[_].geometry.attributes.swim.setXY(y,b,R)}let p=(_,y)=>Math.atan2(Math.sin(y-_),Math.cos(y-_));return{start(_){_||(h=Vm({hour:e()}))},update(_,y=performance.now()){_&&(i.feed(_.fish,y),u=_.rises)},get stamp(){return f},draw(_,y){if(h){Hm(h,[{id:"you",x:t.x,y:t.y,z:t.z}],_,e());let M=Wm(h);i.feed(M.fish,performance.now()-h.left*1e3),u=M.rises}for(let M of u)if(!o.has(M.id)&&(o.add(M.id),!d&&!t.under))for(let T of[.6,1.3])r.add(M.x,M.z,T,1.6+T);if((u.length||h)&&(d=!1),r.draw(_),s.visible=!!t.under,f=t.under?Math.floor(y*20):0,!t.under)return;c.bass||g();let v=i.list(),E={};for(let M of v){if(M.kind==="minnows"){E[M.id]=M;continue}let T=Number(M.id.split("-")[1]),C=a.get(M.id);C||a.set(M.id,C={yaw:M.yaw,pitch:0,phase:T*1.7,y:M.y,amp:0});let w=1-Math.exp(-_*5),b=_?(M.y-C.y)/_:0;C.y=M.y,C.yaw+=p(C.yaw,M.yaw)*w;let R=M.mood==="rooting"?-.5+.12*Math.sin(y*1.3+T*2):M.mood==="rising"?.8:Dt(Math.atan2(b,Math.max(.3,M.pace)),-.6,.6);C.pitch+=(R-C.pitch)*w*.6;let U=Jm[M.kind]*(.9+.2*xn(T,8));C.phase+=_*(1.6+M.pace*4.2/Math.sqrt(U)),C.amp+=(.022+.075*Dt(M.pace/1.6)-C.amp)*w,m(M.kind,T,M.x,M.y+.015*Math.sin(y*1.1+T),M.z,C.yaw,C.pitch,U,C.phase,C.amp)}x.forEach((M,T)=>{let C=E[M.school];if(!C)return;let w=C.burst>0?1+1.3*Dt(C.burst/2.5):1,b=M.a+y*.16,R=M.r*w,U=C.x+Math.sin(b)*R+.12*Math.sin(y*.9+M.phase),k=C.z+Math.cos(b)*R+.12*Math.cos(y*.8+M.phase),W=Dt(C.y+M.h*.42*w+.06*Math.sin(y+M.phase),tt(U,k)+.12,-.1);(M.x===null||Math.hypot(M.x-U,M.z-k)>12)&&Object.assign(M,{x:U,y:W,z:k,yaw:C.yaw});let D=1-Math.exp(-_*M.k*(C.burst>0?2.4:1)),F=(U-M.x)*D,H=(k-M.z)*D;M.x+=F,M.y+=(W-M.y)*D,M.z+=H;let P=_?Math.hypot(F,H)/_:0,X=P>.55?Math.atan2(-F,-H):C.yaw+.35*Math.sin(M.phase+y*.3);M.yaw+=p(M.yaw,X)*(1-Math.exp(-_*6)),M.phase+=_*2*Dt(P,0,3),m("minnows",T,M.x,M.y,M.z,M.yaw,0,Jm.minnows*(.8+.4*xn(T,7)),y*9+M.phase*5,.05+.05*Dt(P))});for(let M of Object.values(c))M.instanceMatrix.needsUpdate=!0,M.geometry.attributes.swim.needsUpdate=!0}}}var fb=1.9,Ef=45;var u3=6*36e5,xa={x:-5.8,z:-9.6};function ya(n){return!n.some(t=>t.id==="welcome-fire")||n.some(t=>Af(t))?null:{...xa,y:tt(xa.x,xa.z)}}var Af=n=>n.id!=="welcome-fire"&&["deck","fire","sign"].includes(n.kind)&&Math.abs(n.x-xa.x)<1.8&&Math.abs(n.z-xa.z)<1.8,jm=(n,t)=>!!n&&!t.under&&!t.airborne&&Math.hypot(t.x-n.x,t.z-n.z)<=fb,Qm=n=>Math.max(0,Math.min(1,1-(n-1.5)/(Ef-1.5)))**2;var so=n=>n.title?`\u201C${n.title}\u201D`:"a song";var db=({song:n,sound:t,away:e,far:i})=>!!n&&t&&!e&&i<Ef;function pb(){let n=new Ft,t=[],e=(o,a,l,c,h,u={})=>{let d=new xe({color:a,roughness:.75,...u}),f=new Lt(o,d);return t.push(d),f.position.set(l,c,h),n.add(f),f};e(new we(.29,.34,.52,14),4863526,0,.2,0),e(new we(.285,.285,.012,14),11898206,0,.466,0),e(new we(.15,.15,.014,14),10516296,0,.467,0);let i=.6;e(new qe(.5,.25,.13),10238762,0,i,0),e(new qe(.51,.03,.135),14272416,0,i+.075,0);for(let o of[-.155,.155]){let a=e(new we(.083,.083,.012,20),13223096,o,i-.03,.066,{metalness:.5,roughness:.4}),l=e(new we(.07,.07,.014,20),1842206,o,i-.03,.068);a.rotation.x=l.rotation.x=Math.PI/2}let r=e(new qe(.12,.04,.012),3813410,0,i-.005,.064,{emissive:16757596,emissiveIntensity:0});for(let o of[-.035,0,.035])e(new qe(.022,.016,.014),14272416,o,i-.075,.066);for(let o of[-.2,.2])e(new qe(.018,.075,.03),2763308,o,i+.155,0);e(new qe(.418,.02,.034),2763308,0,i+.195,0);let s=e(new we(.004,.005,.42,6),14211288,.27,i+.3,-.03,{metalness:.7,roughness:.3});return s.rotation.z=-.35,{g:n,dial:r}}function mb(n){let t=document.createElement("canvas");t.width=t.height=64;let e=t.getContext("2d");e.fillStyle="#ffdca6",e.font="bold 50px Georgia, serif",e.textAlign="center",e.textBaseline="middle",e.fillText("\u266A",32,34);let i=new zi(t);return[0,1,2].map(()=>{let r=new fi(new nr({map:i,transparent:!0,depthWrite:!1,opacity:0}));return r.scale.setScalar(.17),r.renderOrder=3,n.add(r),r})}var gb=({protocol:n,hostname:t,host:e,port:i})=>n+"//"+(t==="127.0.0.1"?"localhost"+(i&&":"+i):e);function tg(n,t,{pieces:e,box:i,tube:r,label:s,finished:o,toast:a,loud:l=()=>1}){let{g:c,dial:h}=pb(),u=mb(c);c.visible=!1,n.add(c);let d=null,f={now:null,next:[]},g=0,x=null,m=!1,p=-1,_=null,y=!1,v=0,E=0,M=()=>f.now,T=gb(location),C={offline:"YouTube can\u2019t be reached just now",2:"The radio can\u2019t read that link",5:"That song can\u2019t play in this browser",100:"That video is private or gone. Press E at the radio for the next song",101:"Its owner doesn\u2019t let that one play here. Press E at the radio for the next song",150:"Its owner doesn\u2019t let that one play here. Press E at the radio for the next song"},w=U=>m&&x.contentWindow.postMessage(U,T);function b({id:U}){_=U;let k=()=>_&&M()?.id===_&&w({play:{id:_,video:M().video,since:g},volume:0});if(x)return k();x=document.createElement("iframe"),x.title="YouTube player",x.allow="autoplay; encrypted-media",x.referrerPolicy="strict-origin-when-cross-origin",x.src=T+"/player.html",window.addEventListener("message",({source:W,origin:D,data:F})=>{if(!(W!==x.contentWindow||D!==T||!F?.radio))if(F.open)m=!0,k();else{if(!_||F.id!==_)return;F.state===0?o(_):F.error&&a(C[F.error]||"That song couldn\u2019t play",6)}}),r.append(x)}function R(){_=null,w({stop:!0})}return{near:()=>jm(d,t)&&Math.hypot(t.x-d.x,t.z-d.z),get song(){return M()},get next(){return f.next},get stamp(){return E},get away(){return y},tune(U){y=!U},update(U){U&&(U.now?.id!==f.now?.id&&(g=Date.now()-(U.now?.played||0)),f=U)},draw(U,k,W){d=ya(e()),c.visible=!!d;let D=d?Math.hypot(d.x-t.x,d.z-t.z):1/0,F=!!d&&!!M();if(d&&(c.position.set(d.x,d.y,d.z),c.rotation.y=.85),h.material.emissiveIntensity+=((F?1.5+.3*Math.sin(k*5):0)-h.material.emissiveIntensity)*Math.min(1,U*5),u.forEach(($,et)=>{let pt=(k*.24+et/3)%1;$.visible=F,$.position.set(.16*Math.sin(pt*5+et*2),.95+pt*.75,.1),$.material.opacity=.8*Math.sin(pt*Math.PI)}),E=F&&D<60?Math.floor(k*10):0,Date.now()-v<200)return;v=Date.now();let H=db({song:M(),sound:W,away:y,far:D});H&&_!==M().id?b(M()):!H&&_&&R();let P=H?Math.min(100,Math.round(75*l()*Qm(D)*(t.under?.15:1))):-1;H&&P!==p&&w({volume:P}),p=m?P:-1,i.hidden=!H;let X=F?`${so(M())} \xB7 from ${M().by}${M().words?" \xB7 \u201C"+M().words+"\u201D":""}`:"";s.textContent!==X&&(s.textContent=X)}}}var eg=({what:n,title:t,by:e,from:i,note:r})=>`${n}: \u201C${t}\u201D by ${e} (${i})${r?", "+r:""}`;var gr=["deck","wall","window","doorway","rail","roof","sign","fire","door","glass","gable"],ch=["Cedar deck","Timber wall","Window","Doorway","Lantern rail","Gable roof","Signpost","Campfire","Timber door","Window glass","Gable end"],rg=["North","East","South","West"],va=[[0,-1],[1,0],[0,1],[-1,0]],Cf=192,ng=240,ig=n=>String(n??"").normalize("NFC").replace(/[\p{Cc}\p{Zl}\p{Zp}]+/gu," ").replace(/\p{Cf}/gu,t=>t==="\u200D"?t:"").replace(/\s+/g," ").trim();function sg(n,t,e,i,r,{hail:s=7,close:o=2.5,ms:a=14e3}={}){let l=xb(t,e,i,s+4);for(let c of n.keys())l.some(h=>h.sign.id===c)||n.delete(c);for(let{sign:c,d:h}of l){if(h>s)break;if(n.has(c.id)||n.set(c.id,r),h<=o||r-n.get(c.id)<a)return c}return null}var xb=(n,t,e,i=12)=>n.filter(r=>r.kind==="sign").map(r=>({sign:r,d:Math.hypot(r.x-t,r.z-e)})).filter(r=>r.d<=i).sort((r,s)=>r.d-s.d),oo=n=>Math.round(n/3)*3,jn=(n,t,e)=>n.x===t&&n.z===e;function og(n,t=!1){let e=t?0:3;return{x:oo(n.x-e*Math.sin(n.yaw)),z:oo(n.z-e*Math.cos(n.yaw))}}var Qn=(n,t,e)=>n.find(i=>i.kind==="deck"&&jn(i,oo(t),oo(e)));function ag(n,t,e){return n.some(i=>i.kind==="roof"&&jn(i,oo(t),oo(e)))}function cg(n,t,e){return Math.max(tt(t,e),Qn(n,t,e)?.y??-1/0)}function _a(n,t){if(!t)return!1;let e=Math.abs(Math.cos(t.yaw)),i=Math.abs(Math.sin(t.yaw));return Math.abs(n.x-t.x)<1.54+1.31*e+1.43*i&&Math.abs(n.z-t.z)<1.54+1.43*e+1.31*i}function Rn(n){let[t,e]=va[n.side];return[n.x+t*1.5,n.z+e*1.5]}var lh={door:"doorway",glass:"window"},lg=n=>!["deck","roof","sign","fire","door","glass","gable"].includes(n.kind),Rf=(n,t)=>{let[e,i]=Rn(n),[r,s]=Rn(t);return e===r&&i===s},hg=(n,t)=>n.find(e=>lh[e.kind]===t.kind&&Rf(e,t));function yb(n){let t=n.filter(e=>e.kind==="roof");return t.flatMap(e=>[e.side,(e.side+2)%4].map(i=>({kind:"end",x:e.x,z:e.z,y:e.y,side:i}))).filter(e=>{let[i,r]=va[e.side];return!n.some(s=>s.kind==="gable"&&Rf(s,e))&&!t.some(s=>jn(s,e.x+3*i,e.z+3*r)&&s.y===e.y&&(s.side-e.side)%2===0)})}function _b(n,t,e){let i=t.kind==="gable"?yb(n):n.filter(l=>l.kind===lh[t.kind]&&!hg(n,l)),r=i.find(l=>Rf(t,l));if(r)return r;let s=e.x-1.2*Math.sin(e.yaw||0),o=e.z-1.2*Math.cos(e.yaw||0),a=l=>Math.hypot(Rn(l)[0]-s,Rn(l)[1]-o);return i.filter(l=>a(l)<3).sort((l,c)=>a(l)-a(c))[0]}var ug=2.4;function If(n,t,e=!1){let i=null,r=ug;for(let s of n){if(s.kind!=="door")continue;let[o,a]=Rn(s),l=Math.hypot(o-t.x,a-t.z),c=((t.x-o)*Math.sin(t.yaw)+(t.z-a)*Math.cos(t.yaw))/(l||1);l>r||e&&c<.55||(i=s,r=l)}return i}var vb={deck:0,wall:1.4,window:.45,doorway:2.55,rail:.6,roof:3.4,sign:1.4,fire:.2,door:1.1,glass:1.6,gable:3.05};function Pf(n,t,e=0){let i=null,r=.9;for(let s of n){if(!s.mine)continue;let[o,a]=["deck","roof","sign","fire"].includes(s.kind)?[s.x,s.z]:Rn(s),l=o-t.x,c=s.y+vb[s.kind]-((t.y??tt(t.x,t.z))+1.62),h=a-t.z,u=Math.hypot(l,c,h);if(u>7||u<.01)continue;let d=(-l*Math.sin(t.yaw)*Math.cos(e)+c*Math.sin(e)-h*Math.cos(t.yaw)*Math.cos(e))/u;d<=r||(r=d,i=s)}return i}function fg(n,t,e=[],i){let r=i?n.find(d=>d.kind==="door"&&d.id===i):If(n,t);if(!r)return{error:"No door in reach"};let[s,o]=Rn(r),[a,l]=va[r.side];if(Math.hypot(s-t.x,o-t.z)>ug+.8)return{error:"No door in reach"};let c={...r,open:0};if(r.open){if(ah(c,t))return{error:"Step clear of the door first"};let d=e.find(f=>ah(c,f));if(d)return{error:`${d.name||"Someone"} is in the doorway`}}let h=(t.x-s)*a+(t.z-o)*l>0,u=r.open?c:{...r,open:h?1:-1};return{list:n.map(d=>d===r?u:d),result:u.open?"Door open":"Door latched"}}function Df(n){let t=[],e=ya(n);e&&t.push({x:e.x,z:e.z,w:.27,d:.27,bottom:e.y,top:e.y+.75});for(let i of n){if(!lg(i)&&(i.kind!=="door"||i.open))continue;let[r,s]=Rn(i);for(let[o,a]of i.kind==="doorway"?[[-1.1,.4],[1.1,.4]]:[[0,i.kind==="door"?.7:1.5]]){let l=i.side%2===0;t.push({x:r+(l?o:0),z:s+(l?0:o),w:l?a:.09,d:l?.09:a,bottom:i.y,top:i.y+(i.kind==="rail"?1:2.8)})}}return t}function ah(n,t){return Df([n]).some(e=>Math.abs(e.x-t.x)<e.w+.35&&Math.abs(e.z-t.z)<e.d+.35)}function Ma(n,t,e,i=[]){let{x:r,z:s,kind:o,side:a}=t;if(!gr.includes(o)||!Number.isInteger(a)||!va[a]||!Number.isSafeInteger(r)||!Number.isSafeInteger(s)||r%3||s%3||Math.hypot(r-e.x,s-e.z)>5.2)return{error:"Choose a nearby grid square"};let l=Qn(n,r,s),c={x:r,z:s,kind:o,side:a,y:l?.y??tt(r,s)+.24},h=u=>({piece:c,error:u});if(n.length>=Cf)return h("Building limit reached");if(e.swimming||e.airborne)return h("Stand on land or a deck");if(ya(n)&&Af(c))return h("The radio stands here");if(o==="deck"){if(l)return h("Deck already here");if(n.some(x=>x.kind==="sign"&&jn(x,r,s)))return h("A signpost stands here");if(n.some(x=>x.kind==="fire"&&jn(x,r,s)))return h("There is a fire ring here");let u=[];for(let x=-1;x<=1;x++)for(let m=-1;m<=1;m++)u.push(tt(r+1.5*x,s+1.5*m));let d=Math.max(...u),f=Math.min(...u),g=va.map(([x,m])=>Qn(n,r+3*x,s+3*m)).filter(Boolean);if(c.y=g[0]?.y??d+.24,g.some(x=>Math.abs(x.y-c.y)>.001))return h("Adjacent decks are at different heights");if(!g.length&&f<.05)return h("Start on land, then extend over water");if(d>c.y-.04)return h("Ground rises above the deck");if(c.y-f>5)return h("Too high for the support posts");if(!to(r,s,0,1.5,1.5))return h("A tree is in the way");if([e,...i].some(x=>_a(c,x.tent)))return h("Leave room for the tent");if(Wi.some(([,x,m])=>Math.abs(x-r)<1.85&&Math.abs(m-s)<1.85))return h("Keep the trailhead clear");if(Xi(r,s).some(x=>Math.abs(x.x-r)<1.8&&Math.abs(x.z-s)<1.8))return h("Leave the supply flag clear")}else if(o==="fire"){if(c.y=tt(r,s),l)return h("Not on a wooden deck");if(n.some(u=>jn(u,r,s)))return h("Something stands here");if(c.y<.45)return h("Find dry ground");if(!to(r,s,0,1.3,1.3))return h("Too close to a tree");if(n.some(u=>u.kind==="fire"&&Math.hypot(u.x-r,u.z-s)<12))return h("Another fire is close by");if([e,...i].some(u=>_a(c,u.tent)))return h("Too close to a tent");if(Xi(r,s).some(u=>Math.hypot(u.x-r,u.z-s)<1.6))return h("Leave the supply flag clear");if([e,...i].some(u=>Math.hypot(u.x-r,u.z-s)<.9))return h("Move away from this spot")}else if(o==="sign"){if(n.some(u=>u.kind==="fire"&&jn(u,r,s)))return h("There is a fire ring here");if(n.some(u=>u.kind==="sign"&&jn(u,r,s)))return h("A signpost stands here");if(!l){if(c.y=tt(r,s),c.y<.35)return h("Find dry ground or a deck");if(!to(r,s,0,.8,.35))return h("A tree is in the way");if([e,...i].some(u=>_a(c,u.tent)))return h("Leave room for the tent");if(Xi(r,s).some(u=>Math.hypot(u.x-r,u.z-s)<1.2))return h("Leave the supply flag clear")}if([e,...i].some(u=>Math.hypot(u.x-r,u.z-s)<.5))return h("Move away from this spot")}else if(lh[o]||o==="gable"){let u=_b(n,c,e);if(!u)return{error:{door:"A door hangs in a doorway \xB7 Stand by an empty one",glass:"Glass goes in a window \xB7 Stand by an empty one",gable:"A gable closes the open end of a roof \xB7 Stand near one"}[o]};if(Object.assign(c,{x:u.x,z:u.z,side:u.side,y:u.y}),o==="door"&&(c.open=0,[e,...i].some(d=>ah(c,d))))return h("Move away from this doorway")}else{if(!l)return h(`${o==="roof"?"A roof stands":"Walls stand"} on a deck \xB7 Press 1 and lay one here`);if(o==="roof"){if(n.some(u=>u.kind==="roof"&&jn(u,r,s)))return h("Roof already here")}else{let[u,d]=Rn(c);if(n.some(f=>lg(f)&&Rn(f)[0]===u&&Rn(f)[1]===d))return h("Edge occupied \xB7 R to rotate");if([e,...i].some(f=>ah(c,f)))return h("Move away from this edge")}}return{piece:c}}function dg(n,t,e,i,r){if(t.undo===!0||t.remove){if(!t.remove&&!t.undoId)return{error:"Say which piece: undo needs your undoId"};let a=t.remove?n.find(c=>c.id===t.remove&&c.owner===r):n.findLast(c=>c.owner===r);if(!a)return{error:t.remove?"Only the one who built it can take it down":"Nothing of yours to undo"};if(!t.remove&&a.id!==t.undoId)return{error:"Plans changed \xB7 check before undoing"};if(t.remove&&Math.hypot(a.x-e.x,a.z-e.z)>8.5)return{error:"Come closer to take it down"};if(a.kind==="roof"&&n.some(c=>c.kind==="gable"&&jn(c,a.x,a.z)))return{error:"A gable rests on this roof"};if(a.kind==="deck"&&n.some(c=>c!==a&&jn(c,a.x,a.z)))return{error:"Another piece depends on this deck"};let l=Object.values(lh).includes(a.kind)&&hg(n,a);return l?{error:l.kind==="door"?"A door hangs here":"There is glass in this window"}:a.kind==="deck"&&i.some(c=>Math.abs(c.x-a.x)<1.5&&Math.abs(c.z-a.z)<1.5)?{error:"Someone is standing on this deck"}:{list:n.filter(c=>c!==a),result:(t.remove?"Took down the ":"Undid ")+a.kind}}let{piece:s,error:o}=Ma(n,t,e,i);if(o)return{error:o};if(s.kind==="sign"){let a=ig(t.text);if(!a)return{error:"A sign needs a few words"};let l=Array.from(a).length;if(l>ng)return{error:`That is ${l} characters. A sign holds ${ng}`};Object.assign(s,{text:a,maker:ig(e.name).slice(0,24)||"Explorer",made:Date.now()})}return{list:[...n,{...s,owner:r,id:crypto.randomUUID?.()??crypto.getRandomValues(new Uint32Array(4)).join("-")}],result:ch[gr.indexOf(s.kind)]+" placed"}}function pg(n,t){return n.map(({owner:e,...i})=>({...i,mine:e===t}))}function mg(n,t,{gain:e=1,side:i=0}={}){if(!(e>.001)||n.state!=="running")return;let r=n.currentTime,s=n.createGain(),o=n.createStereoPanner();s.gain.value=e,o.pan.value=i,s.connect(o).connect(n.destination);let a=(x,m,p,_)=>{let y=n.createOscillator(),v=n.createGain();y.type="triangle",y.frequency.setValueAtTime(m,x),y.frequency.exponentialRampToValueAtTime(m*.55,x+p),v.gain.setValueAtTime(_,x),v.gain.exponentialRampToValueAtTime(1e-4,x+p),y.connect(v).connect(s),y.start(x),y.stop(x+p)},l=t?.55:.3,c=Math.ceil(n.sampleRate*l),h=n.createBuffer(1,c,n.sampleRate),u=h.getChannelData(0);for(let x=0,m=0;x<c;x++)x<m||(u[x]=.5+Math.random()*.5,m=x+n.sampleRate/(42+50*(x/c)+Math.random()*22));let d=n.createBufferSource(),f=n.createBiquadFilter(),g=n.createGain();d.buffer=h,f.type="bandpass",f.frequency.value=720,f.Q.value=5,g.gain.setValueAtTime(0,r),g.gain.linearRampToValueAtTime(.9,r+.05),g.gain.linearRampToValueAtTime(0,r+l),d.connect(f).connect(g).connect(s),d.start(r+.04),t?(a(r,1900,.035,.12),a(r+.012,260,.06,.2)):(a(r+.34,112,.2,.9),a(r+.345,310,.07,.35),a(r+.43,2100,.04,.14))}var xi=64,gg=new Uint8Array(xi*xi*4);for(let n=0;n<xi;n++)for(let t=0;t<xi;t++){let e=Math.min(1,Math.hypot(t-(xi-1)/2,n-(xi-1)/2)/(xi/2)),i=(1-e)**2*.75+(1-e)**9*.25;gg.set([255,255,255,255*i],4*(t+xi*n))}var Uf=new di(gg,xi,xi);Uf.magFilter=Xe;Uf.needsUpdate=!0;var wa=new nr({map:Uf,color:16755021,transparent:!0,opacity:0,depthWrite:!1,blending:or});function xg(n){let t=wa.clone();return t.color.set(n),t.visible=!0,t}var yg=new Set,Mb=({night:n,dusk:t})=>Math.min(1,Math.max(n,(t-.35)*.9,0));function ba(n,t,e,i,r){let s=new fi(wa);return s.position.set(t,e,i),s.scale.setScalar(r),s.renderOrder=3,n.add(s),s}var wb=n=>Dt((n-7)/9)*(1-Dt((n-45)/45)),Lf=7,_g=0;function ao(n,t,e,i,r,s=()=>_g,o=1){let a=wa.clone(),l=new fi(a),c=new z;a.visible=!0;let h=-1e9,u=!1;return l.position.set(t,e,i),l.scale.setScalar(r),l.renderOrder=4,l.layers.set(1),l.onBeforeRender=(d,f,g)=>{c.setFromMatrixPosition(l.matrixWorld);let x=g.position.distanceTo(c),m=s()*wb(x/o);if(m<=0||g.position.y<=0){a.opacity=0;return}let p=performance.now();p-h>250&&(h=p,u=df(g.position,c)),a.opacity=u?.5*m:0,c.sub(g.position).multiplyScalar(Lf/x).add(g.position),l.matrixWorld.makeScale(r*Lf/x,r*Lf/x,1).setPosition(c)},n.add(l),l}var vg=n=>yg.add(n);function Mg(n){let t=Mb(n);_g=t,wa.opacity=.85*t,wa.visible=t>.01;for(let e of yg)e.emissiveIntensity=.5*t}function wg({text:n,maker:t,made:e}){let s=document.createElement("canvas"),o=s.getContext?.("2d");if(!o)return null;s.width=768,s.height=448,o.fillStyle="#c9955c",o.fillRect(0,0,768,448);for(let g=6;g<448;g+=9)o.fillStyle=`rgba(70,38,18,${.05+.05*Math.abs(Math.sin(g*1.7))})`,o.fillRect(0,g,768,3);o.fillStyle="#2c170c",o.textAlign="center",o.textBaseline="middle";let a=[],l=92;for(;l>=26;l-=3){o.font=`600 ${l}px Georgia, serif`,a=[""];for(let g of n.split(" ")){let x=(a.at(-1)+" "+g).trim();o.measureText(x).width<=698||!a.at(-1)?a[a.length-1]=x:a.push(g)}if(a.length*l*1.18<338&&a.every(g=>o.measureText(g).width<=728))break}let c=388/2-(a.length-1)*l*1.18/2;a.forEach((g,x)=>o.fillText(g,768/2,c+x*l*1.18,728)),o.font="italic 27px Georgia, serif",o.globalAlpha=.75,o.fillText(`${t} \xB7 ${new Date(e).toLocaleDateString([],{year:"numeric",month:"long",day:"numeric"})}`,768/2,412,708);let h=new zi(s);h.colorSpace=cn,h.anisotropy=8;let u=new xe({map:h,roughness:.9}),d=new Tn(1.5,.875),f=new Ft;for(let g of[0,1]){let x=new Lt(d,u);x.position.set(0,1.42,g?-.056:.056),x.rotation.y=g*Math.PI,f.add(x)}return f.dispose=()=>{h.dispose(),u.dispose(),d.dispose()},f}var zf=new qe,bb=qi(49,22),bg=new Uint8Array(16384*4);for(let n=0;n<128;n++)for(let t=0;t<128;t++){let e=213+14*Math.sin(n*2.4+1.3*Math.sin(t*Math.PI/64+n*.09))+bb()*27;bg.set([e,e,e,255],4*(t+128*n))}var Ta=new di(bg,128,128);Ta.magFilter=Xe;Ta.minFilter=ra;Ta.generateMipmaps=!0;Ta.needsUpdate=!0;var Sb=new xe({map:Ta,roughness:.86}),Sg=n=>new tn({color:n?8519641:16744549,transparent:!0,opacity:.52,depthWrite:!1}),Tg=Sg(!0),Eg=Sg(!1),Bn=6632735,rn=10048557,ti=3421233,es=12879691,Sa=new fe,Tb=new xe({color:12180696,transparent:!0,opacity:.09,roughness:.12,metalness:.15,side:Re,depthWrite:!1}),Nf=(n,t)=>(n.position.set(t.x,t.y,t.z),n.rotation.y=-t.side*Math.PI/2,n);function Eb(n,t,e){let i=new Lt(zf,t?e?Tg:Eg:Tb),r=Nf(new Ft,n);return i.position.set(0,1.59,-1.5),i.scale.set(1.98,1.27,.018),t&&i.layers.set(1),r.add(i),r.dispose=()=>{},r}function Ff(n,t=!1,e=!0){if(n.kind==="glass")return Eb(n,t,e);let i=[],r=qi(n.x+11,n.z+13);function s(l,c,h,u,d,f,g=rn,x=0){i.push({x:l,y:c,z:h,w:u,h:d,d:f,color:g,angle:x})}let o=()=>new bt([11760451,13142357,11363129,13538141,12351561][Math.floor(r()*5)]);if(n.kind==="deck"){for(let l=0;l<14;l++)s(0,-.055,(l-6.5)*3/14,2.994,.11,.204,o());for(let l of[-1,1]){s(0,-.23,l*1.39,2.99,.24,.19,Bn),s(l*1.39,-.23,0,.19,.24,2.59,Bn);for(let c of[-1,1]){let h=l*1.21,u=c*1.21,d=-n.side*Math.PI/2,f=Math.cos(d),g=Math.sin(d),x=Math.max(.37,n.y-tt(n.x+h*f+u*g,n.z+u*f-h*g)+.4);s(h,-.1-x/2,u,.235,x,.235,rn),s(h,-.39,u,.258,.088,.258,ti),s(h,-.004,u,.075,.014,.075,ti),x>1&&s(l*.94,-.55,c*1.22,.93,.105,.12,Bn,-l*.8)}}}else if(n.kind==="fire"){for(let l=0;l<11;l++){let c=l/11*Math.PI*2,h=.17+.07*r();s(.62*Math.sin(c),.05,.62*Math.cos(c),h*1.15,h,h,[7828332,9078139,6644575][l%3],c*2.3)}s(0,.03,0,.95,.03,.95,2761503);for(let l of[-1,1])s(.13*l,.24,.02*l,.085,.56,.085,Bn,.62*l),s(0,.1,.16*l,.7,.095,.095,l>0?Bn:rn,.06*l);s(.02,.2,0,.1,.09,.66,4860443)}else if(n.kind==="sign")s(0,.82,0,.13,2.2,.075,Bn),s(0,1.42,0,1.62,.98,.1,rn),s(0,1.95,0,1.78,.075,.2,es),s(0,.06,0,.2,.16,.16,ti);else if(n.kind==="roof"){for(let l of[-1,1]){for(let c of[-1,1])s(1.395*l,1.42,1.395*c,.155,2.84,.155,Bn),s(1.16*l,2.47,1.39*c,.79,.105,.118,rn,.81*l),s(.715*l,3.21,1.39*c,1.7,.15,.14,es,-.5*l);s(0,2.75,l*1.39,2.95,.18,.17,Bn),s(0,3.18,l*1.39,.12,.8,.12,rn),s(l*1.39,2.8,0,.17,.2,2.96,Bn),s(.75*l,3.24,0,1.71,.135,2.99,3624784,-.5*l);for(let c=-4;c<=4;c++)s(.75*l,3.315,c*.36,1.715,.044,.04,2374720,-.5*l);s(1.49*l,2.83,0,.115,.18,3,es)}s(0,3.698,0,.18,.12,3,ti)}else if(n.kind==="gable"){for(let l=0;l<12;l++){let c=(l-5.5)*.2367,h=3.163-(Math.abs(c)-.75)*.5463+.07;s(c,(2.76+h)/2,-1.5,.232,h-2.76,.07,o())}s(0,2.86,-1.5,2.84,.1,.12,rn),s(0,3.2,-1.5,.12,.62,.12,rn);for(let l of[-1,1])s(.752*l,3.232,-1.55,1.73,.2,.07,es,-.5*l);s(0,3.6,-1.56,.2,.24,.08,Bn)}else if(n.kind==="door"){for(let l=0;l<5;l++)s(.142+l*.274,1.115,0,.268,2.19,.058,o());for(let l of[-1,1])s(.69,.3,l*.045,1.3,.15,.035,rn),s(.69,1.93,l*.045,1.3,.15,.035,rn),s(.69,1.115,l*.043,1.86,.13,.03,rn,.88),s(.27,.3,l*.067,.56,.05,.014,ti),s(.27,1.93,l*.067,.56,.05,.014,ti),s(1.26,1.06,l*.062,.07,.24,.03,ti),s(1.26,1.06,l*.1,.04,.15,.05,es)}else{let c=n.kind==="rail",h=n.kind==="doorway",u=n.kind==="window",d=c?1:2.82;for(let f of[-1,1])s(f*1.416,d*.5,-1.5,.17,d,.17,Bn),s(f*1.416,.145,-1.5,.185,.23,.185,ti);if(s(0,d-.065,-1.5,3,.13,.205,es),c){s(0,.21,-1.5,2.83,.115,.105,rn);for(let f of[-1,1])s(0,.57,-1.5+f*.035,2.76,.081,.065,rn,.245*f);s(1.416,1.06,-1.5,.29,.12,.29,ti),s(1.416,1.255,-1.5,.205,.28,.205,16760662),s(1.416,1.43,-1.5,.285,.07,.285,ti);for(let f of[-1,1])for(let g of[-1,1])s(1.416+f*.1,1.255,-1.5+g*.1,.022,.28,.022,ti)}else{for(let f=0;f<12;f++){let g=.1125+f*.225;if(h&&f<10||u&&f>=4&&f<10){let x=h?.7:.99;for(let m of[-1,1])s(m*(1.335+x)/2,g,-1.5,1.335-x,.217,.1,o())}else s(0,g,-1.5,2.67,.217,.1,o())}if(u||h){let f=h?0:.9,g=h?.7:.99;for(let x of[-1,1])s(x*(g+.035),(2.25+f)/2,-1.5,.1,2.25-f,.185,Bn);s(0,2.29,-1.5,2*g+.25,.14,.2,rn),u&&(s(0,.9,-1.5,2.31,.12,.3,es),s(0,1.55,-1.5,.058,1.32,.07,rn),s(0,1.92,-1.5,2,.052,.068,rn))}}}let a=new zn(zf,t?e?Tg:Eg:Sb,i.length);if(i.forEach(({x:l,y:c,z:h,w:u,h:d,d:f,color:g,angle:x},m)=>{Sa.position.set(l,c,h),Sa.rotation.set(0,0,x),Sa.scale.set(u,d,f),Sa.updateMatrix(),a.setMatrixAt(m,Sa.matrix),t||a.setColorAt(m,new bt(g))}),!t&&n.kind==="rail"){let l=new Lt(zf,Cb);l.position.set(1.416,1.255,-1.5),l.scale.set(.207,.274,.207),a.add(l),ba(a,1.416,1.255,-1.5,2.6),ao(a,1.416,1.6,-1.5,3.5)}if(!t&&n.kind==="sign"){let l=wg(n);l&&(a.add(l),a.addEventListener("dispose",l.dispose))}return t&&a.layers.set(1),n.kind==="door"?Ab(a,n):Nf(a,n)}function Ab(n,t){let e=Nf(new Ft,t),i=s=>-(s||0)*1.75,r=i(t.open);return n.position.set(-.69,0,-1.5),n.rotation.y=r,e.add(n),e.hang=s=>{let o=r!==i(s);return r=i(s),o},e.turn=s=>{let o=r-n.rotation.y;n.rotation.y=Math.abs(o)<.004?r:n.rotation.y+o*(1-Math.exp(-s*7))},e.dispose=()=>n.dispose(),e}var Cb=new tn({color:16766846});var Ag="welcome",Rb=Date.parse("2026-12-22T21:50:00-07:00"),Ib=[{kind:"deck",x:0,z:-9,side:0},{kind:"rail",x:0,z:-9,side:0},{kind:"roof",x:0,z:-9,side:0},{kind:"fire",x:-3,z:-9,side:0},{kind:"sign",x:0,z:-6,side:0,maker:"Wren",made:Rb,text:"You are welcomed and loved. Pitch your tent wherever the ground is kind; that is where you will wake. Crown Peak is north, across the water. Some peaks you save for company."}],Pb=Ib.reduce((n,t)=>{let{piece:e,error:i}=Ma(n,t,{x:t.x,z:t.z+3,yaw:0});if(i)throw Error("Welcome camp: "+i);return[...n,{...t,...e,owner:Ag,id:"welcome-"+t.kind}]},[]);function Cg(n){let t=(a,l,c)=>n.some(h=>(!a||h.kind===a)&&h.x===l&&h.z===c),e=!t(null,0,-9),i=!t("sign",0,-6),r=!n.some(a=>Math.hypot(a.x+3,a.z+9)<(a.kind==="fire"?12:1)),s=Pb.filter(a=>a.kind==="sign"?i:a.kind==="fire"?r:e),o=Qn(n,0,-6);return[...s.map(a=>a.kind==="sign"&&o?{...a,y:o.y}:a),...n]}var kf=n=>n.filter(t=>t.owner!==Ag);var He=n=>document.getElementById(n),hh="1234567890-",Db=["M2 15 13 9 30 15 19 22Z M2 15v4l17 7 11-7v-4M7 12l17 7M13 10l16 6","M4 5h24v22H4Z M4 11h24M4 16h24M4 21h24M8 5v22M24 5v22","M4 5h24v22H4Z M8 10h16v11H8Z M16 10v11M8 15h16","M4 27V5h24v22h-7V11H11v16Z M4 9h24","M3 27V11m25 16V11M2 12h28M3 24h25M4 13l23 10M4 23l23-10M23 11V5h5v6M22 5h7","M2 15 16 4 30 15M6 12v15M26 12v15M5 14h22M16 4v10M6 21l7-7M26 21l-7-7","M4 5h24v12H4Z M16 17v11 M8 9h16 M8 13h10","M16 4c1 6 7 8 7 14a7 7 0 0 1-14 0c0-4 3-5 4-9 2 2 2 4 2 6 2-2 2-7 1-11Z M5 28h22 M8 25l16 3 M24 25 8 28","M8 28V4h16v24M4 28h24M13 4v24M18.5 4v24M8 9h16M8 23h16M21 17v-2","M4 5h24v22H4Z M16 5v22M4 16h24M7 13l5-5M19 24l6-6","M3 23 16 8 29 23Z M9 16v7M13 12v11M19 12v11M23 16v7M3 27h26"];function Rg(n,t,e,i,r,s=()=>{},o=()=>0){let a="farwater.structures.1",l="farwater.builder.1:"+e,c=localStorage.getItem(l);c||(c=crypto.getRandomValues(new Uint32Array(4)).join("-"),localStorage.setItem(l,c));let h=[],u=[],d=null,f="loading",g=!1,x=!1,m=0,p=0,_=!1,y=!1,v,E="",M=0,T=new Map,C=()=>Cg(JSON.parse(localStorage.getItem(a)||"[]"));function w(P){if(P){d=P.revision,h=P.pieces,u=Df(h);for(let[X,$]of T)h.some(et=>et.id===X)||(n.remove($),$.dispose(),T.delete(X));for(let X of h)if(T.has(X.id))T.get(X.id).hang?.(X.open)&&s(X);else{let $=Ff(X);n.add($),T.set(X.id,$)}M++,E=""}}function b(){w({pieces:pg(C(),c)})}window.addEventListener("storage",P=>{f==="local"&&P.key===a&&b()});function R(){let P=gr[m]==="sign"?{text:He("words").value}:{};return{...og(t,_),kind:gr[m],side:p,...P}}function U(){v&&(n.remove(v),v.dispose(),v=null),E="",M++}function k(){if(!x)return;let P=y&&Pf(h,t,o()),{piece:X,error:$}=y?{piece:P,error:"x"}:Ma(h,R(),t,i()),et=[X?.x,X?.z,p,m,$,_,g,f,y&&(P?.id??"none")].join(":");if(E!==et){U(),E=et,X&&!/already here|Edge occupied/.test($||"")&&(v=Ff(X,!0,!$),n.add(v)),He("buildHint").textContent=g?"Saving\u2026":y?P?"F takes down this "+ch[gr.indexOf(P.kind)].toLowerCase():"Look at something you built":$||"Ready to place",He("buildHint").classList.toggle("blocked",!!$),He("buildInfo").textContent=(_?"At feet":"Ahead")+"   /   "+rg[p]+"   /   "+h.length+" of "+Cf,He("words").hidden=y||gr[m]!=="sign",He("takeDown").setAttribute("aria-pressed",y);for(let[pt,Rt]of Array.from(He("cuts").children).entries())Rt.setAttribute("aria-pressed",!y&&pt===m)}}function W(P=!x){x=P,He("ui").hidden=!1,He("ui").classList.toggle("building",x),He("workshop").hidden=!x,y=!1,x?k():U()}async function D(P=!1){if(!x||g)return;if(f==="loading")return r("Connecting to the world\u2026",2);let X=P?{undo:!0,undoId:h.findLast($=>$.mine)?.id}:y?{remove:Pf(h,t,o())?.id}:R();if(!(y&&!P&&!X.remove)){g=!0;try{let $;if(f==="host"){let et=await fetch("/trail/build",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({...t,builder:c,command:X})});if(!et.ok)throw Error();$=await et.json(),w($.site)}else{let et=()=>{let pt=dg(C(),X,t,i(),c);return pt.list&&localStorage.setItem(a,JSON.stringify(kf(pt.list))),b(),pt};$=navigator.locks?await navigator.locks.request(a,et):et()}r($.error||$.result,1.6),!P&&!y&&!$.error&&(He("words").value="")}catch{r(f==="host"?"Check the room connection before retrying":"Unable to save \xB7 Check browser storage")}finally{g=!1,k()}}}async function F({id:P}){try{let X;if(f==="host"){let $=await fetch("/trail/door",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({...t,builder:c,door:P})});if(!$.ok)throw Error();let et=await $.json();w(et.site),X=et.result}else{let $=()=>{let et=fg(C(),t,i(),P);return et.list&&localStorage.setItem(a,JSON.stringify(kf(et.list))),b(),et.error??et.result};X=navigator.locks?await navigator.locks.request(a,$):$()}r(X,1.2)}catch{r("Check the room connection and try again",2)}}function H(P){if(P==="b")return W(),!0;if(!x)return!1;if(P==="escape")return W(!1),!1;if(P==="x")y=!y;else if(P==="r")p=(p+1)%4;else if(P==="q")_=!_;else if(P==="f")!y&&gr[m]==="sign"&&!He("words").value?.trim()?He("words").focus?.():D();else if(P==="z")D(!0);else if(hh.includes(P))m=hh.indexOf(P),y=!1;else return!1;return k(),!0}He("buildButton").onclick=()=>W(),He("words").onkeydown=P=>{P.stopPropagation(),!(P.key!=="Enter"&&P.key!=="Escape")&&(P.preventDefault(),He("words").blur(),P.key==="Enter"&&D())},ch.forEach((P,X)=>{let $=document.createElement("button");$.innerHTML="<b>"+hh[X]+'</b><svg viewBox="0 0 32 32"><path d="'+Db[X]+'"/></svg>'+P,$.onclick=()=>H(hh[X]),He("cuts").append($)});for(let P of He("workshop").querySelectorAll("[data-key]"))P.onclick=()=>H(P.dataset.key);return{draw:k,useDoor:F,door:()=>If(h,t,!0),turn:P=>{for(let X of T.values())X.turn?.(P)},keyDown:H,close:()=>W(!1),builder:c,start(P){f=P?"host":"local",P||b()},update(P){g||w(P)},get revision(){return d},get stamp(){return M},get walls(){return u},get pieces(){return h},floor:(P,X)=>cg(h,P,X),onDeck:(P,X)=>Qn(h,P,X),fits:P=>!h.some(X=>X.kind==="deck"&&_a(X,P))}}var xr=9398855,Of=13481361,uh=3877408,fh=15327179,Ea=13218959,Lb=new xe({vertexColors:!0,roughness:.92});function Bf(n,t){let e=new bt(t),i=n.attributes.position.count,r=new Float32Array(i*3);for(let s=0;s<i;s++)e.toArray(r,s*3);return n.setAttribute("color",new ue(r,3)),n}var In=(n,t,e,i,r,s,o)=>Bf(new Ye(1,14,10),n).scale(r,s,o).translate(t,e,i),Ig=(n,t,e,i,r,s)=>Bf(new Ye(1,10,8),n).scale(e,i,r).rotateZ(-t*.95).translate(t*.155,.6,s);function Oi(n,t,e,i,r=i){let s=new z(...t),o=new z(...e),a=o.clone().sub(s),l=Bf(new we(r,i,a.length(),7),n);return l.applyQuaternion(new Sn().setFromUnitVectors(new z(0,1,0),a.normalize())),l.translate(...s.add(o).multiplyScalar(.5).toArray())}function dh(n,t){let e=new Lt(Fn(t),Lb);e.layers.set(1),n.add(e)}function Pg({kind:n,mark:t}){let e=new Ft,i=new Ft;e.add(i);let r=[In(xr,0,.88,.02,.2,.225,.5),In(xr,0,.92,-.32,.175,.23,.24),In(xr,0,.91,.36,.195,.23,.23),In(Of,0,.77,.02,.15,.13,.4),In(fh,0,.93,.51,.115,.15,.09)];if(t&&r.push(In(fh,.158,.99,-.3,.03,.055,.045)),n==="fawn")for(let f=0;f<14;f++)r.push(In(fh,(f%2?1:-1)*.183,.92+.05*Math.sin(f*2.1),-.28+.045*f,.022,.022,.024));dh(i,r);let s=new Ft;s.position.set(0,1.02,.55),i.add(s),dh(s,[Oi(fh,[0,0,0],[0,-.13,.03],.022),In(uh,0,-.17,.035,.024,.045,.024)]);let o=new Ft;o.position.set(0,1,-.42),i.add(o);let a=[Oi(xr,[0,-.08,.06],[0,.42,-.2],.125,.075),In(xr,0,.48,-.26,.082,.092,.125),In(Of,0,.44,-.39,.052,.054,.1),In(uh,0,.45,-.482,.033,.028,.022)];for(let f of[-1,1])a.push(In(uh,f*.073,.5,-.31,.014,.018,.02),Ig(xr,f,.046,.125,.02,-.19),Ig(Of,f,.03,.095,.014,-.203)),n==="buck"&&a.push(Oi(Ea,[f*.045,.55,-.22],[f*.2,.78,-.17],.017,.014),Oi(Ea,[f*.2,.78,-.17],[f*.18,.99,-.26],.014,.006),Oi(Ea,[f*.2,.78,-.17],[f*.33,.95,-.1],.014,.01),Oi(Ea,[f*.33,.95,-.1],[f*.32,1.08,-.2],.01,.005),Oi(Ea,[f*.33,.95,-.1],[f*.42,1.06,-.02],.01,.005));dh(o,a);let l=new fe;l.name="nose",l.position.set(0,.45,-.482),o.add(l);let c=[];for(let[f,g]of[[-.1,-.34],[.1,-.34],[-.11,.38],[.11,.38]]){let x=new Ft,m=g>0?1:0;x.position.set(f,.82,g),i.add(x),dh(x,[Oi(xr,[0,.06,0],[0,-.38,m*.07],m?.085:.062,.032),Oi(xr,[0,-.38,m*.07],[0,-.76,m*.02],.03,.02),In(uh,0,-.785,m*.02-.012,.029,.035,.042)]),c.push(x)}e.scale.setScalar(n==="fawn"?.58:n==="buck"?1.12:1);let h=0,u=0,d=null;return e.pose=(f,g,x)=>{let m=f.pace||0,p=f.mood==="leaving"&&m>3;u+=g*(p?9:m*5.2),d=d===null?f.lying?1:0:d+((f.lying?1:0)-d)*(1-Math.exp(-g*1.6));let _=!f.lying&&(f.mood==="drinking"||f.mood==="grazing"&&m<.1),y=_&&Math.sin(x*.37+f.id*2.3)>.86,v=_&&!y?-2.05+.05*Math.sin(x*5+f.id):p?-.12:f.mood==="watching"||f.mood==="alert"?.12:-.35;h+=(v-h)*(1-Math.exp(-g*3.2)),o.rotation.x=h;let E=Math.max(0,Math.min(1,(-h-.5)/1.5)),M=f.mood==="drinking"?.33:.27;if(o.position.set(0,1-M*E,-.42-.07*E),f.lying&&f.mood==="grazing"&&(o.rotation.x+=.02*Math.sin(x*7+f.id)*(Math.sin(x*.5+f.id)>-.7?1:0)),s.rotation.x=p?-1.5:.18*Math.max(0,Math.sin(x*2.7+f.id*4))**12,p){let T=Math.abs(Math.sin(u/2));d=0,c.forEach(C=>C.scale.y=1),i.position.y=.52*T,i.rotation.x=.13*Math.cos(u),c.forEach((C,w)=>C.rotation.x=(w<2?1:-1)*.32*T)}else{i.position.y=0,i.rotation.x=0;let T=Math.min(1,m)*.34;if(c.forEach((C,w)=>C.rotation.x=T*Math.sin(u+[0,Math.PI,Math.PI*1.5,Math.PI/2][w])),d>.001){let C=Math.min(1,d*1.5),w=Math.max(0,d*1.5-.5);i.position.y=-.31*(C+w),i.rotation.x=-.35*(C-w),c.forEach((b,R)=>{let U=R<2?C:w;b.rotation.x+=(R<2?-1.35:1.35)*U,b.scale.y=1-.55*U})}else c.forEach(C=>C.scale.y=1)}},e}function Dg(n,t,e,i,r){let s="farwater.wildlife.1:"+e,o=new Map,a=null,l=[],c=0,h=0,u=gi();function d(m,p=performance.now()){m&&u.feed(m,p)}function f(m){if(m)return;let p=[];try{p=JSON.parse(localStorage.getItem(s))||[]}catch{}a=um({known:p,hour:r()})}async function g(m){if(a)return dm(a,"you"),localStorage.removeItem(s),!0;try{return(await fetch("/trail/forget",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({builder:m})})).ok}catch{return!1}}function x(m,p){if(a&&(a.walls=i(),fm(a,[{key:"you",x:t.x,z:t.z,under:t.under,seated:Number.isFinite(t.sit)}],m,r()),u.feed(mm(a),performance.now()-a.left*1e3),p-c>5)){c=p;try{localStorage.setItem(s,JSON.stringify(pm(a)))}catch{}}let _=!1;l=u.list();for(let y of l){let v=o.get(y.id);v||(v=Pg(y),v.position.set(y.x,y.y,y.z),v.rotation.y=y.yaw,o.set(y.id,v),n.add(v)),v.position.x=y.x,v.position.z=y.z,v.position.y=tt(v.position.x,v.position.z);let E=Math.atan2(Math.sin(y.yaw-v.rotation.y),Math.cos(y.yaw-v.rotation.y));v.rotation.y+=Dt(E,-1,1)*(1-Math.exp(-m*5));let M=Math.hypot(v.position.x-t.x,v.position.z-t.z);v.visible=M<280,_||=M<120,v.visible&&v.pose(y,m,p)}h=_?Math.floor(p*4):0}return{update:d,start:f,draw:x,forget:g,get stamp(){return h}}}var ph={berries:{feeds:9,name:"huckleberries"},mushroom:{feeds:8,name:"golden mushroom"},root:{feeds:12,name:"biscuitroot"}},Vf=2400*1e3,Gf=1.9,lo=56,Ub=(()=>{let n=[];for(let t=-20;t<300;t++){let e=oi(t)-oi(t-1),i=oi(t+1)-oi(t);e*i<0&&n.push({z:t,side:e>0?-1:1})}return n})(),zb=(n,t)=>{let e=tt(n,t);return e>.75&&e<80&&!kn(n,t,.55)&&Wi.every(i=>Math.hypot(i[1]-n,i[2]-t)>4)&&Xi(n,t).every(i=>Math.hypot(i.x-n,i.z-t)>2.5)};function Aa(n,t,e,i,r,s){let o=[];for(let a=0;o.length<r&&a<r*5;a++){let l=ce(n*31+a,71)*Math.PI*2,c=Math.sqrt(ce(n*17+a,137))*s,h=e+Math.sin(l)*c,u=i+Math.cos(l)*c;!zb(h,u)||o.some(d=>Math.hypot(d.x-h,d.z-u)<.9)||o.push({id:`${t}:${n}:${a}`,kind:t,x:h,z:u,y:tt(h,u),turn:l,size:.8+.45*ce(a,n)})}return o}var Nb=Ub.map(({z:n,side:t},e)=>{let i=oi(n);for(;Math.abs(i-oi(n))<40&&tt(i,n)<1.3;)i+=t*.5;return Aa(9e5+e,"berries",i+t*2.5,n,9,4.5)}),co=new Map;function Fb(n,t){let e=n+","+t;if(co.has(e))return co.get(e);let i=(n&1023)<<10|t&1023,r=(n+.2+.6*ce(n,t+4001))*lo,s=(t+.2+.6*ce(n+4001,t))*lo,o=ce(n+77,t+991),a=Mn(r,s),l=tt(r,s),c=[];return l>.75&&l<80&&(a>.62&&o<.62?c=Aa(i,"mushroom",r,s,6,3.4):l<7&&o<.6?c=Aa(i,"root",r,s,5,5):a>.42&&a<=.62&&o<.5?c=Aa(i,"berries",r,s,7,4):a<=.42&&o<.3&&(c=Aa(i,o<.15?"root":"berries",r,s,5,4.5))),co.size>400&&co.delete(co.keys().next().value),co.set(e,c),c}function Hf(n,t,e){let i=[],r=s=>{for(let o of s){let a=Math.hypot(o.x-n,o.z-t);a<=e&&i.push({...o,d:a})}};for(let s of Nb)r(s);for(let s=Math.floor((n-e-6)/lo);s<=Math.floor((n+e+6)/lo);s++)for(let o=Math.floor((t-e-6)/lo);o<=Math.floor((t+e+6)/lo);o++)r(Fb(s,o));return i.sort((s,o)=>s.d-o.d)}function mh(n,t){for(let[e,i]of n)t-i>=Vf&&n.delete(e);return n}var Wf=(n,t,e,i,r)=>(mh(n,r),Hf(t,e,i).filter(s=>!n.has(s.id)));function Lg(n,t,e,i,r){let s=Wf(n,t,e,Gf,i).find(o=>!r||o.id===r);return s?(n.set(s.id,i),s):null}var kb=new xe({vertexColors:!0,roughness:.9,side:Re});function Fg(n,t){let e=new bt(t),i=new Float32Array(n.attributes.position.count*3);for(let r=0;r<i.length;r+=3)e.toArray(i,r);return n.setAttribute("color",new ue(i,3)),n}var gh=(n,t,e,i,r,s=r,o=r)=>Fg(new Ko(1,r>.03?1:0),n).scale(r,s,o).translate(t,e,i),xh=(n,t,e,i,r,s=0)=>Fg(new we(r*.7,r,i,6),n).toNonIndexed().rotateZ(s).translate(t,i/2,e),ho=n=>[Math.sin(n*2.4),Math.cos(n*2.4)];function kg(n,t,e,i,r,s){let o=[],a=[],l=[],c=new bt(r),h=new bt(s),u=new bt,d=new z,f=new z,g=new z,x=new z;for(let p=0;p<n;p++){let _=(p+.5)/n,[y,v]=ho(p),E=Math.sqrt(1-(1-_)**2)*t*(.72+.4*Math.abs(Math.sin(p*7.3))),M=e*(1-_*.86)*(.8+.3*Math.abs(Math.sin(p*3.7)));x.set(y*E,M,v*E),f.set(y+.5*Math.sin(p*5.1),.35+.6*Math.sin(p*1.9),v+.5*Math.cos(p*4.3)).normalize(),g.set(-f.z,.25*Math.sin(p),f.x).normalize(),d.crossVectors(g,f).normalize();let T=i*(.8+.45*Math.abs(Math.sin(p*2.9))),C=T*.36,w=x.clone().addScaledVector(f,T),b=x.clone().addScaledVector(f,T*.45).addScaledVector(g,C).addScaledVector(d,C*.35),R=x.clone().addScaledVector(f,T*.45).addScaledVector(g,-C).addScaledVector(d,C*.35);u.copy(c).lerp(h,Math.min(1,M/e*.75+.35*Math.abs(Math.sin(p*11.7))));let U=new z(y*.55,1,v*.55).normalize();for(let k of[x,R,w,x,w,b])o.push(k.x,k.y,k.z),a.push(U.x,U.y,U.z),l.push(u.r,u.g,u.b)}let m=new se;return m.setAttribute("position",new Vt(o,3)),m.setAttribute("normal",new Vt(a,3)),m.setAttribute("uv",new Vt(new Float32Array(o.length/3*2),2)),m.setAttribute("color",new Vt(l,3)),m}function Ug(n){let t=[kg(150,.42,.46,.115,3099170,8822858)];for(let e=0;e<7;e++){let[i,r]=ho(e);t.push(xh(5979946,i*.1,r*.1,.34,.011,-i*.5))}if(n)for(let e=0;e<26;e++){let[i,r]=ho(e*1.7+.3),s=(e+.5)/26,o=.14+.31*Math.sqrt(s);t.push(gh([3811939,4930173,2892624,8007509][e%4],i*o,.43-.27*s,r*o,.021))}return Fn(t)}function zg(n){let t=[];for(let[e,i,r]of[[0,0,.17],[.13,.06,.12],[-.07,.12,.09]])t.push(xh(15326400,e,i,n?r:.03,.026)),n&&t.push(gh(14260789,e,r,i,.075,.042),gh(15779960,e,r-.012,i,.06,.03));return Fn(t)}function Ng(n){let t=[];for(let e=0;e<6;e++){let[i,r]=ho(e);n&&t.push(xh(7177552,i*.05,r*.05,.16,.009,-i*.6))}if(t.push(kg(n?46:14,.24,n?.2:.07,.12,5074485,10139752)),n)for(let e=0;e<4;e++){let[i,r]=ho(e);t.push(xh(8362583,i*.06,r*.06,.34+.05*e,.012));for(let s=0;s<5;s++){let[o,a]=ho(s);t.push(gh(15851658,i*.06+o*.05,.35+.05*e,r*.06+a*.05,.026,.016))}}return Fn(t)}var Ob={berries:[Ug(!1),Ug(!0)],mushroom:[zg(!1),zg(!0)],root:[Ng(!1),Ng(!0)]},Ca=new fe;function Og(n,t=85){let e=new Map,i="",r=0;for(let[s,o]of Object.entries(Ob))o.forEach((a,l)=>{let c=new zn(a,kb,160);c.count=0,c.frustumCulled=!1,c.layers.set(1),n.add(c),e.set(s+l,c)});return{draw(s,o,a,l){mh(a,l);let c=[Math.round(s/9),Math.round(o/9),a.size,[...a.keys()].at(-1)].join();if(c!==i){i=c,r++;for(let h of e.values())h.count=0;for(let h of Hf(s,o,t)){let u=e.get(h.kind+(a.has(h.id)?0:1));u.count>=160||(Ca.position.set(h.x,h.y-.02,h.z),Ca.rotation.set(0,h.turn,0),Ca.scale.setScalar(h.size*(h.kind==="berries"?1.25:1.1)),Ca.updateMatrix(),u.setMatrixAt(u.count++,Ca.matrix))}for(let h of e.values())h.instanceMatrix.needsUpdate=!0}},get stamp(){return r}}}function Bg(n){let t="farwater.picked.1:"+n,e=new Map,i=!1;return{picked:e,start(r){if(i=!r,!!i)try{for(let[s,o]of JSON.parse(localStorage.getItem(t))||[])Date.now()-o<Vf&&e.set(s,o)}catch{}},save(){if(i)try{localStorage.setItem(t,JSON.stringify([...mh(e,Date.now())]))}catch{}},update(r){if(!(!r||i)){for(let s of e.keys())r.includes(s)||e.delete(s);for(let s of r)e.has(s)||e.set(s,Date.now())}},get solo(){return i}}}function Xf(n,t){if(!n)return 0;let e=n-t;return e>=6*6e4?1:e>0?.3+.7*e/(6*6e4):e>-72e4?.12*(1+e/72e4):0}var qf=n=>n.filter(t=>t.kind==="fire");function yh(n,t,e,i=2.4){let r=null,s=i;for(let o of qf(n)){let a=Math.hypot(o.x-t,o.z-e);a<=s&&(s=a,r=o)}return r}function Vg(n,t,e){let i=n.get(t)||0;return i<=e?(n.set(t,e+27e5),Xf(i,e)>0?"You blow on the embers and the fire catches":"You light the fire"):i-e>72e5-5*6e4?"The fire has all the wood it needs":(n.set(t,Math.min(e+72e5,i+18e5)),"You add wood to the fire")}var Gg=new Tn(1.6,1.7).translate(0,.85,0),Bb=`
 vec3 c=(modelMatrix*vec4(0.,0.,0.,1.)).xyz;
 vec3 look=normalize(vec3(cameraPosition.x-c.x,0.,cameraPosition.z-c.z));
 vec3 side=vec3(look.z,0.,-look.x);`;function Vb(n,t){return new Ne({uniforms:{...ne,heat:n,seed:{value:t}},transparent:!0,depthWrite:!1,blending:or,vertexShader:`uniform float heat;varying vec2 v;void main(){v=uv;${Bb}
 vec3 p=c+side*position.x*(.55+.45*heat)+vec3(0.,position.y*(.3+.7*heat),0.)+look*.08;
 gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,fragmentShader:Qr+`uniform float heat,seed;varying vec2 v;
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
 }`})}function Gb(n){let e=new se,i=new Float32Array(102);for(let o=0;o<i.length;o++)i[o]=Math.sin(o*127.1)*43758.5453%1;e.setAttribute("position",new ue(i,3));let r=new Ne({uniforms:{time:ne.time,heat:n},transparent:!0,depthWrite:!1,blending:or,vertexShader:`uniform float time,heat;varying float k;void main(){
 vec3 s=abs(position);float life=fract(time*(.16+.2*s.x)+s.y*7.);
 vec3 p=(modelMatrix*vec4(0.,0.,0.,1.)).xyz;
 p.y+=.35+life*(1.3+2.2*s.z)*(.4+.6*heat);
 float a=s.x*40.+life*(2.+3.*s.z);
 p.x+=sin(a)*(.1+.34*life);p.z+=cos(a*1.3)*(.1+.34*life);
 k=(1.-life)*smoothstep(0.,.08,life)*step(.4,heat+s.z*.5)*step(.13,heat);
 vec4 q=viewMatrix*vec4(p,1.);gl_Position=projectionMatrix*q;gl_PointSize=clamp(17./-q.z,1.2,5.);}`,fragmentShader:"varying float k;void main(){float r=length(gl_PointCoord-.5);if(r>.5||k<.02)discard;gl_FragColor=vec4(vec3(1.,.56,.17)*k*1.5,1.);}"}),s=new qo(e,r);return s.frustumCulled=!1,s}function Hg(n){let t=new Map,e=[0,1].map(()=>{let a=new Nr(16747325,0,20,1.6);return n.add(a),a}),i=null,r=()=>1;function s(a){let l={value:0},c=new Ft;c.position.set(a.x,a.y+.1,a.z);for(let d=0;d<2;d++){let f=new Lt(Gg,Vb(l,.37+d*.41));f.frustumCulled=!1,f.renderOrder=3,f.scale.setScalar(1),c.add(f)}c.add(Gb(l));let h=xg(16747066),u=new fi(h);return u.position.y=.6,u.scale.setScalar(6.5),u.renderOrder=3,c.add(u),ao(c,0,1.4,0,10,()=>l.value*Math.max(ne.night.value,ne.dusk.value*.8),2.6),n.add(c),{group:c,heat:l,mat:h,a}}function o(a){let l=t.get(a);n.remove(l.group),l.group.traverse(c=>{c.geometry!==Gg&&c.geometry?.dispose?.(),c.material?.dispose?.()}),t.delete(a)}return{listen(a,l=()=>1){i??=Nd(a),r=l},draw(a,l,c,h,u){let d=new Set;for(let m of qf(a)){let p=Xf(l.get(m.id),h);if(p<=0)continue;d.add(m.id),t.has(m.id)||t.set(m.id,s(m));let _=t.get(m.id);_.heat.value+=(p-_.heat.value)*.04,_.far=Math.hypot(m.x-c.x,m.z-c.z),_.flicker=_.heat.value*(.86+.09*Math.sin(u*9.1+m.x)+.07*Math.sin(u*15.7+m.z)+.05*Math.sin(u*27.3));let y=Math.max(ne.night.value,ne.dusk.value*.8,.16);_.mat.opacity=.42*_.flicker*y}for(let m of[...t.keys()])d.has(m)||o(m);let f=[...t.values()].sort((m,p)=>m.far-p.far),g=Math.max(ne.night.value,ne.dusk.value*.8,.12);ne.fires.value.forEach((m,p)=>{let _=f[p];_?m.set(_.a.x,_.a.y+.55,_.a.z,_.flicker*g):m.set(0,-999,0,0)}),e.forEach((m,p)=>{let _=f[p];m.intensity=_?17*_.flicker*g:0,_&&m.position.set(_.a.x,_.a.y+.85,_.a.z)});let x=f[0];return i&&ms(i,c,x&&{x:x.a.x,y:x.a.y,z:x.a.z},x?Math.min(1,x.heat.value*1.2)*r():0),f.length?Math.floor(u*12):0}}}var Yf="farwater.preferences.1",Ra={all:"Everything",wind:"Wind",streams:"Water",animals:"Animals",hearth:"Fire",radio:"Radio",voices:"Friends\u2019 voices"},Hb={wind:25,streams:25,hearth:25},ns=(n,t)=>(n.sound.all*n.sound[t]/1e4)**1.6;function _h(n={},t=!0){let e=(i,r,s,o)=>Number.isFinite(i)?Math.max(r,Math.min(i,s)):o;return{fov:e(n?.fov,45,100,62),sensitivity:e(n?.sensitivity,20,250,100),resolution:e(n?.resolution,50,100,100),sound:Object.fromEntries(Object.keys(Ra).map(i=>[i,e(n?.sound?.[i],0,150,Hb[i]??100)])),invert:n?.invert===!0,high:typeof n?.high=="boolean"?n.high:t}}function Wg(n,t,e){let i=e.sensitivity/100;return[-n*.005*i,t*.004*i*(e.invert?1:-1)]}function Xg(n,t,e,i,r){let s=r.high&&!i?Math.min(2560/n,Math.sqrt(3686400/(n*t))):(r.high?1640:i?808:980)/n;return Math.min(e,s,r.high?2:1)*(r.resolution/100)}function qg(n,t,e){let i=n.ownerDocument,r=!0,s=!1,o=null;function a(){s&&(r=!1),s=!1,o=null,i.pointerLockElement===n&&i.exitPointerLock()}function l(){if(!i.pointerLockElement){r=!1,s=!0;try{n.requestPointerLock?.()?.catch(()=>{})}catch{}e("Mouse look \xB7 Esc releases the cursor")}}return i.addEventListener("pointerlockchange",()=>{i.pointerLockElement!==n?(s&&e("Click the landscape to resume mouse look"),s=!1):s||i.exitPointerLock()}),i.addEventListener("mousemove",c=>{s&&(i.pointerLockElement===n||c.target===n)&&t(c.movementX,c.movementY)}),n.addEventListener("pointerdown",c=>{if(c.pointerType==="mouse"){c.button===0&&l();return}o||(n.setPointerCapture(c.pointerId),o=c)}),n.addEventListener("lostpointercapture",c=>{c.pointerId===o?.pointerId&&(o=null)}),n.addEventListener("pointermove",c=>{c.pointerId===o?.pointerId&&(t(c.clientX-o.clientX,c.clientY-o.clientY),o=c)}),{release:a,key(c){c==="escape"&&a(),r&&/^[wasd]$/.test(c)&&l()}}}function Yg(n){let t=n.x-2.5*Math.sin(n.yaw),e=n.z-2.5*Math.cos(n.yaw),i=tt(t,e),r=0;for(let s=0;s<8;s++)r=Math.max(r,Math.abs(tt(t+1.6*Math.cos(s*.785),e+1.6*Math.sin(s*.785))-i));return i<.67||tt(n.x,n.z)<.4||r>.58?null:to(t,e,n.yaw)?{x:t,z:e,yaw:n.yaw}:null}function Zf(n){return n?im({x:n.x+Math.sin(n.yaw)*2.5,z:n.z+Math.cos(n.yaw)*2.5,yaw:n.yaw}):{x:0,z:0,yaw:0}}function Zg(n,t){if(Td(n,t))return!0;for(let e=0;e<6;e++)if(tt(n+Math.sin(e*1.047)*2,t+Math.cos(e*1.047)*2)<.08)return!0;return!1}function $g(n,t=[],e=[]){if(n.swimming||n.airborne)return null;let i={x:n.x,z:n.z,sit:n.yaw,against:!1},r=yh(t,n.x,n.z,3.4);if(r){let d=n.x-r.x,f=n.z-r.z||(n.x===r.x?1:0),g=Math.hypot(d,f),x=Dt(g,1.55,2.2),m=r.x+d/g*x,p=r.z+f/g*x;if(Qn(t,m,p)||tt(m,p)>.1)return{x:m,z:p,sit:Math.atan2(d,f),against:!1,fire:!0}}if(Qn(t,n.x,n.z))return i;if(tt(n.x,n.z)<.1)return null;let s=kn(n.x,n.z);if(!s)return i;let o=n.x-s.x,a=n.z-s.z,l=Math.hypot(o,a)||1,c=s.radius+.46,h=s.x+o/l*c,u=s.z+a/l*c;return tt(h,u)<.1||Qn(t,h,u)||!tm(n.x,n.z,h-n.x,u-n.z,e)?i:{x:h,z:u,sit:Math.atan2(-o,-a),against:!0}}var Wb=.05;function Jg(n,t,e){return Number.isFinite(n.sit)&&(t*=Wb),n.thirst-=t*(e?.094:.04),n.hunger-=t*(e?.069:.032),n.thirst<=0||n.hunger<=0?(Object.assign(n,Zf(n.tent),{thirst:100,hunger:100,sit:null}),!0):!1}var $f=[{radius:42,count:164,light:66},{radius:17,count:620,light:209}];function Xb(n,t){let e=new Map,i=Math.floor(n/12),r=Math.floor(t/12);for(let[s,o]of $f.entries()){let a=o.radius+12,l=Math.ceil(a/12);for(let c=-l;c<=l;c++)for(let h=-l;h<=l;h++){let u=Math.hypot(Math.max(0,Math.abs(c)-1),Math.max(0,Math.abs(h)-1))*12;if(u>a)continue;let d=i+c,f=r+h;e.set([d,f,s].join(","),{i:d,j:f,layer:s,margin:u-o.radius})}}return e}function Kg(n,t){let e=new Map,i="",r=[];return(s,o,a=!1)=>{let l=Math.floor(s/12)+","+Math.floor(o/12);if(i!==l){i=l;let h=Xb(s,o);for(let[u,d]of e)h.has(u)||(t(d),e.delete(u));r=[...h].filter(([u])=>!e.has(u)).sort((u,d)=>d[1].margin-u[1].margin)}let c=performance.now();for(;r.length&&(a||performance.now()-c<1.8);){let[h,u]=r.pop();e.set(h,n(u))}for(let h of e.values()){let u=h.userData?.patch;u&&(h.visible=Math.hypot(s-u.x,o-u.z)<u.radius)}return!r.length}}function jg(n,t,e,i){let r=i+3,s=new Float64Array(r*r),o=[],a=[];for(let l=0;l<r;l++)for(let c=0;c<r;c++)s[l*r+c]=tt(n+(c-1)*e,t+(l-1)*e);for(let l=1;l<=i+1;l++)for(let c=1;c<=i+1;c++){let h=l*r+c,u=s[h-1]-s[h+1],d=s[h-r]-s[h+r],f=Math.hypot(u,2*e,d);o.push(s[h]),a.push(u/f,2*e/f,d/f)}return{ys:o,normals:a}}function qb(){let n=document.createElement("canvas");n.width=384,n.height=768;let t=n.getContext("2d",{willReadFrequently:!0}),e=qi(14,20);t.fillStyle="#635046",t.beginPath(),t.moveTo(186,768),t.lineTo(192,6),t.lineTo(199,768),t.fill();function i(s,o,a,l,c,h,u){let d=Math.cos(l)*a,f=Math.sin(l)*a;if(t.lineWidth=c,t.strokeStyle="rgb("+u*.65+","+u+","+u*.77+")",t.beginPath(),t.moveTo(s,o),t.lineTo(s+d,o+f),t.stroke(),!!h)for(let g=0;g<11;g++){let x=e()*.94;i(s+d*x,o+f*x,a*(.12+e()*.25)*(1.15-x*.8),l+(g%2?1:-1)*(.25+e()*.81),c*.52,h-1,u*(.8+e()*.5))}}for(let s=0;s<210;s++){let o=s/210,a=16+652*o,l=s%2?-1:1,c=(9+145*Math.pow(o,.79))*(.36+.8*e()),h=e()*.55+.3*o-.25;i(192,a,c,l<0?Math.PI-h:h,3.25+e()*3,2,75+75*e()+40*(1-o))}let r=new zi(n);return r.colorSpace=$n,r}var Qg=new Ne({uniforms:{...ne,tree:{value:qb()}},side:Re,vertexShader:`varying vec2 v;varying vec3 wp;varying float k; attribute float shade;
 void main(){v=uv;wp=position;k=shade;gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);}`,fragmentShader:Qr+`varying vec2 v;varying vec3 wp;varying float k;uniform sampler2D tree;
 void main(){vec4 a=texture2D(tree,v);if(a.a<.32||distance(cameraPosition,wp)<1.7)discard;
 vec3 c=mix(vec3(.05,.108,.103),vec3(.25,.392,.174),k)*(.46+a.g*1.14)*(.63+.58*v.y);
 c+=vec3(.19,.13,.038)*smoothstep(.52,1.,v.x)*v.y*k;
 if(v.y<.12)c=vec3(.24,.17,.12);
 gl_FragColor=vec4(mist(c,wp),1.);}`}),Yb=new Ne({uniforms:ne,vertexShader:`varying vec2 v; varying vec3 wp,n;
  void main(){
    v=uv;
    wp=(instanceMatrix*vec4(position,1.)).xyz;
    n=normalize(mat3(instanceMatrix)*vec3(normal.x,0.,normal.z));
    gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
  }`,fragmentShader:Qr+`
  varying vec2 v; varying vec3 wp,n;
  void main(){
    vec2 p=vec2(v.x,wp.y*.048);
    float fissure=cloud(p*1.5+cloud(p*.64)*.08);
    float grainLight=.62+.42*fissure+.24*grit(p*vec2(2.,8.));
    float light=.74+.47*max(mix(dot(normalize(n),sun),dot(normalize(n),moon)*moonlight,night),0.);
    vec3 wood=mix(vec3(.115,.074,.051),vec3(.35,.255,.173),smoothstep(.28,.75,fissure));
    gl_FragColor=vec4(mist(wood*grainLight*light,wp),1.);
  }`}),Ia=new fe;function Jf(n,t,e){if(t===Qg){let r=[],s=[],o=[],a=[];for(let[c,h,u,d,f,g,x,m]of e){let p=Math.cos(x)*d*.5,_=-Math.sin(x)*d*.5,y=r.length/3;r.push(c-p,h,u-_,c+p,h,u+_,c+p,h+f,u+_,c-p,h+f,u-_),s.push(0,0,1,0,1,1,0,1),o.push(m,m,m,m),a.push(y,y+1,y+2,y,y+2,y+3)}n.dispose();let l=new se;for(let[c,h,u]of[["position",r,3],["uv",s,2],["shade",o,1]])l.setAttribute(c,new Vt(h,u));return l.setIndex(a),new Lt(l,t)}let i=new zn(n,t,e.length);return t===tx&&i.layers.set(1),e.forEach(([r,s,o,a,l,c,h,u],d)=>{Ia.position.set(r,s,o),Ia.rotation.set(0,h,0),Ia.scale.set(a,l,c),Ia.updateMatrix(),i.setMatrixAt(d,Ia.matrix)}),i.computeBoundingSphere(),i}var tx=new xe({color:8550507,flatShading:!0,roughness:1}),vC=new tn({color:1710351,transparent:!0,opacity:.28,depthWrite:!1});function Kf(n){n.traverse(t=>{t.geometry?.dispose(),t.isInstancedMesh&&t.dispose()}),n.removeFromParent()}var vh=!1;function Zb(n,t,e){let i=(vh?[32,20,12,8,4]:[64,32,20,12,6])[e],r=dn/i,s=n*dn,o=t*dn,a=new Ft,l=new se,c=[],h=[],u=[],{ys:d,normals:f}=jg(s,o,r,i);for(let _=0;_<=i;_++)for(let y=0;y<=i;y++){let v=s+y*r,E=o+_*r,M=d[_*(i+1)+y];if(c.push(v,M,E),u.push(Mn(v,E)),y<i&&_<i){let T=_*(i+1)+y;h.push(T,T+i+1,T+1,T+1,T+i+1,T+i+2)}}for(let _ of[y=>y,y=>i*(i+1)+y,y=>y*(i+1),y=>y*(i+1)+i])for(let y=0;y<=i;y++){let v=_(y),E=c.length/3;c.push(c[3*v],c[3*v+1]-[.55,1.8,6,21,35][e],c[3*v+2]),u.push(u[v]),f.push(f[3*v],f[3*v+1],f[3*v+2]),y&&h.push(_(y-1),E-1,v,v,E-1,E)}if(l.setAttribute("position",new Vt(c,3)),l.setAttribute("cover",new Vt(u,1)),l.setIndex(h),l.setAttribute("normal",new Vt(f,3)),a.add(new Lt(l,qm)),e>2)return a;let g=[],x=[],m=[],p=qi(n+658,t);for(let{x:_,y,z:v,size:E,angle:M,shade:T,planted:C,radius:w}of Ka(n,t,p,e===2?250:395)){for(let b=0;b<2;b++)g.push([_,y,v,E*(C?.53:.54),E,E,M+b*(C?1.5:1.57),T]);e===0&&m.push([_,y,v,w,E,w,M])}if(m.length&&a.add(Jf(new we(.12,1.05,.88,10,1,!0).translate(0,.44,0),Yb,m)),g.length&&a.add(Jf(new Tn(1,1).translate(0,.5,0),Qg,g)),e<2){for(let _=0;_<(vh?36:140);_++){let y=s+p()*96,v=o+p()*96,E=.1+Math.pow(p(),5)*1.7,M=tt(y,v);if(M<-1||Math.hypot(y,v)<4||M>2&&M<58&&_%3)continue;let T=[y,M-.1*E,v,E,E*(.45+p()*.59),E*(.52+p()*.5),p()*6];(E<.3||Math.hypot(y+3,v+8)>5)&&x.push(T)}x.length&&a.add(Jf(new Jo(1,0),tx,x))}return a}var $b=new Ne({uniforms:ne,side:Re,vertexShader:`attribute vec3 color,root;varying vec3 tint,wp;uniform float time;void main(){
 float dist=distance(root.xz,cameraPosition.xz);
 float visible=1.-smoothstep(uv.x*.48,uv.x,dist);
 wp=mix(root,position,visible);
 tint=color;wp.x+=visible*.068*uv.y*sin(1.55*time+wp.x*.7+wp.z*.34);
 gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);}`,fragmentShader:Qr+"varying vec3 tint,wp;void main(){gl_FragColor=vec4(mist(tint,wp),1.);}"});function Jb({i:n,j:t,layer:e}){let i=n*12,r=t*12,s=$f[e],o=[],a,l,c,h,u=[],d=[],f=[],g=qi(n*2+e,t+367),x=new se;function m(_,y,v,E,M){u.push(_,y,v),d.push(...E),f.push(h,M),o.push(a,l,c)}for(let _=0;_<(vh?s.light:s.count);_++){let y=i+g()*12,v=r+g()*12,E=tt(y,v),M=Ja(y,v);if(E<.75||E>85||M<.19)continue;a=y,c=v,l=E-.13,h=s.radius*(.8+.2*g());let T=Mn(y,v),C=(.23+g()*.58)*(.25+M),w=g()*.29+.6,b=Dt(1.46-T),R=[.27*b,.29,.08],U=[(.46+.32*M)*b*w,(.53+.32*M)*w,.16+.15*M],k=g()<.15,W=g(),D=W<.4?[.86,.67,1]:W<.69?[1,.78,.18]:[1,.98,.86];for(let F=0;F<6;F++){let H=y+g()*.37-.18,P=v+g()*.37-.18,X=C*(.35+g()*.86),$=g()*6.28,et=.018+g()*.033,pt=Math.sin($)*et,Rt=Math.cos($)*et;if(m(H-pt,E-.12,P-Rt,R,0),m(H+pt,E-.12,P+Rt,R,0),m(H+Rt*3,E+X,P-pt*3,U,1),k&&F===1)for(let qt=0;qt<5;qt++){let It=qt*1.256,Z=It+1.05,Q=.06;m(H+Rt*3,E+X,P-pt*3,[1,.68,.1],1),m(H+Rt*3+Q*Math.cos(It),E+X+.044,P-pt*3+Q*Math.sin(It),D,1),m(H+Rt*3+Q*Math.cos(Z),E+X+.029,P-pt*3+Q*Math.sin(Z),D,1)}}}for(let[_,y,v]of[["position",u,3],["root",o,3],["color",d,3],["uv",f,2]])x.setAttribute(_,new Vt(y,v));let p=new Lt(x,$b);return p.layers.set(1),p.userData.patch={x:i+12/2,z:r+12/2,radius:s.radius+12*.71+5},p}function ex(n,t=!1){vh=t;let e=new Map,i=Kg(o=>{let a=Jb(o);return n.add(a),a},Kf),r="",s=[];return(o,a,l=!1)=>{let c=Math.floor(o/96),h=Math.floor(a/96);if(r!==c+","+h){r=c+","+h,s=[];for(let d=-10;d<=10;d++)for(let f=-10;f<=10;f++){let g=Math.hypot(d,f);if(g>10.4)continue;let x=g<2?0:g<3?1:g<4.5?2:g<8?3:4,m=c+d+","+(h+f);e.get(m)?.l!==x&&s.push({i:c+d,j:h+f,key:m,l:x,d:g})}s.sort((d,f)=>f.d-d.d);for(let[d,f]of e)Math.hypot(f.i-c,f.j-h)>10.5&&(Kf(f.obj),e.delete(d))}let u=performance.now();for(;s.length&&(l||performance.now()-u<5);){let d=s.pop(),f=e.get(d.key);f&&Kf(f.obj),d.obj=Zb(d.i,d.j,d.l),n.add(d.obj),e.set(d.key,d)}return i(o,a,l)&&!s.length}}var jf=new Map;function ss(n,t,e,i,r,s){jf.has(e)||jf.set(e,new xe({color:e,roughness:.87}));let o=new Lt(t,jf.get(e));return o.position.set(i,r,s),n.add(o),o}function yn(n,t,e,i,r,s,o,a){let l=ss(n,new Ye(1,16,12),t,e,i,r);return l.scale.set(s,o,a),l}function Vn(n,t,e,i,r,s,o,a){return ss(n,new qe(s,o,a),t,e,i,r)}function Mh(n,t,e,i,r){let s=new z(...e),o=new z(...i),a=ss(n,new we(r,r,s.distanceTo(o),7),t,...s.clone().lerp(o,.5).toArray());return a.quaternion.setFromUnitVectors(new z(0,1,0),o.sub(s).normalize()),a}function Qf(n,t){let e=new Lt(new Ur(t,30),new tn({transparent:!0,opacity:.36,color:1314566,depthWrite:!1}));return e.rotation.x=-Math.PI/2,e.position.y=.038,n.add(e),e}var rs=4795425,Pa=1911346,Kb=15054711;function td(n=13065509){let t=new Ft,e=new Ft,i=[],r=[];t.add(e);let s=Qf(t,.36);yn(e,n,0,1.13,0,.278,.42,.19),yn(e,n,0,1.39,.06,.26,.134,.204),yn(e,11630933,0,1.59,-.035,.15,.195,.145),yn(e,rs,0,1.61,.007,.16,.183,.151),yn(e,Pa,0,1.71,0,.178,.149,.169),ss(e,new we(.18,.18,.073,22),2900041,0,1.676,0),yn(e,9322537,0,1.428,0,.191,.075,.174);for(let a of[-1,1]){let l=new Ft,c=new Ft;l.position.set(.122*a,.88,0),c.position.set(.261*a,1.34,0),e.add(c,l),i.push(l),r.push(c),yn(l,Pa,0,-.192,0,.122,.299,.133),yn(l,Pa,0,-.568,0,.094,.263,.103),yn(l,rs,0,-.759,0,.104,.128,.122),yn(l,3745566,0,-.797,-.054,.107,.081,.17),Vn(l,1383200,0,-.85,-.045,.19,.038,.275),yn(c,n,.043*a,-.247,0,.105,.334,.117),yn(c,Pa,.046*a,-.573,-.012,.071,.121,.081),yn(e,rs,.17*a,1.34,0,.05,.118,.205)}Vn(e,5065012,0,1.16,.218,.397,.473,.22),yn(e,7827792,0,1.353,.24,.222,.104,.149),Vn(e,7496770,0,1.096,.335,.32,.207,.084);let o=ss(e,new we(.074,.074,.52,16),11049076,0,.938,.239);o.rotation.z=Math.PI/2;for(let a of[-1,1]){Vn(e,rs,a*.115,1.205,.38,.036,.316,.019),Vn(e,Kb,a*.115,1.226,.393,.05,.042,.014);let l=ss(e,new we(.078,.078,.034,16),rs,a*.141,.938,.239);l.rotation.z=Math.PI/2}return t.stride=(a,l,c={},h=0)=>{let u=c.swimming,d=c.crouch||0;if(s.visible=!u&&!c.airborne,Number.isFinite(c.sit)){e.scale.y=1,e.rotation.set(.1,0,0),e.position.y=-.71+.006*Math.sin(h*1.6),i.forEach((f,g)=>{f.rotation.x=g?1.32:1.46,r[g].rotation.x=.62,r[g].rotation.z=0});return}if(e.scale.y=1-.31*d,e.rotation.x=u?-.78*l:c.airborne?-.15:-.21*d,u){let f=h*4.8;e.position.y=(1-Math.cos(e.rotation.x))*1.54+.03*Math.sin(f),e.rotation.z=.11*Math.cos(f),i.forEach((g,x)=>{let m=f+x*Math.PI;g.rotation.x=.32*Math.sin(m*1.5),r[x].rotation.x=1.5+1.28*Math.sin(m),r[x].rotation.z=(x?1:-1)*(.45+.32*Math.cos(m))});return}if(r.forEach(f=>f.rotation.z=0),c.airborne){e.position.y=.04,e.rotation.z=0,i[0].rotation.x=.76,i[1].rotation.x=-.32,r[0].rotation.x=-.5,r[1].rotation.x=.96;return}i.forEach((f,g)=>{f.rotation.x=l*(g?1:-1)*.51*Math.sin(a),r[g].rotation.x=-f.rotation.x*.8}),e.position.y=.042*l*Math.abs(Math.sin(a)),e.rotation.z=.021*Math.sin(a*.58)},t}function ed(){let n=new Ft;Qf(n,1.22);let t=13926950,e=16243360;for(let r of[-1,1]){let s=Vn(n,t,.63*r,.74,0,.045,2.12,2.86);s.rotation.z=r*.66,s.material.emissive.set(12871194),vg(s.material);for(let o of[-1,1])Mh(n,rs,[r*1.31,-.17,o*1.41],[0,1.65,o*1.41],.035),Mh(n,e,[0,1.61,o*1.41],[r*1.68,0,o*1.79],.014)}Mh(n,Pa,[0,1.6,-1.6],[0,1.6,1.6],.052);for(let r of[-1,1]){let s=new se;s.setAttribute("position",new Vt([-1.27,-.15,r*1.36,1.27,-.15,r*1.36,0,1.63,r*1.36],3)),s.computeVertexNormals();let o=ss(n,s,r===1?4666409:9785383,0,0,0);o.material.side=Re}Vn(n,16767875,1.39,.21,1.49,.157,.29,.157);let i=new Nr(16751160,2,3);return i.position.set(1.4,.46,1.5),n.add(i),ba(n,1.39,.3,1.49,1.5),ba(n,0,.9,0,5),ao(n,0,2.2,0,7),n}function nx(){let n=new Ft;Qf(n,.49),Vn(n,11233596,0,.274,0,.74,.53,.62);for(let t of[-1,1])Vn(n,16044692,.24*t,.278,0,.072,.55,.64);return Mh(n,rs,[.25,0,0],[.25,1.62,0],.018),Vn(n,16741947,.46,1.47,0,.42,.24,.02),Vn(n,16773327,.465,1.47,0,.135,.038,.024),Vn(n,16773327,.465,1.47,0,.038,.135,.024),n}function ix({box:n,log:t,form:e,line:i,view:r,say:s,hold:o}){let a=!1;function l(){if(a)return i.focus();a=!0,o(),n.classList.add("open"),i.focus(),t.scrollTop=t.scrollHeight}function c(){a&&(a=!1,i.value="",i.blur(),n.classList.remove("open"),t.scrollTop=t.scrollHeight)}e.onsubmit=d=>{d.preventDefault();let f=i.value.trim();f&&s(f),c()},i.addEventListener("keydown",d=>{d.stopPropagation(),d.repeat&&!i.value&&d.key.toLowerCase()==="t"&&d.preventDefault(),d.key==="Escape"&&c()}),i.addEventListener("blur",c);let h=r.ownerDocument;h.addEventListener("pointerlockchange",()=>{h.pointerLockElement!==r&&c()});function u(d,f,g="Human"){let x=h.createElement("p"),m=h.createElement("b");for(m.className=g.toLowerCase(),m.textContent=d+(g==="Agent"?" \xB7 AI":""),x.append(m," "+f),t.append(x);t.children.length>100;)t.firstChild.remove();t.scrollTop=t.scrollHeight,setTimeout(()=>x.classList.add("read"),12e3)}return{open:l,close:c,add:u,get active(){return a}}}var at=n=>document.getElementById(n),Pe=(n,t)=>at(n).textContent=t,mo=(new URLSearchParams(location.search).get("profile")||"").trim().slice(0,24),cx="farwater.1"+(mo?"."+mo:""),vr=window.localStorage,lx="farwater.dawn.1",Da=Number(vr.getItem(lx));(!Number.isSafeInteger(Da)||Da<=0)&&(Da=Date.now(),vr.setItem(lx,String(Da)));var Mr=Pd(Da),id=JSON.parse(vr.getItem(cx)||"{}"),V={name:id.name||mo||"Explorer",x:0,z:0,yaw:0,tent:id.tent||null,kind:"Human",id:crypto.randomUUID?.()||Array.from(crypto.getRandomValues(new Uint32Array(4))).join("-")},Sh=id.eaten||{},un=.07,Th=!1,rx=0,ni=0,nd=0,hx=0,yr=!1,uo=0;V.thirst=100;V.hunger=100;V.sit=null;var wh=0;function cd(){vr.setItem(cx,JSON.stringify({name:V.name,tent:V.tent,eaten:Sh}))}var Le=new Wo,de=new We(62,1,.055,2400),yi=de.clone();function jb(){try{return new $l({antialias:!1,powerPreference:"high-performance"})}catch(n){throw Pe("progress","WebGL 2 required \xB7 Enable hardware acceleration and reload"),n}}var _i=jb();_i.domElement.id="view";document.body.prepend(_i.domElement);var ux=at("view"),ld=new Un(800,450),fx=_i.getContext(),sx=fx.getExtension("WEBGL_debug_renderer_info"),po=!sx||/swiftshader|llvmpipe|software/i.test(fx.getParameter(sx.UNMASKED_RENDERER_WEBGL)),hd=innerWidth>750&&!po,ie=_h({},hd);try{ie=_h(JSON.parse(vr.getItem(Yf)),hd)}catch{}var as=ie.high;for(let n in Ra){let t=document.createElement("label"),e=document.createElement("output"),i=document.createElement("input");e.id="vol-"+n+"-value",Object.assign(i,{id:"vol-"+n,type:"range",min:0,max:150,step:5}),t.htmlFor=i.id,t.append(Ra[n]+" ",e),i.oninput=()=>Va({...ie,sound:{...ie.sound,[n]:Number(i.value)}}),at("volumes").append(t,i)}function dx(){for(let n of["fov","sensitivity","resolution"])at(n).value=ie[n],at(n+"Value").textContent=ie[n]+(n==="fov"?"\xB0":"%");for(let n in Ra)at("vol-"+n).value=ie.sound[n],at("vol-"+n+"-value").textContent=ie.sound[n]?ie.sound[n]+"%":"Off";at("invert").checked=ie.invert,at("quality").textContent="Graphics \xB7 "+(as?"High":"Light")}function Va(n){let t=ie.high!==n.high||ie.resolution!==n.resolution;ie=n,as=ie.high,dx(),t?ud():de.fov!==ie.fov&&(de.fov=ie.fov,de.updateProjectionMatrix(),yi.fov=de.fov,yi.updateProjectionMatrix());try{vr.setItem(Yf,JSON.stringify(ie))}catch{ye("Settings apply for this visit only")}}for(let n of["fov","sensitivity","resolution"])at(n).oninput=t=>Va({...ie,[n]:Number(t.target.value)});at("invert").onchange=n=>Va({...ie,invert:n.target.checked});at("forget").onclick=async()=>{let n=await Ga.forget(Kt.builder);sn.close(),ye(n?"The animals no longer know you":"That did not go through \xB7 Try again",3)};at("defaults").onclick=()=>Va(_h({},hd));dx();function ud(){let n=innerWidth,t=innerHeight;de.fov=ie.fov,de.aspect=n/t,de.updateProjectionMatrix(),yi.copy(de),yi.layers.set(0),_i.setPixelRatio(Xg(n,t,devicePixelRatio,po,ie)),_i.setSize(n,t),_i.getDrawingBufferSize(ne.size.value),ld.setSize(Math.round(ne.size.value.x*.58),Math.round(ne.size.value.y*.58)),Pe("quality","Graphics \xB7 "+(as?"High":"Light"))}window.onresize=ud;ud();var fd=new Lt(new Ye(1200,32,20),bf);fd.frustumCulled=!1;fd.renderOrder=-10;Le.add(fd);var Ba=new Lt(new Tn(3800,3800).rotateX(-Math.PI/2),Ym);Ba.frustumCulled=!1;Ba.renderOrder=2;Le.add(Ba);ne.mirror.value=ld.texture;var Na=new Ws(16768938,2.1);Na.position.copy(ne.sun.value);var rd=new ta(16775410,12042206,1.62),sd=new Ws(11783935,0);Le.add(rd,Na,sd);de.layers.enable(1);var px=ex(Le,po||innerWidth<750),La=td(),dd=ed();Le.add(La,dd);var Vi=!1,fo=1,Ua=new Map,za=[],Fa,od,Eh="",Hi={},Mi=[0,0];function ye(n,t=4){hx=performance.now()+t*1e3,Pe("notice",n)}function pd(n,t){n.visible=!!t,t&&(n.position.set(t.x,tt(t.x,t.z),t.z),n.rotation.y=t.yaw)}function mx(n,t,e=0){Object.assign(V,{x:n,z:t,yaw:e,sit:null}),Bh(V,tt(n,t)),Vi=!1,un=.07,fo=1,px(n,t,!0),uo=0,Eh=""}function md(n=!1){let t=V.tent;n&&(V.thirst=V.hunger=100);let e=Zf(t);mx(e.x,e.z,e.yaw)}var Kt=Rg(Le,V,mo,()=>Array.from(wi.values(),n=>n.data),ye,n=>{if(!yr||!ii)return;let[t,e]=Rn(n),i=Math.hypot(t-V.x,e-V.z);if(i>45)return;let r=((t-V.x)*Math.cos(V.yaw)-(e-V.z)*Math.sin(V.yaw))/Math.max(1.5,i);mg(ii,n.open,{gain:.6*(ie.sound.all/100)**1.6/(1+(i/4)**2),side:.7*r})},()=>un),Ga=Dg(Le,V,mo,()=>Kt.walls,()=>Mr.read().hour);gm(Le);var Gi=Am(Le,V,()=>Kt.walls,()=>Mr.read().hour),Ha=Fm(Le,V,()=>Mr.read().hour),Rh=Km(Le,V,()=>Mr.read().hour),Wa=j0(Le,V,(n,t)=>Kt.floor(n,t)),ri=tg(Le,V,{pieces:()=>Kt.pieces,box:at("player"),tube:at("tube"),label:at("songLine"),finished:n=>Ih({ended:n}),toast:ye,loud:()=>ns(ie,"radio")}),gx=Og(Le,as?85:45),vi=Bg(mo),ka=null,Oa=null,_r=null,xx=0,cs=new Map,yx=Hg(Le),_x="farwater.fires.1";try{for(let[n,t]of JSON.parse(vr.getItem(_x))||[])cs.set(n,t)}catch{}function vx(n){if(n){cs.clear();for(let[t,e]of n)cs.set(t,Date.now()+e)}}pd(dd,V.tent);md();function Mx(){if(V.airborne||V.swimming)return ye("Stand on dry ground to pitch your tent");let n=Yg(V);if(!n)return ye("Find flat, dry ground clear of trunks");if(!Kt.fits(n))return ye("Leave room for the deck");V.tent=n,pd(dd,V.tent),cd(),ad(),ye("Camp saved \xB7 You\u2019ll return here next time")}function Ah(){let n=Math.round(V.x/68)+":"+Math.round(V.z/68);if(n!==Eh||Date.now()-(Ah.time||0)>5e3){Ah.time=Date.now(),Eh=n,za=Xi(V.x,V.z).filter(t=>!Sh[t.id]||Date.now()-Sh[t.id]>12e4);for(let[t,e]of Ua)za.find(i=>i.id===t)||(Le.remove(e),Ua.delete(t));for(let t of za)if(!Ua.has(t.id)){let e=nx();e.position.set(t.x,t.y,t.z),Le.add(e),Ua.set(t.id,e)}}Fa=null;for(let t of za)Math.hypot(t.x-V.x,t.z-V.z)<3&&(Fa=t);Oa=V.under||V.airborne?null:Wf(vi.picked,V.x,V.z,Gf,Date.now())[0],_r=V.under||V.airborne?null:yh(Kt.pieces,V.x,V.z),ka=V.under||V.airborne?null:Kt.door(),od=!V.under&&!V.airborne&&Zg(V.x,V.z),performance.now()>hx&&Pe("notice",V.under?"":ka?"E  \xB7  "+(ka.open?"Close the door":"Open the door"):Fa?"E  \xB7  Eat provisions":Oa?"E  \xB7  Eat "+ph[Oa.kind].name:Sx()?"E  \xB7  Radio"+(ri.song?" \xB7 "+so(ri.song):""):_r?"E  \xB7  "+(cs.get(_r.id)>Date.now()?"Add wood":"Light the fire"):od?"E  \xB7  Drink water":tS())}var Qb=new Map;function tS(){let n=sg(Qb,Kt.pieces,V.x,V.z,performance.now());if(!n)return"";let{text:t,maker:e,made:i}=n;return`\u201C${t}\u201D  \u2014 ${e}, ${new Date(i).toLocaleDateString([],{month:"long",day:"numeric",year:"numeric"})}`}async function eS({id:n}){if(vi.solo){ye(Vg(cs,n,Date.now()),2),vr.setItem(_x,JSON.stringify([...cs]));return}try{let t=await fetch("/trail/tend",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({...V,builder:Kt.builder})});if(!t.ok)throw Error();let{result:e,fires:i}=await t.json();vx(i),ye(e,2)}catch{ye("Check the room connection and try again",2)}}async function nS({id:n,kind:t}){let e=t;if(vi.solo)e=Lg(vi.picked,V.x,V.z,Date.now(),n)?.kind;else try{let i=await fetch("/trail/pick",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({...V,builder:Kt.builder,plant:n})});if(!i.ok)throw Error();let{plant:r,picked:s}=await i.json();vi.update(s),e=r}catch{return ye("Check the room connection and try again",2)}if(!e)return ye("Someone picked it first",2);V.hunger=Math.min(100,V.hunger+ph[e].feeds),vi.save(),ye("You ate "+ph[e].name,2)}function wx(){V.under||V.airborne||(Ah(),ka?Kt.useDoor(ka):Fa?(V.hunger=100,Sh[Fa.id]=Date.now(),cd(),Eh="",ye("Provisions collected \xB7 Food replenished",2)):Wa.near()?bx():Oa?nS(Oa):Sx()?rS():_r?eS(_r):od?(V.thirst=100,ye("Fresh water \xB7 Thirst quenched",2)):ye("Look for berries, an orange flag or the water\u2019s edge",3))}at("thanks").ontoggle=async()=>{if(!(!at("thanks").open||at("creditList").children.length))try{let n=await(await fetch("sounds/credits.json")).json();at("creditList").append(...[...n.map(eg),"Radio: whoever each song is by, through YouTube\u2019s own player","Wind, water, owls and the fire: made in code for Farwater"].map(t=>Object.assign(document.createElement("li"),{textContent:t})))}catch{at("thanks").open=!1}};async function iS(){let n=Wa.near(),t=n&&Math.cos(Math.atan2(V.x-n.x,V.z-n.z)-V.yaw);if(n&&t>.6)return bx("snack");if(Gi.solo)return ye(Gi.toss(),3);try{let e=await fetch("/trail/toss",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({...V,builder:Kt.builder})}),{result:i,snacks:r}=await e.json();Gi.update(null,r),ye(i,3)}catch{}}async function bx(n="pet"){try{let t=await fetch("/trail/"+n,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({...V,builder:Kt.builder})});ye((await t.json()).result,3)}catch{}}function Sx(){let n=ri.near();return n!==!1&&!vi.solo&&(!_r||n<Math.hypot(_r.x-V.x,_r.z-V.z))}function Ch(n=""){let{song:t,next:e,away:i}=ri;Pe("playing",t?`${so(t)}, from ${t.by}${t.words?": \u201C"+t.words+"\u201D":""}`:"The radio is quiet."),Pe("waiting",e.length?"Next: "+e.map(r=>`${so(r)} (${r.by})`).join(" \xB7 "):""),Pe("radioNote",n||(t&&!yr?"Your sound is off. Close this and click the speaker at the top right to listen.":"")),Pe("tuneOut",i?"Listen again":"Not for me"),at("skipSong").hidden=at("radioOff").hidden=at("tuneOut").hidden=!t}function rS(){Xa("radio","Radio by the fire"),Ch(),at("song").focus()}async function Ih(n){try{let t=await fetch("/trail/radio",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({...V,builder:Kt.builder,...n})});if(!t.ok)throw Error();let{result:e,radio:i}=await t.json();return ri.update(i),n.ended||Ch(e),e}catch{n.ended||Ch("Check the room connection and try again")}}at("tuneForm").onsubmit=async n=>{n.preventDefault();let t=at("song").value.trim();if(!t)return;at("putOn").disabled=!0;let e=await Ih({link:t.slice(0,300),words:at("why").value});at("putOn").disabled=!1,/^You put on| is (next|number)/.test(e||"")&&(at("song").value=at("why").value="",ri.tune(!0),yr||at("sound").click(),sn.close(),ye(e,4))};at("skipSong").onclick=()=>Ih({tune:"next"});at("radioOff").onclick=()=>Ih({tune:"off"});at("tuneOut").onclick=()=>{ri.tune(ri.away),Ch()};function Tx(){if(Number.isFinite(V.sit)){V.sit=null;return}let n=$g(V,Kt.pieces,Kt.walls);if(!n)return ye("Find dry ground to sit");Object.assign(V,{x:n.x,z:n.z,yaw:n.sit,sit:n.sit}),ye(n.fire?"Settled by the fire \xB7 Move to stand":n.against?"Settled against the fir \xB7 Move to stand":"Seated \xB7 Move to stand",3)}at("rest").onclick=Tx;function Ex(){Th=!Th}at("camera").onclick=Ex;at("camp").onclick=Mx;at("act").onclick=wx;var sn=at("sheet"),gd=qg(ux,(n,t)=>{let[e,i]=Wg(n,t,ie);V.yaw+=e,un=Dt(un+i,-1.13,1.18)},n=>ye(n,2));at("another").onclick=()=>{let n=at("newname").value.trim();if(!n)return;let t=new URL(location.href);t.searchParams.set("profile",n),window.open(t,"_blank","noopener")};function Xa(n,t){qa.close(),Kt.close(),gd.release(),Vi=!1,Hi={},Mi=[0,0],sn.classList.toggle("adjust",n==="options");for(let e of["social","map","guide","options","radio"])at(e+"Page").hidden=e!==n;Pe("title",t),sn.open||sn.showModal(),sn.scrollTop=0,n==="map"&&hS()}at("help").onclick=at("guide").onclick=()=>Xa("guide","Field guide");at("mapBtn").onclick=()=>Xa("map","Basin map");at("people").onclick=()=>Xa("social","Explorers");at("close").onclick=()=>sn.close();at("back").onclick=()=>{md(),sn.close()};at("quality").onclick=()=>Va({...ie,high:!as});at("options").onclick=()=>Xa("options","Settings");at("done").onclick=()=>sn.close();var os=0,ox="",sS=new bt(16768938),oS=new bt(16754024),aS=new bt(16775410),cS=new bt(10009343);function lS(){let n=Mr.read(),{x:t,y:e,z:i,night:r,dusk:s,drift:o,moon:a}=Ud(n,os);ne.cloudDrift.value=o,ne.sun.value.set(t,e,i).normalize(),ne.night.value=r,ne.dusk.value=s,Na.position.copy(ne.sun.value),Na.color.copy(sS).lerp(oS,s),Na.intensity=(2.1-1.15*s)*(1-r),ne.moon.value.set(a.x,a.y,a.z).normalize(),ne.moonAge.value=a.age,ne.moonlight.value=a.light,sd.position.copy(ne.moon.value),sd.intensity=.52*r*a.light,rd.color.copy(aS).lerp(cS,r),rd.intensity=1.62-(1.18+.37*(1-a.light))*r-.23*s,Mg({night:r,dusk:s});let l=Id(n)+[""," \xB7 Evening preview"," \xB7 Morning preview"][os];return l!==ox&&(Pe("worldTime",l),ox=l),os+"/"+Math.floor(n.hour*600)}at("light").onclick=()=>{os=(os+1)%3,Pe("light",["Evening light","Morning light","Live sky"][os]),ye(["Live sky","Evening preview \xB7 Only you","Morning preview \xB7 Only you"][os],3),sn.close()};var ii,Ax;at("sound").onclick=()=>{ii||(ii=new AudioContext,yx.listen(ii,()=>ns(ie,"hearth")),Gi.listen(ii,()=>ns(ie,"animals")),Ha.listen(ii,()=>ns(ie,"animals")),Ax=Qd(ii,n=>ns(ie,n)),go.listen(ii)),yr=!yr,yr?ii.resume():ii.suspend(),at("audioIcon").setAttribute("d","M3 9H7L13 4V20L7 15H3Z"+(yr?"M17 8Q21 12 17 16M20 5Q26 12 20 19":"M17 9L22 14M17 14L22 9"))};window.addEventListener("keydown",n=>{if(sn.open||n.metaKey||n.altKey||n.ctrlKey&&n.key!=="Control")return;let t=n.key.toLowerCase();if(t===" "&&(n.preventDefault(),n.repeat||(Vi=!0)),t==="h"&&(at("ui").hidden=!at("ui").hidden),t==="escape"&&(at("ui").hidden=!1),!n.repeat){if(gd.key(t),Kt.keyDown(t)){n.preventDefault();return}if(t==="k"&&Ex(),t==="v"&&go.press(),t==="t"||t==="enter"){n.preventDefault(),qa.open();return}t==="p"&&Mx(),t==="x"&&Tx(),t==="e"&&wx(),t==="g"&&iS(),t==="m"&&at("mapBtn").click(),t==="o"&&at("options").click(),t==="?"&&at("help").click()}Hi[t]=!0});window.addEventListener("beforeunload",n=>{Hi.control&&(n.preventDefault(),n.returnValue="")});window.onkeyup=n=>{delete Hi[n.key.toLowerCase()],n.key.toLowerCase()==="v"&&go.release()};window.onblur=()=>{go.release(),gd.release(),Vi=!1,Hi={},Mi=[0,0]};for(let[n,t]of[["lift"," "],["dive","c"]]){let e=at(n);e.onpointerdown=i=>{i.preventDefault(),e.setPointerCapture(i.pointerId),Hi[t]=!0,t===" "&&(Vi=!0)},e.onlostpointercapture=()=>delete Hi[t],e.oncontextmenu=i=>i.preventDefault()}var Bi=at("pad");Bi.onpointerdown=n=>{Bi.setPointerCapture(n.pointerId),Bi.onpointermove(n)};Bi.onpointermove=n=>{if(!Bi.hasPointerCapture(n.pointerId))return;let t=Bi.getBoundingClientRect(),e=n.clientX-t.left-51,i=n.clientY-t.top-51,r=Math.max(35,Math.hypot(e,i));Mi=[e/r,-i/r],Bi.firstChild.style.transform="translate("+35*Mi[0]+"px,"+-35*Mi[1]+"px)"};Bi.onlostpointercapture=()=>{Mi=[0,0],Bi.firstChild.style.transform=""};for(let[n,t,e,i]of Wi){let r=document.createElement("button");r.textContent=n,r.onclick=()=>{mx(t,e,i),sn.close(),ye(n,2)},at("places").append(r)}function hS(){let n=at("atlas").getContext("2d"),t=V.x/2,e=V.z/2,i=n.createImageData(520,420);for(let s=0;s<420;s++)for(let o=0;o<520;o++){let a=(o-260+t)*2,l=(s-210+e)*2,c=tt(a,l),h=Dt((tt(a+3,l)-c)*.11+.9,.58,1.26),u=c<=0?[55,121,144]:c>152?[226,232,221]:c>74?[159,147,126]:Ue(a*.008+31,l*.008)>.54?[76,110,75]:[155,162,98];c>0&&c%20<1.1&&(h*=.8);let d=(s*520+o)*4;for(let f=0;f<3;f++)i.data[d+f]=u[f]*h;i.data[d+3]=255}n.putImageData(i,0,0),n.shadowColor="black",n.shadowBlur=4,n.font="bold 14px system-ui";function r(s,o,a,l="#fff"){n.fillStyle=l,n.fillText(a,s/2-t+255,o/2-e+215)}for(let[s,o,a]of Wi)s==="Loch Sentinel"?r(-400,190,s):r(o+15,a-25,s);for(let s of za)r(s.x,s.z,"\u25C6","#ff9a38");for(let{data:s}of wi.values())r(s.x,s.z,s.name,"#abfbff");n.font="22px sans-serif";for(let s of Kt.pieces)s.kind==="deck"&&r(s.x,s.z,"\u25AA","#acedda");V.tent&&r(V.tent.x,V.tent.z,"\u25B2","#ffda72"),r(V.x,V.z,"\u25CF"),n.fillStyle="white",n.fillText("\u2191 N",15,31)}function ad(){let{x:n,z:t,yaw:e}=V,i=tt(n,t),r=(Math.round(-e*180/Math.PI)%360+360)%360,s=Wi.slice().sort((o,a)=>Math.hypot(n-o[1],t-o[2])-Math.hypot(n-a[1],t-a[2]))[0];Pe("region",$a(n,t)?"Loch Sentinel":Math.hypot(n-s[1],t-s[2])>300?"Backcountry":s[0]),Pe("bio",Uh(n,t)+"  \xB7  "+Math.round(1840+Math.max(i,0)).toLocaleString()+" m"),Pe("bearing",["N","NE","E","SE","S","SW","W","NW"][Math.round(r/45)%8]+"   "+String(r).padStart(3,"0")+"\xB0"),Pe("status",V.tent?"\u25B3  Camp   "+Math.round(Math.hypot(V.tent.x-n,V.tent.z-t))+" m":"No camp yet"),at("water").value=V.thirst,at("food").value=V.hunger,Ah()}var Cx=th(),wi=new Map,xd=new BroadcastChannel("farwater1"),bh=!1,ax=new Set;function Rx(n){if(n.id===V.id)return;let t=wi.get(n.id);if(!t){let s=td(n.kind==="Agent"?2125682:5527962),o=ed(),a=document.createElement("span");a.append(document.createElement("b"),document.createElement("q")),at("labels").append(a),Le.add(s,o),t={avatar:s,s:o,tag:a,clock:n.moved===void 0?th():Cx,track:Ql(14,n.kind==="Agent"?5.6:14),walked:0},wi.set(n.id,t),s.position.set(n.x,0,n.z)}t.data=n;let e=n.moved??performance.now();n.moved===void 0&&t.clock.hear(e,performance.now()),t.track.push(e,n),t.at=performance.now();let[i,r]=t.tag.children;i.textContent=n.name+(n.kind==="Agent"?" \xB7 AI":"")+(n.resting?n.following?" \xB7 lost in thought":" \xB7 resting":""),r.textContent&&performance.now()>t.quiet&&(r.textContent=""),pd(t.s,n.tent),n.say&&Date.now()-n.say.when<15e3&&!ax.has(n.say.id)&&(ax.add(n.say.id),qa.add(n.name,n.say.text,n.kind),r.textContent=n.say.text,n.say.voiced&&go.heard({id:n.id,at:()=>t.data},n.say.id),t.quiet=performance.now()+9e3)}xd.onmessage=n=>Rx(n.data);at("nickname").value=V.name;at("nickname").onchange=()=>{V.name=at("nickname").value.trim()||"Explorer",cd()};var qa=ix({box:at("talk"),log:at("log"),form:at("chat"),line:at("line"),view:ux,hold(){at("ui").hidden=!1,Vi=!1,Hi={},Mi=[0,0]},say:Ix});at("speak").onclick=()=>qa.open();var go=ep({say:Ix,toast:ye,mark:n=>Pe("mic",n),loud:()=>ns(ie,"voices")});function Ix(n){V.say={text:n,when:Date.now(),id:crypto.randomUUID?.()||Array.from(crypto.getRandomValues(new Uint32Array(4))).join("-")},qa.add(V.name,n,"self"),xd.postMessage(V)}async function Px(){try{let n=performance.now(),t=await fetch("/trail/sync",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({...V,builder:Kt.builder,revision:Kt.revision})});if(!t.ok)throw Error();let{players:e,site:i,picked:r,fires:s,wildlife:o,dogs:a,moved:l,small:c,snacks:h,ducks:u,fish:d,radio:f,elapsedMs:g}=await t.json();Mr.sample(g,n),Cx.hear(l,performance.now()),e.forEach(Rx),Kt.update(i),Ga.update(o,l),Wa.update(a,l),Gi.update(c,h,l),Ha.update(u,l),Rh.update(d,l),vi.update(r),vx(s),ri.update(f),bh=!0}catch{bh=!1}setTimeout(Px,bh?260:4500)}async function uS(){let n=await Sd(location.protocol,Mr);Kt.start(n),Ga.start(n),Gi.start(n),Ha.start(n),Rh.start(n),vi.start(n),n&&Px()}uS();setInterval(()=>{xd.postMessage(V);for(let[t,e]of wi)performance.now()-e.at>5500&&(Le.remove(e.s,e.avatar),e.tag.remove(),wi.delete(t));let n=[...wi.values()].map(t=>t.data.name+" ("+t.data.kind+")");Pe("count",n.length+1),Pe("roster",[V.name+" (you)",...n].join(" \xB7 ")),Pe("mode",bh?"Connected to the shared trail host":"Local trail \xB7 Open another tab here to meet. Separate devices need the shared host.")},220);function fS(n){let t=M=>Hi[M]?1:0;V.yaw+=(t("arrowleft")-t("arrowright"))*n*1.55;let e=t("w")-t("s")+t("arrowup")-t("arrowdown")+Mi[1],i=t("d")-t("a")+Mi[0],r=Math.hypot(e,i),s=Math.sin(V.yaw),o=Math.cos(V.yaw),a=Kt.floor(V.x,V.z),l=0,c=t("c")||t("control");if((r>.01||Vi)&&!sn.open&&(V.sit=null),r>.01&&!sn.open){let M=(i*o-e*s)/r,T=(-i*s-e*o)/r,C=tt(V.x+M,V.z+T)-a,w=n*(a<-.75?3.9:c?1.85:t("shift")||Math.hypot(...Mi)>.94?9:4.2)*Math.min(1,r)/Math.hypot(1,V.swimming||V.airborne?0:C),{distance:b}=Qs(V,w*M,w*T,Kt.walls,Kt.onDeck);l=w>0?Math.min(1,r)*b/w:0,rx+=b*2.56,a=Kt.floor(V.x,V.z)}if(!sn.open){let M=Gd(V,a,n,{jump:Vi,up:t(" "),down:c,crouch:c});Vi=!1,(M||Jg(V,n,l))&&(md(!0),a=Kt.floor(V.x,V.z),ye((M?"Out of air":"You died")+" \xB7 Returned to "+(V.tent?"your tent":"First Light")))}Kt.draw(),Kt.turn(n),Ga.draw(n,ni),Gi.draw(n,ni),Ha.draw(n,ni,Gi.others),Rh.draw(n,ni),Wa.draw(n,ni),gx.draw(V.x,V.z,vi.picked,Date.now()),xx=yx.draw(Kt.pieces,cs,V,Date.now(),ni),Ax?.draw(V,Mr.read()),ri.draw(n,ni,yr),go.draw(V);let h=px(V.x,V.z),u=Math.max(0,-V.y-ai),d=at("airPanel");if(d.hidden=!(V.swimming||V.air<vo),!d.hidden){at("oxygen").value=V.air;let M=V.air<9&&V.under;d.classList.toggle("urgent",M);let T=V.under?(M?"Low air \xB7 ":"")+"Air "+Math.ceil(V.air)+" s \xB7 "+u.toFixed(1)+" m \xB7 Hold Space / Rise":V.air<vo?"Breathing \xB7 "+Math.ceil(V.air)+" s":"Swimming \xB7 C to dive \xB7 Space to rise";at("airText").textContent!==T&&Pe("airText",T)}at("lift").textContent!==(V.swimming?"Rise":"Jump")&&(Pe("lift",V.swimming?"Rise":"Jump"),Pe("dive",V.swimming?"Dive":"Duck")),ne.under.value=V.under?1:0;let f=V.y;La.position.set(V.x,f,V.z);let g=Number.isFinite(V.sit);La.rotation.y=g?V.sit:V.yaw,wh+=((g?.72:0)-wh)*(1-Math.exp(-n*5)),La.stride(rx,l,V,ni);let x=Th||V.under||ag(Kt.pieces,V.x,V.z),m=4.35*Math.cos(un),p=x?1:em(V.x,V.z,m*s,m*o,Kt.walls);fo=Math.min(p,fo+(1-fo)*(1-Math.exp(-n*7)));let _=x?0:4.35*fo,y=1-me(.65,2.6,_);if(La.visible=!x&&_>.85,f-=Math.max(V.crouch*.54,wh),de.position.set(V.x+_*s*Math.cos(un),V.under?Math.min(-.07,f+ai):Math.max(.09,f+(x?ai:2.08)-_*Math.sin(un)),V.z+_*o*Math.cos(un)),!x){for(let T=1;T<=9;T++){let C=_*T/9,w=V.x+C*s*Math.cos(un),b=V.z+C*o*Math.cos(un);if(tt(w,b)+.42-(f+2.08-C*Math.sin(un))>.36&&T>2){de.position.x=w,de.position.z=b;break}}let M=Math.hypot(de.position.x-V.x,de.position.z-V.z);de.position.y=Math.max(.44,Kt.floor(de.position.x,de.position.z)+.44,f+2.08-y*(2.08-ai)-M*Math.tan(un))}de.rotation.order="YXZ";let v=Math.hypot(de.position.x-V.x,de.position.z-V.z),E=x?un:Math.atan2(f+1.25-de.position.y,v)+Math.atan2(.83,_);x||(E-=.15*(1-me(2.8,3.4,v)),E+=(un-E)*y),de.rotation.set(E,V.yaw,0),de.updateMatrixWorld();for(let M of wi.values()){let{avatar:T,tag:C}=M,w=M.track.read(M.clock.then(performance.now())),b=1-Math.exp(-n*14);T.position.x=w.x,T.position.z=w.z;let R=tt(T.position.x,T.position.z),U=Number.isFinite(M.data.y)?Math.max(R,w.y):Math.max(-1.31,R);T.position.y+=(U-T.position.y)*b;let k=Number.isFinite(w.sit)?w.sit:w.yaw;T.rotation.y+=Math.atan2(Math.sin(k-T.rotation.y),Math.cos(k-T.rotation.y))*b,M.walked+=w.pace*n*2.56,T.stride(M.walked,Math.min(1,w.pace/2.2),w,ni);let W=T.position.clone();W.y+=2.13,W.project(de),C.hidden=Math.abs(W.z)>1||T.position.distanceTo(de.position)>80,C.style.left=(W.x+1)*50+"%",C.style.top=(1-W.y)*50+"%"}return h}function ei(n){let t=nd?Math.min(.1,(n-nd)*.001):0;nd=n,ni+=t,ne.time.value=ni;let e=fS(t),i=[V.x,V.z,V.yaw,Math.round(fo*1e3),V.y,Math.round(V.crouch*100),Math.round(wh*50),e,un,Th,V.tent?.x,V.tent?.z,lS(),innerWidth,innerHeight,as,ie.resolution,ie.fov,wi.size,Ua.size,Kt.stamp,Ga.stamp,Gi.stamp,Ha.stamp,Rh.stamp,Wa.stamp,ri.stamp,gx.stamp,xx].join("|");if(po&&i===ei.sig&&uo>=1&&(!wi.size||n-ei.at<460)){n-(ei.lastHud||0)>300&&(ad(),ei.lastHud=n),requestAnimationFrame(ei);return}if(ei.at=n,ei.sig=i,(uo%6===0||po)&&ad(),!V.under&&(as||po||sn.open||uo%2===0||Math.abs(V.yaw-(ei.lastYaw||0))>.05)){ei.lastYaw=V.yaw;let r=de.getWorldDirection(new z);r.y*=-1,yi.position.copy(de.position),yi.position.y*=-1,yi.up.set(0,-1,0),yi.lookAt(r.add(yi.position)),Ba.visible=!1,_i.setRenderTarget(ld),_i.render(Le,yi),_i.setRenderTarget(null),Ba.visible=!0}_i.render(Le,de),uo++,uo===1&&(at("load").style.display="none"),requestAnimationFrame(ei)}requestAnimationFrame(ei);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
