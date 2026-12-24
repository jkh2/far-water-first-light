(()=>{async function Od(n,t,e=fetch){if(n!=="http:"&&n!=="https:")return!1;try{let i=performance.now(),r=await e("/trail/info");if(!r.ok)return!1;let s=await r.json();return s?.farwater!==!0?!1:(t.sample(s.elapsedMs,i),!0)}catch{return!1}}var zt=(n,t=0,e=1)=>Math.max(t,Math.min(e,n)),de=(n,t,e)=>n+(t-n)*e,Xh=n=>n*n*(3-2*n),ye=(n,t,e)=>Xh(zt((e-n)/(t-n)));function fe(n,t){let e=Math.imul(n,1597334677)^Math.imul(t,3812015801)^947;return e=Math.imul(e^e>>>16,2146121005),e=Math.imul(e^e>>>15,2221713035),((e^e>>>16)>>>0)/4294967296}function Ue(n,t){let e=Math.floor(n),i=Math.floor(t),r=Xh(n-e),s=Xh(t-i);return de(de(fe(e,i),fe(e+1,i),r),de(fe(e,i+1),fe(e+1,i+1),r),s)}var li=n=>46+Math.sin(n*.049)*11+Math.sin(n*.017)*28;function Cr(n,t){return 1-Math.abs(Ue(n,t)*2-1)}function Q(n,t){let e=n+Ue(t*.005,n*.005)*80-40,i=t+Ue(n*.006,t*.006)*60-30,r=Math.sqrt(n*n*.68+(t+155)**2),s=r-142+26*(Ue(n*.012,t*.012)-.5)+6*(Ue(n*.04,t*.04)-.5),o=Ue(n*.009,t*.009),a=Ue(t*.028,n*.028),l=Ue(n*.106,t*.106),c=s*.218+(o-.5)*ye(0,55,s)*18+1.7*(a-.5)+.44*(l-.5),f=6+(Ue(e*.0022,i*.0022+31)-.29)*120+20*(o-.5)+4*(a-.5)+.6*(l-.5),u=Cr(e*.0027+1,i*.0027),d=Cr(e*.0067,i*.0067),m=Cr(e*.017,i*.017),x=Math.max(0,1-Math.hypot(e+114,(i+633)*1.05)/278,.82-Math.hypot(e+232,i+588)/235,.73-Math.hypot(e-25,i+575)/206,.69-Math.hypot(e-132,i+685)/211,.91-Math.hypot(e-387,i+479)/300,.88-Math.hypot(e+496,i+324)/295,.76-Math.hypot(e-403,i-168)/300),g=Math.max(x,ye(.48,.9,Ue(i*.0015,e*.0015))*ye(330,780,r)*.84),p=g*(138+150*u+87*d+53*m+28*Cr(e*.052,i*.052)+5*Cr(n*.12,t*.12)),_=de(c,f,ye(186,330,r))+p*.91,y=ye(160,258,r)*(1-ye(254,370,r));if(_+=y*(20+19*o+14*a+4*l)*(1-ye(-120,0,t)),_+=g*23*(Cr((n+o*24)*.07,t*.014)-.45),t<-245&&t>-500&&(_+=ye(-245,-332,t)*(1-ye(-330,-500,t))*(10+32*Cr(e*.007,i*.004))),t>-90&&t<450){let v=Math.abs(n-li(t))+(a-.5)*3;_=de(_,Math.min(_,-1.12+.3*v+.008*v*v+.4*(l-.5)),(1-ye(310,450,t))*ye(-90,-26,t)*(1-ye(14,42,v)))}return _}var Bd=(n,t)=>Q(n,t)<.68;function qh(n,t){let e=Q(n,t);return e>150?"High snowfields":e>82?"Alpine ridge":e<0?"Open water":e<2?"Water\u2019s edge":Ue(n*.008+31,t*.008)>.54?"Fir forest":n>180?"Golden steppe":"Wildflower meadow"}var Zi=[["First Light",0,0,0],["Willow Run",63,70,-.42],["West Bluff",-212,-106,1.23],["Crown Peak",-93,-625,3.15],["Sunlit Pass",336,-318,-1.15],["South Wood",-75,185,0],["Loch Sentinel",-117,129,1.93]],rc=(n,t)=>n>-1480&&n<-100&&t>-290&&t<760&&Math.sqrt(n*n*.68+(t+155)**2)>250&&Q(n,t)<0;function $i(n,t){let e=Math.round(n/68),i=Math.round(t/68),r=[];for(let s=e-2;s<=e+2;s++)for(let o=i-2;o<=i+2;o++){let a=s*68+36*fe(s,o)-18,l=o*68+36*fe(o,s+26)-18;!s&&!o&&(a=-5,l=-5);let c=Q(a,l);c>.5&&r.push({id:s+":"+o,x:a,z:l,y:c,d:Math.hypot(a-n,l-t)})}return r.sort((s,o)=>s.d-o.d)}var dn=96,sc=(n,t)=>Ue(n*.25,t*.25),Ji=(n,t)=>{let e=fe(n,t)*2147483647|0;return()=>(e=Math.imul(e,1664525)+1013904223>>>0)/4294967296},Mn=(n,t)=>Ue(n*.008+31,t*.008);function oc(n,t,e=Ji(n+658,t),i=395){let r=[],s=n*dn,o=t*dn;function a(l,c,h,f,u,d,m=!1){r.push({x:l,y:c,z:h,size:f,angle:u,shade:d,planted:m,radius:.045+f*.013})}for(let l=0;l<i;l++){let c=s+e()*dn,h=o+e()*dn,f=e(),u=e(),d=e()*Math.PI,m=e(),x=Mn(c,h);if(f>Math.max(h<-240?.48:.11,(x-.29)*1.8)||Math.abs(c)<5+Math.max(0,-h)*.67&&h>-58&&h<12)continue;let g=Q(c,h);if(g<1.3||g>108+m*23||Math.hypot(c-63,h-70)<6)continue;let p=5+u*10+3*x;a(c,g-.59,h,p,d,m)}if(n===0&&t===-1||n===-1&&t===-1)for(let[l,c,h]of[[-6.5,-3.7,12],[-8.4,-4.8,8],[7.2,-4.4,11],[8.6,-3.7,14],[6.9,-6.3,6.3],[-9.3,-6.6,15]])Math.floor(l/dn)===n&&a(l,Q(l,c)-.32,c,h,0,.55,!0);return r}var cy=["north","northeast","east","southeast","south","southwest","west","northwest"];function Rr(n,t){return(Math.atan2(n,-t)*180/Math.PI+360)%360}var Ir=n=>cy[Math.round(n/45)%8];function Vd(n,t){return t>-26&&t<310&&Math.abs(n-li(t))<14}var Gd=(n,t)=>rc(n,t)?{name:"Loch Sentinel"}:{};function Hd(n,t,e=40){if(Q(n,t)<0)return{distance:0,bearing:null,toward:"here",flowing:Vd(n,t),...Gd(n,t)};for(let i=2;i<=e;i+=2){let r=Math.max(16,Math.ceil(i*1.6)),s=null;for(let o=0;o<r;o++){let a=o/r*Math.PI*2,l=Math.sin(a)*i,c=-Math.cos(a)*i;if(Q(n+l,t+c)<0){let h=Rr(l,c);s||(s={distance:i,bearing:Math.round(h),toward:Ir(h),flowing:Vd(n+l,t+c),...Gd(n+l,t+c)})}}if(s)return s}return null}function $h(n){let t=7.25+Math.max(0,n)*24/18e6,e=1+Math.floor(t/24),i=t%24,r=i<5?"night":i<7?"dawn":i<11?"morning":i<14?"midday":i<17?"afternoon":i<19?"dusk":"night";return{day:e,hour:i,phase:r}}var Wd=({day:n,hour:t})=>((n-1)*24+t-7.25)*18e6/24;function Xd({day:n,hour:t,phase:e}){let i=Math.floor(t*60+1e-8)%1440,r=l=>String(l).padStart(2,"0"),s=Zd({day:n,hour:t}),a=t<5||t>=19?` \xB7 ${s}`:/^(full|new)/.test(s)?` \xB7 ${s} tonight`:"";return`Day ${n} \xB7 ${r(Math.floor(i/60))}:${r(i%60)} \xB7 ${e}${a}`}function qd(n,t=Date.now,e=()=>performance.now()){let i;return{sample(r,s){if(!Number.isFinite(r)||r<0)return;let o=e(),a=Math.max(0,o-s);if(i!==void 0&&a>2e3)return;let l=o-r-a/2;(i===void 0||Math.abs(l-i)>250)&&(i=l)},read(){return $h(i===void 0?t()-n:e()-i)}}}var Yh=8,Yd=10,ly=["full moon","waning gibbous","last quarter","waning crescent","new moon","waxing crescent","first quarter","waxing gibbous"],Zh=(n,t)=>(n%t+t)%t,Zd=({day:n,hour:t})=>ly[Zh((t<5?n-1:n)-Yd,Yh)];function hy({day:n,hour:t}){let e=Zh(n-1+t/24-Yd,Yh)/Yh,i=ac(Zh(t-24*e,24)),r=(1+Math.cos(2*Math.PI*e))/2,s=Math.min(1,Math.max(0,(.06-i.y)/.26));return{x:-i.x,y:-i.y,z:-i.z,age:e,lit:r,light:r*s*s*(3-2*s)}}function ac(n){let t=(n-6)*Math.PI/12,e=Math.sin(t),i=r=>(r=Math.min(1,Math.max(0,r)),r*r*(3-2*r));return{x:Math.cos(t),y:.95*e,z:1.1*e-.88,dusk:1-i(Math.abs(e)/.44),night:1-i((e+.26)/.33)}}function uy({day:n,hour:t}){return((n-1)*24+t-7.25)*18e6/24e3*95e-5%10}function $d(n,t=0){let e=t===1?17.5:t===2?7.25:n.hour;return{...ac(e),drift:uy(n),moon:hy({day:n.day,hour:e})}}var bo=1e3,ys={wolf:{name:"a wolf howling",slot:480*bo,chance:.6,reach:2400,shy:260,long:9,hours:[18.5,6.75]},pack:{name:"wolves howling together",reach:2400,shy:260,long:28,hours:[18.5,6.75]},owl:{name:"an owl calling",slot:80*bo,chance:.12,reach:480,shy:14,long:4,hours:[19,5.5],cell:170,share:.75},thrush:{name:"a thrush singing",slot:42*bo,chance:.55,reach:170,shy:8,long:10,hours:[4.75,8.5,16.5,19.25],cell:110,share:.6}},wo=[[-620,-420],[620,-520],[520,420],[-250,700],[-900,-300]],fy=(n,t)=>{for(let e=0;e<n.length;e+=2){let[i,r]=[n[e],n[e+1]];if(i<r?t>=i&&t<r:t>=i||t<r)return!0}return!1},Jh=["wolf","owl","thrush"],pn=(n,t,e,i)=>fe(t*31+i,Jh.indexOf(n)*7919+e);function dy(n,t,e){let{cell:i,share:r}=ys[n],s=Jh.indexOf(n)*101;if(fe(t+s,e-s)>r)return null;for(let o=0;o<6;o++){let a=(t+.1+.8*fe(t*13+o,e+57))*i,l=(e+.1+.8*fe(t+91,e*13+o+s))*i,c=Q(a,l);if(c>1.3&&c<105&&Mn(a,l)>.52)return{x:a,y:c+7,z:l,who:(t&1023)<<10|e&1023}}return null}var xs=new Map;function py(n,t,e){let{cell:i,reach:r}=ys[n],s=[];for(let o=Math.floor((t-r)/i);o<=Math.floor((t+r)/i);o++)for(let a=Math.floor((e-r)/i);a<=Math.floor((e+r)/i);a++){let l=n+o+","+a;xs.has(l)||(xs.size>4e3&&xs.clear(),xs.set(l,dy(n,o,a))),xs.get(l)&&s.push(xs.get(l))}return s}function*my(n){let{slot:t,chance:e}=ys.wolf;if(pn("wolf",n,0,0)>e)return;let i=n*t+pn("wolf",n,0,1)*t*.75,r=Math.floor(pn("wolf",n,0,2)*wo.length),s=1+Math.floor(pn("wolf",n,0,3)*3.4);for(let o=0;o<s;o++){let[a,l]=wo[r],c=(pn("wolf",n,o,4)-.5)*90,h=(pn("wolf",n,o,5)-.5)*90;yield{at:i,x:a+c,y:Q(a+c,l+h)+1,z:l+h,id:`wolf:${n}:${o}`},i+=(10+9*pn("wolf",n,o,6))*bo,pn("wolf",n,o,7)<.45&&(r=(r+1+Math.floor(pn("wolf",n,o,8)*(wo.length-1)))%wo.length)}if(pn("wolf",n,0,10)<.3){let[o,a]=wo[r];yield{at:i+4*bo,x:o,y:Q(o,a)+1,z:a,id:`wolf:${n}:pack`,kind:"pack"}}}function gy(n,t){let{reach:e,shy:i}=ys[n];return t>=e||t<i?0:(1-t/e)**1.4}function Jd(n,t,e,i){let r=[];function s(o,a,l){if(a.at<=n||a.at>t||a.at<0||!fy(ys[o].hours,$h(a.at).hour))return;let c=Math.hypot(a.x-e,a.z-i),h=gy(o,c);h>.03&&r.push({...a,kind:o,d:c,loud:h,seed:l})}for(let o of Jh){let{slot:a,chance:l}=ys[o];for(let c=Math.max(0,Math.floor(n/a)-1);c<=Math.floor(t/a);c++)if(o==="wolf")for(let h of my(c))s(h.kind||o,h,pn("wolf",c,1,9));else for(let h of py(o,e,i))pn(o,c,h.who,0)>l||s(o,{at:(c+.85*pn(o,c,h.who,1))*a,x:h.x,y:h.y,z:h.z,id:`${o}:${c}:${h.who}`},pn(o,c,h.who,2))}return r.sort((o,a)=>o.at-a.at)}function Kh(n,t,e){let i=n.createBuffer(1,Math.floor(n.sampleRate*t),n.sampleRate);return e(i.getChannelData(0),n.sampleRate),i}function _s(n,t){let e=t.x-n.x,i=t.z-n.z,r=Math.cos(n.yaw),s=Math.sin(n.yaw);return{x:e*r-i*s,y:(t.y??0)-(n.y??0),z:e*s+i*r}}function Kd(n){let t=n.createPanner(),e=n.createGain();t.panningModel="HRTF",t.distanceModel="inverse",t.refDistance=1.8,t.rolloffFactor=1.3,e.gain.value=0;let i=Kh(n,11,(s,o)=>{for(let a=0;a<90;a++){let l=Math.floor(Math.random()*(s.length-o*.06)),c=.12+.75*Math.random()**4,h=o*(.0015+.009*Math.random());for(let f=0;f<h*6;f++)s[l+f]+=(Math.random()*2-1)*c*Math.exp(-f/h)}}),r=Kh(n,7,s=>{let o=0;for(let a=0;a<s.length;a++)o+=(Math.random()*2-1-o)*.022,s[a]=o*(1.7+.5*Math.sin(a/s.length*Math.PI*6))});for(let[s,o]of[[i,.8],[r,.75]]){let a=n.createBufferSource(),l=n.createGain();a.buffer=s,a.loop=!0,l.gain.value=o,a.connect(l).connect(e),a.start()}return e.connect(t).connect(n.destination),{out:t,gain:e,audio:n}}function lc(n,t="sounds/squirrel.ogg",e=2.5){let i=n.createPanner(),r=n.createGain();return i.panningModel="HRTF",i.distanceModel="inverse",i.refDistance=e,i.rolloffFactor=1.2,r.gain.value=0,r.connect(i).connect(n.destination),fetch(t).then(s=>s.ok?s.arrayBuffer():Promise.reject(s.status)).then(s=>n.decodeAudioData(s)).then(s=>{let o=n.createBufferSource();o.buffer=Kh(n,yy(s.duration),a=>_y(a,s)),o.loop=!0,o.connect(r),o.start()}).catch(()=>{}),{out:i,gain:r,audio:n}}var xy=[{rate:1,rest:1.1},{rate:1.05,rest:.6},{rate:.96,rest:2.2},{rate:1.02,rest:1.6}],jd=n=>n>8?[{rate:1,rest:.8}]:xy,yy=n=>jd(n).reduce((t,{rate:e,rest:i})=>t+n/e+i,0);function _y(n,t){let e=0,i=t.getChannelData(0),r=t.sampleRate;for(let{rate:s,rest:o}of jd(i.length/r)){let a=Math.floor((i.length-1)/s),l=r*.03;for(let c=0;c<a&&e+c<n.length;c++){let h=c*s,f=Math.floor(h),u=Math.min(1,c/l,(a-c)/l);n[e+c]=(i[f]+(i[f+1]-i[f])*(h-f))*u}e+=a+Math.floor(o*r)}}var Ai={count:12,long:1.4,reach:1.9,beat:.85};function Qd(n=Math.random){let t=null,e=0,i=-1/0,r=-1;return(s,o)=>{let a=t?Math.hypot(s.x-t.x,s.y-t.y,s.z-t.z):0;return s.under&&!t?.under&&(e=Ai.reach),t={x:s.x,y:s.y,z:s.z,under:s.under},!s.under||a>5||(e=Math.min(e+a,Ai.reach),!a||e<Ai.reach||o-i<Ai.beat)?null:(e=0,i=o,r=(r+1+Math.floor(n()*(Ai.count-1)))%Ai.count,r)}}function tp(n){if(!(n>0))return{shallow:0,deep:0};let t=ye(2.5,13,n);return{shallow:1-.65*t,deep:t}}var cc=new Map;async function ep(n,t,e,i,r,s=6){try{cc.has(t)||cc.set(t,fetch(t).then(h=>h.ok?h.arrayBuffer():Promise.reject(h.status)).then(h=>n.decodeAudioData(h)));let o=n.createBufferSource(),a=n.createGain(),l=n.createPanner(),c=_s(e,i);o.buffer=await cc.get(t),l.panningModel="HRTF",l.distanceModel="inverse",l.refDistance=s,l.rolloffFactor=1.2,l.positionX.value=c.x,l.positionY.value=c.y,l.positionZ.value=c.z,a.gain.value=r,o.connect(a).connect(l).connect(n.destination),o.onended=()=>l.disconnect(),o.start()}catch{cc.delete(t)}}function vs({out:n,gain:t,audio:e},i,r,s){let o=e.currentTime;if(t.gain.setTargetAtTime(r?s*(i.under?.12:.9):0,o,.25),!r)return;let a=_s(i,r);n.positionX.setTargetAtTime(a.x,o,.06),n.positionY.setTargetAtTime(a.y,o,.06),n.positionZ.setTargetAtTime(a.z,o,.06)}var np=n=>ye(4.8,6,n)*(1-ye(18,19.4,n))*(1-.5*ye(8,11,n));var So=30,Pr=-1.31,hi=1.62;function jh(n,t){Object.assign(n,{y:Math.max(t,Pr),vy:0,air:So,swimming:t<Pr,under:!1,airborne:!1,crouch:0})}function ip(n,t,e,{jump:i=!1,up:r=!1,down:s=!1,crouch:o=!1}={}){let l=Math.max(0,-t)>-Pr,c=Math.max(t,Pr);if(Number.isFinite(n.y)||jh(n,t),i&&!n.airborne&&!n.swimming&&!l&&t>-.65&&(n.vy=5.35,n.airborne=!0),n.airborne&&(n.y+=n.vy*e-5.6*e*e,n.vy-=11.2*e,n.y<=c&&n.vy<=0&&(n.y=c,n.vy=0,n.airborne=!1)),n.swimming=l&&!n.airborne,!n.airborne)if(n.swimming){let h=r?3.6:s?-2.65:0;n.y=zt(Math.min(n.y,Pr)+h*e,t,Pr),!r&&!s&&n.y>-hi&&(n.y=Math.min(Pr,n.y+e*1.2))}else n.y=t;return n.crouch+=((o&&t>-.48&&!n.airborne?1:0)-n.crouch)*(1-Math.exp(-e*15)),n.under=n.swimming&&n.y+hi<0,n.air=zt(n.air+e*(n.under?-1:8),0,So),n.air<=0}var hc=Math.PI*2,sp=n=>n*n*(3-2*n);function rp(n,t){if(t<=n[0][0])return n[0][1];for(let e=1;e<n.length;e++)if(t<n[e][0]){let[i,r]=n[e-1],[s,o]=n[e];return r+(o-r)*sp((t-i)/(s-i))}return n.at(-1)[1]}function To(n,t,e,{seconds:i,pitch:r,loud:s,tones:o,throat:a,waver:l=0,speed:c=5,breath:h=0,rough:f=0,wander:u=6e-4},d){let m=Math.floor(i*t),x=Math.floor(e*t),g=d()*hc,p=o.slice(),_=0,y=0,v=0,S=0,M=0;for(let A=0;A<m&&x+A<n.length;A++){let C=A/t;y+=(d()-.5)*u-y*4e-4,M+=(d()*2-1-M)*.004;let b=rp(r,C)*(1+l*Math.sin(hc*c*C+g)+y+M*f*.12);if(_+=hc*b/t,a&&A%64===0)for(let R=0;R<o.length;R++){p[R]=0;for(let[L,F,W]of a)p[R]+=o[R]*W*Math.exp(-(((b*(R+1)-L)/F)**2))}let w=0;for(let R=0;R<o.length;R++)b*(R+1)<t*.46&&(w+=p[R]*Math.sin(_*(R+1)+M*f*(R+1)*4));v+=(d()*2-1-v)*.25,S+=(v-S)*.2,n[x+A]+=(w*(1+M*f*5)+(v-S*.5)*h)*rp(s,C)}}var uc=(n,t)=>new Float32Array(Math.floor(n*t));function Ms(n,t=.9){let e=0;for(let i of n)e=Math.max(e,Math.abs(i));if(e)for(let i=0;i<n.length;i++)n[i]*=t/e;return n}function op(n,t){let e=560*(.86+.28*t()),i=.4+.2*t(),r=2.7+1.5*t(),s=i+r,o=s+1.4+.5*t(),a=[[0,e*.5],[i,e]],l=uc(o+.1,n);for(let c=i+.5;c<s;c+=.35+.5*t())a.push([c,e*(1+(t()-.5)*.1-.05*(c-i)/r)]);return a.push([s,e*.93],[o,e*.45]),To(l,n,0,{seconds:o,pitch:a,loud:[[0,0],[i*.5,.4],[i+.3,.9],[i+r*.5,1],[s,.7],[o,0]],tones:[1,.55,.35,.16,.07],throat:[[430,300,1],[980,380,.6],[1900,600,.35]],waver:.003,speed:4.5,breath:.05,rough:.35,wander:.002},t),Ms(l)}function ap(n,t){let e=300+60*t(),i=uc(4,n);for(let[r,s,o,a]of[[0,.34,1,.75],[.62,.13,1.02,.6],[.82,.42,1.06,1],[1.85,.44,1,.9],[2.85,.5,.98,.85]])To(i,n,r,{seconds:s,pitch:[[0,e*o*.93],[s*.3,e*o],[s,e*o*.92]],loud:[[0,0],[s*.22,a],[s*.65,a*.8],[s,0]],tones:[1,.1,.03],breath:.1},t);return Ms(i)}function cp(n,t){let e=uc(10,n),i=0;for(let r=0;r<3;r++){let s=[1950,2650,2250,3e3][Math.floor(t()*4)]*(.96+.08*t()),o=.42+.2*t();To(e,n,i,{seconds:o,pitch:[[0,s*.99],[.06,s],[o,s*.995]],loud:[[0,0],[.09,.7],[o*.7,.8],[o,0]],tones:[1,.04],breath:.02},t);let a=i+o-.02,l=[1.5,1.26,1.68,1.34,1.89,1.41],c=5+Math.floor(t()*4);for(let h=0;h<c;h++){let f=s*l[Math.floor(t()*6)],u=f*(t()<.5?1.16:.84),d=.07+.13*t(),m=(.35+.5*t())*(1-h/(c+2));To(e,n,a,{seconds:d,pitch:[[0,f],[d*.45,u],[d,f*1.02]],loud:[[0,0],[d*.35,m],[d,0]],tones:[1,.05],waver:.012,speed:27+14*t(),breath:.02},t),t()<.6&&To(e,n,a+.015,{seconds:d,pitch:[[0,u*1.26],[d,f*1.31]],loud:[[0,0],[d*.5,m*.4],[d,0]],tones:[1]},t),a+=d*(.75+.5*t())}i+=2.7+.8*t()}return Ms(e)}function lp(n,t,e){let i=Math.floor(t*.8),r=Math.floor(n*t),s=new Float32Array(r+i);e(s,t);for(let o=0;o<i;o++){let a=o/i;s[o]=s[o]*Math.sqrt(a)+s[r+o]*Math.sqrt(1-a)}return Ms(s.slice(0,r),.8)}var hp=(n,t)=>lp(11,n,e=>{let i=0,r=0;for(let s=0;s<e.length;s++)i+=(t()*2-1-i)*.16,r+=(i-r)*.03,e[s]=(i-r)*(.34+.07*Math.sin(s/n*1.9)+.05*Math.sin(s/n*5.3));for(let s=0;s<e.length/n*46;s++){let o=Math.floor(t()*(e.length-n*.12)),a=320+1250*t()**1.8,l=n*(.006+.02*t()),c=.03+.2*t()**3,h=(.15+.5*t())/(l*5),f=0;for(let u=0;u<l*5;u++)f+=hc*a*(1+h*u)/n,e[o+u]+=Math.sin(f)*c*Math.min(1,u/(n*.0015))*Math.exp(-u/l)}}),up=(n,t)=>lp(17,n,e=>{let i=0;for(;i<e.length/n-1;){let r=.4+.6*t(),s=1.5+.9*t(),o=0,a=0;for(let l=0;l<s*n;l++){let c=Math.floor(i*n)+l;if(c>=e.length)break;let h=l/(s*n),f=h<.3?sp(h/.3):(1-(h-.3)/.7)**2;o+=(t()*2-1-o)*(.05+.16*f),a+=(o-a)*.02,e[c]+=(o-a)*f*r}i+=1.5+1.7*t()}});function Qh(n,t,e=3.2){let i=uc(e,n),r=0;for(let o=0;o<i.length;o++){let a=o/n;r+=(t()*2-1-r)*(.5*Math.exp(-a*1.6)+.05)*(22050/n),i[o]=r*Math.exp(-a*2.1)*Math.min(1,a/.03)}for(let o=0;o<7;o++){let a=Math.floor((.22+1.9*t())*n),l=1.1*Math.exp(-a/n);for(let c=0;c<n*.03&&a+c<i.length;c++)i[a+c]+=(t()*2-1)*l*Math.exp(-c/(n*.008))}let s=0;for(let o of i)s+=o*o;for(let o=0;o<i.length;o++)i[o]/=Math.sqrt(s);return i}var fc=22050,fp={wolf:op,owl:ap,thrush:cp},dp=[["wolf","wolf-denali.mp3",0,4.4],["wolf","wolf-denali.mp3",0,8.38],["pack","wolves-fws.ogg",0,28.3],["thrush","thrush-yosemite.ogg",0,99]],vy={wolf:{gain:.17,echo:.4,dulls:900},pack:{gain:.2,echo:.3,dulls:900},owl:{gain:.36,echo:.22,dulls:260},thrush:{gain:.26,echo:.3,dulls:240}};function pp(n,t=()=>1){let e=n.createBiquadFilter(),i=n.createGain(),r=n.createConvolver(),s=Math.random;e.type="lowpass",e.frequency.value=2e4,i.connect(e).connect(n.destination);let o=(D,O=fc)=>{let G=n.createBuffer(D.length,D[0].length,O);return D.forEach((P,X)=>G.copyToChannel(P,X)),G},a=Object.fromEntries(["wind","streams","animals"].map(D=>[D,n.createGain()]));for(let D in a)a[D].connect(i);r.normalize=!1;let l=n.sampleRate;r.buffer=o([Qh(l,s),Qh(l,s)],l),r.connect(a.animals);let c=()=>{let D=n.createPanner();return D.panningModel="HRTF",D.rolloffFactor=0,D};function h(D,O,G,P=.06){let X=_s(O,G),$=Math.hypot(X.x,X.y,X.z)||1,et=n.currentTime;D.positionX.setTargetAtTime(X.x/$,et,P),D.positionY.setTargetAtTime(X.y/$,et,P),D.positionZ.setTargetAtTime(X.z/$,et,P)}function f(D,O){let G=n.createBufferSource(),P=n.createGain();return G.buffer=o([D]),G.loop=!0,P.gain.value=0,G.connect(P).connect(O),G.start(0,s()*G.buffer.duration),P}let u=new Float32Array(fc*9);for(let D=0;D<u.length;D++)u[D]=s()-.5;let d=[{type:"lowpass",hz:300,sway:.4,every:9.2},{type:"bandpass",hz:1150,sway:.35,every:6.1}].map(({type:D,hz:O,sway:G,every:P})=>{let X=n.createBiquadFilter(),$=n.createOscillator(),et=n.createGain();return X.type=D,X.frequency.value=O,X.Q.value=.5,$.frequency.value=1/P,et.gain.value=O*G,$.connect(et).connect(X.frequency),$.start(),X.connect(a.wind),f(u,X)}),m=[{flowing:!0,make:hp,reach:38,gain:.5},{flowing:!1,make:up,reach:16,gain:.3}].map(D=>{let O=c();return O.connect(a.streams),{...D,p:O,level:f(D.make(fc,s),O)}}),x=(D,O)=>fetch("sounds/"+D).then(G=>G.ok?G.arrayBuffer():Promise.reject(G.status)).then(G=>n.decodeAudioData(G)).then(G=>{let P=n.createBufferSource(),X=n.createGain();return X.gain.value=0,P.buffer=G,P.loop=!0,P.connect(X).connect(O),P.start(0,s()*G.duration),X}).catch(()=>null),g=null,p=null,_=null;x("forest-day.ogg",a.animals).then(D=>g=D),x("underwater.ogg",n.destination).then(D=>p=D),x("deep.ogg",n.destination).then(D=>_=D);let y={wolf:[],owl:[],thrush:[],pack:[]},v=[1,2,3].flatMap(()=>Object.keys(fp));function S(){let D=v.shift();D&&(y[D].push(o([fp[D](fc,s)])),setTimeout(S,120))}S();function M(D,O,G){let P=D.sampleRate,X=Math.floor(O*P),$=Math.min(D.length-X,Math.floor(G*P)),et=new Float32Array($),pt=P*.12;for(let Pt=0;Pt<D.numberOfChannels;Pt++){let Zt=D.getChannelData(Pt);for(let Dt=0;Dt<$;Dt++)et[Dt]+=Zt[X+Dt]}Ms(et);for(let Pt=0;Pt<$;Pt++)et[Pt]*=Math.min(1,Pt/pt,($-1-Pt)/(pt*3));return o([et],P)}let A={wolf:[],thrush:[],pack:[]};for(let D of new Set(dp.map(O=>O[1])))fetch("sounds/"+D).then(O=>O.ok?O.arrayBuffer():Promise.reject(O.status)).then(O=>n.decodeAudioData(O)).then(O=>{for(let[G,P,X,$]of dp)P===D&&A[G].push(M(O,X,$))}).catch(()=>{});let C=new Set;function b(D,O){let G=A[D.kind]?.length?A[D.kind]:y[D.kind].length?y[D.kind]:D.kind==="pack"?y.wolf:[];if(!G.length)return;let{gain:P,echo:X,dulls:$}=vy[D.kind],et=n.createBufferSource(),pt=n.createBiquadFilter(),Pt=n.createGain(),Zt=n.createGain(),Dt=c();et.buffer=G[Math.floor(D.at%1009/1009*G.length)],et.playbackRate.value=.94+.12*((D.seed*7+D.at%977/977)%1),pt.type="lowpass",pt.frequency.value=Math.max(900,9e3/(1+D.d/$)),Pt.gain.value=P*D.loud,Zt.gain.value=P*D.loud*X*(.5+Math.min(1,D.d/900)),et.connect(pt),pt.connect(Pt).connect(Dt).connect(a.animals),pt.connect(Zt).connect(r);let Z={p:Dt,at:D};C.add(Z),h(Dt,O,D,.001),et.onended=()=>{C.delete(Z),Dt.disconnect(),Zt.disconnect()},et.start()}let w=null,R=Qd(s);fetch("sounds/strokes.ogg").then(D=>D.ok?D.arrayBuffer():Promise.reject(D.status)).then(D=>n.decodeAudioData(D)).then(D=>w=D).catch(()=>{});function L(D){let O=n.createBufferSource(),G=n.createGain();O.buffer=w,O.playbackRate.value=.94+.12*s(),G.gain.value=1.5*t("streams")*(.7+.3*s()),O.connect(G).connect(n.destination),O.onended=()=>G.disconnect(),O.start(0,D*Ai.long,Ai.long-.02)}let F=null,W=0;return{calling:C,real:A,draw(D,O){for(let{p:Z,at:tt}of C)h(Z,D,tt);let G=n.currentTime,P=R(D,G);P!==null&&w&&n.state==="running"&&L(P);for(let Z in a)a[Z].gain.setTargetAtTime(t(Z),G,.08);if(G<W||n.state!=="running")return;W=G+.25,e.frequency.setTargetAtTime(D.under?420:2e4,G,.12),i.gain.setTargetAtTime(D.under?.5:1,G,.12);let X=tp(D.under?-(D.y+hi):0),$=D.under?.4:.12;p?.gain.setTargetAtTime(1.4*X.shallow*t("streams"),G,$),_?.gain.setTargetAtTime(1.6*X.deep*t("streams"),G,$);let et=Q(D.x,D.z),pt=et>1?ye(.42,.62,Mn(D.x,D.z)):0,Pt=ye(30,130,et);d[0].gain.setTargetAtTime(.12+.2*Pt,G,1.5),d[1].gain.setTargetAtTime(.012+.075*pt+.06*Pt,G,1.5),g?.gain.setTargetAtTime(.75*np(O.hour)*(.12+.88*pt)*(1-Pt),G,2);let Zt=Hd(D.x,D.z);for(let Z of m){let tt=Zt&&Zt.flowing===Z.flowing?Math.max(0,1-Zt.distance/Z.reach):0;if(Z.level.gain.setTargetAtTime(Z.gain*tt**1.7,G,.4),tt){let gt=(Zt.bearing??0)*Math.PI/180,Nt=Math.max(Zt.distance,.01);h(Z.p,D,{x:D.x+Math.sin(gt)*Nt,y:(D.y??0)-1,z:D.z-Math.cos(gt)*Nt},.3)}}let Dt=Wd(O);if((F===null||Dt<F-1e3||Dt-F>4e3)&&(F=Dt-250),Dt>F){for(let Z of Jd(F,Dt,D.x,D.z))b(Z,D);F=Dt}}}}var My=60,wy=n=>Math.max(0,Math.min(1,3.2/Math.max(n,3.2)))*Math.max(0,Math.min(1,(My-n)/15)),Ao=16e3;function by(n,t=Ao){let e=new DataView(new ArrayBuffer(44+n.length*2)),i=(r,s)=>[...s].forEach((o,a)=>e.setUint8(r+a,o.charCodeAt(0)));return i(0,"RIFF"),e.setUint32(4,36+n.length*2,!0),i(8,"WAVEfmt "),e.setUint32(16,16,!0),e.setUint16(20,1,!0),e.setUint16(22,1,!0),e.setUint32(24,t,!0),e.setUint32(28,t*2,!0),e.setUint16(32,2,!0),e.setUint16(34,16,!0),i(36,"data"),e.setUint32(40,n.length*2,!0),n.forEach((r,s)=>e.setInt16(44+s*2,Math.max(-1,Math.min(1,r))*32767,!0)),e.buffer}function Sy(n,t=Ao){if(n.length<t*.3)return!1;let e=Math.floor(t/20),i=0;for(let r=0;r+e<=n.length;r+=e){let s=0;for(let o=r;o<r+e;o++)s+=n[o]**2;Math.sqrt(s/e)>.008&&i++}return i>=4}function mp(n,t=Ao){let e=0,i=0;for(let r of n)e=Math.max(e,Math.abs(r)),i+=r*r;return{seconds:n.length/t,loud:Math.sqrt(i/(n.length||1)),peak:e}}function Ty(n){let{peak:t}=mp(n),e=t>.001?Math.min(20,.85/t):1;return e>1.05?n.map(i=>i*e):n}async function Ay(n,{limit:t=4e3,every:e=40,enough:i=3,sleep:r=s=>new Promise(o=>setTimeout(o,s))}={}){let s=0;for(let o=0;o<t;o+=e){if(s=n().some(a=>a!==0)?s+1:0,s>=i)return!0;await r(e)}return!1}function gp({say:n,toast:t,mark:e,loud:i=()=>1}){let r=new Map,s=new Map,o,a;function l(v,S){if(!o)return;let M=(s.get(v.id)||Promise.resolve()).then(()=>c(v,S)).catch(()=>{});s.set(v.id,M)}async function c(v,S){let M=await fetch("/trail/voice/"+encodeURIComponent(S));if(!M.ok)return;let A=await o.decodeAudioData(await M.arrayBuffer());if(o.state!=="running")return;let C=o.createBufferSource(),b=o.createGain(),w=o.createPanner();w.panningModel="HRTF",w.rolloffFactor=0,b.gain.value=0,C.buffer=A,C.connect(b).connect(w).connect(o.destination);let R={speaker:v,gain:b,side:w};r.set(S,R),h(R,.001),await new Promise(L=>{C.onended=L,C.start()}),r.delete(S),w.disconnect()}function h({speaker:v,gain:S,side:M},A=.08){if(!a)return;let C=v.at(),b=_s(a,C),w=Math.hypot(b.x,b.y,b.z)||1,R=o.currentTime;S.gain.setTargetAtTime(1.1*i()*wy(w)*(a.under?.25:1),R,A),M.positionX.setTargetAtTime(b.x/w,R,A),M.positionY.setTargetAtTime(b.y/w,R,A),M.positionZ.setTargetAtTime(b.z/w,R,A)}let f;function u(v,S){let M=o?.state==="running"?o:f||=new AudioContext,A=M.createOscillator(),C=M.createGain(),b=M.currentTime;A.frequency.setValueAtTime(v,b),A.frequency.linearRampToValueAtTime(S,b+.07),C.gain.setValueAtTime(0,b),C.gain.linearRampToValueAtTime(.09,b+.008),C.gain.linearRampToValueAtTime(0,b+.08),A.connect(C).connect(M.destination),A.start(b),A.stop(b+.09)}let d=!1,m=!1,x="",g=null;async function p(){if(d||m)return;d=!0;let v;try{v=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:!0,noiseSuppression:!0,autoGainControl:!0}})}catch{return d=!1,t("The browser needs your OK to use the microphone")}let S=()=>v.getTracks().forEach(F=>F.stop());if(x=v.getAudioTracks()[0]?.label||"unnamed",!d)return S();e("One moment\u2026");let M=o||(f||=new AudioContext),A=M.createAnalyser(),C=M.createMediaStreamSource(v),b=new Float32Array(A.fftSize);await M.resume(),C.connect(A);let w=await Ay(()=>d?(A.getFloatTimeDomainData(b),b):[1]);if(C.disconnect(),!d||!w){S(),e(""),d=!1,w||t("No sound from the microphone. Is it muted?");return}let R=new MediaRecorder(v),L=[];R.ondataavailable=F=>L.push(F.data),R.onstop=async()=>{S(),u(660,440),e(""),m=!0;try{await y(new Blob(L,{type:R.mimeType}))}catch{t("I couldn\u2019t catch that. Try once more, or press T to type")}m=!1,e("")},R.onstart=()=>{u(620,930),e("Listening \xB7 let go of V when you\u2019re done")},R.start(),g=R,setTimeout(()=>g===R&&_(),28e3)}function _(){d=!1;let v=g;g=null,v?.state==="recording"&&setTimeout(()=>v.state==="recording"&&v.stop(),400)}async function y(v){let S=o||new AudioContext,M=await S.decodeAudioData(await v.arrayBuffer());o||S.close();let A=new OfflineAudioContext(1,Math.max(1,Math.ceil(M.duration*Ao)),Ao),C=A.createBufferSource();C.buffer=M,C.connect(A.destination),C.start();let b=(await A.startRendering()).getChannelData(0),w=mp(b);if(console.info("Microphone:",x,w.seconds.toFixed(1)+" s, loudness "+w.loud.toFixed(3)+", peak "+w.peak.toFixed(2)),!Sy(b))return t("I didn\u2019t hear anything. Hold V while you talk");e("\u2026");let R=await fetch("/trail/hear",{method:"POST",headers:{"Content-Type":"audio/wav"},body:by(Ty(b))});if(R.status===404)return t("This shore has no ears yet. Press T to type");if(!R.ok)throw Error();let{text:L}=await R.json();for(;L;){let F=L.length<=200?L:L.slice(0,L.lastIndexOf(" ",200)+1||200);n(F.trim()),L=L.slice(F.length),L&&await new Promise(W=>setTimeout(W,700))}}return{press:p,release:_,heard:l,listen:v=>o=v,draw(v){a=v;for(let S of r.values())h(S)}}}var Hp=0,Uu=1,Wp=2;var Nu=1,Xp=2,gi=3,zi=0,un=1,Re=2,Oi=0,Fr=1,hr=2,Fu=3,ku=4,qp=5,sr=100,Yp=101,Zp=102,$p=103,Jp=104,Kp=200,jp=201,Qp=202,t0=203,kc=204,Oc=205,e0=206,n0=207,i0=208,r0=209,s0=210,o0=211,a0=212,c0=213,l0=214,al=0,cl=1,ll=2,kr=3,hl=4,ul=5,fl=6,dl=7,Ou=0,h0=1,u0=2,Bi=0,f0=1,d0=2,p0=3,m0=4,g0=5,x0=6,y0=7;var Bu=300,Hr=301,Wr=302,pl=303,ml=304,la=306,Bs=1e3,ir=1001,Bc=1002,mn=1003,_0=1004;var ha=1005;var $e=1006,gl=1007;var ur=1008,ua=1008,Kn=1009,Vu=1010,Gu=1011,$s=1012,xl=1013,fr=1014,jn=1015,Js=1016,yl=1017,_l=1018,Ks=1020,Hu=35902,Wu=35899,Xu=1021,qu=1022,kn=1023,Vs=1026,js=1027,vl=1028,Ml=1029,Yu=1030,wl=1031;var bl=1033,fa=33776,da=33777,pa=33778,ma=33779,Sl=35840,Tl=35841,Al=35842,El=35843,Cl=36196,Rl=37492,Il=37496,Pl=37808,Dl=37809,Ll=37810,zl=37811,Ul=37812,Nl=37813,Fl=37814,kl=37815,Ol=37816,Bl=37817,Vl=37818,Gl=37819,Hl=37820,Wl=37821,Xl=36492,ql=36494,Yl=36495,Zl=36283,$l=36284,Jl=36285,Kl=36286;var Fo=2300,Vc=2301,Fc=2302,Au=2400,Eu=2401,Cu=2402;var v0=3200,M0=3201;var Zu=0,w0=1,Qn="",ln="srgb",Or="srgb-linear",ko="linear",pe="srgb";var Nr=7680;var Ru=519,b0=512,S0=513,T0=514,$u=515,A0=516,E0=517,C0=518,R0=519,Gc=35044,jl=35048;var Ju="300 es",$n=2e3,Oo=2001;var Ui=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let r=i[t];if(r!==void 0){let s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,t);t.target=null}}},tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var tu=Math.PI/180,Bo=180/Math.PI;function rr(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(tn[n&255]+tn[n>>8&255]+tn[n>>16&255]+tn[n>>24&255]+"-"+tn[t&255]+tn[t>>8&255]+"-"+tn[t>>16&15|64]+tn[t>>24&255]+"-"+tn[e&63|128]+tn[e>>8&255]+"-"+tn[e>>16&255]+tn[e>>24&255]+tn[i&255]+tn[i>>8&255]+tn[i>>16&255]+tn[i>>24&255]).toLowerCase()}function ee(n,t,e){return Math.max(t,Math.min(e,n))}function Ey(n,t){return(n%t+t)%t}function eu(n,t,e){return(1-e)*n+e*t}function fi(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function _e(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var kt=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6],this.y=r[1]*e+r[4]*i+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ee(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ee(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),r=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*i-o*r+t.x,this.y=s*r+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Sn=class{constructor(t=0,e=0,i=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=r}static slerpFlat(t,e,i,r,s,o,a){let l=i[r+0],c=i[r+1],h=i[r+2],f=i[r+3],u=s[o+0],d=s[o+1],m=s[o+2],x=s[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f;return}if(a===1){t[e+0]=u,t[e+1]=d,t[e+2]=m,t[e+3]=x;return}if(f!==x||l!==u||c!==d||h!==m){let g=1-a,p=l*u+c*d+h*m+f*x,_=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){let S=Math.sqrt(y),M=Math.atan2(S,p*_);g=Math.sin(g*M)/S,a=Math.sin(a*M)/S}let v=a*_;if(l=l*g+u*v,c=c*g+d*v,h=h*g+m*v,f=f*g+x*v,g===1-a){let S=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=S,c*=S,h*=S,f*=S}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,r,s,o){let a=i[r],l=i[r+1],c=i[r+2],h=i[r+3],f=s[o],u=s[o+1],d=s[o+2],m=s[o+3];return t[e]=a*m+h*f+l*d-c*u,t[e+1]=l*m+h*u+c*f-a*d,t[e+2]=c*m+h*d+a*u-l*f,t[e+3]=h*m-a*f-l*u-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,r){return this._x=t,this._y=e,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,r=t._y,s=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(r/2),f=a(s/2),u=l(i/2),d=l(r/2),m=l(s/2);switch(o){case"XYZ":this._x=u*h*f+c*d*m,this._y=c*d*f-u*h*m,this._z=c*h*m+u*d*f,this._w=c*h*f-u*d*m;break;case"YXZ":this._x=u*h*f+c*d*m,this._y=c*d*f-u*h*m,this._z=c*h*m-u*d*f,this._w=c*h*f+u*d*m;break;case"ZXY":this._x=u*h*f-c*d*m,this._y=c*d*f+u*h*m,this._z=c*h*m+u*d*f,this._w=c*h*f-u*d*m;break;case"ZYX":this._x=u*h*f-c*d*m,this._y=c*d*f+u*h*m,this._z=c*h*m-u*d*f,this._w=c*h*f+u*d*m;break;case"YZX":this._x=u*h*f+c*d*m,this._y=c*d*f+u*h*m,this._z=c*h*m-u*d*f,this._w=c*h*f-u*d*m;break;case"XZY":this._x=u*h*f-c*d*m,this._y=c*d*f-u*h*m,this._z=c*h*m+u*d*f,this._w=c*h*f+u*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,r=Math.sin(i);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],r=e[4],s=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=i+a+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(s-c)*d,this._z=(o-r)*d}else if(i>a&&i>f){let d=2*Math.sqrt(1+i-a-f);this._w=(h-l)/d,this._x=.25*d,this._y=(r+o)/d,this._z=(s+c)/d}else if(a>f){let d=2*Math.sqrt(1+a-i-f);this._w=(s-c)/d,this._x=(r+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-i-a);this._w=(o-r)/d,this._x=(s+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ee(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let r=Math.min(1,e/i);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,r=t._y,s=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+r*c-s*l,this._y=r*h+o*l+s*a-i*c,this._z=s*h+o*c+i*l-r*a,this._w=o*h-i*a-r*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,r=this._y,s=this._z,o=this._w,a=o*t._w+i*t._x+r*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*i+e*this._x,this._y=d*r+e*this._y,this._z=d*s+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),f=Math.sin((1-e)*h)/c,u=Math.sin(e*h)/c;return this._w=o*f+this._w*u,this._x=i*f+this._x*u,this._y=r*f+this._y*u,this._z=s*f+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(xp.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(xp.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6]*r,this.y=s[1]*e+s[4]*i+s[7]*r,this.z=s[2]*e+s[5]*i+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,r=this.z,s=t.elements,o=1/(s[3]*e+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*e+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*e+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,r=this.z,s=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*r-a*i),h=2*(a*e-s*r),f=2*(s*i-o*e);return this.x=e+l*c+o*f-a*h,this.y=i+l*h+a*c-s*f,this.z=r+l*f+s*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*i+s[8]*r,this.y=s[1]*e+s[5]*i+s[9]*r,this.z=s[2]*e+s[6]*i+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this.z=ee(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this.z=ee(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ee(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,r=t.y,s=t.z,o=e.x,a=e.y,l=e.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return nu.copy(this).projectOnVector(t),this.sub(nu)}reflect(t){return this.sub(nu.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ee(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,r=this.z-t.z;return e*e+i*i+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let r=Math.sin(e)*t;return this.x=r*Math.sin(i),this.y=Math.cos(e)*t,this.z=r*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},nu=new N,xp=new Sn,Wt=class n{constructor(t,e,i,r,s,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,r,s,o,a,l,c)}set(t,e,i,r,s,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=r,h[2]=a,h[3]=e,h[4]=s,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,r=e.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],f=i[7],u=i[2],d=i[5],m=i[8],x=r[0],g=r[3],p=r[6],_=r[1],y=r[4],v=r[7],S=r[2],M=r[5],A=r[8];return s[0]=o*x+a*_+l*S,s[3]=o*g+a*y+l*M,s[6]=o*p+a*v+l*A,s[1]=c*x+h*_+f*S,s[4]=c*g+h*y+f*M,s[7]=c*p+h*v+f*A,s[2]=u*x+d*_+m*S,s[5]=u*g+d*y+m*M,s[8]=u*p+d*v+m*A,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*s*h+i*a*l+r*s*c-r*o*l}invert(){let t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=h*o-a*c,u=a*l-h*s,d=c*s-o*l,m=e*f+i*u+r*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return t[0]=f*x,t[1]=(r*c-h*i)*x,t[2]=(a*i-r*o)*x,t[3]=u*x,t[4]=(h*e-r*l)*x,t[5]=(r*s-a*e)*x,t[6]=d*x,t[7]=(i*l-c*e)*x,t[8]=(o*e-i*s)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,r,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-r*c,r*l,-r*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(iu.makeScale(t,e)),this}rotate(t){return this.premultiply(iu.makeRotation(-t)),this}translate(t,e){return this.premultiply(iu.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let r=0;r<9;r++)if(e[r]!==i[r])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},iu=new Wt;function Ku(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Vo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function I0(){let n=Vo("canvas");return n.style.display="block",n}var yp={};function Gs(n){n in yp||(yp[n]=!0,console.warn(n))}function P0(n,t,e){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:i()}}setTimeout(s,e)})}var _p=new Wt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),vp=new Wt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Cy(){let n={enabled:!0,workingColorSpace:Or,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===pe&&(r.r=Li(r.r),r.g=Li(r.g),r.b=Li(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===pe&&(r.r=Os(r.r),r.g=Os(r.g),r.b=Os(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Qn?ko:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Gs("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Gs("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(r,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Or]:{primaries:t,whitePoint:i,transfer:ko,toXYZ:_p,fromXYZ:vp,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ln},outputColorSpaceConfig:{drawingBufferColorSpace:ln}},[ln]:{primaries:t,whitePoint:i,transfer:pe,toXYZ:_p,fromXYZ:vp,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ln}}}),n}var re=Cy();function Li(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Os(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var ws,Hc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{ws===void 0&&(ws=Vo("canvas")),ws.width=t.width,ws.height=t.height;let r=ws.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),i=ws}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Vo("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let r=i.getImageData(0,0,t.width,t.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Li(s[o]/255)*255;return i.putImageData(r,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Li(e[i]/255)*255):e[i]=Li(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Ry=0,Hs=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ry++}),this.uuid=rr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(ru(r[o].image)):s.push(ru(r[o]))}else s=ru(r);i.url=s}return e||(t.images[this.uuid]=i),i}};function ru(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Hc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Iy=0,su=new N,hn=class n extends Ui{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=ir,r=ir,s=$e,o=ur,a=kn,l=Kn,c=n.DEFAULT_ANISOTROPY,h=Qn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Iy++}),this.uuid=rr(),this.name="",this.source=new Hs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new kt(0,0),this.repeat=new kt(1,1),this.center=new kt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Wt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(su).x}get height(){return this.source.getSize(su).y}get depth(){return this.source.getSize(su).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Bu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Bs:t.x=t.x-Math.floor(t.x);break;case ir:t.x=t.x<0?0:1;break;case Bc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Bs:t.y=t.y-Math.floor(t.y);break;case ir:t.y=t.y<0?0:1;break;case Bc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};hn.DEFAULT_IMAGE=null;hn.DEFAULT_MAPPING=Bu;hn.DEFAULT_ANISOTROPY=1;var oe=class n{constructor(t=0,e=0,i=0,r=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,r){return this.x=t,this.y=e,this.z=i,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,r=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*e+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*e+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*e+o[7]*i+o[11]*r+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,r,s,l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],m=l[9],x=l[2],g=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+x)<.1&&Math.abs(m+g)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(c+1)/2,v=(d+1)/2,S=(p+1)/2,M=(h+u)/4,A=(f+x)/4,C=(m+g)/4;return y>v&&y>S?y<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(y),r=M/i,s=A/i):v>S?v<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(v),i=M/r,s=C/r):S<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(S),i=A/s,r=C/s),this.set(i,r,s,e),this}let _=Math.sqrt((g-m)*(g-m)+(f-x)*(f-x)+(u-h)*(u-h));return Math.abs(_)<.001&&(_=1),this.x=(g-m)/_,this.y=(f-x)/_,this.z=(u-h)/_,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this.z=ee(this.z,t.z,e.z),this.w=ee(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this.z=ee(this.z,t,e),this.w=ee(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ee(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Wc=class extends Ui{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:$e,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new oe(0,0,t,e),this.scissorTest=!1,this.viewport=new oe(0,0,t,e);let r={width:t,height:e,depth:i.depth},s=new hn(r);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){let e={minFilter:$e,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=t,this.textures[r].image.height=e,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let r=Object.assign({},t.textures[e].image);this.textures[e].source=new Hs(r)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Un=class extends Wc{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Go=class extends hn{constructor(t=null,e=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:r},this.magFilter=mn,this.minFilter=mn,this.wrapR=ir,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Xc=class extends hn{constructor(t=null,e=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:r},this.magFilter=mn,this.minFilter=mn,this.wrapR=ir,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var di=class{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(qn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(qn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=qn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let s=i.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,qn):qn.fromBufferAttribute(s,o),qn.applyMatrix4(t.matrixWorld),this.expandByPoint(qn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),dc.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),dc.copy(i.boundingBox)),dc.applyMatrix4(t.matrixWorld),this.union(dc)}let r=t.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,qn),qn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Eo),pc.subVectors(this.max,Eo),bs.subVectors(t.a,Eo),Ss.subVectors(t.b,Eo),Ts.subVectors(t.c,Eo),Ki.subVectors(Ss,bs),ji.subVectors(Ts,Ss),Dr.subVectors(bs,Ts);let e=[0,-Ki.z,Ki.y,0,-ji.z,ji.y,0,-Dr.z,Dr.y,Ki.z,0,-Ki.x,ji.z,0,-ji.x,Dr.z,0,-Dr.x,-Ki.y,Ki.x,0,-ji.y,ji.x,0,-Dr.y,Dr.x,0];return!ou(e,bs,Ss,Ts,pc)||(e=[1,0,0,0,1,0,0,0,1],!ou(e,bs,Ss,Ts,pc))?!1:(mc.crossVectors(Ki,ji),e=[mc.x,mc.y,mc.z],ou(e,bs,Ss,Ts,pc))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,qn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(qn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ei[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ei[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ei[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ei[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ei[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ei[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ei[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ei[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ei),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ei=[new N,new N,new N,new N,new N,new N,new N,new N],qn=new N,dc=new di,bs=new N,Ss=new N,Ts=new N,Ki=new N,ji=new N,Dr=new N,Eo=new N,pc=new N,mc=new N,Lr=new N;function ou(n,t,e,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){Lr.fromArray(n,s);let a=r.x*Math.abs(Lr.x)+r.y*Math.abs(Lr.y)+r.z*Math.abs(Lr.z),l=t.dot(Lr),c=e.dot(Lr),h=i.dot(Lr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Py=new di,Co=new N,au=new N,Ni=class{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Py.setFromPoints(t).getCenter(i);let r=0;for(let s=0,o=t.length;s<o;s++)r=Math.max(r,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Co.subVectors(t,this.center);let e=Co.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),r=(i-this.radius)*.5;this.center.addScaledVector(Co,r/i),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(au.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Co.copy(t.center).add(au)),this.expandByPoint(Co.copy(t.center).sub(au))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Ci=new N,cu=new N,gc=new N,Qi=new N,lu=new N,xc=new N,hu=new N,Ho=class{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ci)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ci.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ci.copy(this.origin).addScaledVector(this.direction,e),Ci.distanceToSquared(t))}distanceSqToSegment(t,e,i,r){cu.copy(t).add(e).multiplyScalar(.5),gc.copy(e).sub(t).normalize(),Qi.copy(this.origin).sub(cu);let s=t.distanceTo(e)*.5,o=-this.direction.dot(gc),a=Qi.dot(this.direction),l=-Qi.dot(gc),c=Qi.lengthSq(),h=Math.abs(1-o*o),f,u,d,m;if(h>0)if(f=o*l-a,u=o*a-l,m=s*h,f>=0)if(u>=-m)if(u<=m){let x=1/h;f*=x,u*=x,d=f*(f+o*u+2*a)+u*(o*f+u+2*l)+c}else u=s,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u=-s,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u<=-m?(f=Math.max(0,-(-o*s+a)),u=f>0?-s:Math.min(Math.max(-s,-l),s),d=-f*f+u*(u+2*l)+c):u<=m?(f=0,u=Math.min(Math.max(-s,-l),s),d=u*(u+2*l)+c):(f=Math.max(0,-(o*s+a)),u=f>0?s:Math.min(Math.max(-s,-l),s),d=-f*f+u*(u+2*l)+c);else u=o>0?-s:s,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(cu).addScaledVector(gc,u),d}intersectSphere(t,e){Ci.subVectors(t.center,this.origin);let i=Ci.dot(this.direction),r=Ci.dot(Ci)-i*i,s=t.radius*t.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,r,s,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,r=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,r=(t.min.x-u.x)*c),h>=0?(s=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(s=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),f>=0?(a=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(a=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,e)}intersectsBox(t){return this.intersectBox(t,Ci)!==null}intersectTriangle(t,e,i,r,s){lu.subVectors(e,t),xc.subVectors(i,t),hu.crossVectors(lu,xc);let o=this.direction.dot(hu),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Qi.subVectors(this.origin,t);let l=a*this.direction.dot(xc.crossVectors(Qi,xc));if(l<0)return null;let c=a*this.direction.dot(lu.cross(Qi));if(c<0||l+c>o)return null;let h=-a*Qi.dot(hu);return h<0?null:this.at(h/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Me=class n{constructor(t,e,i,r,s,o,a,l,c,h,f,u,d,m,x,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,r,s,o,a,l,c,h,f,u,d,m,x,g)}set(t,e,i,r,s,o,a,l,c,h,f,u,d,m,x,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=r,p[1]=s,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=f,p[14]=u,p[3]=d,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,r=1/As.setFromMatrixColumn(t,0).length(),s=1/As.setFromMatrixColumn(t,1).length(),o=1/As.setFromMatrixColumn(t,2).length();return e[0]=i[0]*r,e[1]=i[1]*r,e[2]=i[2]*r,e[3]=0,e[4]=i[4]*s,e[5]=i[5]*s,e[6]=i[6]*s,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,r=t.y,s=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),f=Math.sin(s);if(t.order==="XYZ"){let u=o*h,d=o*f,m=a*h,x=a*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=d+m*c,e[5]=u-x*c,e[9]=-a*l,e[2]=x-u*c,e[6]=m+d*c,e[10]=o*l}else if(t.order==="YXZ"){let u=l*h,d=l*f,m=c*h,x=c*f;e[0]=u+x*a,e[4]=m*a-d,e[8]=o*c,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=d*a-m,e[6]=x+u*a,e[10]=o*l}else if(t.order==="ZXY"){let u=l*h,d=l*f,m=c*h,x=c*f;e[0]=u-x*a,e[4]=-o*f,e[8]=m+d*a,e[1]=d+m*a,e[5]=o*h,e[9]=x-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let u=o*h,d=o*f,m=a*h,x=a*f;e[0]=l*h,e[4]=m*c-d,e[8]=u*c+x,e[1]=l*f,e[5]=x*c+u,e[9]=d*c-m,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let u=o*l,d=o*c,m=a*l,x=a*c;e[0]=l*h,e[4]=x-u*f,e[8]=m*f+d,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*f+m,e[10]=u-x*f}else if(t.order==="XZY"){let u=o*l,d=o*c,m=a*l,x=a*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+x,e[5]=o*h,e[9]=d*f-m,e[2]=m*f-d,e[6]=a*h,e[10]=x*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Dy,t,Ly)}lookAt(t,e,i){let r=this.elements;return wn.subVectors(t,e),wn.lengthSq()===0&&(wn.z=1),wn.normalize(),tr.crossVectors(i,wn),tr.lengthSq()===0&&(Math.abs(i.z)===1?wn.x+=1e-4:wn.z+=1e-4,wn.normalize(),tr.crossVectors(i,wn)),tr.normalize(),yc.crossVectors(wn,tr),r[0]=tr.x,r[4]=yc.x,r[8]=wn.x,r[1]=tr.y,r[5]=yc.y,r[9]=wn.y,r[2]=tr.z,r[6]=yc.z,r[10]=wn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,r=e.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],f=i[5],u=i[9],d=i[13],m=i[2],x=i[6],g=i[10],p=i[14],_=i[3],y=i[7],v=i[11],S=i[15],M=r[0],A=r[4],C=r[8],b=r[12],w=r[1],R=r[5],L=r[9],F=r[13],W=r[2],D=r[6],O=r[10],G=r[14],P=r[3],X=r[7],$=r[11],et=r[15];return s[0]=o*M+a*w+l*W+c*P,s[4]=o*A+a*R+l*D+c*X,s[8]=o*C+a*L+l*O+c*$,s[12]=o*b+a*F+l*G+c*et,s[1]=h*M+f*w+u*W+d*P,s[5]=h*A+f*R+u*D+d*X,s[9]=h*C+f*L+u*O+d*$,s[13]=h*b+f*F+u*G+d*et,s[2]=m*M+x*w+g*W+p*P,s[6]=m*A+x*R+g*D+p*X,s[10]=m*C+x*L+g*O+p*$,s[14]=m*b+x*F+g*G+p*et,s[3]=_*M+y*w+v*W+S*P,s[7]=_*A+y*R+v*D+S*X,s[11]=_*C+y*L+v*O+S*$,s[15]=_*b+y*F+v*G+S*et,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],r=t[8],s=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],d=t[14],m=t[3],x=t[7],g=t[11],p=t[15];return m*(+s*l*f-r*c*f-s*a*u+i*c*u+r*a*d-i*l*d)+x*(+e*l*d-e*c*u+s*o*u-r*o*d+r*c*h-s*l*h)+g*(+e*c*f-e*a*d-s*o*f+i*o*d+s*a*h-i*c*h)+p*(-r*a*h-e*l*f+e*a*u+r*o*f-i*o*u+i*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],d=t[11],m=t[12],x=t[13],g=t[14],p=t[15],_=f*g*c-x*u*c+x*l*d-a*g*d-f*l*p+a*u*p,y=m*u*c-h*g*c-m*l*d+o*g*d+h*l*p-o*u*p,v=h*x*c-m*f*c+m*a*d-o*x*d-h*a*p+o*f*p,S=m*f*l-h*x*l-m*a*u+o*x*u+h*a*g-o*f*g,M=e*_+i*y+r*v+s*S;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/M;return t[0]=_*A,t[1]=(x*u*s-f*g*s-x*r*d+i*g*d+f*r*p-i*u*p)*A,t[2]=(a*g*s-x*l*s+x*r*c-i*g*c-a*r*p+i*l*p)*A,t[3]=(f*l*s-a*u*s-f*r*c+i*u*c+a*r*d-i*l*d)*A,t[4]=y*A,t[5]=(h*g*s-m*u*s+m*r*d-e*g*d-h*r*p+e*u*p)*A,t[6]=(m*l*s-o*g*s-m*r*c+e*g*c+o*r*p-e*l*p)*A,t[7]=(o*u*s-h*l*s+h*r*c-e*u*c-o*r*d+e*l*d)*A,t[8]=v*A,t[9]=(m*f*s-h*x*s-m*i*d+e*x*d+h*i*p-e*f*p)*A,t[10]=(o*x*s-m*a*s+m*i*c-e*x*c-o*i*p+e*a*p)*A,t[11]=(h*a*s-o*f*s-h*i*c+e*f*c+o*i*d-e*a*d)*A,t[12]=S*A,t[13]=(h*x*r-m*f*r+m*i*u-e*x*u-h*i*g+e*f*g)*A,t[14]=(m*a*r-o*x*r-m*i*l+e*x*l+o*i*g-e*a*g)*A,t[15]=(o*f*r-h*a*r+h*i*l-e*f*l-o*i*u+e*a*u)*A,this}scale(t){let e=this.elements,i=t.x,r=t.y,s=t.z;return e[0]*=i,e[4]*=r,e[8]*=s,e[1]*=i,e[5]*=r,e[9]*=s,e[2]*=i,e[6]*=r,e[10]*=s,e[3]*=i,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,r))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),r=Math.sin(e),s=1-i,o=t.x,a=t.y,l=t.z,c=s*o,h=s*a;return this.set(c*o+i,c*a-r*l,c*l+r*a,0,c*a+r*l,h*a+i,h*l-r*o,0,c*l-r*a,h*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,r,s,o){return this.set(1,i,s,0,t,1,o,0,e,r,1,0,0,0,0,1),this}compose(t,e,i){let r=this.elements,s=e._x,o=e._y,a=e._z,l=e._w,c=s+s,h=o+o,f=a+a,u=s*c,d=s*h,m=s*f,x=o*h,g=o*f,p=a*f,_=l*c,y=l*h,v=l*f,S=i.x,M=i.y,A=i.z;return r[0]=(1-(x+p))*S,r[1]=(d+v)*S,r[2]=(m-y)*S,r[3]=0,r[4]=(d-v)*M,r[5]=(1-(u+p))*M,r[6]=(g+_)*M,r[7]=0,r[8]=(m+y)*A,r[9]=(g-_)*A,r[10]=(1-(u+x))*A,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,i){let r=this.elements,s=As.set(r[0],r[1],r[2]).length(),o=As.set(r[4],r[5],r[6]).length(),a=As.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),t.x=r[12],t.y=r[13],t.z=r[14],Yn.copy(this);let c=1/s,h=1/o,f=1/a;return Yn.elements[0]*=c,Yn.elements[1]*=c,Yn.elements[2]*=c,Yn.elements[4]*=h,Yn.elements[5]*=h,Yn.elements[6]*=h,Yn.elements[8]*=f,Yn.elements[9]*=f,Yn.elements[10]*=f,e.setFromRotationMatrix(Yn),i.x=s,i.y=o,i.z=a,this}makePerspective(t,e,i,r,s,o,a=$n,l=!1){let c=this.elements,h=2*s/(e-t),f=2*s/(i-r),u=(e+t)/(e-t),d=(i+r)/(i-r),m,x;if(l)m=s/(o-s),x=o*s/(o-s);else if(a===$n)m=-(o+s)/(o-s),x=-2*o*s/(o-s);else if(a===Oo)m=-o/(o-s),x=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,r,s,o,a=$n,l=!1){let c=this.elements,h=2/(e-t),f=2/(i-r),u=-(e+t)/(e-t),d=-(i+r)/(i-r),m,x;if(l)m=1/(o-s),x=o/(o-s);else if(a===$n)m=-2/(o-s),x=-(o+s)/(o-s);else if(a===Oo)m=-1/(o-s),x=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let r=0;r<16;r++)if(e[r]!==i[r])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},As=new N,Yn=new Me,Dy=new N(0,0,0),Ly=new N(1,1,1),tr=new N,yc=new N,wn=new N,Mp=new Me,wp=new Sn,Jn=class n{constructor(t=0,e=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,r=this._order){return this._x=t,this._y=e,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let r=t.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],h=r[9],f=r[2],u=r[6],d=r[10];switch(e){case"XYZ":this._y=Math.asin(ee(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ee(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(ee(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-ee(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ee(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-ee(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Mp.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Mp,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return wp.setFromEuler(this),this.setFromQuaternion(wp,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Jn.DEFAULT_ORDER="XYZ";var Wo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},zy=0,bp=new N,Es=new Sn,Ri=new Me,_c=new N,Ro=new N,Uy=new N,Ny=new Sn,Sp=new N(1,0,0),Tp=new N(0,1,0),Ap=new N(0,0,1),Ep={type:"added"},Fy={type:"removed"},Cs={type:"childadded",child:null},uu={type:"childremoved",child:null},ae=class n extends Ui{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:zy++}),this.uuid=rr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new N,e=new Jn,i=new Sn,r=new N(1,1,1);function s(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Me},normalMatrix:{value:new Wt}}),this.matrix=new Me,this.matrixWorld=new Me,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Wo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Es.setFromAxisAngle(t,e),this.quaternion.multiply(Es),this}rotateOnWorldAxis(t,e){return Es.setFromAxisAngle(t,e),this.quaternion.premultiply(Es),this}rotateX(t){return this.rotateOnAxis(Sp,t)}rotateY(t){return this.rotateOnAxis(Tp,t)}rotateZ(t){return this.rotateOnAxis(Ap,t)}translateOnAxis(t,e){return bp.copy(t).applyQuaternion(this.quaternion),this.position.add(bp.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Sp,t)}translateY(t){return this.translateOnAxis(Tp,t)}translateZ(t){return this.translateOnAxis(Ap,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ri.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?_c.copy(t):_c.set(t,e,i);let r=this.parent;this.updateWorldMatrix(!0,!1),Ro.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ri.lookAt(Ro,_c,this.up):Ri.lookAt(_c,Ro,this.up),this.quaternion.setFromRotationMatrix(Ri),r&&(Ri.extractRotation(r.matrixWorld),Es.setFromRotationMatrix(Ri),this.quaternion.premultiply(Es.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ep),Cs.child=t,this.dispatchEvent(Cs),Cs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Fy),uu.child=t,this.dispatchEvent(uu),uu.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ri.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ri.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ri),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ep),Cs.child=t,this.dispatchEvent(Cs),Cs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,r=this.children.length;i<r;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ro,t,Uy),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ro,Ny,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(t),r.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];s(t.shapes,f)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(t.materials,this.material[l]));r.material=a}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];r.animations.push(s(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),f=o(t.shapes),u=o(t.skeletons),d=o(t.animations),m=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),u.length>0&&(i.skeletons=u),d.length>0&&(i.animations=d),m.length>0&&(i.nodes=m)}return i.object=r,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let r=t.children[i];this.add(r.clone())}return this}};ae.DEFAULT_UP=new N(0,1,0);ae.DEFAULT_MATRIX_AUTO_UPDATE=!0;ae.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Zn=new N,Ii=new N,fu=new N,Pi=new N,Rs=new N,Is=new N,Cp=new N,du=new N,pu=new N,mu=new N,gu=new oe,xu=new oe,yu=new oe,Di=class n{constructor(t=new N,e=new N,i=new N){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,r){r.subVectors(i,e),Zn.subVectors(t,e),r.cross(Zn);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,i,r,s){Zn.subVectors(r,e),Ii.subVectors(i,e),fu.subVectors(t,e);let o=Zn.dot(Zn),a=Zn.dot(Ii),l=Zn.dot(fu),c=Ii.dot(Ii),h=Ii.dot(fu),f=o*c-a*a;if(f===0)return s.set(0,0,0),null;let u=1/f,d=(c*l-a*h)*u,m=(o*h-a*l)*u;return s.set(1-d-m,m,d)}static containsPoint(t,e,i,r){return this.getBarycoord(t,e,i,r,Pi)===null?!1:Pi.x>=0&&Pi.y>=0&&Pi.x+Pi.y<=1}static getInterpolation(t,e,i,r,s,o,a,l){return this.getBarycoord(t,e,i,r,Pi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Pi.x),l.addScaledVector(o,Pi.y),l.addScaledVector(a,Pi.z),l)}static getInterpolatedAttribute(t,e,i,r,s,o){return gu.setScalar(0),xu.setScalar(0),yu.setScalar(0),gu.fromBufferAttribute(t,e),xu.fromBufferAttribute(t,i),yu.fromBufferAttribute(t,r),o.setScalar(0),o.addScaledVector(gu,s.x),o.addScaledVector(xu,s.y),o.addScaledVector(yu,s.z),o}static isFrontFacing(t,e,i,r){return Zn.subVectors(i,e),Ii.subVectors(t,e),Zn.cross(Ii).dot(r)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,r){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,i,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Zn.subVectors(this.c,this.b),Ii.subVectors(this.a,this.b),Zn.cross(Ii).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,r,s){return n.getInterpolation(t,this.a,this.b,this.c,e,i,r,s)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,r=this.b,s=this.c,o,a;Rs.subVectors(r,i),Is.subVectors(s,i),du.subVectors(t,i);let l=Rs.dot(du),c=Is.dot(du);if(l<=0&&c<=0)return e.copy(i);pu.subVectors(t,r);let h=Rs.dot(pu),f=Is.dot(pu);if(h>=0&&f<=h)return e.copy(r);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(i).addScaledVector(Rs,o);mu.subVectors(t,s);let d=Rs.dot(mu),m=Is.dot(mu);if(m>=0&&d<=m)return e.copy(s);let x=d*c-l*m;if(x<=0&&c>=0&&m<=0)return a=c/(c-m),e.copy(i).addScaledVector(Is,a);let g=h*m-d*f;if(g<=0&&f-h>=0&&d-m>=0)return Cp.subVectors(s,r),a=(f-h)/(f-h+(d-m)),e.copy(r).addScaledVector(Cp,a);let p=1/(g+x+u);return o=x*p,a=u*p,e.copy(i).addScaledVector(Rs,o).addScaledVector(Is,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},D0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},er={h:0,s:0,l:0},vc={h:0,s:0,l:0};function _u(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var bt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ln){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,re.colorSpaceToWorking(this,e),this}setRGB(t,e,i,r=re.workingColorSpace){return this.r=t,this.g=e,this.b=i,re.colorSpaceToWorking(this,r),this}setHSL(t,e,i,r=re.workingColorSpace){if(t=Ey(t,1),e=ee(e,0,1),i=ee(i,0,1),e===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+e):i+e-i*e,o=2*i-s;this.r=_u(o,s,t+1/3),this.g=_u(o,s,t),this.b=_u(o,s,t-1/3)}return re.colorSpaceToWorking(this,r),this}setStyle(t,e=ln){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ln){let i=D0[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Li(t.r),this.g=Li(t.g),this.b=Li(t.b),this}copyLinearToSRGB(t){return this.r=Os(t.r),this.g=Os(t.g),this.b=Os(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ln){return re.workingToColorSpace(en.copy(this),t),Math.round(ee(en.r*255,0,255))*65536+Math.round(ee(en.g*255,0,255))*256+Math.round(ee(en.b*255,0,255))}getHexString(t=ln){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=re.workingColorSpace){re.workingToColorSpace(en.copy(this),e);let i=en.r,r=en.g,s=en.b,o=Math.max(i,r,s),a=Math.min(i,r,s),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case i:l=(r-s)/f+(r<s?6:0);break;case r:l=(s-i)/f+2;break;case s:l=(i-r)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=re.workingColorSpace){return re.workingToColorSpace(en.copy(this),e),t.r=en.r,t.g=en.g,t.b=en.b,t}getStyle(t=ln){re.workingToColorSpace(en.copy(this),t);let e=en.r,i=en.g,r=en.b;return t!==ln?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(t,e,i){return this.getHSL(er),this.setHSL(er.h+t,er.s+e,er.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(er),t.getHSL(vc);let i=eu(er.h,vc.h,e),r=eu(er.s,vc.s,e),s=eu(er.l,vc.l,e);return this.setHSL(i,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*i+s[6]*r,this.g=s[1]*e+s[4]*i+s[7]*r,this.b=s[2]*e+s[5]*i+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},en=new bt;bt.NAMES=D0;var ky=0,pi=class extends Ui{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ky++}),this.uuid=rr(),this.name="",this.type="Material",this.blending=Fr,this.side=zi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=kc,this.blendDst=Oc,this.blendEquation=sr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new bt(0,0,0),this.blendAlpha=0,this.depthFunc=kr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ru,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Nr,this.stencilZFail=Nr,this.stencilZPass=Nr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Fr&&(i.blending=this.blending),this.side!==zi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==kc&&(i.blendSrc=this.blendSrc),this.blendDst!==Oc&&(i.blendDst=this.blendDst),this.blendEquation!==sr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==kr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ru&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Nr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Nr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Nr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(e){let s=r(t.textures),o=r(t.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let r=e.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=e[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},De=class extends pi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Jn,this.combine=Ou,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ne=new N,Mc=new kt,Oy=0,me=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Oy++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Gc,this.updateRanges=[],this.gpuType=jn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[i+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Mc.fromBufferAttribute(this,e),Mc.applyMatrix3(t),this.setXY(e,Mc.x,Mc.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ne.fromBufferAttribute(this,e),Ne.applyMatrix3(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ne.fromBufferAttribute(this,e),Ne.applyMatrix4(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ne.fromBufferAttribute(this,e),Ne.applyNormalMatrix(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ne.fromBufferAttribute(this,e),Ne.transformDirection(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=fi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=_e(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=fi(e,this.array)),e}setX(t,e){return this.normalized&&(e=_e(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=fi(e,this.array)),e}setY(t,e){return this.normalized&&(e=_e(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=fi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=_e(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=fi(e,this.array)),e}setW(t,e){return this.normalized&&(e=_e(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=_e(e,this.array),i=_e(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,r){return t*=this.itemSize,this.normalized&&(e=_e(e,this.array),i=_e(i,this.array),r=_e(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this}setXYZW(t,e,i,r,s){return t*=this.itemSize,this.normalized&&(e=_e(e,this.array),i=_e(i,this.array),r=_e(r,this.array),s=_e(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Gc&&(t.usage=this.usage),t}};var Xo=class extends me{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var qo=class extends me{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Vt=class extends me{constructor(t,e,i){super(new Float32Array(t),e,i)}},By=0,zn=new Me,vu=new ae,Ps=new N,bn=new di,Io=new di,We=new N,ce=class n extends Ui{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:By++}),this.uuid=rr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ku(t)?qo:Xo)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new Wt().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return zn.makeRotationFromQuaternion(t),this.applyMatrix4(zn),this}rotateX(t){return zn.makeRotationX(t),this.applyMatrix4(zn),this}rotateY(t){return zn.makeRotationY(t),this.applyMatrix4(zn),this}rotateZ(t){return zn.makeRotationZ(t),this.applyMatrix4(zn),this}translate(t,e,i){return zn.makeTranslation(t,e,i),this.applyMatrix4(zn),this}scale(t,e,i){return zn.makeScale(t,e,i),this.applyMatrix4(zn),this}lookAt(t){return vu.lookAt(t),vu.updateMatrix(),this.applyMatrix4(vu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ps).negate(),this.translate(Ps.x,Ps.y,Ps.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let r=0,s=t.length;r<s;r++){let o=t[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Vt(i,3))}else{let i=Math.min(t.length,e.count);for(let r=0;r<i;r++){let s=t[r];e.setXYZ(r,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new di);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,r=e.length;i<r;i++){let s=e[i];bn.setFromBufferAttribute(s),this.morphTargetsRelative?(We.addVectors(this.boundingBox.min,bn.min),this.boundingBox.expandByPoint(We),We.addVectors(this.boundingBox.max,bn.max),this.boundingBox.expandByPoint(We)):(this.boundingBox.expandByPoint(bn.min),this.boundingBox.expandByPoint(bn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ni);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){let i=this.boundingSphere.center;if(bn.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){let a=e[s];Io.setFromBufferAttribute(a),this.morphTargetsRelative?(We.addVectors(bn.min,Io.min),bn.expandByPoint(We),We.addVectors(bn.max,Io.max),bn.expandByPoint(We)):(bn.expandByPoint(Io.min),bn.expandByPoint(Io.max))}bn.getCenter(i);let r=0;for(let s=0,o=t.count;s<o;s++)We.fromBufferAttribute(t,s),r=Math.max(r,i.distanceToSquared(We));if(e)for(let s=0,o=e.length;s<o;s++){let a=e[s],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)We.fromBufferAttribute(a,c),l&&(Ps.fromBufferAttribute(t,c),We.add(Ps)),r=Math.max(r,i.distanceToSquared(We))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,r=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new me(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let C=0;C<i.count;C++)a[C]=new N,l[C]=new N;let c=new N,h=new N,f=new N,u=new kt,d=new kt,m=new kt,x=new N,g=new N;function p(C,b,w){c.fromBufferAttribute(i,C),h.fromBufferAttribute(i,b),f.fromBufferAttribute(i,w),u.fromBufferAttribute(s,C),d.fromBufferAttribute(s,b),m.fromBufferAttribute(s,w),h.sub(c),f.sub(c),d.sub(u),m.sub(u);let R=1/(d.x*m.y-m.x*d.y);isFinite(R)&&(x.copy(h).multiplyScalar(m.y).addScaledVector(f,-d.y).multiplyScalar(R),g.copy(f).multiplyScalar(d.x).addScaledVector(h,-m.x).multiplyScalar(R),a[C].add(x),a[b].add(x),a[w].add(x),l[C].add(g),l[b].add(g),l[w].add(g))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let C=0,b=_.length;C<b;++C){let w=_[C],R=w.start,L=w.count;for(let F=R,W=R+L;F<W;F+=3)p(t.getX(F+0),t.getX(F+1),t.getX(F+2))}let y=new N,v=new N,S=new N,M=new N;function A(C){S.fromBufferAttribute(r,C),M.copy(S);let b=a[C];y.copy(b),y.sub(S.multiplyScalar(S.dot(b))).normalize(),v.crossVectors(M,b);let R=v.dot(l[C])<0?-1:1;o.setXYZW(C,y.x,y.y,y.z,R)}for(let C=0,b=_.length;C<b;++C){let w=_[C],R=w.start,L=w.count;for(let F=R,W=R+L;F<W;F+=3)A(t.getX(F+0)),A(t.getX(F+1)),A(t.getX(F+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new me(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,d=i.count;u<d;u++)i.setXYZ(u,0,0,0);let r=new N,s=new N,o=new N,a=new N,l=new N,c=new N,h=new N,f=new N;if(t)for(let u=0,d=t.count;u<d;u+=3){let m=t.getX(u+0),x=t.getX(u+1),g=t.getX(u+2);r.fromBufferAttribute(e,m),s.fromBufferAttribute(e,x),o.fromBufferAttribute(e,g),h.subVectors(o,s),f.subVectors(r,s),h.cross(f),a.fromBufferAttribute(i,m),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,g),a.add(h),l.add(h),c.add(h),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,d=e.count;u<d;u+=3)r.fromBufferAttribute(e,u+0),s.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,s),f.subVectors(r,s),h.cross(f),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)We.fromBufferAttribute(t,e),We.normalize(),t.setXYZ(e,We.x,We.y,We.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,f=a.normalized,u=new c.constructor(l.length*h),d=0,m=0;for(let x=0,g=l.length;x<g;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*h;for(let p=0;p<h;p++)u[m++]=c[d++]}return new me(u,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,r=this.attributes;for(let a in r){let l=r[a],c=t(l,i);e.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=t(u,i);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(t.data))}h.length>0&&(r[l]=h,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let r=t.attributes;for(let c in r){let h=r[c];this.setAttribute(c,h.clone(e))}let s=t.morphAttributes;for(let c in s){let h=[],f=s[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Rp=new Me,zr=new Ho,wc=new Ni,Ip=new N,bc=new N,Sc=new N,Tc=new N,Mu=new N,Ac=new N,Pp=new N,Ec=new N,St=class extends ae{constructor(t=new ce,e=new De){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let r=e[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(r,t);let a=this.morphTargetInfluences;if(s&&a){Ac.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=a[l],f=s[l];h!==0&&(Mu.fromBufferAttribute(f,t),o?Ac.addScaledVector(Mu,h):Ac.addScaledVector(Mu.sub(e),h))}e.add(Ac)}return e}raycast(t,e){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),wc.copy(i.boundingSphere),wc.applyMatrix4(s),zr.copy(t.ray).recast(t.near),!(wc.containsPoint(zr.origin)===!1&&(zr.intersectSphere(wc,Ip)===null||zr.origin.distanceToSquared(Ip)>(t.far-t.near)**2))&&(Rp.copy(s).invert(),zr.copy(t.ray).applyMatrix4(Rp),!(i.boundingBox!==null&&zr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,zr)))}_computeIntersections(t,e,i){let r,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,f=s.attributes.normal,u=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=u.length;m<x;m++){let g=u[m],p=o[g.materialIndex],_=Math.max(g.start,d.start),y=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let v=_,S=y;v<S;v+=3){let M=a.getX(v),A=a.getX(v+1),C=a.getX(v+2);r=Cc(this,p,t,i,c,h,f,M,A,C),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=g.materialIndex,e.push(r))}}else{let m=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){let _=a.getX(g),y=a.getX(g+1),v=a.getX(g+2);r=Cc(this,o,t,i,c,h,f,_,y,v),r&&(r.faceIndex=Math.floor(g/3),e.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,x=u.length;m<x;m++){let g=u[m],p=o[g.materialIndex],_=Math.max(g.start,d.start),y=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let v=_,S=y;v<S;v+=3){let M=v,A=v+1,C=v+2;r=Cc(this,p,t,i,c,h,f,M,A,C),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=g.materialIndex,e.push(r))}}else{let m=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){let _=g,y=g+1,v=g+2;r=Cc(this,o,t,i,c,h,f,_,y,v),r&&(r.faceIndex=Math.floor(g/3),e.push(r))}}}};function Vy(n,t,e,i,r,s,o,a){let l;if(t.side===un?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,t.side===zi,a),l===null)return null;Ec.copy(a),Ec.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Ec);return c<e.near||c>e.far?null:{distance:c,point:Ec.clone(),object:n}}function Cc(n,t,e,i,r,s,o,a,l,c){n.getVertexPosition(a,bc),n.getVertexPosition(l,Sc),n.getVertexPosition(c,Tc);let h=Vy(n,t,e,i,bc,Sc,Tc,Pp);if(h){let f=new N;Di.getBarycoord(Pp,bc,Sc,Tc,f),r&&(h.uv=Di.getInterpolatedAttribute(r,a,l,c,f,new kt)),s&&(h.uv1=Di.getInterpolatedAttribute(s,a,l,c,f,new kt)),o&&(h.normal=Di.getInterpolatedAttribute(o,a,l,c,f,new N),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new N,materialIndex:0};Di.getNormal(bc,Sc,Tc,u.normal),h.face=u,h.barycoord=f}return h}var Je=class n extends ce{constructor(t=1,e=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],h=[],f=[],u=0,d=0;m("z","y","x",-1,-1,i,e,t,o,s,0),m("z","y","x",1,-1,i,e,-t,o,s,1),m("x","z","y",1,1,t,i,e,r,o,2),m("x","z","y",1,-1,t,i,-e,r,o,3),m("x","y","z",1,-1,t,e,i,r,s,4),m("x","y","z",-1,-1,t,e,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new Vt(c,3)),this.setAttribute("normal",new Vt(h,3)),this.setAttribute("uv",new Vt(f,2));function m(x,g,p,_,y,v,S,M,A,C,b){let w=v/A,R=S/C,L=v/2,F=S/2,W=M/2,D=A+1,O=C+1,G=0,P=0,X=new N;for(let $=0;$<O;$++){let et=$*R-F;for(let pt=0;pt<D;pt++){let Pt=pt*w-L;X[x]=Pt*_,X[g]=et*y,X[p]=W,c.push(X.x,X.y,X.z),X[x]=0,X[g]=0,X[p]=M>0?1:-1,h.push(X.x,X.y,X.z),f.push(pt/A),f.push(1-$/C),G+=1}}for(let $=0;$<C;$++)for(let et=0;et<A;et++){let pt=u+et+D*$,Pt=u+et+D*($+1),Zt=u+(et+1)+D*($+1),Dt=u+(et+1)+D*$;l.push(pt,Pt,Dt),l.push(Pt,Zt,Dt),P+=6}a.addGroup(d,P,b),d+=P,u+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Xr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let r=n[e][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=r.clone():Array.isArray(r)?t[e][i]=r.slice():t[e][i]=r}}return t}function nn(n){let t={};for(let e=0;e<n.length;e++){let i=Xr(n[e]);for(let r in i)t[r]=i[r]}return t}function Gy(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function ju(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:re.workingColorSpace}var L0={clone:Xr,merge:nn},Hy=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Wy=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Fe=class extends pi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Hy,this.fragmentShader=Wy,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Xr(t.uniforms),this.uniformsGroups=Gy(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?e.uniforms[r]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[r]={type:"m4",value:o.toArray()}:e.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},Yo=class extends ae{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Me,this.projectionMatrix=new Me,this.projectionMatrixInverse=new Me,this.coordinateSystem=$n,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},nr=new N,Dp=new kt,Lp=new kt,Xe=class extends Yo{constructor(t=50,e=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Bo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(tu*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Bo*2*Math.atan(Math.tan(tu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){nr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(nr.x,nr.y).multiplyScalar(-t/nr.z),nr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(nr.x,nr.y).multiplyScalar(-t/nr.z)}getViewSize(t,e){return this.getViewBounds(t,Dp,Lp),e.subVectors(Lp,Dp)}setViewOffset(t,e,i,r,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(tu*.5*this.fov)/this.zoom,i=2*e,r=this.aspect*i,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,e-=o.offsetY*i/c,r*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Ds=-90,Ls=1,qc=class extends ae{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Xe(Ds,Ls,t,e);r.layers=this.layers,this.add(r);let s=new Xe(Ds,Ls,t,e);s.layers=this.layers,this.add(s);let o=new Xe(Ds,Ls,t,e);o.layers=this.layers,this.add(o);let a=new Xe(Ds,Ls,t,e);a.layers=this.layers,this.add(a);let l=new Xe(Ds,Ls,t,e);l.layers=this.layers,this.add(l);let c=new Xe(Ds,Ls,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,r,s,o,a,l]=e;for(let c of e)this.remove(c);if(t===$n)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Oo)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,r),t.render(e,s),t.setRenderTarget(i,1,r),t.render(e,o),t.setRenderTarget(i,2,r),t.render(e,a),t.setRenderTarget(i,3,r),t.render(e,l),t.setRenderTarget(i,4,r),t.render(e,c),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,r),t.render(e,h),t.setRenderTarget(f,u,d),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},Zo=class extends hn{constructor(t=[],e=Hr,i,r,s,o,a,l,c,h){super(t,e,i,r,s,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Yc=class extends Un{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},r=[i,i,i,i,i,i];this.texture=new Zo(r),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Je(5,5,5),s=new Fe({name:"CubemapFromEquirect",uniforms:Xr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:un,blending:Oi});s.uniforms.tEquirect.value=e;let o=new St(r,s),a=e.minFilter;return e.minFilter===ur&&(e.minFilter=$e),new qc(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,r=!0){let s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,r);t.setRenderTarget(s)}},Rt=class extends ae{constructor(){super(),this.isGroup=!0,this.type="Group"}},Xy={type:"move"},Ws=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Rt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Rt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Rt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let r=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,i),p=this._getHandJoint(c,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,m=.005;c.inputState.pinching&&u>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=e.getPose(t.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Xy)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Rt;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}};var $o=class extends ae{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Jn,this.environmentIntensity=1,this.environmentRotation=new Jn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Jo=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Gc,this.updateRanges=[],this.version=0,this.uuid=rr()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let r=0,s=this.stride;r<s;r++)this.array[t+r]=e.array[i+r];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=rr()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=rr()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},cn=new N,Xs=class n{constructor(t,e,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)cn.fromBufferAttribute(this,e),cn.applyMatrix4(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)cn.fromBufferAttribute(this,e),cn.applyNormalMatrix(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)cn.fromBufferAttribute(this,e),cn.transformDirection(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=fi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=_e(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=_e(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=_e(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=_e(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=_e(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=fi(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=fi(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=fi(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=fi(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=_e(e,this.array),i=_e(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=_e(e,this.array),i=_e(i,this.array),r=_e(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=r,this}setXYZW(t,e,i,r,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=_e(e,this.array),i=_e(i,this.array),r=_e(r,this.array),s=_e(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=r,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[r+s])}return new me(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},or=class extends pi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new bt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},zs,Po=new N,Us=new N,Ns=new N,Fs=new kt,Do=new kt,z0=new Me,Rc=new N,Lo=new N,Ic=new N,zp=new kt,wu=new kt,Up=new kt,Nn=class extends ae{constructor(t=new or){if(super(),this.isSprite=!0,this.type="Sprite",zs===void 0){zs=new ce;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Jo(e,5);zs.setIndex([0,1,2,0,2,3]),zs.setAttribute("position",new Xs(i,3,0,!1)),zs.setAttribute("uv",new Xs(i,2,3,!1))}this.geometry=zs,this.material=t,this.center=new kt(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Us.setFromMatrixScale(this.matrixWorld),z0.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ns.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Us.multiplyScalar(-Ns.z);let i=this.material.rotation,r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));let o=this.center;Pc(Rc.set(-.5,-.5,0),Ns,o,Us,r,s),Pc(Lo.set(.5,-.5,0),Ns,o,Us,r,s),Pc(Ic.set(.5,.5,0),Ns,o,Us,r,s),zp.set(0,0),wu.set(1,0),Up.set(1,1);let a=t.ray.intersectTriangle(Rc,Lo,Ic,!1,Po);if(a===null&&(Pc(Lo.set(-.5,.5,0),Ns,o,Us,r,s),wu.set(0,1),a=t.ray.intersectTriangle(Rc,Ic,Lo,!1,Po),a===null))return;let l=t.ray.origin.distanceTo(Po);l<t.near||l>t.far||e.push({distance:l,point:Po.clone(),uv:Di.getInterpolation(Po,Rc,Lo,Ic,zp,wu,Up,new kt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Pc(n,t,e,i,r,s){Fs.subVectors(n,e).addScalar(.5).multiply(i),r!==void 0?(Do.x=s*Fs.x-r*Fs.y,Do.y=r*Fs.x+s*Fs.y):Do.copy(Fs),n.copy(t),n.x+=Do.x,n.y+=Do.y,n.applyMatrix4(z0)}var mi=class extends hn{constructor(t=null,e=1,i=1,r,s,o,a,l,c=mn,h=mn,f,u){super(null,o,a,l,c,h,r,s,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ar=class extends me{constructor(t,e,i,r=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ks=new Me,Np=new Me,Dc=[],Fp=new di,qy=new Me,zo=new St,Uo=new Ni,Fn=class extends St{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ar(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,qy)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new di),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,ks),Fp.copy(t.boundingBox).applyMatrix4(ks),this.boundingBox.union(Fp)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ni),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,ks),Uo.copy(t.boundingSphere).applyMatrix4(ks),this.boundingSphere.union(Uo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=t*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(t,e){let i=this.matrixWorld,r=this.count;if(zo.geometry=this.geometry,zo.material=this.material,zo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Uo.copy(this.boundingSphere),Uo.applyMatrix4(i),t.ray.intersectsSphere(Uo)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,ks),Np.multiplyMatrices(i,ks),zo.matrixWorld=Np,zo.raycast(t,Dc);for(let o=0,a=Dc.length;o<a;o++){let l=Dc[o];l.instanceId=s,l.object=this,e.push(l)}Dc.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new ar(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new mi(new Float32Array(r*this.count),r,this.count,vl,jn));let s=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=r*t;s[l]=a,s.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},bu=new N,Yy=new N,Zy=new Wt,ui=class{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,r){return this.normal.set(t,e,i),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let r=bu.subVectors(i,e).cross(Yy.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(bu),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let s=-(t.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:e.copy(t.start).addScaledVector(i,s)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Zy.getNormalMatrix(t),r=this.coplanarPoint(bu).applyMatrix4(t),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ur=new Ni,$y=new kt(.5,.5),Lc=new N,qs=class{constructor(t=new ui,e=new ui,i=new ui,r=new ui,s=new ui,o=new ui){this.planes=[t,e,i,r,s,o]}set(t,e,i,r,s,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=$n,i=!1){let r=this.planes,s=t.elements,o=s[0],a=s[1],l=s[2],c=s[3],h=s[4],f=s[5],u=s[6],d=s[7],m=s[8],x=s[9],g=s[10],p=s[11],_=s[12],y=s[13],v=s[14],S=s[15];if(r[0].setComponents(c-o,d-h,p-m,S-_).normalize(),r[1].setComponents(c+o,d+h,p+m,S+_).normalize(),r[2].setComponents(c+a,d+f,p+x,S+y).normalize(),r[3].setComponents(c-a,d-f,p-x,S-y).normalize(),i)r[4].setComponents(l,u,g,v).normalize(),r[5].setComponents(c-l,d-u,p-g,S-v).normalize();else if(r[4].setComponents(c-l,d-u,p-g,S-v).normalize(),e===$n)r[5].setComponents(c+l,d+u,p+g,S+v).normalize();else if(e===Oo)r[5].setComponents(l,u,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ur.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ur.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ur)}intersectsSprite(t){Ur.center.set(0,0,0);let e=$y.distanceTo(t.center);return Ur.radius=.7071067811865476+e,Ur.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ur)}intersectsSphere(t){let e=this.planes,i=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let r=e[i];if(Lc.x=r.normal.x>0?t.max.x:t.min.x,Lc.y=r.normal.y>0?t.max.y:t.min.y,Lc.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(Lc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Zc=class extends pi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new bt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},kp=new Me,Iu=new Ho,zc=new Ni,Uc=new N,Ko=class extends ae{constructor(t=new ce,e=new Zc){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let i=this.geometry,r=this.matrixWorld,s=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),zc.copy(i.boundingSphere),zc.applyMatrix4(r),zc.radius+=s,t.ray.intersectsSphere(zc)===!1)return;kp.copy(r).invert(),Iu.copy(t.ray).applyMatrix4(kp);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,f=i.attributes.position;if(c!==null){let u=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let m=u,x=d;m<x;m++){let g=c.getX(m);Uc.fromBufferAttribute(f,g),Op(Uc,g,l,r,t,e,this)}}else{let u=Math.max(0,o.start),d=Math.min(f.count,o.start+o.count);for(let m=u,x=d;m<x;m++)Uc.fromBufferAttribute(f,m),Op(Uc,m,l,r,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let r=e[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Op(n,t,e,i,r,s,o){let a=Iu.distanceSqToPoint(n);if(a<e){let l=new N;Iu.closestPointToPoint(n,l),l.applyMatrix4(i);let c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Fi=class extends hn{constructor(t,e,i,r,s,o,a,l,c){super(t,e,i,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},jo=class extends hn{constructor(t,e,i=fr,r,s,o,a=mn,l=mn,c,h=Vs,f=1){if(h!==Vs&&h!==js)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,r,s,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Hs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Qo=class extends hn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var ki=class n extends ce{constructor(t=1,e=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:r},e=Math.max(3,e);let s=[],o=[],a=[],l=[],c=new N,h=new kt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,u=3;f<=e;f++,u+=3){let d=i+f/e*r;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[u]/t+1)/2,h.y=(o[u+1]/t+1)/2,l.push(h.x,h.y)}for(let f=1;f<=e;f++)s.push(f,f+1,0);this.setIndex(s),this.setAttribute("position",new Vt(o,3)),this.setAttribute("normal",new Vt(a,3)),this.setAttribute("uv",new Vt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ue=class n extends ce{constructor(t=1,e=1,i=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let h=[],f=[],u=[],d=[],m=0,x=[],g=i/2,p=0;_(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new Vt(f,3)),this.setAttribute("normal",new Vt(u,3)),this.setAttribute("uv",new Vt(d,2));function _(){let v=new N,S=new N,M=0,A=(e-t)/i;for(let C=0;C<=s;C++){let b=[],w=C/s,R=w*(e-t)+t;for(let L=0;L<=r;L++){let F=L/r,W=F*l+a,D=Math.sin(W),O=Math.cos(W);S.x=R*D,S.y=-w*i+g,S.z=R*O,f.push(S.x,S.y,S.z),v.set(D,A,O).normalize(),u.push(v.x,v.y,v.z),d.push(F,1-w),b.push(m++)}x.push(b)}for(let C=0;C<r;C++)for(let b=0;b<s;b++){let w=x[b][C],R=x[b+1][C],L=x[b+1][C+1],F=x[b][C+1];(t>0||b!==0)&&(h.push(w,R,F),M+=3),(e>0||b!==s-1)&&(h.push(R,L,F),M+=3)}c.addGroup(p,M,0),p+=M}function y(v){let S=m,M=new kt,A=new N,C=0,b=v===!0?t:e,w=v===!0?1:-1;for(let L=1;L<=r;L++)f.push(0,g*w,0),u.push(0,w,0),d.push(.5,.5),m++;let R=m;for(let L=0;L<=r;L++){let W=L/r*l+a,D=Math.cos(W),O=Math.sin(W);A.x=b*O,A.y=g*w,A.z=b*D,f.push(A.x,A.y,A.z),u.push(0,w,0),M.x=D*.5+.5,M.y=O*.5*w+.5,d.push(M.x,M.y),m++}for(let L=0;L<r;L++){let F=S+L,W=R+L;v===!0?h.push(W,W+1,F):h.push(W+1,W,F),C+=3}c.addGroup(p,C,v===!0?1:2),p+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ys=class n extends ue{constructor(t=1,e=1,i=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,t,e,i,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ta=class n extends ce{constructor(t=[],e=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:r};let s=[],o=[];a(r),c(i),h(),this.setAttribute("position",new Vt(s,3)),this.setAttribute("normal",new Vt(s.slice(),3)),this.setAttribute("uv",new Vt(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let y=new N,v=new N,S=new N;for(let M=0;M<e.length;M+=3)d(e[M+0],y),d(e[M+1],v),d(e[M+2],S),l(y,v,S,_)}function l(_,y,v,S){let M=S+1,A=[];for(let C=0;C<=M;C++){A[C]=[];let b=_.clone().lerp(v,C/M),w=y.clone().lerp(v,C/M),R=M-C;for(let L=0;L<=R;L++)L===0&&C===M?A[C][L]=b:A[C][L]=b.clone().lerp(w,L/R)}for(let C=0;C<M;C++)for(let b=0;b<2*(M-C)-1;b++){let w=Math.floor(b/2);b%2===0?(u(A[C][w+1]),u(A[C+1][w]),u(A[C][w])):(u(A[C][w+1]),u(A[C+1][w+1]),u(A[C+1][w]))}}function c(_){let y=new N;for(let v=0;v<s.length;v+=3)y.x=s[v+0],y.y=s[v+1],y.z=s[v+2],y.normalize().multiplyScalar(_),s[v+0]=y.x,s[v+1]=y.y,s[v+2]=y.z}function h(){let _=new N;for(let y=0;y<s.length;y+=3){_.x=s[y+0],_.y=s[y+1],_.z=s[y+2];let v=g(_)/2/Math.PI+.5,S=p(_)/Math.PI+.5;o.push(v,1-S)}m(),f()}function f(){for(let _=0;_<o.length;_+=6){let y=o[_+0],v=o[_+2],S=o[_+4],M=Math.max(y,v,S),A=Math.min(y,v,S);M>.9&&A<.1&&(y<.2&&(o[_+0]+=1),v<.2&&(o[_+2]+=1),S<.2&&(o[_+4]+=1))}}function u(_){s.push(_.x,_.y,_.z)}function d(_,y){let v=_*3;y.x=t[v+0],y.y=t[v+1],y.z=t[v+2]}function m(){let _=new N,y=new N,v=new N,S=new N,M=new kt,A=new kt,C=new kt;for(let b=0,w=0;b<s.length;b+=9,w+=6){_.set(s[b+0],s[b+1],s[b+2]),y.set(s[b+3],s[b+4],s[b+5]),v.set(s[b+6],s[b+7],s[b+8]),M.set(o[w+0],o[w+1]),A.set(o[w+2],o[w+3]),C.set(o[w+4],o[w+5]),S.copy(_).add(y).add(v).divideScalar(3);let R=g(S);x(M,w+0,_,R),x(A,w+2,y,R),x(C,w+4,v,R)}}function x(_,y,v,S){S<0&&_.x===1&&(o[y]=_.x-1),v.x===0&&v.z===0&&(o[y]=S/2/Math.PI+.5)}function g(_){return Math.atan2(_.z,-_.x)}function p(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.details)}},ea=class n extends ta{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,r=1/i,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-i,0,-r,i,0,r,-i,0,r,i,-r,-i,0,-r,i,0,r,-i,0,r,i,0,-i,0,-r,i,0,-r,-i,0,r,i,0,r],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var na=class n extends ta{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var Tn=class n extends ce{constructor(t=1,e=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:r};let s=t/2,o=e/2,a=Math.floor(i),l=Math.floor(r),c=a+1,h=l+1,f=t/a,u=e/l,d=[],m=[],x=[],g=[];for(let p=0;p<h;p++){let _=p*u-o;for(let y=0;y<c;y++){let v=y*f-s;m.push(v,-_,0),x.push(0,0,1),g.push(y/a),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let _=0;_<a;_++){let y=_+c*p,v=_+c*(p+1),S=_+1+c*(p+1),M=_+1+c*p;d.push(y,v,M),d.push(v,S,M)}this.setIndex(d),this.setAttribute("position",new Vt(m,3)),this.setAttribute("normal",new Vt(x,3)),this.setAttribute("uv",new Vt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},ia=class n extends ce{constructor(t=.5,e=1,i=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:o},i=Math.max(3,i),r=Math.max(1,r);let a=[],l=[],c=[],h=[],f=t,u=(e-t)/r,d=new N,m=new kt;for(let x=0;x<=r;x++){for(let g=0;g<=i;g++){let p=s+g/i*o;d.x=f*Math.cos(p),d.y=f*Math.sin(p),l.push(d.x,d.y,d.z),c.push(0,0,1),m.x=(d.x/e+1)/2,m.y=(d.y/e+1)/2,h.push(m.x,m.y)}f+=u}for(let x=0;x<r;x++){let g=x*(i+1);for(let p=0;p<i;p++){let _=p+g,y=_,v=_+i+1,S=_+i+2,M=_+1;a.push(y,v,M),a.push(v,S,M)}}this.setIndex(a),this.setAttribute("position",new Vt(l,3)),this.setAttribute("normal",new Vt(c,3)),this.setAttribute("uv",new Vt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var ke=class n extends ce{constructor(t=1,e=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],f=new N,u=new N,d=[],m=[],x=[],g=[];for(let p=0;p<=i;p++){let _=[],y=p/i,v=0;p===0&&o===0?v=.5/e:p===i&&l===Math.PI&&(v=-.5/e);for(let S=0;S<=e;S++){let M=S/e;f.x=-t*Math.cos(r+M*s)*Math.sin(o+y*a),f.y=t*Math.cos(o+y*a),f.z=t*Math.sin(r+M*s)*Math.sin(o+y*a),m.push(f.x,f.y,f.z),u.copy(f).normalize(),x.push(u.x,u.y,u.z),g.push(M+v,1-y),_.push(c++)}h.push(_)}for(let p=0;p<i;p++)for(let _=0;_<e;_++){let y=h[p][_+1],v=h[p][_],S=h[p+1][_],M=h[p+1][_+1];(p!==0||o>0)&&d.push(y,v,M),(p!==i-1||l<Math.PI)&&d.push(v,S,M)}this.setIndex(d),this.setAttribute("position",new Vt(m,3)),this.setAttribute("normal",new Vt(x,3)),this.setAttribute("uv",new Vt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ie=class extends pi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new bt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Zu,this.normalScale=new kt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Jn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var $c=class extends pi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=v0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Jc=class extends pi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Nc(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Jy(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Br=class{constructor(t,e,i,r){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,r=e[i],s=e[i-1];n:{t:{let o;e:{i:if(!(t<r)){for(let a=i+2;;){if(r===void 0){if(t<s)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=r,r=e[++i],t<r)break t}o=e.length;break e}if(!(t>=s)){let a=e[1];t<a&&(i=2,s=a);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=s,s=e[--i-1],t>=s)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(r=e[i],s=e[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,t,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=t*r;for(let o=0;o!==r;++o)e[o]=i[s+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Kc=class extends Br{constructor(t,e,i,r){super(t,e,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Au,endingEnd:Au}}intervalChanged_(t,e,i){let r=this.parameterPositions,s=t-2,o=t+1,a=r[s],l=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case Eu:s=t,a=2*e-i;break;case Cu:s=r.length-2,a=e+r[s]-r[s+1];break;default:s=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Eu:o=t,l=2*i-e;break;case Cu:o=1,l=i+r[1]-r[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(t,e,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,m=(i-e)/(r-e),x=m*m,g=x*m,p=-u*g+2*u*x-u*m,_=(1+u)*g+(-1.5-2*u)*x+(-.5+u)*m+1,y=(-1-d)*g+(1.5+d)*x+.5*m,v=d*g-d*x;for(let S=0;S!==a;++S)s[S]=p*o[h+S]+_*o[c+S]+y*o[l+S]+v*o[f+S];return s}},jc=class extends Br{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t,e,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(r-e),f=1-h;for(let u=0;u!==a;++u)s[u]=o[c+u]*f+o[l+u]*h;return s}},Qc=class extends Br{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t){return this.copySampleValue_(t-1)}},An=class{constructor(t,e,i,r){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Nc(e,this.TimeBufferType),this.values=Nc(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Nc(t.times,Array),values:Nc(t.values,Array)};let r=t.getInterpolation();r!==t.DefaultInterpolation&&(i.interpolation=r)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Qc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new jc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Kc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Fo:e=this.InterpolantFactoryMethodDiscrete;break;case Vc:e=this.InterpolantFactoryMethodLinear;break;case Fc:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Fo;case this.InterpolantFactoryMethodLinear:return Vc;case this.InterpolantFactoryMethodSmooth:return Fc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,r=e.length;i!==r;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,r=e.length;i!==r;++i)e[i]*=t}return this}trim(t,e){let i=this.times,r=i.length,s=0,o=r-1;for(;s!==r&&i[s]<t;)++s;for(;o!==-1&&i[o]>e;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,r=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==s;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(r!==void 0&&Jy(r))for(let a=0,l=r.length;a!==l;++a){let c=r[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Fc,s=t.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(r)l=!0;else{let f=a*i,u=f-i,d=f+i;for(let m=0;m!==i;++m){let x=e[f+m];if(x!==e[u+m]||x!==e[d+m]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*i,u=o*i;for(let d=0;d!==i;++d)e[u+d]=e[f+d]}++o}}if(s>0){t[o]=t[s];for(let a=s*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,r=new i(this.name,t,e);return r.createInterpolant=this.createInterpolant,r}};An.prototype.ValueTypeName="";An.prototype.TimeBufferType=Float32Array;An.prototype.ValueBufferType=Float32Array;An.prototype.DefaultInterpolation=Vc;var cr=class extends An{constructor(t,e,i){super(t,e,i)}};cr.prototype.ValueTypeName="bool";cr.prototype.ValueBufferType=Array;cr.prototype.DefaultInterpolation=Fo;cr.prototype.InterpolantFactoryMethodLinear=void 0;cr.prototype.InterpolantFactoryMethodSmooth=void 0;var tl=class extends An{constructor(t,e,i,r){super(t,e,i,r)}};tl.prototype.ValueTypeName="color";var el=class extends An{constructor(t,e,i,r){super(t,e,i,r)}};el.prototype.ValueTypeName="number";var nl=class extends Br{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t,e,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(r-e),c=t*a;for(let h=c+a;c!==h;c+=4)Sn.slerpFlat(s,0,o,c-a,o,c,l);return s}},ra=class extends An{constructor(t,e,i,r){super(t,e,i,r)}InterpolantFactoryMethodLinear(t){return new nl(this.times,this.values,this.getValueSize(),t)}};ra.prototype.ValueTypeName="quaternion";ra.prototype.InterpolantFactoryMethodSmooth=void 0;var lr=class extends An{constructor(t,e,i){super(t,e,i)}};lr.prototype.ValueTypeName="string";lr.prototype.ValueBufferType=Array;lr.prototype.DefaultInterpolation=Fo;lr.prototype.InterpolantFactoryMethodLinear=void 0;lr.prototype.InterpolantFactoryMethodSmooth=void 0;var il=class extends An{constructor(t,e,i,r){super(t,e,i,r)}};il.prototype.ValueTypeName="vector";var rl=class{constructor(t,e,i){let r=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){a++,s===!1&&r.onStart!==void 0&&r.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],m=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},U0=new rl,sl=class{constructor(t){this.manager=t!==void 0?t:U0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(r,s){i.load(t,r,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};sl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Vr=class extends ae{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new bt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},sa=class extends Vr{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ae.DEFAULT_UP),this.updateMatrix(),this.groundColor=new bt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Su=new Me,Bp=new N,Vp=new N,oa=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new kt(512,512),this.mapType=Kn,this.map=null,this.mapPass=null,this.matrix=new Me,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new qs,this._frameExtents=new kt(1,1),this._viewportCount=1,this._viewports=[new oe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;Bp.setFromMatrixPosition(t.matrixWorld),e.position.copy(Bp),Vp.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Vp),e.updateMatrixWorld(),Su.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Su,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Su)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Pu=class extends oa{constructor(){super(new Xe(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,i=Bo*2*t.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,s=t.distance||e.far;(i!==e.fov||r!==e.aspect||s!==e.far)&&(e.fov=i,e.aspect=r,e.far=s,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}},aa=class extends Vr{constructor(t,e,i=0,r=Math.PI/3,s=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ae.DEFAULT_UP),this.updateMatrix(),this.target=new ae,this.distance=i,this.angle=r,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new Pu}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},Gp=new Me,No=new N,Tu=new N,Du=class extends oa{constructor(){super(new Xe(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new kt(4,2),this._viewportCount=6,this._viewports=[new oe(2,1,1,1),new oe(0,1,1,1),new oe(3,1,1,1),new oe(1,1,1,1),new oe(3,0,1,1),new oe(1,0,1,1)],this._cubeDirections=[new N(1,0,0),new N(-1,0,0),new N(0,0,1),new N(0,0,-1),new N(0,1,0),new N(0,-1,0)],this._cubeUps=[new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,0,1),new N(0,0,-1)]}updateMatrices(t,e=0){let i=this.camera,r=this.matrix,s=t.distance||i.far;s!==i.far&&(i.far=s,i.updateProjectionMatrix()),No.setFromMatrixPosition(t.matrixWorld),i.position.copy(No),Tu.copy(i.position),Tu.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(Tu),i.updateMatrixWorld(),r.makeTranslation(-No.x,-No.y,-No.z),Gp.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Gp,i.coordinateSystem,i.reversedDepth)}},Gr=class extends Vr{constructor(t,e,i=0,r=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new Du}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},ca=class extends Yo{constructor(t=-1,e=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-t,o=i+t,a=r+e,l=r-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Lu=class extends oa{constructor(){super(new ca(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Zs=class extends Vr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ae.DEFAULT_UP),this.updateMatrix(),this.target=new ae,this.shadow=new Lu}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var ol=class extends Xe{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Qu="\\[\\]\\.:\\/",Ky=new RegExp("["+Qu+"]","g"),tf="[^"+Qu+"]",jy="[^"+Qu.replace("\\.","")+"]",Qy=/((?:WC+[\/:])*)/.source.replace("WC",tf),t_=/(WCOD+)?/.source.replace("WCOD",jy),e_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",tf),n_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",tf),i_=new RegExp("^"+Qy+t_+e_+n_+"$"),r_=["material","materials","bones","map"],zu=class{constructor(t,e,i){let r=i||Se.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,r)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Se=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Ky,"")}static parseTrackName(t){let e=i_.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);r_.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},r=i(t.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)t[e++]=i[r]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,r=e.propertyName,s=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[r];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Se.Composite=zu;Se.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Se.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Se.prototype.GetterByBindingType=[Se.prototype._getValue_direct,Se.prototype._getValue_array,Se.prototype._getValue_arrayElement,Se.prototype._getValue_toArray];Se.prototype.SetterByBindingTypeAndVersioning=[[Se.prototype._setValue_direct,Se.prototype._setValue_direct_setNeedsUpdate,Se.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_array,Se.prototype._setValue_array_setNeedsUpdate,Se.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_arrayElement,Se.prototype._setValue_arrayElement_setNeedsUpdate,Se.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_fromArray,Se.prototype._setValue_fromArray_setNeedsUpdate,Se.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var R2=new Float32Array(1);function ef(n,t,e,i){let r=s_(i);switch(e){case Xu:return n*t;case vl:return n*t/r.components*r.byteLength;case Ml:return n*t/r.components*r.byteLength;case Yu:return n*t*2/r.components*r.byteLength;case wl:return n*t*2/r.components*r.byteLength;case qu:return n*t*3/r.components*r.byteLength;case kn:return n*t*4/r.components*r.byteLength;case bl:return n*t*4/r.components*r.byteLength;case fa:case da:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case pa:case ma:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Tl:case El:return Math.max(n,16)*Math.max(t,8)/4;case Sl:case Al:return Math.max(n,8)*Math.max(t,8)/2;case Cl:case Rl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Il:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Pl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Dl:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Ll:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case zl:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Ul:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Nl:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Fl:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case kl:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Ol:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Bl:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Vl:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Gl:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Hl:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Wl:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Xl:case ql:case Yl:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Zl:case $l:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Jl:case Kl:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function s_(n){switch(n){case Kn:case Vu:return{byteLength:1,components:1};case $s:case Gu:case Js:return{byteLength:2,components:1};case yl:case _l:return{byteLength:2,components:4};case fr:case xl:case jn:return{byteLength:4,components:1};case Hu:case Wu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function sm(){let n=null,t=!1,e=null,i=null;function r(s,o){e(s,o),i=n.requestAnimationFrame(r)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(r),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){n=s}}}function h_(n){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,f=c.byteLength,u=n.createBuffer();n.bindBuffer(l,u),n.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,l,c){let h=l.array,f=l.updateRanges;if(n.bindBuffer(c,a),f.length===0)n.bufferSubData(c,0,h);else{f.sort((d,m)=>d.start-m.start);let u=0;for(let d=1;d<f.length;d++){let m=f[u],x=f[d];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++u,f[u]=x)}f.length=u+1;for(let d=0,m=f.length;d<m;d++){let x=f[d];n.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var u_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,f_=`#ifdef USE_ALPHAHASH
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
#endif`,d_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,p_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,m_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,g_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,x_=`#ifdef USE_AOMAP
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
#endif`,y_=`#ifdef USE_AOMAP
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
#endif`,v_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,M_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,w_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,b_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,S_=`#ifdef USE_IRIDESCENCE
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
#endif`,T_=`#ifdef USE_BUMPMAP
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
#endif`,A_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,E_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,C_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,R_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,I_=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,P_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,D_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,L_=`#if defined( USE_COLOR_ALPHA )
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
#endif`,z_=`#define PI 3.141592653589793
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
} // validated`,U_=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,N_=`vec3 transformedNormal = objectNormal;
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
#endif`,F_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,k_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,O_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,B_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,V_="gl_FragColor = linearToOutputTexel( gl_FragColor );",G_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,H_=`#ifdef USE_ENVMAP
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
#endif`,W_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,X_=`#ifdef USE_ENVMAP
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
#endif`,q_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Y_=`#ifdef USE_ENVMAP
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
#endif`,Z_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,$_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,J_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,K_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,j_=`#ifdef USE_GRADIENTMAP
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
}`,Q_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,tv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ev=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,nv=`uniform bool receiveShadow;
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
#endif`,iv=`#ifdef USE_ENVMAP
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
#endif`,rv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,sv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ov=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,av=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,cv=`PhysicalMaterial material;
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
#endif`,lv=`struct PhysicalMaterial {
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
}`,hv=`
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
#endif`,uv=`#if defined( RE_IndirectDiffuse )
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
#endif`,fv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,dv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,pv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,xv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,yv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,_v=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,vv=`#if defined( USE_POINTS_UV )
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
#endif`,Mv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,wv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,bv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Sv=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Tv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Av=`#ifdef USE_MORPHTARGETS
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
#endif`,Ev=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Cv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Rv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Iv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Pv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Dv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Lv=`#ifdef USE_NORMALMAP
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
#endif`,zv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Uv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Nv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Fv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,kv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ov=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Bv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Vv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Gv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Hv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Wv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Xv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,qv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Yv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Zv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,$v=`float getShadowMask() {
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
}`,Jv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Kv=`#ifdef USE_SKINNING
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
#endif`,jv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Qv=`#ifdef USE_SKINNING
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
#endif`,t1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,e1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,n1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,i1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,r1=`#ifdef USE_TRANSMISSION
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
#endif`,s1=`#ifdef USE_TRANSMISSION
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
#endif`,o1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,a1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,c1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,l1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,h1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,u1=`uniform sampler2D t2D;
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
}`,f1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,d1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,p1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,m1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,g1=`#include <common>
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
}`,x1=`#if DEPTH_PACKING == 3200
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
}`,y1=`#define DISTANCE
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
}`,_1=`#define DISTANCE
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
}`,v1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,M1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,w1=`uniform float scale;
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
}`,b1=`uniform vec3 diffuse;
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
}`,S1=`#include <common>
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
}`,T1=`uniform vec3 diffuse;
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
}`,A1=`#define LAMBERT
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
}`,E1=`#define LAMBERT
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
}`,C1=`#define MATCAP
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
}`,R1=`#define MATCAP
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
}`,I1=`#define NORMAL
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
}`,P1=`#define NORMAL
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
}`,D1=`#define PHONG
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
}`,L1=`#define PHONG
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
}`,z1=`#define STANDARD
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
}`,U1=`#define STANDARD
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
}`,N1=`#define TOON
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
}`,F1=`#define TOON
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
}`,k1=`uniform float size;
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
}`,O1=`uniform vec3 diffuse;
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
}`,B1=`#include <common>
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
}`,V1=`uniform vec3 color;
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
}`,G1=`uniform float rotation;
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
}`,H1=`uniform vec3 diffuse;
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
}`,Jt={alphahash_fragment:u_,alphahash_pars_fragment:f_,alphamap_fragment:d_,alphamap_pars_fragment:p_,alphatest_fragment:m_,alphatest_pars_fragment:g_,aomap_fragment:x_,aomap_pars_fragment:y_,batching_pars_vertex:__,batching_vertex:v_,begin_vertex:M_,beginnormal_vertex:w_,bsdfs:b_,iridescence_fragment:S_,bumpmap_pars_fragment:T_,clipping_planes_fragment:A_,clipping_planes_pars_fragment:E_,clipping_planes_pars_vertex:C_,clipping_planes_vertex:R_,color_fragment:I_,color_pars_fragment:P_,color_pars_vertex:D_,color_vertex:L_,common:z_,cube_uv_reflection_fragment:U_,defaultnormal_vertex:N_,displacementmap_pars_vertex:F_,displacementmap_vertex:k_,emissivemap_fragment:O_,emissivemap_pars_fragment:B_,colorspace_fragment:V_,colorspace_pars_fragment:G_,envmap_fragment:H_,envmap_common_pars_fragment:W_,envmap_pars_fragment:X_,envmap_pars_vertex:q_,envmap_physical_pars_fragment:iv,envmap_vertex:Y_,fog_vertex:Z_,fog_pars_vertex:$_,fog_fragment:J_,fog_pars_fragment:K_,gradientmap_pars_fragment:j_,lightmap_pars_fragment:Q_,lights_lambert_fragment:tv,lights_lambert_pars_fragment:ev,lights_pars_begin:nv,lights_toon_fragment:rv,lights_toon_pars_fragment:sv,lights_phong_fragment:ov,lights_phong_pars_fragment:av,lights_physical_fragment:cv,lights_physical_pars_fragment:lv,lights_fragment_begin:hv,lights_fragment_maps:uv,lights_fragment_end:fv,logdepthbuf_fragment:dv,logdepthbuf_pars_fragment:pv,logdepthbuf_pars_vertex:mv,logdepthbuf_vertex:gv,map_fragment:xv,map_pars_fragment:yv,map_particle_fragment:_v,map_particle_pars_fragment:vv,metalnessmap_fragment:Mv,metalnessmap_pars_fragment:wv,morphinstance_vertex:bv,morphcolor_vertex:Sv,morphnormal_vertex:Tv,morphtarget_pars_vertex:Av,morphtarget_vertex:Ev,normal_fragment_begin:Cv,normal_fragment_maps:Rv,normal_pars_fragment:Iv,normal_pars_vertex:Pv,normal_vertex:Dv,normalmap_pars_fragment:Lv,clearcoat_normal_fragment_begin:zv,clearcoat_normal_fragment_maps:Uv,clearcoat_pars_fragment:Nv,iridescence_pars_fragment:Fv,opaque_fragment:kv,packing:Ov,premultiplied_alpha_fragment:Bv,project_vertex:Vv,dithering_fragment:Gv,dithering_pars_fragment:Hv,roughnessmap_fragment:Wv,roughnessmap_pars_fragment:Xv,shadowmap_pars_fragment:qv,shadowmap_pars_vertex:Yv,shadowmap_vertex:Zv,shadowmask_pars_fragment:$v,skinbase_vertex:Jv,skinning_pars_vertex:Kv,skinning_vertex:jv,skinnormal_vertex:Qv,specularmap_fragment:t1,specularmap_pars_fragment:e1,tonemapping_fragment:n1,tonemapping_pars_fragment:i1,transmission_fragment:r1,transmission_pars_fragment:s1,uv_pars_fragment:o1,uv_pars_vertex:a1,uv_vertex:c1,worldpos_vertex:l1,background_vert:h1,background_frag:u1,backgroundCube_vert:f1,backgroundCube_frag:d1,cube_vert:p1,cube_frag:m1,depth_vert:g1,depth_frag:x1,distanceRGBA_vert:y1,distanceRGBA_frag:_1,equirect_vert:v1,equirect_frag:M1,linedashed_vert:w1,linedashed_frag:b1,meshbasic_vert:S1,meshbasic_frag:T1,meshlambert_vert:A1,meshlambert_frag:E1,meshmatcap_vert:C1,meshmatcap_frag:R1,meshnormal_vert:I1,meshnormal_frag:P1,meshphong_vert:D1,meshphong_frag:L1,meshphysical_vert:z1,meshphysical_frag:U1,meshtoon_vert:N1,meshtoon_frag:F1,points_vert:k1,points_frag:O1,shadow_vert:B1,shadow_frag:V1,sprite_vert:G1,sprite_frag:H1},ht={common:{diffuse:{value:new bt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Wt}},envmap:{envMap:{value:null},envMapRotation:{value:new Wt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Wt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Wt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Wt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Wt},normalScale:{value:new kt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Wt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Wt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Wt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Wt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new bt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new bt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0},uvTransform:{value:new Wt}},sprite:{diffuse:{value:new bt(16777215)},opacity:{value:1},center:{value:new kt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}}},xi={basic:{uniforms:nn([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.fog]),vertexShader:Jt.meshbasic_vert,fragmentShader:Jt.meshbasic_frag},lambert:{uniforms:nn([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,ht.lights,{emissive:{value:new bt(0)}}]),vertexShader:Jt.meshlambert_vert,fragmentShader:Jt.meshlambert_frag},phong:{uniforms:nn([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,ht.lights,{emissive:{value:new bt(0)},specular:{value:new bt(1118481)},shininess:{value:30}}]),vertexShader:Jt.meshphong_vert,fragmentShader:Jt.meshphong_frag},standard:{uniforms:nn([ht.common,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.roughnessmap,ht.metalnessmap,ht.fog,ht.lights,{emissive:{value:new bt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag},toon:{uniforms:nn([ht.common,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.gradientmap,ht.fog,ht.lights,{emissive:{value:new bt(0)}}]),vertexShader:Jt.meshtoon_vert,fragmentShader:Jt.meshtoon_frag},matcap:{uniforms:nn([ht.common,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,{matcap:{value:null}}]),vertexShader:Jt.meshmatcap_vert,fragmentShader:Jt.meshmatcap_frag},points:{uniforms:nn([ht.points,ht.fog]),vertexShader:Jt.points_vert,fragmentShader:Jt.points_frag},dashed:{uniforms:nn([ht.common,ht.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Jt.linedashed_vert,fragmentShader:Jt.linedashed_frag},depth:{uniforms:nn([ht.common,ht.displacementmap]),vertexShader:Jt.depth_vert,fragmentShader:Jt.depth_frag},normal:{uniforms:nn([ht.common,ht.bumpmap,ht.normalmap,ht.displacementmap,{opacity:{value:1}}]),vertexShader:Jt.meshnormal_vert,fragmentShader:Jt.meshnormal_frag},sprite:{uniforms:nn([ht.sprite,ht.fog]),vertexShader:Jt.sprite_vert,fragmentShader:Jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Wt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Jt.background_vert,fragmentShader:Jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Wt}},vertexShader:Jt.backgroundCube_vert,fragmentShader:Jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Jt.cube_vert,fragmentShader:Jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Jt.equirect_vert,fragmentShader:Jt.equirect_frag},distanceRGBA:{uniforms:nn([ht.common,ht.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Jt.distanceRGBA_vert,fragmentShader:Jt.distanceRGBA_frag},shadow:{uniforms:nn([ht.lights,ht.fog,{color:{value:new bt(0)},opacity:{value:1}}]),vertexShader:Jt.shadow_vert,fragmentShader:Jt.shadow_frag}};xi.physical={uniforms:nn([xi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Wt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Wt},clearcoatNormalScale:{value:new kt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Wt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Wt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Wt},sheen:{value:0},sheenColor:{value:new bt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Wt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Wt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Wt},transmissionSamplerSize:{value:new kt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Wt},attenuationDistance:{value:0},attenuationColor:{value:new bt(0)},specularColor:{value:new bt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Wt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Wt},anisotropyVector:{value:new kt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Wt}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag};var Ql={r:0,b:0,g:0},qr=new Jn,W1=new Me;function X1(n,t,e,i,r,s,o){let a=new bt(0),l=s===!0?0:1,c,h,f=null,u=0,d=null;function m(y){let v=y.isScene===!0?y.background:null;return v&&v.isTexture&&(v=(y.backgroundBlurriness>0?e:t).get(v)),v}function x(y){let v=!1,S=m(y);S===null?p(a,l):S&&S.isColor&&(p(S,1),v=!0);let M=n.xr.getEnvironmentBlendMode();M==="additive"?i.buffers.color.setClear(0,0,0,1,o):M==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(y,v){let S=m(v);S&&(S.isCubeTexture||S.mapping===la)?(h===void 0&&(h=new St(new Je(1,1,1),new Fe({name:"BackgroundCubeMaterial",uniforms:Xr(xi.backgroundCube.uniforms),vertexShader:xi.backgroundCube.vertexShader,fragmentShader:xi.backgroundCube.fragmentShader,side:un,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(M,A,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),qr.copy(v.backgroundRotation),qr.x*=-1,qr.y*=-1,qr.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(qr.y*=-1,qr.z*=-1),h.material.uniforms.envMap.value=S,h.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(W1.makeRotationFromEuler(qr)),h.material.toneMapped=re.getTransfer(S.colorSpace)!==pe,(f!==S||u!==S.version||d!==n.toneMapping)&&(h.material.needsUpdate=!0,f=S,u=S.version,d=n.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):S&&S.isTexture&&(c===void 0&&(c=new St(new Tn(2,2),new Fe({name:"BackgroundMaterial",uniforms:Xr(xi.background.uniforms),vertexShader:xi.background.vertexShader,fragmentShader:xi.background.fragmentShader,side:zi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=S,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=re.getTransfer(S.colorSpace)!==pe,S.matrixAutoUpdate===!0&&S.updateMatrix(),c.material.uniforms.uvTransform.value.copy(S.matrix),(f!==S||u!==S.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,f=S,u=S.version,d=n.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function p(y,v){y.getRGB(Ql,ju(n)),i.buffers.color.setClear(Ql.r,Ql.g,Ql.b,v,o)}function _(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,v=1){a.set(y),l=v,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,p(a,l)},render:x,addToRenderList:g,dispose:_}}function q1(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=u(null),s=r,o=!1;function a(w,R,L,F,W){let D=!1,O=f(F,L,R);s!==O&&(s=O,c(s.object)),D=d(w,F,L,W),D&&m(w,F,L,W),W!==null&&t.update(W,n.ELEMENT_ARRAY_BUFFER),(D||o)&&(o=!1,v(w,R,L,F),W!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(W).buffer))}function l(){return n.createVertexArray()}function c(w){return n.bindVertexArray(w)}function h(w){return n.deleteVertexArray(w)}function f(w,R,L){let F=L.wireframe===!0,W=i[w.id];W===void 0&&(W={},i[w.id]=W);let D=W[R.id];D===void 0&&(D={},W[R.id]=D);let O=D[F];return O===void 0&&(O=u(l()),D[F]=O),O}function u(w){let R=[],L=[],F=[];for(let W=0;W<e;W++)R[W]=0,L[W]=0,F[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:L,attributeDivisors:F,object:w,attributes:{},index:null}}function d(w,R,L,F){let W=s.attributes,D=R.attributes,O=0,G=L.getAttributes();for(let P in G)if(G[P].location>=0){let $=W[P],et=D[P];if(et===void 0&&(P==="instanceMatrix"&&w.instanceMatrix&&(et=w.instanceMatrix),P==="instanceColor"&&w.instanceColor&&(et=w.instanceColor)),$===void 0||$.attribute!==et||et&&$.data!==et.data)return!0;O++}return s.attributesNum!==O||s.index!==F}function m(w,R,L,F){let W={},D=R.attributes,O=0,G=L.getAttributes();for(let P in G)if(G[P].location>=0){let $=D[P];$===void 0&&(P==="instanceMatrix"&&w.instanceMatrix&&($=w.instanceMatrix),P==="instanceColor"&&w.instanceColor&&($=w.instanceColor));let et={};et.attribute=$,$&&$.data&&(et.data=$.data),W[P]=et,O++}s.attributes=W,s.attributesNum=O,s.index=F}function x(){let w=s.newAttributes;for(let R=0,L=w.length;R<L;R++)w[R]=0}function g(w){p(w,0)}function p(w,R){let L=s.newAttributes,F=s.enabledAttributes,W=s.attributeDivisors;L[w]=1,F[w]===0&&(n.enableVertexAttribArray(w),F[w]=1),W[w]!==R&&(n.vertexAttribDivisor(w,R),W[w]=R)}function _(){let w=s.newAttributes,R=s.enabledAttributes;for(let L=0,F=R.length;L<F;L++)R[L]!==w[L]&&(n.disableVertexAttribArray(L),R[L]=0)}function y(w,R,L,F,W,D,O){O===!0?n.vertexAttribIPointer(w,R,L,W,D):n.vertexAttribPointer(w,R,L,F,W,D)}function v(w,R,L,F){x();let W=F.attributes,D=L.getAttributes(),O=R.defaultAttributeValues;for(let G in D){let P=D[G];if(P.location>=0){let X=W[G];if(X===void 0&&(G==="instanceMatrix"&&w.instanceMatrix&&(X=w.instanceMatrix),G==="instanceColor"&&w.instanceColor&&(X=w.instanceColor)),X!==void 0){let $=X.normalized,et=X.itemSize,pt=t.get(X);if(pt===void 0)continue;let Pt=pt.buffer,Zt=pt.type,Dt=pt.bytesPerElement,Z=Zt===n.INT||Zt===n.UNSIGNED_INT||X.gpuType===xl;if(X.isInterleavedBufferAttribute){let tt=X.data,gt=tt.stride,Nt=X.offset;if(tt.isInstancedInterleavedBuffer){for(let Ct=0;Ct<P.locationSize;Ct++)p(P.location+Ct,tt.meshPerAttribute);w.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let Ct=0;Ct<P.locationSize;Ct++)g(P.location+Ct);n.bindBuffer(n.ARRAY_BUFFER,Pt);for(let Ct=0;Ct<P.locationSize;Ct++)y(P.location+Ct,et/P.locationSize,Zt,$,gt*Dt,(Nt+et/P.locationSize*Ct)*Dt,Z)}else{if(X.isInstancedBufferAttribute){for(let tt=0;tt<P.locationSize;tt++)p(P.location+tt,X.meshPerAttribute);w.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let tt=0;tt<P.locationSize;tt++)g(P.location+tt);n.bindBuffer(n.ARRAY_BUFFER,Pt);for(let tt=0;tt<P.locationSize;tt++)y(P.location+tt,et/P.locationSize,Zt,$,et*Dt,et/P.locationSize*tt*Dt,Z)}}else if(O!==void 0){let $=O[G];if($!==void 0)switch($.length){case 2:n.vertexAttrib2fv(P.location,$);break;case 3:n.vertexAttrib3fv(P.location,$);break;case 4:n.vertexAttrib4fv(P.location,$);break;default:n.vertexAttrib1fv(P.location,$)}}}}_()}function S(){C();for(let w in i){let R=i[w];for(let L in R){let F=R[L];for(let W in F)h(F[W].object),delete F[W];delete R[L]}delete i[w]}}function M(w){if(i[w.id]===void 0)return;let R=i[w.id];for(let L in R){let F=R[L];for(let W in F)h(F[W].object),delete F[W];delete R[L]}delete i[w.id]}function A(w){for(let R in i){let L=i[R];if(L[w.id]===void 0)continue;let F=L[w.id];for(let W in F)h(F[W].object),delete F[W];delete L[w.id]}}function C(){b(),o=!0,s!==r&&(s=r,c(s.object))}function b(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:C,resetDefaultState:b,dispose:S,releaseStatesOfGeometry:M,releaseStatesOfProgram:A,initAttributes:x,enableAttribute:g,disableUnusedAttributes:_}}function Y1(n,t,e){let i;function r(c){i=c}function s(c,h){n.drawArrays(i,c,h),e.update(h,i,1)}function o(c,h,f){f!==0&&(n.drawArraysInstanced(i,c,h,f),e.update(h,i,f))}function a(c,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,f);let d=0;for(let m=0;m<f;m++)d+=h[m];e.update(d,i,1)}function l(c,h,f,u){if(f===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<c.length;m++)o(c[m],h[m],u[m]);else{d.multiDrawArraysInstancedWEBGL(i,c,0,h,0,u,0,f);let m=0;for(let x=0;x<f;x++)m+=h[x]*u[x];e.update(m,i,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Z1(n,t,e,i){let r;function s(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){let A=t.get("EXT_texture_filter_anisotropic");r=n.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(A){return!(A!==kn&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){let C=A===Js&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==Kn&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==jn&&!C)}function l(A){if(A==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.logarithmicDepthBuffer===!0,u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),S=m>0,M=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:_,maxVaryings:y,maxFragmentUniforms:v,vertexTextures:S,maxSamples:M}}function $1(n){let t=this,e=null,i=0,r=!1,s=!1,o=new ui,a=new Wt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||i!==0||r;return r=u,i=f.length,d},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,d){let m=f.clippingPlanes,x=f.clipIntersection,g=f.clipShadows,p=n.get(f);if(!r||m===null||m.length===0||s&&!g)s?h(null):c();else{let _=s?0:i,y=_*4,v=p.clippingState||null;l.value=v,v=h(m,u,y,d);for(let S=0;S!==y;++S)v[S]=e[S];p.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(f,u,d,m){let x=f!==null?f.length:0,g=null;if(x!==0){if(g=l.value,m!==!0||g===null){let p=d+x*4,_=u.matrixWorldInverse;a.getNormalMatrix(_),(g===null||g.length<p)&&(g=new Float32Array(p));for(let y=0,v=d;y!==x;++y,v+=4)o.copy(f[y]).applyMatrix4(_,a),o.normal.toArray(g,v),g[v+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function J1(n){let t=new WeakMap;function e(o,a){return a===pl?o.mapping=Hr:a===ml&&(o.mapping=Wr),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===pl||a===ml)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Yc(l.height);return c.fromEquirectangularTexture(n,o),t.set(o,c),o.addEventListener("dispose",r),e(c.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function s(){t=new WeakMap}return{get:i,dispose:s}}var to=4,N0=[.125,.215,.35,.446,.526,.582],$r=20,nf=new ca,F0=new bt,rf=null,sf=0,of=0,af=!1,Zr=(1+Math.sqrt(5))/2,Qs=1/Zr,k0=[new N(-Zr,Qs,0),new N(Zr,Qs,0),new N(-Qs,0,Zr),new N(Qs,0,Zr),new N(0,Zr,-Qs),new N(0,Zr,Qs),new N(-1,1,-1),new N(1,1,-1),new N(-1,1,1),new N(1,1,1)],K1=new N,nh=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,r=100,s={}){let{size:o=256,position:a=K1}=s;rf=this._renderer.getRenderTarget(),sf=this._renderer.getActiveCubeFace(),of=this._renderer.getActiveMipmapLevel(),af=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,r,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=V0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=B0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(rf,sf,of),this._renderer.xr.enabled=af,t.scissorTest=!1,th(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Hr||t.mapping===Wr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),rf=this._renderer.getRenderTarget(),sf=this._renderer.getActiveCubeFace(),of=this._renderer.getActiveMipmapLevel(),af=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:$e,minFilter:$e,generateMipmaps:!1,type:Js,format:kn,colorSpace:Or,depthBuffer:!1},r=O0(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=O0(t,e,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=j1(s)),this._blurMaterial=Q1(s,t,e)}return r}_compileMaterial(t){let e=new St(this._lodPlanes[0],t);this._renderer.compile(e,nf)}_sceneToCubeUV(t,e,i,r,s){let l=new Xe(90,1,e,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,u=f.autoClear,d=f.toneMapping;f.getClearColor(F0),f.toneMapping=Bi,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(r),f.clearDepth(),f.setRenderTarget(null));let x=new De({name:"PMREM.Background",side:un,depthWrite:!1,depthTest:!1}),g=new St(new Je,x),p=!1,_=t.background;_?_.isColor&&(x.color.copy(_),t.background=null,p=!0):(x.color.copy(F0),p=!0);for(let y=0;y<6;y++){let v=y%3;v===0?(l.up.set(0,c[y],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+h[y],s.y,s.z)):v===1?(l.up.set(0,0,c[y]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+h[y],s.z)):(l.up.set(0,c[y],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+h[y]));let S=this._cubeSize;th(r,v*S,y>2?S:0,S,S),f.setRenderTarget(r),p&&f.render(g,l),f.render(t,l)}g.geometry.dispose(),g.material.dispose(),f.toneMapping=d,f.autoClear=u,t.background=_}_textureToCubeUV(t,e){let i=this._renderer,r=t.mapping===Hr||t.mapping===Wr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=V0()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=B0());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new St(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;let l=this._cubeSize;th(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,nf)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=k0[(r-s-1)%k0.length];this._blur(t,s-1,s,o,a)}e.autoClear=i}_blur(t,e,i,r,s){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,r,"latitudinal",s),this._halfBlur(o,t,i,i,r,"longitudinal",s)}_halfBlur(t,e,i,r,s,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new St(this._lodPlanes[r],c),u=c.uniforms,d=this._sizeLods[i]-1,m=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*$r-1),x=s/m,g=isFinite(s)?1+Math.floor(h*x):$r;g>$r&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${$r}`);let p=[],_=0;for(let A=0;A<$r;++A){let C=A/x,b=Math.exp(-C*C/2);p.push(b),A===0?_+=b:A<g&&(_+=2*b)}for(let A=0;A<p.length;A++)p[A]=p[A]/_;u.envMap.value=t.texture,u.samples.value=g,u.weights.value=p,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);let{_lodMax:y}=this;u.dTheta.value=m,u.mipInt.value=y-i;let v=this._sizeLods[r],S=3*v*(r>y-to?r-y+to:0),M=4*(this._cubeSize-v);th(e,S,M,3*v,2*v),l.setRenderTarget(e),l.render(f,nf)}};function j1(n){let t=[],e=[],i=[],r=n,s=n-to+1+N0.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);e.push(a);let l=1/a;o>n-to?l=N0[o-n+to-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),h=-c,f=1+c,u=[h,h,f,h,f,f,h,h,f,f,h,f],d=6,m=6,x=3,g=2,p=1,_=new Float32Array(x*m*d),y=new Float32Array(g*m*d),v=new Float32Array(p*m*d);for(let M=0;M<d;M++){let A=M%3*2/3-1,C=M>2?0:-1,b=[A,C,0,A+2/3,C,0,A+2/3,C+1,0,A,C,0,A+2/3,C+1,0,A,C+1,0];_.set(b,x*m*M),y.set(u,g*m*M);let w=[M,M,M,M,M,M];v.set(w,p*m*M)}let S=new ce;S.setAttribute("position",new me(_,x)),S.setAttribute("uv",new me(y,g)),S.setAttribute("faceIndex",new me(v,p)),t.push(S),r>to&&r--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function O0(n,t,e){let i=new Un(n,t,e);return i.texture.mapping=la,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function th(n,t,e,i,r){n.viewport.set(t,e,i,r),n.scissor.set(t,e,i,r)}function Q1(n,t,e){let i=new Float32Array($r),r=new N(0,1,0);return new Fe({name:"SphericalGaussianBlur",defines:{n:$r,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:xf(),fragmentShader:`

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
		`,blending:Oi,depthTest:!1,depthWrite:!1})}function B0(){return new Fe({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:xf(),fragmentShader:`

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
		`,blending:Oi,depthTest:!1,depthWrite:!1})}function V0(){return new Fe({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:xf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Oi,depthTest:!1,depthWrite:!1})}function xf(){return`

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
	`}function tM(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===pl||l===ml,h=l===Hr||l===Wr;if(c||h){let f=t.get(a),u=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new nh(n)),f=c?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{let d=a.image;return c&&d&&d.height>0||h&&d&&r(d)?(e===null&&(e=new nh(n)),f=c?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",s),f.texture):null}}}return a}function r(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function s(a){let l=a.target;l.removeEventListener("dispose",s);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function eM(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return t[i]=r,r}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let r=e(i);return r===null&&Gs("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function nM(n,t,e,i){let r={},s=new WeakMap;function o(f){let u=f.target;u.index!==null&&t.remove(u.index);for(let m in u.attributes)t.remove(u.attributes[m]);u.removeEventListener("dispose",o),delete r[u.id];let d=s.get(u);d&&(t.remove(d),s.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(f,u){return r[u.id]===!0||(u.addEventListener("dispose",o),r[u.id]=!0,e.memory.geometries++),u}function l(f){let u=f.attributes;for(let d in u)t.update(u[d],n.ARRAY_BUFFER)}function c(f){let u=[],d=f.index,m=f.attributes.position,x=0;if(d!==null){let _=d.array;x=d.version;for(let y=0,v=_.length;y<v;y+=3){let S=_[y+0],M=_[y+1],A=_[y+2];u.push(S,M,M,A,A,S)}}else if(m!==void 0){let _=m.array;x=m.version;for(let y=0,v=_.length/3-1;y<v;y+=3){let S=y+0,M=y+1,A=y+2;u.push(S,M,M,A,A,S)}}else return;let g=new(Ku(u)?qo:Xo)(u,1);g.version=x;let p=s.get(f);p&&t.remove(p),s.set(f,g)}function h(f){let u=s.get(f);if(u){let d=f.index;d!==null&&u.version<d.version&&c(f)}else c(f);return s.get(f)}return{get:a,update:l,getWireframeAttribute:h}}function iM(n,t,e){let i;function r(u){i=u}let s,o;function a(u){s=u.type,o=u.bytesPerElement}function l(u,d){n.drawElements(i,d,s,u*o),e.update(d,i,1)}function c(u,d,m){m!==0&&(n.drawElementsInstanced(i,d,s,u*o,m),e.update(d,i,m))}function h(u,d,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,s,u,0,m);let g=0;for(let p=0;p<m;p++)g+=d[p];e.update(g,i,1)}function f(u,d,m,x){if(m===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<u.length;p++)c(u[p]/o,d[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(i,d,0,s,u,0,x,0,m);let p=0;for(let _=0;_<m;_++)p+=d[_]*x[_];e.update(p,i,1)}}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function rM(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(s/3);break;case n.LINES:e.lines+=a*(s/2);break;case n.LINE_STRIP:e.lines+=a*(s-1);break;case n.LINE_LOOP:e.lines+=a*s;break;case n.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:i}}function sM(n,t,e){let i=new WeakMap,r=new oe;function s(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,u=i.get(a);if(u===void 0||u.count!==f){let b=function(){A.dispose(),i.delete(a),a.removeEventListener("dispose",b)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],y=0;d===!0&&(y=1),m===!0&&(y=2),x===!0&&(y=3);let v=a.attributes.position.count*y,S=1;v>t.maxTextureSize&&(S=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let M=new Float32Array(v*S*4*f),A=new Go(M,v,S,f);A.type=jn,A.needsUpdate=!0;let C=y*4;for(let w=0;w<f;w++){let R=g[w],L=p[w],F=_[w],W=v*S*4*w;for(let D=0;D<R.count;D++){let O=D*C;d===!0&&(r.fromBufferAttribute(R,D),M[W+O+0]=r.x,M[W+O+1]=r.y,M[W+O+2]=r.z,M[W+O+3]=0),m===!0&&(r.fromBufferAttribute(L,D),M[W+O+4]=r.x,M[W+O+5]=r.y,M[W+O+6]=r.z,M[W+O+7]=0),x===!0&&(r.fromBufferAttribute(F,D),M[W+O+8]=r.x,M[W+O+9]=r.y,M[W+O+10]=r.z,M[W+O+11]=F.itemSize===4?r.w:1)}}u={count:f,texture:A,size:new kt(v,S)},i.set(a,u),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let m=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:s}}function oM(n,t,e,i){let r=new WeakMap;function s(l){let c=i.render.frame,h=l.geometry,f=t.get(l,h);if(r.get(f)!==c&&(t.update(f),r.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){let u=l.skeleton;r.get(u)!==c&&(u.update(),r.set(u,c))}return f}function o(){r=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:o}}var om=new hn,G0=new jo(1,1),am=new Go,cm=new Xc,lm=new Zo,H0=[],W0=[],X0=new Float32Array(16),q0=new Float32Array(9),Y0=new Float32Array(4);function no(n,t,e){let i=n[0];if(i<=0||i>0)return n;let r=t*e,s=H0[r];if(s===void 0&&(s=new Float32Array(r),H0[r]=s),t!==0){i.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(s,a)}return s}function Oe(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Be(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function rh(n,t){let e=W0[t];e===void 0&&(e=new Int32Array(t),W0[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function aM(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function cM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;n.uniform2fv(this.addr,t),Be(e,t)}}function lM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Oe(e,t))return;n.uniform3fv(this.addr,t),Be(e,t)}}function hM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;n.uniform4fv(this.addr,t),Be(e,t)}}function uM(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Oe(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Be(e,t)}else{if(Oe(e,i))return;Y0.set(i),n.uniformMatrix2fv(this.addr,!1,Y0),Be(e,i)}}function fM(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Oe(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Be(e,t)}else{if(Oe(e,i))return;q0.set(i),n.uniformMatrix3fv(this.addr,!1,q0),Be(e,i)}}function dM(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Oe(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Be(e,t)}else{if(Oe(e,i))return;X0.set(i),n.uniformMatrix4fv(this.addr,!1,X0),Be(e,i)}}function pM(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function mM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;n.uniform2iv(this.addr,t),Be(e,t)}}function gM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Oe(e,t))return;n.uniform3iv(this.addr,t),Be(e,t)}}function xM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;n.uniform4iv(this.addr,t),Be(e,t)}}function yM(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function _M(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;n.uniform2uiv(this.addr,t),Be(e,t)}}function vM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Oe(e,t))return;n.uniform3uiv(this.addr,t),Be(e,t)}}function MM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;n.uniform4uiv(this.addr,t),Be(e,t)}}function wM(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(G0.compareFunction=$u,s=G0):s=om,e.setTexture2D(t||s,r)}function bM(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTexture3D(t||cm,r)}function SM(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTextureCube(t||lm,r)}function TM(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTexture2DArray(t||am,r)}function AM(n){switch(n){case 5126:return aM;case 35664:return cM;case 35665:return lM;case 35666:return hM;case 35674:return uM;case 35675:return fM;case 35676:return dM;case 5124:case 35670:return pM;case 35667:case 35671:return mM;case 35668:case 35672:return gM;case 35669:case 35673:return xM;case 5125:return yM;case 36294:return _M;case 36295:return vM;case 36296:return MM;case 35678:case 36198:case 36298:case 36306:case 35682:return wM;case 35679:case 36299:case 36307:return bM;case 35680:case 36300:case 36308:case 36293:return SM;case 36289:case 36303:case 36311:case 36292:return TM}}function EM(n,t){n.uniform1fv(this.addr,t)}function CM(n,t){let e=no(t,this.size,2);n.uniform2fv(this.addr,e)}function RM(n,t){let e=no(t,this.size,3);n.uniform3fv(this.addr,e)}function IM(n,t){let e=no(t,this.size,4);n.uniform4fv(this.addr,e)}function PM(n,t){let e=no(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function DM(n,t){let e=no(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function LM(n,t){let e=no(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function zM(n,t){n.uniform1iv(this.addr,t)}function UM(n,t){n.uniform2iv(this.addr,t)}function NM(n,t){n.uniform3iv(this.addr,t)}function FM(n,t){n.uniform4iv(this.addr,t)}function kM(n,t){n.uniform1uiv(this.addr,t)}function OM(n,t){n.uniform2uiv(this.addr,t)}function BM(n,t){n.uniform3uiv(this.addr,t)}function VM(n,t){n.uniform4uiv(this.addr,t)}function GM(n,t,e){let i=this.cache,r=t.length,s=rh(e,r);Oe(i,s)||(n.uniform1iv(this.addr,s),Be(i,s));for(let o=0;o!==r;++o)e.setTexture2D(t[o]||om,s[o])}function HM(n,t,e){let i=this.cache,r=t.length,s=rh(e,r);Oe(i,s)||(n.uniform1iv(this.addr,s),Be(i,s));for(let o=0;o!==r;++o)e.setTexture3D(t[o]||cm,s[o])}function WM(n,t,e){let i=this.cache,r=t.length,s=rh(e,r);Oe(i,s)||(n.uniform1iv(this.addr,s),Be(i,s));for(let o=0;o!==r;++o)e.setTextureCube(t[o]||lm,s[o])}function XM(n,t,e){let i=this.cache,r=t.length,s=rh(e,r);Oe(i,s)||(n.uniform1iv(this.addr,s),Be(i,s));for(let o=0;o!==r;++o)e.setTexture2DArray(t[o]||am,s[o])}function qM(n){switch(n){case 5126:return EM;case 35664:return CM;case 35665:return RM;case 35666:return IM;case 35674:return PM;case 35675:return DM;case 35676:return LM;case 5124:case 35670:return zM;case 35667:case 35671:return UM;case 35668:case 35672:return NM;case 35669:case 35673:return FM;case 5125:return kM;case 36294:return OM;case 36295:return BM;case 36296:return VM;case 35678:case 36198:case 36298:case 36306:case 35682:return GM;case 35679:case 36299:case 36307:return HM;case 35680:case 36300:case 36308:case 36293:return WM;case 36289:case 36303:case 36311:case 36292:return XM}}var lf=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=AM(e.type)}},hf=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=qM(e.type)}},uf=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(t,e[a.id],i)}}},cf=/(\w+)(\])?(\[|\.)?/g;function Z0(n,t){n.seq.push(t),n.map[t.id]=t}function YM(n,t,e){let i=n.name,r=i.length;for(cf.lastIndex=0;;){let s=cf.exec(i),o=cf.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){Z0(e,c===void 0?new lf(a,n,t):new hf(a,n,t));break}else{let f=e.map[a];f===void 0&&(f=new uf(a),Z0(e,f)),e=f}}}var eo=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let s=t.getActiveUniform(e,r),o=t.getUniformLocation(e,s.name);YM(s,o,this)}}setValue(t,e,i,r){let s=this.map[e];s!==void 0&&s.setValue(t,i,r)}setOptional(t,e,i){let r=e[i];r!==void 0&&this.setValue(t,i,r)}static upload(t,e,i,r){for(let s=0,o=e.length;s!==o;++s){let a=e[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,r)}}static seqWithValue(t,e){let i=[];for(let r=0,s=t.length;r!==s;++r){let o=t[r];o.id in e&&i.push(o)}return i}};function $0(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var ZM=37297,$M=0;function JM(n,t){let e=n.split(`
`),i=[],r=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=r;o<s;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var J0=new Wt;function KM(n){re._getMatrix(J0,re.workingColorSpace,n);let t=`mat3( ${J0.elements.map(e=>e.toFixed(4))} )`;switch(re.getTransfer(n)){case ko:return[t,"LinearTransferOETF"];case pe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function K0(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=(n.getShaderInfoLog(t)||"").trim();if(i&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+JM(n.getShaderSource(t),a)}else return s}function jM(n,t){let e=KM(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function QM(n,t){let e;switch(t){case f0:e="Linear";break;case d0:e="Reinhard";break;case p0:e="Cineon";break;case m0:e="ACESFilmic";break;case x0:e="AgX";break;case y0:e="Neutral";break;case g0:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var eh=new N;function tw(){re.getLuminanceCoefficients(eh);let n=eh.x.toFixed(4),t=eh.y.toFixed(4),e=eh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ew(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ga).join(`
`)}function nw(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function iw(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(t,r),o=s.name,a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function ga(n){return n!==""}function j0(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Q0(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var rw=/^[ \t]*#include +<([\w\d./]+)>/gm;function ff(n){return n.replace(rw,ow)}var sw=new Map;function ow(n,t){let e=Jt[t];if(e===void 0){let i=sw.get(t);if(i!==void 0)e=Jt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return ff(e)}var aw=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function tm(n){return n.replace(aw,cw)}function cw(n,t,e,i){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function em(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function lw(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Nu?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Xp?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===gi&&(t="SHADOWMAP_TYPE_VSM"),t}function hw(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Hr:case Wr:t="ENVMAP_TYPE_CUBE";break;case la:t="ENVMAP_TYPE_CUBE_UV";break}return t}function uw(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Wr&&(t="ENVMAP_MODE_REFRACTION"),t}function fw(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Ou:t="ENVMAP_BLENDING_MULTIPLY";break;case h0:t="ENVMAP_BLENDING_MIX";break;case u0:t="ENVMAP_BLENDING_ADD";break}return t}function dw(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function pw(n,t,e,i){let r=n.getContext(),s=e.defines,o=e.vertexShader,a=e.fragmentShader,l=lw(e),c=hw(e),h=uw(e),f=fw(e),u=dw(e),d=ew(e),m=nw(s),x=r.createProgram(),g,p,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(ga).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(ga).join(`
`),p.length>0&&(p+=`
`)):(g=[em(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ga).join(`
`),p=[em(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Bi?"#define TONE_MAPPING":"",e.toneMapping!==Bi?Jt.tonemapping_pars_fragment:"",e.toneMapping!==Bi?QM("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Jt.colorspace_pars_fragment,jM("linearToOutputTexel",e.outputColorSpace),tw(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ga).join(`
`)),o=ff(o),o=j0(o,e),o=Q0(o,e),a=ff(a),a=j0(a,e),a=Q0(a,e),o=tm(o),a=tm(a),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===Ju?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ju?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=_+g+o,v=_+p+a,S=$0(r,r.VERTEX_SHADER,y),M=$0(r,r.FRAGMENT_SHADER,v);r.attachShader(x,S),r.attachShader(x,M),e.index0AttributeName!==void 0?r.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function A(R){if(n.debug.checkShaderErrors){let L=r.getProgramInfoLog(x)||"",F=r.getShaderInfoLog(S)||"",W=r.getShaderInfoLog(M)||"",D=L.trim(),O=F.trim(),G=W.trim(),P=!0,X=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(P=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,x,S,M);else{let $=K0(r,S,"vertex"),et=K0(r,M,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+D+`
`+$+`
`+et)}else D!==""?console.warn("THREE.WebGLProgram: Program Info Log:",D):(O===""||G==="")&&(X=!1);X&&(R.diagnostics={runnable:P,programLog:D,vertexShader:{log:O,prefix:g},fragmentShader:{log:G,prefix:p}})}r.deleteShader(S),r.deleteShader(M),C=new eo(r,x),b=iw(r,x)}let C;this.getUniforms=function(){return C===void 0&&A(this),C};let b;this.getAttributes=function(){return b===void 0&&A(this),b};let w=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=r.getProgramParameter(x,ZM)),w},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=$M++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=S,this.fragmentShader=M,this}var mw=0,df=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,r=this._getShaderStage(e),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new pf(t),e.set(t,i)),i}},pf=class{constructor(t){this.id=mw++,this.code=t,this.usedTimes=0}};function gw(n,t,e,i,r,s,o){let a=new Wo,l=new df,c=new Set,h=[],f=r.logarithmicDepthBuffer,u=r.vertexTextures,d=r.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return c.add(b),b===0?"uv":`uv${b}`}function g(b,w,R,L,F){let W=L.fog,D=F.geometry,O=b.isMeshStandardMaterial?L.environment:null,G=(b.isMeshStandardMaterial?e:t).get(b.envMap||O),P=G&&G.mapping===la?G.image.height:null,X=m[b.type];b.precision!==null&&(d=r.getMaxPrecision(b.precision),d!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",d,"instead."));let $=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,et=$!==void 0?$.length:0,pt=0;D.morphAttributes.position!==void 0&&(pt=1),D.morphAttributes.normal!==void 0&&(pt=2),D.morphAttributes.color!==void 0&&(pt=3);let Pt,Zt,Dt,Z;if(X){let he=xi[X];Pt=he.vertexShader,Zt=he.fragmentShader}else Pt=b.vertexShader,Zt=b.fragmentShader,l.update(b),Dt=l.getVertexShaderID(b),Z=l.getFragmentShaderID(b);let tt=n.getRenderTarget(),gt=n.state.buffers.depth.getReversed(),Nt=F.isInstancedMesh===!0,Ct=F.isBatchedMesh===!0,ne=!!b.map,Qe=!!b.matcap,z=!!G,Te=!!b.aoMap,Ht=!!b.lightMap,Ot=!!b.bumpMap,vt=!!b.normalMap,Ae=!!b.displacementMap,Mt=!!b.emissiveMap,$t=!!b.metalnessMap,He=!!b.roughnessMap,ze=b.anisotropy>0,I=b.clearcoat>0,T=b.dispersion>0,H=b.iridescence>0,K=b.sheen>0,nt=b.transmission>0,J=ze&&!!b.anisotropyMap,Et=I&&!!b.clearcoatMap,ct=I&&!!b.clearcoatNormalMap,wt=I&&!!b.clearcoatRoughnessMap,Tt=H&&!!b.iridescenceMap,ot=H&&!!b.iridescenceThicknessMap,dt=K&&!!b.sheenColorMap,Ft=K&&!!b.sheenRoughnessMap,At=!!b.specularMap,ut=!!b.specularColorMap,qt=!!b.specularIntensityMap,k=nt&&!!b.transmissionMap,at=nt&&!!b.thicknessMap,lt=!!b.gradientMap,xt=!!b.alphaMap,it=b.alphaTest>0,j=!!b.alphaHash,_t=!!b.extensions,Gt=Bi;b.toneMapped&&(tt===null||tt.isXRRenderTarget===!0)&&(Gt=n.toneMapping);let we={shaderID:X,shaderType:b.type,shaderName:b.name,vertexShader:Pt,fragmentShader:Zt,defines:b.defines,customVertexShaderID:Dt,customFragmentShaderID:Z,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:d,batching:Ct,batchingColor:Ct&&F._colorsTexture!==null,instancing:Nt,instancingColor:Nt&&F.instanceColor!==null,instancingMorph:Nt&&F.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:tt===null?n.outputColorSpace:tt.isXRRenderTarget===!0?tt.texture.colorSpace:Or,alphaToCoverage:!!b.alphaToCoverage,map:ne,matcap:Qe,envMap:z,envMapMode:z&&G.mapping,envMapCubeUVHeight:P,aoMap:Te,lightMap:Ht,bumpMap:Ot,normalMap:vt,displacementMap:u&&Ae,emissiveMap:Mt,normalMapObjectSpace:vt&&b.normalMapType===w0,normalMapTangentSpace:vt&&b.normalMapType===Zu,metalnessMap:$t,roughnessMap:He,anisotropy:ze,anisotropyMap:J,clearcoat:I,clearcoatMap:Et,clearcoatNormalMap:ct,clearcoatRoughnessMap:wt,dispersion:T,iridescence:H,iridescenceMap:Tt,iridescenceThicknessMap:ot,sheen:K,sheenColorMap:dt,sheenRoughnessMap:Ft,specularMap:At,specularColorMap:ut,specularIntensityMap:qt,transmission:nt,transmissionMap:k,thicknessMap:at,gradientMap:lt,opaque:b.transparent===!1&&b.blending===Fr&&b.alphaToCoverage===!1,alphaMap:xt,alphaTest:it,alphaHash:j,combine:b.combine,mapUv:ne&&x(b.map.channel),aoMapUv:Te&&x(b.aoMap.channel),lightMapUv:Ht&&x(b.lightMap.channel),bumpMapUv:Ot&&x(b.bumpMap.channel),normalMapUv:vt&&x(b.normalMap.channel),displacementMapUv:Ae&&x(b.displacementMap.channel),emissiveMapUv:Mt&&x(b.emissiveMap.channel),metalnessMapUv:$t&&x(b.metalnessMap.channel),roughnessMapUv:He&&x(b.roughnessMap.channel),anisotropyMapUv:J&&x(b.anisotropyMap.channel),clearcoatMapUv:Et&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:ct&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:wt&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Tt&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:ot&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:dt&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:Ft&&x(b.sheenRoughnessMap.channel),specularMapUv:At&&x(b.specularMap.channel),specularColorMapUv:ut&&x(b.specularColorMap.channel),specularIntensityMapUv:qt&&x(b.specularIntensityMap.channel),transmissionMapUv:k&&x(b.transmissionMap.channel),thicknessMapUv:at&&x(b.thicknessMap.channel),alphaMapUv:xt&&x(b.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(vt||ze),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!D.attributes.uv&&(ne||xt),fog:!!W,useFog:b.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:gt,skinning:F.isSkinnedMesh===!0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:et,morphTextureStride:pt,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:Gt,decodeVideoTexture:ne&&b.map.isVideoTexture===!0&&re.getTransfer(b.map.colorSpace)===pe,decodeVideoTextureEmissive:Mt&&b.emissiveMap.isVideoTexture===!0&&re.getTransfer(b.emissiveMap.colorSpace)===pe,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Re,flipSided:b.side===un,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:_t&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(_t&&b.extensions.multiDraw===!0||Ct)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return we.vertexUv1s=c.has(1),we.vertexUv2s=c.has(2),we.vertexUv3s=c.has(3),c.clear(),we}function p(b){let w=[];if(b.shaderID?w.push(b.shaderID):(w.push(b.customVertexShaderID),w.push(b.customFragmentShaderID)),b.defines!==void 0)for(let R in b.defines)w.push(R),w.push(b.defines[R]);return b.isRawShaderMaterial===!1&&(_(w,b),y(w,b),w.push(n.outputColorSpace)),w.push(b.customProgramCacheKey),w.join()}function _(b,w){b.push(w.precision),b.push(w.outputColorSpace),b.push(w.envMapMode),b.push(w.envMapCubeUVHeight),b.push(w.mapUv),b.push(w.alphaMapUv),b.push(w.lightMapUv),b.push(w.aoMapUv),b.push(w.bumpMapUv),b.push(w.normalMapUv),b.push(w.displacementMapUv),b.push(w.emissiveMapUv),b.push(w.metalnessMapUv),b.push(w.roughnessMapUv),b.push(w.anisotropyMapUv),b.push(w.clearcoatMapUv),b.push(w.clearcoatNormalMapUv),b.push(w.clearcoatRoughnessMapUv),b.push(w.iridescenceMapUv),b.push(w.iridescenceThicknessMapUv),b.push(w.sheenColorMapUv),b.push(w.sheenRoughnessMapUv),b.push(w.specularMapUv),b.push(w.specularColorMapUv),b.push(w.specularIntensityMapUv),b.push(w.transmissionMapUv),b.push(w.thicknessMapUv),b.push(w.combine),b.push(w.fogExp2),b.push(w.sizeAttenuation),b.push(w.morphTargetsCount),b.push(w.morphAttributeCount),b.push(w.numDirLights),b.push(w.numPointLights),b.push(w.numSpotLights),b.push(w.numSpotLightMaps),b.push(w.numHemiLights),b.push(w.numRectAreaLights),b.push(w.numDirLightShadows),b.push(w.numPointLightShadows),b.push(w.numSpotLightShadows),b.push(w.numSpotLightShadowsWithMaps),b.push(w.numLightProbes),b.push(w.shadowMapType),b.push(w.toneMapping),b.push(w.numClippingPlanes),b.push(w.numClipIntersection),b.push(w.depthPacking)}function y(b,w){a.disableAll(),w.supportsVertexTextures&&a.enable(0),w.instancing&&a.enable(1),w.instancingColor&&a.enable(2),w.instancingMorph&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),w.dispersion&&a.enable(20),w.batchingColor&&a.enable(21),w.gradientMap&&a.enable(22),b.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),b.push(a.mask)}function v(b){let w=m[b.type],R;if(w){let L=xi[w];R=L0.clone(L.uniforms)}else R=b.uniforms;return R}function S(b,w){let R;for(let L=0,F=h.length;L<F;L++){let W=h[L];if(W.cacheKey===w){R=W,++R.usedTimes;break}}return R===void 0&&(R=new pw(n,w,b,s),h.push(R)),R}function M(b){if(--b.usedTimes===0){let w=h.indexOf(b);h[w]=h[h.length-1],h.pop(),b.destroy()}}function A(b){l.remove(b)}function C(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:v,acquireProgram:S,releaseProgram:M,releaseShaderCache:A,programs:h,dispose:C}}function xw(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,l){n.get(o)[a]=l}function s(){n=new WeakMap}return{has:t,get:e,remove:i,update:r,dispose:s}}function yw(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function nm(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function im(){let n=[],t=0,e=[],i=[],r=[];function s(){t=0,e.length=0,i.length=0,r.length=0}function o(f,u,d,m,x,g){let p=n[t];return p===void 0?(p={id:f.id,object:f,geometry:u,material:d,groupOrder:m,renderOrder:f.renderOrder,z:x,group:g},n[t]=p):(p.id=f.id,p.object=f,p.geometry=u,p.material=d,p.groupOrder=m,p.renderOrder=f.renderOrder,p.z=x,p.group=g),t++,p}function a(f,u,d,m,x,g){let p=o(f,u,d,m,x,g);d.transmission>0?i.push(p):d.transparent===!0?r.push(p):e.push(p)}function l(f,u,d,m,x,g){let p=o(f,u,d,m,x,g);d.transmission>0?i.unshift(p):d.transparent===!0?r.unshift(p):e.unshift(p)}function c(f,u){e.length>1&&e.sort(f||yw),i.length>1&&i.sort(u||nm),r.length>1&&r.sort(u||nm)}function h(){for(let f=t,u=n.length;f<u;f++){let d=n[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:r,init:s,push:a,unshift:l,finish:h,sort:c}}function _w(){let n=new WeakMap;function t(i,r){let s=n.get(i),o;return s===void 0?(o=new im,n.set(i,[o])):r>=s.length?(o=new im,s.push(o)):o=s[r],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function vw(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new N,color:new bt};break;case"SpotLight":e={position:new N,direction:new N,color:new bt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new bt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new bt,groundColor:new bt};break;case"RectAreaLight":e={color:new bt,position:new N,halfWidth:new N,halfHeight:new N};break}return n[t.id]=e,e}}}function Mw(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var ww=0;function bw(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Sw(n){let t=new vw,e=Mw(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new N);let r=new N,s=new Me,o=new Me;function a(c){let h=0,f=0,u=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let d=0,m=0,x=0,g=0,p=0,_=0,y=0,v=0,S=0,M=0,A=0;c.sort(bw);for(let b=0,w=c.length;b<w;b++){let R=c[b],L=R.color,F=R.intensity,W=R.distance,D=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=L.r*F,f+=L.g*F,u+=L.b*F;else if(R.isLightProbe){for(let O=0;O<9;O++)i.probe[O].addScaledVector(R.sh.coefficients[O],F);A++}else if(R.isDirectionalLight){let O=t.get(R);if(O.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let G=R.shadow,P=e.get(R);P.shadowIntensity=G.intensity,P.shadowBias=G.bias,P.shadowNormalBias=G.normalBias,P.shadowRadius=G.radius,P.shadowMapSize=G.mapSize,i.directionalShadow[d]=P,i.directionalShadowMap[d]=D,i.directionalShadowMatrix[d]=R.shadow.matrix,_++}i.directional[d]=O,d++}else if(R.isSpotLight){let O=t.get(R);O.position.setFromMatrixPosition(R.matrixWorld),O.color.copy(L).multiplyScalar(F),O.distance=W,O.coneCos=Math.cos(R.angle),O.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),O.decay=R.decay,i.spot[x]=O;let G=R.shadow;if(R.map&&(i.spotLightMap[S]=R.map,S++,G.updateMatrices(R),R.castShadow&&M++),i.spotLightMatrix[x]=G.matrix,R.castShadow){let P=e.get(R);P.shadowIntensity=G.intensity,P.shadowBias=G.bias,P.shadowNormalBias=G.normalBias,P.shadowRadius=G.radius,P.shadowMapSize=G.mapSize,i.spotShadow[x]=P,i.spotShadowMap[x]=D,v++}x++}else if(R.isRectAreaLight){let O=t.get(R);O.color.copy(L).multiplyScalar(F),O.halfWidth.set(R.width*.5,0,0),O.halfHeight.set(0,R.height*.5,0),i.rectArea[g]=O,g++}else if(R.isPointLight){let O=t.get(R);if(O.color.copy(R.color).multiplyScalar(R.intensity),O.distance=R.distance,O.decay=R.decay,R.castShadow){let G=R.shadow,P=e.get(R);P.shadowIntensity=G.intensity,P.shadowBias=G.bias,P.shadowNormalBias=G.normalBias,P.shadowRadius=G.radius,P.shadowMapSize=G.mapSize,P.shadowCameraNear=G.camera.near,P.shadowCameraFar=G.camera.far,i.pointShadow[m]=P,i.pointShadowMap[m]=D,i.pointShadowMatrix[m]=R.shadow.matrix,y++}i.point[m]=O,m++}else if(R.isHemisphereLight){let O=t.get(R);O.skyColor.copy(R.color).multiplyScalar(F),O.groundColor.copy(R.groundColor).multiplyScalar(F),i.hemi[p]=O,p++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ht.LTC_FLOAT_1,i.rectAreaLTC2=ht.LTC_FLOAT_2):(i.rectAreaLTC1=ht.LTC_HALF_1,i.rectAreaLTC2=ht.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=u;let C=i.hash;(C.directionalLength!==d||C.pointLength!==m||C.spotLength!==x||C.rectAreaLength!==g||C.hemiLength!==p||C.numDirectionalShadows!==_||C.numPointShadows!==y||C.numSpotShadows!==v||C.numSpotMaps!==S||C.numLightProbes!==A)&&(i.directional.length=d,i.spot.length=x,i.rectArea.length=g,i.point.length=m,i.hemi.length=p,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=_,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=v+S-M,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=M,i.numLightProbes=A,C.directionalLength=d,C.pointLength=m,C.spotLength=x,C.rectAreaLength=g,C.hemiLength=p,C.numDirectionalShadows=_,C.numPointShadows=y,C.numSpotShadows=v,C.numSpotMaps=S,C.numLightProbes=A,i.version=ww++)}function l(c,h){let f=0,u=0,d=0,m=0,x=0,g=h.matrixWorldInverse;for(let p=0,_=c.length;p<_;p++){let y=c[p];if(y.isDirectionalLight){let v=i.directional[f];v.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(g),f++}else if(y.isSpotLight){let v=i.spot[d];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(g),d++}else if(y.isRectAreaLight){let v=i.rectArea[m];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(g),o.identity(),s.copy(y.matrixWorld),s.premultiply(g),o.extractRotation(s),v.halfWidth.set(y.width*.5,0,0),v.halfHeight.set(0,y.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),m++}else if(y.isPointLight){let v=i.point[u];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(g),u++}else if(y.isHemisphereLight){let v=i.hemi[x];v.direction.setFromMatrixPosition(y.matrixWorld),v.direction.transformDirection(g),x++}}}return{setup:a,setupView:l,state:i}}function rm(n){let t=new Sw(n),e=[],i=[];function r(h){c.camera=h,e.length=0,i.length=0}function s(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function Tw(n){let t=new WeakMap;function e(r,s=0){let o=t.get(r),a;return o===void 0?(a=new rm(n),t.set(r,[a])):s>=o.length?(a=new rm(n),o.push(a)):a=o[s],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var Aw=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ew=`uniform sampler2D shadow_pass;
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
}`;function Cw(n,t,e){let i=new qs,r=new kt,s=new kt,o=new oe,a=new $c({depthPacking:M0}),l=new Jc,c={},h=e.maxTextureSize,f={[zi]:un,[un]:zi,[Re]:Re},u=new Fe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new kt},radius:{value:4}},vertexShader:Aw,fragmentShader:Ew}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let m=new ce;m.setAttribute("position",new me(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new St(m,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Nu;let p=this.type;this.render=function(M,A,C){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||M.length===0)return;let b=n.getRenderTarget(),w=n.getActiveCubeFace(),R=n.getActiveMipmapLevel(),L=n.state;L.setBlending(Oi),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let F=p!==gi&&this.type===gi,W=p===gi&&this.type!==gi;for(let D=0,O=M.length;D<O;D++){let G=M[D],P=G.shadow;if(P===void 0){console.warn("THREE.WebGLShadowMap:",G,"has no shadow.");continue}if(P.autoUpdate===!1&&P.needsUpdate===!1)continue;r.copy(P.mapSize);let X=P.getFrameExtents();if(r.multiply(X),s.copy(P.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/X.x),r.x=s.x*X.x,P.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/X.y),r.y=s.y*X.y,P.mapSize.y=s.y)),P.map===null||F===!0||W===!0){let et=this.type!==gi?{minFilter:mn,magFilter:mn}:{};P.map!==null&&P.map.dispose(),P.map=new Un(r.x,r.y,et),P.map.texture.name=G.name+".shadowMap",P.camera.updateProjectionMatrix()}n.setRenderTarget(P.map),n.clear();let $=P.getViewportCount();for(let et=0;et<$;et++){let pt=P.getViewport(et);o.set(s.x*pt.x,s.y*pt.y,s.x*pt.z,s.y*pt.w),L.viewport(o),P.updateMatrices(G,et),i=P.getFrustum(),v(A,C,P.camera,G,this.type)}P.isPointLightShadow!==!0&&this.type===gi&&_(P,C),P.needsUpdate=!1}p=this.type,g.needsUpdate=!1,n.setRenderTarget(b,w,R)};function _(M,A){let C=t.update(x);u.defines.VSM_SAMPLES!==M.blurSamples&&(u.defines.VSM_SAMPLES=M.blurSamples,d.defines.VSM_SAMPLES=M.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new Un(r.x,r.y)),u.uniforms.shadow_pass.value=M.map.texture,u.uniforms.resolution.value=M.mapSize,u.uniforms.radius.value=M.radius,n.setRenderTarget(M.mapPass),n.clear(),n.renderBufferDirect(A,null,C,u,x,null),d.uniforms.shadow_pass.value=M.mapPass.texture,d.uniforms.resolution.value=M.mapSize,d.uniforms.radius.value=M.radius,n.setRenderTarget(M.map),n.clear(),n.renderBufferDirect(A,null,C,d,x,null)}function y(M,A,C,b){let w=null,R=C.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(R!==void 0)w=R;else if(w=C.isPointLight===!0?l:a,n.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let L=w.uuid,F=A.uuid,W=c[L];W===void 0&&(W={},c[L]=W);let D=W[F];D===void 0&&(D=w.clone(),W[F]=D,A.addEventListener("dispose",S)),w=D}if(w.visible=A.visible,w.wireframe=A.wireframe,b===gi?w.side=A.shadowSide!==null?A.shadowSide:A.side:w.side=A.shadowSide!==null?A.shadowSide:f[A.side],w.alphaMap=A.alphaMap,w.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,w.map=A.map,w.clipShadows=A.clipShadows,w.clippingPlanes=A.clippingPlanes,w.clipIntersection=A.clipIntersection,w.displacementMap=A.displacementMap,w.displacementScale=A.displacementScale,w.displacementBias=A.displacementBias,w.wireframeLinewidth=A.wireframeLinewidth,w.linewidth=A.linewidth,C.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let L=n.properties.get(w);L.light=C}return w}function v(M,A,C,b,w){if(M.visible===!1)return;if(M.layers.test(A.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&w===gi)&&(!M.frustumCulled||i.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,M.matrixWorld);let F=t.update(M),W=M.material;if(Array.isArray(W)){let D=F.groups;for(let O=0,G=D.length;O<G;O++){let P=D[O],X=W[P.materialIndex];if(X&&X.visible){let $=y(M,X,b,w);M.onBeforeShadow(n,M,A,C,F,$,P),n.renderBufferDirect(C,null,F,$,M,P),M.onAfterShadow(n,M,A,C,F,$,P)}}}else if(W.visible){let D=y(M,W,b,w);M.onBeforeShadow(n,M,A,C,F,D,null),n.renderBufferDirect(C,null,F,D,M,null),M.onAfterShadow(n,M,A,C,F,D,null)}}let L=M.children;for(let F=0,W=L.length;F<W;F++)v(L[F],A,C,b,w)}function S(M){M.target.removeEventListener("dispose",S);for(let C in c){let b=c[C],w=M.target.uuid;w in b&&(b[w].dispose(),delete b[w])}}}var Rw={[al]:cl,[ll]:fl,[hl]:dl,[kr]:ul,[cl]:al,[fl]:ll,[dl]:hl,[ul]:kr};function Iw(n,t){function e(){let k=!1,at=new oe,lt=null,xt=new oe(0,0,0,0);return{setMask:function(it){lt!==it&&!k&&(n.colorMask(it,it,it,it),lt=it)},setLocked:function(it){k=it},setClear:function(it,j,_t,Gt,we){we===!0&&(it*=Gt,j*=Gt,_t*=Gt),at.set(it,j,_t,Gt),xt.equals(at)===!1&&(n.clearColor(it,j,_t,Gt),xt.copy(at))},reset:function(){k=!1,lt=null,xt.set(-1,0,0,0)}}}function i(){let k=!1,at=!1,lt=null,xt=null,it=null;return{setReversed:function(j){if(at!==j){let _t=t.get("EXT_clip_control");j?_t.clipControlEXT(_t.LOWER_LEFT_EXT,_t.ZERO_TO_ONE_EXT):_t.clipControlEXT(_t.LOWER_LEFT_EXT,_t.NEGATIVE_ONE_TO_ONE_EXT),at=j;let Gt=it;it=null,this.setClear(Gt)}},getReversed:function(){return at},setTest:function(j){j?tt(n.DEPTH_TEST):gt(n.DEPTH_TEST)},setMask:function(j){lt!==j&&!k&&(n.depthMask(j),lt=j)},setFunc:function(j){if(at&&(j=Rw[j]),xt!==j){switch(j){case al:n.depthFunc(n.NEVER);break;case cl:n.depthFunc(n.ALWAYS);break;case ll:n.depthFunc(n.LESS);break;case kr:n.depthFunc(n.LEQUAL);break;case hl:n.depthFunc(n.EQUAL);break;case ul:n.depthFunc(n.GEQUAL);break;case fl:n.depthFunc(n.GREATER);break;case dl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}xt=j}},setLocked:function(j){k=j},setClear:function(j){it!==j&&(at&&(j=1-j),n.clearDepth(j),it=j)},reset:function(){k=!1,lt=null,xt=null,it=null,at=!1}}}function r(){let k=!1,at=null,lt=null,xt=null,it=null,j=null,_t=null,Gt=null,we=null;return{setTest:function(he){k||(he?tt(n.STENCIL_TEST):gt(n.STENCIL_TEST))},setMask:function(he){at!==he&&!k&&(n.stencilMask(he),at=he)},setFunc:function(he,Ti,ci){(lt!==he||xt!==Ti||it!==ci)&&(n.stencilFunc(he,Ti,ci),lt=he,xt=Ti,it=ci)},setOp:function(he,Ti,ci){(j!==he||_t!==Ti||Gt!==ci)&&(n.stencilOp(he,Ti,ci),j=he,_t=Ti,Gt=ci)},setLocked:function(he){k=he},setClear:function(he){we!==he&&(n.clearStencil(he),we=he)},reset:function(){k=!1,at=null,lt=null,xt=null,it=null,j=null,_t=null,Gt=null,we=null}}}let s=new e,o=new i,a=new r,l=new WeakMap,c=new WeakMap,h={},f={},u=new WeakMap,d=[],m=null,x=!1,g=null,p=null,_=null,y=null,v=null,S=null,M=null,A=new bt(0,0,0),C=0,b=!1,w=null,R=null,L=null,F=null,W=null,D=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,G=0,P=n.getParameter(n.VERSION);P.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(P)[1]),O=G>=1):P.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(P)[1]),O=G>=2);let X=null,$={},et=n.getParameter(n.SCISSOR_BOX),pt=n.getParameter(n.VIEWPORT),Pt=new oe().fromArray(et),Zt=new oe().fromArray(pt);function Dt(k,at,lt,xt){let it=new Uint8Array(4),j=n.createTexture();n.bindTexture(k,j),n.texParameteri(k,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(k,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let _t=0;_t<lt;_t++)k===n.TEXTURE_3D||k===n.TEXTURE_2D_ARRAY?n.texImage3D(at,0,n.RGBA,1,1,xt,0,n.RGBA,n.UNSIGNED_BYTE,it):n.texImage2D(at+_t,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,it);return j}let Z={};Z[n.TEXTURE_2D]=Dt(n.TEXTURE_2D,n.TEXTURE_2D,1),Z[n.TEXTURE_CUBE_MAP]=Dt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z[n.TEXTURE_2D_ARRAY]=Dt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Z[n.TEXTURE_3D]=Dt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),tt(n.DEPTH_TEST),o.setFunc(kr),Ot(!1),vt(Uu),tt(n.CULL_FACE),Te(Oi);function tt(k){h[k]!==!0&&(n.enable(k),h[k]=!0)}function gt(k){h[k]!==!1&&(n.disable(k),h[k]=!1)}function Nt(k,at){return f[k]!==at?(n.bindFramebuffer(k,at),f[k]=at,k===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=at),k===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=at),!0):!1}function Ct(k,at){let lt=d,xt=!1;if(k){lt=u.get(at),lt===void 0&&(lt=[],u.set(at,lt));let it=k.textures;if(lt.length!==it.length||lt[0]!==n.COLOR_ATTACHMENT0){for(let j=0,_t=it.length;j<_t;j++)lt[j]=n.COLOR_ATTACHMENT0+j;lt.length=it.length,xt=!0}}else lt[0]!==n.BACK&&(lt[0]=n.BACK,xt=!0);xt&&n.drawBuffers(lt)}function ne(k){return m!==k?(n.useProgram(k),m=k,!0):!1}let Qe={[sr]:n.FUNC_ADD,[Yp]:n.FUNC_SUBTRACT,[Zp]:n.FUNC_REVERSE_SUBTRACT};Qe[$p]=n.MIN,Qe[Jp]=n.MAX;let z={[Kp]:n.ZERO,[jp]:n.ONE,[Qp]:n.SRC_COLOR,[kc]:n.SRC_ALPHA,[s0]:n.SRC_ALPHA_SATURATE,[i0]:n.DST_COLOR,[e0]:n.DST_ALPHA,[t0]:n.ONE_MINUS_SRC_COLOR,[Oc]:n.ONE_MINUS_SRC_ALPHA,[r0]:n.ONE_MINUS_DST_COLOR,[n0]:n.ONE_MINUS_DST_ALPHA,[o0]:n.CONSTANT_COLOR,[a0]:n.ONE_MINUS_CONSTANT_COLOR,[c0]:n.CONSTANT_ALPHA,[l0]:n.ONE_MINUS_CONSTANT_ALPHA};function Te(k,at,lt,xt,it,j,_t,Gt,we,he){if(k===Oi){x===!0&&(gt(n.BLEND),x=!1);return}if(x===!1&&(tt(n.BLEND),x=!0),k!==qp){if(k!==g||he!==b){if((p!==sr||v!==sr)&&(n.blendEquation(n.FUNC_ADD),p=sr,v=sr),he)switch(k){case Fr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case hr:n.blendFunc(n.ONE,n.ONE);break;case Fu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ku:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case Fr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case hr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Fu:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ku:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}_=null,y=null,S=null,M=null,A.set(0,0,0),C=0,g=k,b=he}return}it=it||at,j=j||lt,_t=_t||xt,(at!==p||it!==v)&&(n.blendEquationSeparate(Qe[at],Qe[it]),p=at,v=it),(lt!==_||xt!==y||j!==S||_t!==M)&&(n.blendFuncSeparate(z[lt],z[xt],z[j],z[_t]),_=lt,y=xt,S=j,M=_t),(Gt.equals(A)===!1||we!==C)&&(n.blendColor(Gt.r,Gt.g,Gt.b,we),A.copy(Gt),C=we),g=k,b=!1}function Ht(k,at){k.side===Re?gt(n.CULL_FACE):tt(n.CULL_FACE);let lt=k.side===un;at&&(lt=!lt),Ot(lt),k.blending===Fr&&k.transparent===!1?Te(Oi):Te(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),s.setMask(k.colorWrite);let xt=k.stencilWrite;a.setTest(xt),xt&&(a.setMask(k.stencilWriteMask),a.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),a.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),Mt(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?tt(n.SAMPLE_ALPHA_TO_COVERAGE):gt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ot(k){w!==k&&(k?n.frontFace(n.CW):n.frontFace(n.CCW),w=k)}function vt(k){k!==Hp?(tt(n.CULL_FACE),k!==R&&(k===Uu?n.cullFace(n.BACK):k===Wp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):gt(n.CULL_FACE),R=k}function Ae(k){k!==L&&(O&&n.lineWidth(k),L=k)}function Mt(k,at,lt){k?(tt(n.POLYGON_OFFSET_FILL),(F!==at||W!==lt)&&(n.polygonOffset(at,lt),F=at,W=lt)):gt(n.POLYGON_OFFSET_FILL)}function $t(k){k?tt(n.SCISSOR_TEST):gt(n.SCISSOR_TEST)}function He(k){k===void 0&&(k=n.TEXTURE0+D-1),X!==k&&(n.activeTexture(k),X=k)}function ze(k,at,lt){lt===void 0&&(X===null?lt=n.TEXTURE0+D-1:lt=X);let xt=$[lt];xt===void 0&&(xt={type:void 0,texture:void 0},$[lt]=xt),(xt.type!==k||xt.texture!==at)&&(X!==lt&&(n.activeTexture(lt),X=lt),n.bindTexture(k,at||Z[k]),xt.type=k,xt.texture=at)}function I(){let k=$[X];k!==void 0&&k.type!==void 0&&(n.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function T(){try{n.compressedTexImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function H(){try{n.compressedTexImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function K(){try{n.texSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function nt(){try{n.texSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function J(){try{n.compressedTexSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Et(){try{n.compressedTexSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ct(){try{n.texStorage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function wt(){try{n.texStorage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Tt(){try{n.texImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ot(){try{n.texImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function dt(k){Pt.equals(k)===!1&&(n.scissor(k.x,k.y,k.z,k.w),Pt.copy(k))}function Ft(k){Zt.equals(k)===!1&&(n.viewport(k.x,k.y,k.z,k.w),Zt.copy(k))}function At(k,at){let lt=c.get(at);lt===void 0&&(lt=new WeakMap,c.set(at,lt));let xt=lt.get(k);xt===void 0&&(xt=n.getUniformBlockIndex(at,k.name),lt.set(k,xt))}function ut(k,at){let xt=c.get(at).get(k);l.get(at)!==xt&&(n.uniformBlockBinding(at,xt,k.__bindingPointIndex),l.set(at,xt))}function qt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},X=null,$={},f={},u=new WeakMap,d=[],m=null,x=!1,g=null,p=null,_=null,y=null,v=null,S=null,M=null,A=new bt(0,0,0),C=0,b=!1,w=null,R=null,L=null,F=null,W=null,Pt.set(0,0,n.canvas.width,n.canvas.height),Zt.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:tt,disable:gt,bindFramebuffer:Nt,drawBuffers:Ct,useProgram:ne,setBlending:Te,setMaterial:Ht,setFlipSided:Ot,setCullFace:vt,setLineWidth:Ae,setPolygonOffset:Mt,setScissorTest:$t,activeTexture:He,bindTexture:ze,unbindTexture:I,compressedTexImage2D:T,compressedTexImage3D:H,texImage2D:Tt,texImage3D:ot,updateUBOMapping:At,uniformBlockBinding:ut,texStorage2D:ct,texStorage3D:wt,texSubImage2D:K,texSubImage3D:nt,compressedTexSubImage2D:J,compressedTexSubImage3D:Et,scissor:dt,viewport:Ft,reset:qt}}function Pw(n,t,e,i,r,s,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new kt,h=new WeakMap,f,u=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(I,T){return d?new OffscreenCanvas(I,T):Vo("canvas")}function x(I,T,H){let K=1,nt=ze(I);if((nt.width>H||nt.height>H)&&(K=H/Math.max(nt.width,nt.height)),K<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let J=Math.floor(K*nt.width),Et=Math.floor(K*nt.height);f===void 0&&(f=m(J,Et));let ct=T?m(J,Et):f;return ct.width=J,ct.height=Et,ct.getContext("2d").drawImage(I,0,0,J,Et),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+J+"x"+Et+")."),ct}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),I;return I}function g(I){return I.generateMipmaps}function p(I){n.generateMipmap(I)}function _(I){return I.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?n.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(I,T,H,K,nt=!1){if(I!==null){if(n[I]!==void 0)return n[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let J=T;if(T===n.RED&&(H===n.FLOAT&&(J=n.R32F),H===n.HALF_FLOAT&&(J=n.R16F),H===n.UNSIGNED_BYTE&&(J=n.R8)),T===n.RED_INTEGER&&(H===n.UNSIGNED_BYTE&&(J=n.R8UI),H===n.UNSIGNED_SHORT&&(J=n.R16UI),H===n.UNSIGNED_INT&&(J=n.R32UI),H===n.BYTE&&(J=n.R8I),H===n.SHORT&&(J=n.R16I),H===n.INT&&(J=n.R32I)),T===n.RG&&(H===n.FLOAT&&(J=n.RG32F),H===n.HALF_FLOAT&&(J=n.RG16F),H===n.UNSIGNED_BYTE&&(J=n.RG8)),T===n.RG_INTEGER&&(H===n.UNSIGNED_BYTE&&(J=n.RG8UI),H===n.UNSIGNED_SHORT&&(J=n.RG16UI),H===n.UNSIGNED_INT&&(J=n.RG32UI),H===n.BYTE&&(J=n.RG8I),H===n.SHORT&&(J=n.RG16I),H===n.INT&&(J=n.RG32I)),T===n.RGB_INTEGER&&(H===n.UNSIGNED_BYTE&&(J=n.RGB8UI),H===n.UNSIGNED_SHORT&&(J=n.RGB16UI),H===n.UNSIGNED_INT&&(J=n.RGB32UI),H===n.BYTE&&(J=n.RGB8I),H===n.SHORT&&(J=n.RGB16I),H===n.INT&&(J=n.RGB32I)),T===n.RGBA_INTEGER&&(H===n.UNSIGNED_BYTE&&(J=n.RGBA8UI),H===n.UNSIGNED_SHORT&&(J=n.RGBA16UI),H===n.UNSIGNED_INT&&(J=n.RGBA32UI),H===n.BYTE&&(J=n.RGBA8I),H===n.SHORT&&(J=n.RGBA16I),H===n.INT&&(J=n.RGBA32I)),T===n.RGB&&(H===n.UNSIGNED_INT_5_9_9_9_REV&&(J=n.RGB9_E5),H===n.UNSIGNED_INT_10F_11F_11F_REV&&(J=n.R11F_G11F_B10F)),T===n.RGBA){let Et=nt?ko:re.getTransfer(K);H===n.FLOAT&&(J=n.RGBA32F),H===n.HALF_FLOAT&&(J=n.RGBA16F),H===n.UNSIGNED_BYTE&&(J=Et===pe?n.SRGB8_ALPHA8:n.RGBA8),H===n.UNSIGNED_SHORT_4_4_4_4&&(J=n.RGBA4),H===n.UNSIGNED_SHORT_5_5_5_1&&(J=n.RGB5_A1)}return(J===n.R16F||J===n.R32F||J===n.RG16F||J===n.RG32F||J===n.RGBA16F||J===n.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function v(I,T){let H;return I?T===null||T===fr||T===Ks?H=n.DEPTH24_STENCIL8:T===jn?H=n.DEPTH32F_STENCIL8:T===$s&&(H=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===fr||T===Ks?H=n.DEPTH_COMPONENT24:T===jn?H=n.DEPTH_COMPONENT32F:T===$s&&(H=n.DEPTH_COMPONENT16),H}function S(I,T){return g(I)===!0||I.isFramebufferTexture&&I.minFilter!==mn&&I.minFilter!==$e?Math.log2(Math.max(T.width,T.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?T.mipmaps.length:1}function M(I){let T=I.target;T.removeEventListener("dispose",M),C(T),T.isVideoTexture&&h.delete(T)}function A(I){let T=I.target;T.removeEventListener("dispose",A),w(T)}function C(I){let T=i.get(I);if(T.__webglInit===void 0)return;let H=I.source,K=u.get(H);if(K){let nt=K[T.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&b(I),Object.keys(K).length===0&&u.delete(H)}i.remove(I)}function b(I){let T=i.get(I);n.deleteTexture(T.__webglTexture);let H=I.source,K=u.get(H);delete K[T.__cacheKey],o.memory.textures--}function w(I){let T=i.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),i.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(T.__webglFramebuffer[K]))for(let nt=0;nt<T.__webglFramebuffer[K].length;nt++)n.deleteFramebuffer(T.__webglFramebuffer[K][nt]);else n.deleteFramebuffer(T.__webglFramebuffer[K]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[K])}else{if(Array.isArray(T.__webglFramebuffer))for(let K=0;K<T.__webglFramebuffer.length;K++)n.deleteFramebuffer(T.__webglFramebuffer[K]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let K=0;K<T.__webglColorRenderbuffer.length;K++)T.__webglColorRenderbuffer[K]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[K]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let H=I.textures;for(let K=0,nt=H.length;K<nt;K++){let J=i.get(H[K]);J.__webglTexture&&(n.deleteTexture(J.__webglTexture),o.memory.textures--),i.remove(H[K])}i.remove(I)}let R=0;function L(){R=0}function F(){let I=R;return I>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+r.maxTextures),R+=1,I}function W(I){let T=[];return T.push(I.wrapS),T.push(I.wrapT),T.push(I.wrapR||0),T.push(I.magFilter),T.push(I.minFilter),T.push(I.anisotropy),T.push(I.internalFormat),T.push(I.format),T.push(I.type),T.push(I.generateMipmaps),T.push(I.premultiplyAlpha),T.push(I.flipY),T.push(I.unpackAlignment),T.push(I.colorSpace),T.join()}function D(I,T){let H=i.get(I);if(I.isVideoTexture&&$t(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&H.__version!==I.version){let K=I.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(H,I,T);return}}else I.isExternalTexture&&(H.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,H.__webglTexture,n.TEXTURE0+T)}function O(I,T){let H=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&H.__version!==I.version){Z(H,I,T);return}e.bindTexture(n.TEXTURE_2D_ARRAY,H.__webglTexture,n.TEXTURE0+T)}function G(I,T){let H=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&H.__version!==I.version){Z(H,I,T);return}e.bindTexture(n.TEXTURE_3D,H.__webglTexture,n.TEXTURE0+T)}function P(I,T){let H=i.get(I);if(I.version>0&&H.__version!==I.version){tt(H,I,T);return}e.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture,n.TEXTURE0+T)}let X={[Bs]:n.REPEAT,[ir]:n.CLAMP_TO_EDGE,[Bc]:n.MIRRORED_REPEAT},$={[mn]:n.NEAREST,[_0]:n.NEAREST_MIPMAP_NEAREST,[ha]:n.NEAREST_MIPMAP_LINEAR,[$e]:n.LINEAR,[gl]:n.LINEAR_MIPMAP_NEAREST,[ur]:n.LINEAR_MIPMAP_LINEAR},et={[b0]:n.NEVER,[R0]:n.ALWAYS,[S0]:n.LESS,[$u]:n.LEQUAL,[T0]:n.EQUAL,[C0]:n.GEQUAL,[A0]:n.GREATER,[E0]:n.NOTEQUAL};function pt(I,T){if(T.type===jn&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===$e||T.magFilter===gl||T.magFilter===ha||T.magFilter===ur||T.minFilter===$e||T.minFilter===gl||T.minFilter===ha||T.minFilter===ur)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(I,n.TEXTURE_WRAP_S,X[T.wrapS]),n.texParameteri(I,n.TEXTURE_WRAP_T,X[T.wrapT]),(I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY)&&n.texParameteri(I,n.TEXTURE_WRAP_R,X[T.wrapR]),n.texParameteri(I,n.TEXTURE_MAG_FILTER,$[T.magFilter]),n.texParameteri(I,n.TEXTURE_MIN_FILTER,$[T.minFilter]),T.compareFunction&&(n.texParameteri(I,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(I,n.TEXTURE_COMPARE_FUNC,et[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===mn||T.minFilter!==ha&&T.minFilter!==ur||T.type===jn&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let H=t.get("EXT_texture_filter_anisotropic");n.texParameterf(I,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,r.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function Pt(I,T){let H=!1;I.__webglInit===void 0&&(I.__webglInit=!0,T.addEventListener("dispose",M));let K=T.source,nt=u.get(K);nt===void 0&&(nt={},u.set(K,nt));let J=W(T);if(J!==I.__cacheKey){nt[J]===void 0&&(nt[J]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,H=!0),nt[J].usedTimes++;let Et=nt[I.__cacheKey];Et!==void 0&&(nt[I.__cacheKey].usedTimes--,Et.usedTimes===0&&b(T)),I.__cacheKey=J,I.__webglTexture=nt[J].texture}return H}function Zt(I,T,H){return Math.floor(Math.floor(I/H)/T)}function Dt(I,T,H,K){let J=I.updateRanges;if(J.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,T.width,T.height,H,K,T.data);else{J.sort((ot,dt)=>ot.start-dt.start);let Et=0;for(let ot=1;ot<J.length;ot++){let dt=J[Et],Ft=J[ot],At=dt.start+dt.count,ut=Zt(Ft.start,T.width,4),qt=Zt(dt.start,T.width,4);Ft.start<=At+1&&ut===qt&&Zt(Ft.start+Ft.count-1,T.width,4)===ut?dt.count=Math.max(dt.count,Ft.start+Ft.count-dt.start):(++Et,J[Et]=Ft)}J.length=Et+1;let ct=n.getParameter(n.UNPACK_ROW_LENGTH),wt=n.getParameter(n.UNPACK_SKIP_PIXELS),Tt=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,T.width);for(let ot=0,dt=J.length;ot<dt;ot++){let Ft=J[ot],At=Math.floor(Ft.start/4),ut=Math.ceil(Ft.count/4),qt=At%T.width,k=Math.floor(At/T.width),at=ut,lt=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,qt),n.pixelStorei(n.UNPACK_SKIP_ROWS,k),e.texSubImage2D(n.TEXTURE_2D,0,qt,k,at,lt,H,K,T.data)}I.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,ct),n.pixelStorei(n.UNPACK_SKIP_PIXELS,wt),n.pixelStorei(n.UNPACK_SKIP_ROWS,Tt)}}function Z(I,T,H){let K=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(K=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(K=n.TEXTURE_3D);let nt=Pt(I,T),J=T.source;e.bindTexture(K,I.__webglTexture,n.TEXTURE0+H);let Et=i.get(J);if(J.version!==Et.__version||nt===!0){e.activeTexture(n.TEXTURE0+H);let ct=re.getPrimaries(re.workingColorSpace),wt=T.colorSpace===Qn?null:re.getPrimaries(T.colorSpace),Tt=T.colorSpace===Qn||ct===wt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Tt);let ot=x(T.image,!1,r.maxTextureSize);ot=He(T,ot);let dt=s.convert(T.format,T.colorSpace),Ft=s.convert(T.type),At=y(T.internalFormat,dt,Ft,T.colorSpace,T.isVideoTexture);pt(K,T);let ut,qt=T.mipmaps,k=T.isVideoTexture!==!0,at=Et.__version===void 0||nt===!0,lt=J.dataReady,xt=S(T,ot);if(T.isDepthTexture)At=v(T.format===js,T.type),at&&(k?e.texStorage2D(n.TEXTURE_2D,1,At,ot.width,ot.height):e.texImage2D(n.TEXTURE_2D,0,At,ot.width,ot.height,0,dt,Ft,null));else if(T.isDataTexture)if(qt.length>0){k&&at&&e.texStorage2D(n.TEXTURE_2D,xt,At,qt[0].width,qt[0].height);for(let it=0,j=qt.length;it<j;it++)ut=qt[it],k?lt&&e.texSubImage2D(n.TEXTURE_2D,it,0,0,ut.width,ut.height,dt,Ft,ut.data):e.texImage2D(n.TEXTURE_2D,it,At,ut.width,ut.height,0,dt,Ft,ut.data);T.generateMipmaps=!1}else k?(at&&e.texStorage2D(n.TEXTURE_2D,xt,At,ot.width,ot.height),lt&&Dt(T,ot,dt,Ft)):e.texImage2D(n.TEXTURE_2D,0,At,ot.width,ot.height,0,dt,Ft,ot.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){k&&at&&e.texStorage3D(n.TEXTURE_2D_ARRAY,xt,At,qt[0].width,qt[0].height,ot.depth);for(let it=0,j=qt.length;it<j;it++)if(ut=qt[it],T.format!==kn)if(dt!==null)if(k){if(lt)if(T.layerUpdates.size>0){let _t=ef(ut.width,ut.height,T.format,T.type);for(let Gt of T.layerUpdates){let we=ut.data.subarray(Gt*_t/ut.data.BYTES_PER_ELEMENT,(Gt+1)*_t/ut.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,it,0,0,Gt,ut.width,ut.height,1,dt,we)}T.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,it,0,0,0,ut.width,ut.height,ot.depth,dt,ut.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,it,At,ut.width,ut.height,ot.depth,0,ut.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else k?lt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,it,0,0,0,ut.width,ut.height,ot.depth,dt,Ft,ut.data):e.texImage3D(n.TEXTURE_2D_ARRAY,it,At,ut.width,ut.height,ot.depth,0,dt,Ft,ut.data)}else{k&&at&&e.texStorage2D(n.TEXTURE_2D,xt,At,qt[0].width,qt[0].height);for(let it=0,j=qt.length;it<j;it++)ut=qt[it],T.format!==kn?dt!==null?k?lt&&e.compressedTexSubImage2D(n.TEXTURE_2D,it,0,0,ut.width,ut.height,dt,ut.data):e.compressedTexImage2D(n.TEXTURE_2D,it,At,ut.width,ut.height,0,ut.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):k?lt&&e.texSubImage2D(n.TEXTURE_2D,it,0,0,ut.width,ut.height,dt,Ft,ut.data):e.texImage2D(n.TEXTURE_2D,it,At,ut.width,ut.height,0,dt,Ft,ut.data)}else if(T.isDataArrayTexture)if(k){if(at&&e.texStorage3D(n.TEXTURE_2D_ARRAY,xt,At,ot.width,ot.height,ot.depth),lt)if(T.layerUpdates.size>0){let it=ef(ot.width,ot.height,T.format,T.type);for(let j of T.layerUpdates){let _t=ot.data.subarray(j*it/ot.data.BYTES_PER_ELEMENT,(j+1)*it/ot.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,j,ot.width,ot.height,1,dt,Ft,_t)}T.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ot.width,ot.height,ot.depth,dt,Ft,ot.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,At,ot.width,ot.height,ot.depth,0,dt,Ft,ot.data);else if(T.isData3DTexture)k?(at&&e.texStorage3D(n.TEXTURE_3D,xt,At,ot.width,ot.height,ot.depth),lt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ot.width,ot.height,ot.depth,dt,Ft,ot.data)):e.texImage3D(n.TEXTURE_3D,0,At,ot.width,ot.height,ot.depth,0,dt,Ft,ot.data);else if(T.isFramebufferTexture){if(at)if(k)e.texStorage2D(n.TEXTURE_2D,xt,At,ot.width,ot.height);else{let it=ot.width,j=ot.height;for(let _t=0;_t<xt;_t++)e.texImage2D(n.TEXTURE_2D,_t,At,it,j,0,dt,Ft,null),it>>=1,j>>=1}}else if(qt.length>0){if(k&&at){let it=ze(qt[0]);e.texStorage2D(n.TEXTURE_2D,xt,At,it.width,it.height)}for(let it=0,j=qt.length;it<j;it++)ut=qt[it],k?lt&&e.texSubImage2D(n.TEXTURE_2D,it,0,0,dt,Ft,ut):e.texImage2D(n.TEXTURE_2D,it,At,dt,Ft,ut);T.generateMipmaps=!1}else if(k){if(at){let it=ze(ot);e.texStorage2D(n.TEXTURE_2D,xt,At,it.width,it.height)}lt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,dt,Ft,ot)}else e.texImage2D(n.TEXTURE_2D,0,At,dt,Ft,ot);g(T)&&p(K),Et.__version=J.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function tt(I,T,H){if(T.image.length!==6)return;let K=Pt(I,T),nt=T.source;e.bindTexture(n.TEXTURE_CUBE_MAP,I.__webglTexture,n.TEXTURE0+H);let J=i.get(nt);if(nt.version!==J.__version||K===!0){e.activeTexture(n.TEXTURE0+H);let Et=re.getPrimaries(re.workingColorSpace),ct=T.colorSpace===Qn?null:re.getPrimaries(T.colorSpace),wt=T.colorSpace===Qn||Et===ct?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,wt);let Tt=T.isCompressedTexture||T.image[0].isCompressedTexture,ot=T.image[0]&&T.image[0].isDataTexture,dt=[];for(let j=0;j<6;j++)!Tt&&!ot?dt[j]=x(T.image[j],!0,r.maxCubemapSize):dt[j]=ot?T.image[j].image:T.image[j],dt[j]=He(T,dt[j]);let Ft=dt[0],At=s.convert(T.format,T.colorSpace),ut=s.convert(T.type),qt=y(T.internalFormat,At,ut,T.colorSpace),k=T.isVideoTexture!==!0,at=J.__version===void 0||K===!0,lt=nt.dataReady,xt=S(T,Ft);pt(n.TEXTURE_CUBE_MAP,T);let it;if(Tt){k&&at&&e.texStorage2D(n.TEXTURE_CUBE_MAP,xt,qt,Ft.width,Ft.height);for(let j=0;j<6;j++){it=dt[j].mipmaps;for(let _t=0;_t<it.length;_t++){let Gt=it[_t];T.format!==kn?At!==null?k?lt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,_t,0,0,Gt.width,Gt.height,At,Gt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,_t,qt,Gt.width,Gt.height,0,Gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):k?lt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,_t,0,0,Gt.width,Gt.height,At,ut,Gt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,_t,qt,Gt.width,Gt.height,0,At,ut,Gt.data)}}}else{if(it=T.mipmaps,k&&at){it.length>0&&xt++;let j=ze(dt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,xt,qt,j.width,j.height)}for(let j=0;j<6;j++)if(ot){k?lt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,dt[j].width,dt[j].height,At,ut,dt[j].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,qt,dt[j].width,dt[j].height,0,At,ut,dt[j].data);for(let _t=0;_t<it.length;_t++){let we=it[_t].image[j].image;k?lt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,_t+1,0,0,we.width,we.height,At,ut,we.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,_t+1,qt,we.width,we.height,0,At,ut,we.data)}}else{k?lt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,At,ut,dt[j]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,qt,At,ut,dt[j]);for(let _t=0;_t<it.length;_t++){let Gt=it[_t];k?lt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,_t+1,0,0,At,ut,Gt.image[j]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,_t+1,qt,At,ut,Gt.image[j])}}}g(T)&&p(n.TEXTURE_CUBE_MAP),J.__version=nt.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function gt(I,T,H,K,nt,J){let Et=s.convert(H.format,H.colorSpace),ct=s.convert(H.type),wt=y(H.internalFormat,Et,ct,H.colorSpace),Tt=i.get(T),ot=i.get(H);if(ot.__renderTarget=T,!Tt.__hasExternalTextures){let dt=Math.max(1,T.width>>J),Ft=Math.max(1,T.height>>J);nt===n.TEXTURE_3D||nt===n.TEXTURE_2D_ARRAY?e.texImage3D(nt,J,wt,dt,Ft,T.depth,0,Et,ct,null):e.texImage2D(nt,J,wt,dt,Ft,0,Et,ct,null)}e.bindFramebuffer(n.FRAMEBUFFER,I),Mt(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,K,nt,ot.__webglTexture,0,Ae(T)):(nt===n.TEXTURE_2D||nt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,K,nt,ot.__webglTexture,J),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Nt(I,T,H){if(n.bindRenderbuffer(n.RENDERBUFFER,I),T.depthBuffer){let K=T.depthTexture,nt=K&&K.isDepthTexture?K.type:null,J=v(T.stencilBuffer,nt),Et=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ct=Ae(T);Mt(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ct,J,T.width,T.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,ct,J,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,J,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Et,n.RENDERBUFFER,I)}else{let K=T.textures;for(let nt=0;nt<K.length;nt++){let J=K[nt],Et=s.convert(J.format,J.colorSpace),ct=s.convert(J.type),wt=y(J.internalFormat,Et,ct,J.colorSpace),Tt=Ae(T);H&&Mt(T)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Tt,wt,T.width,T.height):Mt(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Tt,wt,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,wt,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ct(I,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,I),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let K=i.get(T.depthTexture);K.__renderTarget=T,(!K.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),D(T.depthTexture,0);let nt=K.__webglTexture,J=Ae(T);if(T.depthTexture.format===Vs)Mt(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,nt,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,nt,0);else if(T.depthTexture.format===js)Mt(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,nt,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,nt,0);else throw new Error("Unknown depthTexture format")}function ne(I){let T=i.get(I),H=I.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==I.depthTexture){let K=I.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),K){let nt=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,K.removeEventListener("dispose",nt)};K.addEventListener("dispose",nt),T.__depthDisposeCallback=nt}T.__boundDepthTexture=K}if(I.depthTexture&&!T.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");let K=I.texture.mipmaps;K&&K.length>0?Ct(T.__webglFramebuffer[0],I):Ct(T.__webglFramebuffer,I)}else if(H){T.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[K]),T.__webglDepthbuffer[K]===void 0)T.__webglDepthbuffer[K]=n.createRenderbuffer(),Nt(T.__webglDepthbuffer[K],I,!1);else{let nt=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,J=T.__webglDepthbuffer[K];n.bindRenderbuffer(n.RENDERBUFFER,J),n.framebufferRenderbuffer(n.FRAMEBUFFER,nt,n.RENDERBUFFER,J)}}else{let K=I.texture.mipmaps;if(K&&K.length>0?e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),Nt(T.__webglDepthbuffer,I,!1);else{let nt=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,J=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,J),n.framebufferRenderbuffer(n.FRAMEBUFFER,nt,n.RENDERBUFFER,J)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Qe(I,T,H){let K=i.get(I);T!==void 0&&gt(K.__webglFramebuffer,I,I.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),H!==void 0&&ne(I)}function z(I){let T=I.texture,H=i.get(I),K=i.get(T);I.addEventListener("dispose",A);let nt=I.textures,J=I.isWebGLCubeRenderTarget===!0,Et=nt.length>1;if(Et||(K.__webglTexture===void 0&&(K.__webglTexture=n.createTexture()),K.__version=T.version,o.memory.textures++),J){H.__webglFramebuffer=[];for(let ct=0;ct<6;ct++)if(T.mipmaps&&T.mipmaps.length>0){H.__webglFramebuffer[ct]=[];for(let wt=0;wt<T.mipmaps.length;wt++)H.__webglFramebuffer[ct][wt]=n.createFramebuffer()}else H.__webglFramebuffer[ct]=n.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){H.__webglFramebuffer=[];for(let ct=0;ct<T.mipmaps.length;ct++)H.__webglFramebuffer[ct]=n.createFramebuffer()}else H.__webglFramebuffer=n.createFramebuffer();if(Et)for(let ct=0,wt=nt.length;ct<wt;ct++){let Tt=i.get(nt[ct]);Tt.__webglTexture===void 0&&(Tt.__webglTexture=n.createTexture(),o.memory.textures++)}if(I.samples>0&&Mt(I)===!1){H.__webglMultisampledFramebuffer=n.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let ct=0;ct<nt.length;ct++){let wt=nt[ct];H.__webglColorRenderbuffer[ct]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,H.__webglColorRenderbuffer[ct]);let Tt=s.convert(wt.format,wt.colorSpace),ot=s.convert(wt.type),dt=y(wt.internalFormat,Tt,ot,wt.colorSpace,I.isXRRenderTarget===!0),Ft=Ae(I);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ft,dt,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ct,n.RENDERBUFFER,H.__webglColorRenderbuffer[ct])}n.bindRenderbuffer(n.RENDERBUFFER,null),I.depthBuffer&&(H.__webglDepthRenderbuffer=n.createRenderbuffer(),Nt(H.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(J){e.bindTexture(n.TEXTURE_CUBE_MAP,K.__webglTexture),pt(n.TEXTURE_CUBE_MAP,T);for(let ct=0;ct<6;ct++)if(T.mipmaps&&T.mipmaps.length>0)for(let wt=0;wt<T.mipmaps.length;wt++)gt(H.__webglFramebuffer[ct][wt],I,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,wt);else gt(H.__webglFramebuffer[ct],I,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0);g(T)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Et){for(let ct=0,wt=nt.length;ct<wt;ct++){let Tt=nt[ct],ot=i.get(Tt),dt=n.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(dt=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(dt,ot.__webglTexture),pt(dt,Tt),gt(H.__webglFramebuffer,I,Tt,n.COLOR_ATTACHMENT0+ct,dt,0),g(Tt)&&p(dt)}e.unbindTexture()}else{let ct=n.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ct=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(ct,K.__webglTexture),pt(ct,T),T.mipmaps&&T.mipmaps.length>0)for(let wt=0;wt<T.mipmaps.length;wt++)gt(H.__webglFramebuffer[wt],I,T,n.COLOR_ATTACHMENT0,ct,wt);else gt(H.__webglFramebuffer,I,T,n.COLOR_ATTACHMENT0,ct,0);g(T)&&p(ct),e.unbindTexture()}I.depthBuffer&&ne(I)}function Te(I){let T=I.textures;for(let H=0,K=T.length;H<K;H++){let nt=T[H];if(g(nt)){let J=_(I),Et=i.get(nt).__webglTexture;e.bindTexture(J,Et),p(J),e.unbindTexture()}}}let Ht=[],Ot=[];function vt(I){if(I.samples>0){if(Mt(I)===!1){let T=I.textures,H=I.width,K=I.height,nt=n.COLOR_BUFFER_BIT,J=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Et=i.get(I),ct=T.length>1;if(ct)for(let Tt=0;Tt<T.length;Tt++)e.bindFramebuffer(n.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Tt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Et.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Tt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Et.__webglMultisampledFramebuffer);let wt=I.texture.mipmaps;wt&&wt.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Et.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Et.__webglFramebuffer);for(let Tt=0;Tt<T.length;Tt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(nt|=n.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(nt|=n.STENCIL_BUFFER_BIT)),ct){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Et.__webglColorRenderbuffer[Tt]);let ot=i.get(T[Tt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ot,0)}n.blitFramebuffer(0,0,H,K,0,0,H,K,nt,n.NEAREST),l===!0&&(Ht.length=0,Ot.length=0,Ht.push(n.COLOR_ATTACHMENT0+Tt),I.depthBuffer&&I.resolveDepthBuffer===!1&&(Ht.push(J),Ot.push(J),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Ot)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ht))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ct)for(let Tt=0;Tt<T.length;Tt++){e.bindFramebuffer(n.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Tt,n.RENDERBUFFER,Et.__webglColorRenderbuffer[Tt]);let ot=i.get(T[Tt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Et.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Tt,n.TEXTURE_2D,ot,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Et.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&l){let T=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function Ae(I){return Math.min(r.maxSamples,I.samples)}function Mt(I){let T=i.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function $t(I){let T=o.render.frame;h.get(I)!==T&&(h.set(I,T),I.update())}function He(I,T){let H=I.colorSpace,K=I.format,nt=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||H!==Or&&H!==Qn&&(re.getTransfer(H)===pe?(K!==kn||nt!==Kn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),T}function ze(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=F,this.resetTextureUnits=L,this.setTexture2D=D,this.setTexture2DArray=O,this.setTexture3D=G,this.setTextureCube=P,this.rebindTextures=Qe,this.setupRenderTarget=z,this.updateRenderTargetMipmap=Te,this.updateMultisampleRenderTarget=vt,this.setupDepthRenderbuffer=ne,this.setupFrameBufferTexture=gt,this.useMultisampledRTT=Mt}function Dw(n,t){function e(i,r=Qn){let s,o=re.getTransfer(r);if(i===Kn)return n.UNSIGNED_BYTE;if(i===yl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===_l)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Hu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Wu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Vu)return n.BYTE;if(i===Gu)return n.SHORT;if(i===$s)return n.UNSIGNED_SHORT;if(i===xl)return n.INT;if(i===fr)return n.UNSIGNED_INT;if(i===jn)return n.FLOAT;if(i===Js)return n.HALF_FLOAT;if(i===Xu)return n.ALPHA;if(i===qu)return n.RGB;if(i===kn)return n.RGBA;if(i===Vs)return n.DEPTH_COMPONENT;if(i===js)return n.DEPTH_STENCIL;if(i===vl)return n.RED;if(i===Ml)return n.RED_INTEGER;if(i===Yu)return n.RG;if(i===wl)return n.RG_INTEGER;if(i===bl)return n.RGBA_INTEGER;if(i===fa||i===da||i===pa||i===ma)if(o===pe)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===fa)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===da)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===pa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ma)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===fa)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===da)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===pa)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ma)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Sl||i===Tl||i===Al||i===El)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Sl)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Tl)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Al)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===El)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Cl||i===Rl||i===Il)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Cl||i===Rl)return o===pe?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Il)return o===pe?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Pl||i===Dl||i===Ll||i===zl||i===Ul||i===Nl||i===Fl||i===kl||i===Ol||i===Bl||i===Vl||i===Gl||i===Hl||i===Wl)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Pl)return o===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Dl)return o===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ll)return o===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===zl)return o===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ul)return o===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Nl)return o===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Fl)return o===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===kl)return o===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ol)return o===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Bl)return o===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Vl)return o===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Gl)return o===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Hl)return o===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Wl)return o===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Xl||i===ql||i===Yl)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(i===Xl)return o===pe?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ql)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Yl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Zl||i===$l||i===Jl||i===Kl)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(i===Zl)return s.COMPRESSED_RED_RGTC1_EXT;if(i===$l)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Jl)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Kl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ks?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var Lw=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,zw=`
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

}`,mf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Qo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Fe({vertexShader:Lw,fragmentShader:zw,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new St(new Tn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},gf=class extends Ui{constructor(t,e){super();let i=this,r=null,s=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,m=null,x=typeof XRWebGLBinding<"u",g=new mf,p={},_=e.getContextAttributes(),y=null,v=null,S=[],M=[],A=new kt,C=null,b=new Xe;b.viewport=new oe;let w=new Xe;w.viewport=new oe;let R=[b,w],L=new ol,F=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let tt=S[Z];return tt===void 0&&(tt=new Ws,S[Z]=tt),tt.getTargetRaySpace()},this.getControllerGrip=function(Z){let tt=S[Z];return tt===void 0&&(tt=new Ws,S[Z]=tt),tt.getGripSpace()},this.getHand=function(Z){let tt=S[Z];return tt===void 0&&(tt=new Ws,S[Z]=tt),tt.getHandSpace()};function D(Z){let tt=M.indexOf(Z.inputSource);if(tt===-1)return;let gt=S[tt];gt!==void 0&&(gt.update(Z.inputSource,Z.frame,c||o),gt.dispatchEvent({type:Z.type,data:Z.inputSource}))}function O(){r.removeEventListener("select",D),r.removeEventListener("selectstart",D),r.removeEventListener("selectend",D),r.removeEventListener("squeeze",D),r.removeEventListener("squeezestart",D),r.removeEventListener("squeezeend",D),r.removeEventListener("end",O),r.removeEventListener("inputsourceschange",G);for(let Z=0;Z<S.length;Z++){let tt=M[Z];tt!==null&&(M[Z]=null,S[Z].disconnect(tt))}F=null,W=null,g.reset();for(let Z in p)delete p[Z];t.setRenderTarget(y),d=null,u=null,f=null,r=null,v=null,Dt.stop(),i.isPresenting=!1,t.setPixelRatio(C),t.setSize(A.width,A.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){s=Z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(r,e)),f},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(Z){if(r=Z,r!==null){if(y=t.getRenderTarget(),r.addEventListener("select",D),r.addEventListener("selectstart",D),r.addEventListener("selectend",D),r.addEventListener("squeeze",D),r.addEventListener("squeezestart",D),r.addEventListener("squeezeend",D),r.addEventListener("end",O),r.addEventListener("inputsourceschange",G),_.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(A),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let gt=null,Nt=null,Ct=null;_.depth&&(Ct=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,gt=_.stencil?js:Vs,Nt=_.stencil?Ks:fr);let ne={colorFormat:e.RGBA8,depthFormat:Ct,scaleFactor:s};f=this.getBinding(),u=f.createProjectionLayer(ne),r.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),v=new Un(u.textureWidth,u.textureHeight,{format:kn,type:Kn,depthTexture:new jo(u.textureWidth,u.textureHeight,Nt,void 0,void 0,void 0,void 0,void 0,void 0,gt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{let gt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,e,gt),r.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new Un(d.framebufferWidth,d.framebufferHeight,{format:kn,type:Kn,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),Dt.setContext(r),Dt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function G(Z){for(let tt=0;tt<Z.removed.length;tt++){let gt=Z.removed[tt],Nt=M.indexOf(gt);Nt>=0&&(M[Nt]=null,S[Nt].disconnect(gt))}for(let tt=0;tt<Z.added.length;tt++){let gt=Z.added[tt],Nt=M.indexOf(gt);if(Nt===-1){for(let ne=0;ne<S.length;ne++)if(ne>=M.length){M.push(gt),Nt=ne;break}else if(M[ne]===null){M[ne]=gt,Nt=ne;break}if(Nt===-1)break}let Ct=S[Nt];Ct&&Ct.connect(gt)}}let P=new N,X=new N;function $(Z,tt,gt){P.setFromMatrixPosition(tt.matrixWorld),X.setFromMatrixPosition(gt.matrixWorld);let Nt=P.distanceTo(X),Ct=tt.projectionMatrix.elements,ne=gt.projectionMatrix.elements,Qe=Ct[14]/(Ct[10]-1),z=Ct[14]/(Ct[10]+1),Te=(Ct[9]+1)/Ct[5],Ht=(Ct[9]-1)/Ct[5],Ot=(Ct[8]-1)/Ct[0],vt=(ne[8]+1)/ne[0],Ae=Qe*Ot,Mt=Qe*vt,$t=Nt/(-Ot+vt),He=$t*-Ot;if(tt.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(He),Z.translateZ($t),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),Ct[10]===-1)Z.projectionMatrix.copy(tt.projectionMatrix),Z.projectionMatrixInverse.copy(tt.projectionMatrixInverse);else{let ze=Qe+$t,I=z+$t,T=Ae-He,H=Mt+(Nt-He),K=Te*z/I*ze,nt=Ht*z/I*ze;Z.projectionMatrix.makePerspective(T,H,K,nt,ze,I),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function et(Z,tt){tt===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(tt.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(r===null)return;let tt=Z.near,gt=Z.far;g.texture!==null&&(g.depthNear>0&&(tt=g.depthNear),g.depthFar>0&&(gt=g.depthFar)),L.near=w.near=b.near=tt,L.far=w.far=b.far=gt,(F!==L.near||W!==L.far)&&(r.updateRenderState({depthNear:L.near,depthFar:L.far}),F=L.near,W=L.far),L.layers.mask=Z.layers.mask|6,b.layers.mask=L.layers.mask&3,w.layers.mask=L.layers.mask&5;let Nt=Z.parent,Ct=L.cameras;et(L,Nt);for(let ne=0;ne<Ct.length;ne++)et(Ct[ne],Nt);Ct.length===2?$(L,b,w):L.projectionMatrix.copy(b.projectionMatrix),pt(Z,L,Nt)};function pt(Z,tt,gt){gt===null?Z.matrix.copy(tt.matrixWorld):(Z.matrix.copy(gt.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(tt.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(tt.projectionMatrix),Z.projectionMatrixInverse.copy(tt.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Bo*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(Z){l=Z,u!==null&&(u.fixedFoveation=Z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Z)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(L)},this.getCameraTexture=function(Z){return p[Z]};let Pt=null;function Zt(Z,tt){if(h=tt.getViewerPose(c||o),m=tt,h!==null){let gt=h.views;d!==null&&(t.setRenderTargetFramebuffer(v,d.framebuffer),t.setRenderTarget(v));let Nt=!1;gt.length!==L.cameras.length&&(L.cameras.length=0,Nt=!0);for(let z=0;z<gt.length;z++){let Te=gt[z],Ht=null;if(d!==null)Ht=d.getViewport(Te);else{let vt=f.getViewSubImage(u,Te);Ht=vt.viewport,z===0&&(t.setRenderTargetTextures(v,vt.colorTexture,vt.depthStencilTexture),t.setRenderTarget(v))}let Ot=R[z];Ot===void 0&&(Ot=new Xe,Ot.layers.enable(z),Ot.viewport=new oe,R[z]=Ot),Ot.matrix.fromArray(Te.transform.matrix),Ot.matrix.decompose(Ot.position,Ot.quaternion,Ot.scale),Ot.projectionMatrix.fromArray(Te.projectionMatrix),Ot.projectionMatrixInverse.copy(Ot.projectionMatrix).invert(),Ot.viewport.set(Ht.x,Ht.y,Ht.width,Ht.height),z===0&&(L.matrix.copy(Ot.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Nt===!0&&L.cameras.push(Ot)}let Ct=r.enabledFeatures;if(Ct&&Ct.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){f=i.getBinding();let z=f.getDepthInformation(gt[0]);z&&z.isValid&&z.texture&&g.init(z,r.renderState)}if(Ct&&Ct.includes("camera-access")&&x){t.state.unbindTexture(),f=i.getBinding();for(let z=0;z<gt.length;z++){let Te=gt[z].camera;if(Te){let Ht=p[Te];Ht||(Ht=new Qo,p[Te]=Ht);let Ot=f.getCameraImage(Te);Ht.sourceTexture=Ot}}}}for(let gt=0;gt<S.length;gt++){let Nt=M[gt],Ct=S[gt];Nt!==null&&Ct!==void 0&&Ct.update(Nt,tt,c||o)}Pt&&Pt(Z,tt),tt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:tt}),m=null}let Dt=new sm;Dt.setAnimationLoop(Zt),this.setAnimationLoop=function(Z){Pt=Z},this.dispose=function(){}}},Yr=new Jn,Uw=new Me;function Nw(n,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,ju(n)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function r(g,p,_,y,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(g,p):p.isMeshToonMaterial?(s(g,p),f(g,p)):p.isMeshPhongMaterial?(s(g,p),h(g,p)):p.isMeshStandardMaterial?(s(g,p),u(g,p),p.isMeshPhysicalMaterial&&d(g,p,v)):p.isMeshMatcapMaterial?(s(g,p),m(g,p)):p.isMeshDepthMaterial?s(g,p):p.isMeshDistanceMaterial?(s(g,p),x(g,p)):p.isMeshNormalMaterial?s(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?l(g,p,_,y):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===un&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===un&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let _=t.get(p),y=_.envMap,v=_.envMapRotation;y&&(g.envMap.value=y,Yr.copy(v),Yr.x*=-1,Yr.y*=-1,Yr.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Yr.y*=-1,Yr.z*=-1),g.envMapRotation.value.setFromMatrix4(Uw.makeRotationFromEuler(Yr)),g.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,_,y){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*_,g.scale.value=y*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function f(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function u(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,_){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===un&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let _=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function Fw(n,t,e,i){let r={},s={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,y){let v=y.program;i.uniformBlockBinding(_,v)}function c(_,y){let v=r[_.id];v===void 0&&(m(_),v=h(_),r[_.id]=v,_.addEventListener("dispose",g));let S=y.program;i.updateUBOMapping(_,S);let M=t.render.frame;s[_.id]!==M&&(u(_),s[_.id]=M)}function h(_){let y=f();_.__bindingPointIndex=y;let v=n.createBuffer(),S=_.__size,M=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,S,M),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,y,v),v}function f(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(_){let y=r[_.id],v=_.uniforms,S=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let M=0,A=v.length;M<A;M++){let C=Array.isArray(v[M])?v[M]:[v[M]];for(let b=0,w=C.length;b<w;b++){let R=C[b];if(d(R,M,b,S)===!0){let L=R.__offset,F=Array.isArray(R.value)?R.value:[R.value],W=0;for(let D=0;D<F.length;D++){let O=F[D],G=x(O);typeof O=="number"||typeof O=="boolean"?(R.__data[0]=O,n.bufferSubData(n.UNIFORM_BUFFER,L+W,R.__data)):O.isMatrix3?(R.__data[0]=O.elements[0],R.__data[1]=O.elements[1],R.__data[2]=O.elements[2],R.__data[3]=0,R.__data[4]=O.elements[3],R.__data[5]=O.elements[4],R.__data[6]=O.elements[5],R.__data[7]=0,R.__data[8]=O.elements[6],R.__data[9]=O.elements[7],R.__data[10]=O.elements[8],R.__data[11]=0):(O.toArray(R.__data,W),W+=G.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,L,R.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(_,y,v,S){let M=_.value,A=y+"_"+v;if(S[A]===void 0)return typeof M=="number"||typeof M=="boolean"?S[A]=M:S[A]=M.clone(),!0;{let C=S[A];if(typeof M=="number"||typeof M=="boolean"){if(C!==M)return S[A]=M,!0}else if(C.equals(M)===!1)return C.copy(M),!0}return!1}function m(_){let y=_.uniforms,v=0,S=16;for(let A=0,C=y.length;A<C;A++){let b=Array.isArray(y[A])?y[A]:[y[A]];for(let w=0,R=b.length;w<R;w++){let L=b[w],F=Array.isArray(L.value)?L.value:[L.value];for(let W=0,D=F.length;W<D;W++){let O=F[W],G=x(O),P=v%S,X=P%G.boundary,$=P+X;v+=X,$!==0&&S-$<G.storage&&(v+=S-$),L.__data=new Float32Array(G.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=v,v+=G.storage}}}let M=v%S;return M>0&&(v+=S-M),_.__size=v,_.__cache={},this}function x(_){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=48,y.storage=48):_.isMatrix4?(y.boundary=64,y.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),y}function g(_){let y=_.target;y.removeEventListener("dispose",g);let v=o.indexOf(y.__bindingPointIndex);o.splice(v,1),n.deleteBuffer(r[y.id]),delete r[y.id],delete s[y.id]}function p(){for(let _ in r)n.deleteBuffer(r[_]);o=[],r={},s={}}return{bind:l,update:c,dispose:p}}var ih=class{constructor(t={}){let{canvas:e=I0(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;let m=new Uint32Array(4),x=new Int32Array(4),g=null,p=null,_=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Bi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,S=!1;this._outputColorSpace=ln;let M=0,A=0,C=null,b=-1,w=null,R=new oe,L=new oe,F=null,W=new bt(0),D=0,O=e.width,G=e.height,P=1,X=null,$=null,et=new oe(0,0,O,G),pt=new oe(0,0,O,G),Pt=!1,Zt=new qs,Dt=!1,Z=!1,tt=new Me,gt=new N,Nt=new oe,Ct={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ne=!1;function Qe(){return C===null?P:1}let z=i;function Te(E,B){return e.getContext(E,B)}try{let E={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",lt,!1),e.addEventListener("webglcontextrestored",xt,!1),e.addEventListener("webglcontextcreationerror",it,!1),z===null){let B="webgl2";if(z=Te(B,E),z===null)throw Te(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let Ht,Ot,vt,Ae,Mt,$t,He,ze,I,T,H,K,nt,J,Et,ct,wt,Tt,ot,dt,Ft,At,ut,qt;function k(){Ht=new eM(z),Ht.init(),At=new Dw(z,Ht),Ot=new Z1(z,Ht,t,At),vt=new Iw(z,Ht),Ot.reversedDepthBuffer&&u&&vt.buffers.depth.setReversed(!0),Ae=new rM(z),Mt=new xw,$t=new Pw(z,Ht,vt,Mt,Ot,At,Ae),He=new J1(v),ze=new tM(v),I=new h_(z),ut=new q1(z,I),T=new nM(z,I,Ae,ut),H=new oM(z,T,I,Ae),ot=new sM(z,Ot,$t),ct=new $1(Mt),K=new gw(v,He,ze,Ht,Ot,ut,ct),nt=new Nw(v,Mt),J=new _w,Et=new Tw(Ht),Tt=new X1(v,He,ze,vt,H,d,l),wt=new Cw(v,H,Ot),qt=new Fw(z,Ae,Ot,vt),dt=new Y1(z,Ht,Ae),Ft=new iM(z,Ht,Ae),Ae.programs=K.programs,v.capabilities=Ot,v.extensions=Ht,v.properties=Mt,v.renderLists=J,v.shadowMap=wt,v.state=vt,v.info=Ae}k();let at=new gf(v,z);this.xr=at,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let E=Ht.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=Ht.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return P},this.setPixelRatio=function(E){E!==void 0&&(P=E,this.setSize(O,G,!1))},this.getSize=function(E){return E.set(O,G)},this.setSize=function(E,B,q=!0){if(at.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=E,G=B,e.width=Math.floor(E*P),e.height=Math.floor(B*P),q===!0&&(e.style.width=E+"px",e.style.height=B+"px"),this.setViewport(0,0,E,B)},this.getDrawingBufferSize=function(E){return E.set(O*P,G*P).floor()},this.setDrawingBufferSize=function(E,B,q){O=E,G=B,P=q,e.width=Math.floor(E*q),e.height=Math.floor(B*q),this.setViewport(0,0,E,B)},this.getCurrentViewport=function(E){return E.copy(R)},this.getViewport=function(E){return E.copy(et)},this.setViewport=function(E,B,q,Y){E.isVector4?et.set(E.x,E.y,E.z,E.w):et.set(E,B,q,Y),vt.viewport(R.copy(et).multiplyScalar(P).round())},this.getScissor=function(E){return E.copy(pt)},this.setScissor=function(E,B,q,Y){E.isVector4?pt.set(E.x,E.y,E.z,E.w):pt.set(E,B,q,Y),vt.scissor(L.copy(pt).multiplyScalar(P).round())},this.getScissorTest=function(){return Pt},this.setScissorTest=function(E){vt.setScissorTest(Pt=E)},this.setOpaqueSort=function(E){X=E},this.setTransparentSort=function(E){$=E},this.getClearColor=function(E){return E.copy(Tt.getClearColor())},this.setClearColor=function(){Tt.setClearColor(...arguments)},this.getClearAlpha=function(){return Tt.getClearAlpha()},this.setClearAlpha=function(){Tt.setClearAlpha(...arguments)},this.clear=function(E=!0,B=!0,q=!0){let Y=0;if(E){let V=!1;if(C!==null){let st=C.texture.format;V=st===bl||st===wl||st===Ml}if(V){let st=C.texture.type,ft=st===Kn||st===fr||st===$s||st===Ks||st===yl||st===_l,yt=Tt.getClearColor(),mt=Tt.getClearAlpha(),Ut=yt.r,Bt=yt.g,It=yt.b;ft?(m[0]=Ut,m[1]=Bt,m[2]=It,m[3]=mt,z.clearBufferuiv(z.COLOR,0,m)):(x[0]=Ut,x[1]=Bt,x[2]=It,x[3]=mt,z.clearBufferiv(z.COLOR,0,x))}else Y|=z.COLOR_BUFFER_BIT}B&&(Y|=z.DEPTH_BUFFER_BIT),q&&(Y|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",lt,!1),e.removeEventListener("webglcontextrestored",xt,!1),e.removeEventListener("webglcontextcreationerror",it,!1),Tt.dispose(),J.dispose(),Et.dispose(),Mt.dispose(),He.dispose(),ze.dispose(),H.dispose(),ut.dispose(),qt.dispose(),K.dispose(),at.dispose(),at.removeEventListener("sessionstart",ci),at.removeEventListener("sessionend",Ld),Ar.stop()};function lt(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function xt(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;let E=Ae.autoReset,B=wt.enabled,q=wt.autoUpdate,Y=wt.needsUpdate,V=wt.type;k(),Ae.autoReset=E,wt.enabled=B,wt.autoUpdate=q,wt.needsUpdate=Y,wt.type=V}function it(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function j(E){let B=E.target;B.removeEventListener("dispose",j),_t(B)}function _t(E){Gt(E),Mt.remove(E)}function Gt(E){let B=Mt.get(E).programs;B!==void 0&&(B.forEach(function(q){K.releaseProgram(q)}),E.isShaderMaterial&&K.releaseShaderCache(E))}this.renderBufferDirect=function(E,B,q,Y,V,st){B===null&&(B=Ct);let ft=V.isMesh&&V.matrixWorld.determinant()<0,yt=ny(E,B,q,Y,V);vt.setMaterial(Y,ft);let mt=q.index,Ut=1;if(Y.wireframe===!0){if(mt=T.getWireframeAttribute(q),mt===void 0)return;Ut=2}let Bt=q.drawRange,It=q.attributes.position,te=Bt.start*Ut,xe=(Bt.start+Bt.count)*Ut;st!==null&&(te=Math.max(te,st.start*Ut),xe=Math.min(xe,(st.start+st.count)*Ut)),mt!==null?(te=Math.max(te,0),xe=Math.min(xe,mt.count)):It!=null&&(te=Math.max(te,0),xe=Math.min(xe,It.count));let Pe=xe-te;if(Pe<0||Pe===1/0)return;ut.setup(V,Y,yt,q,mt);let be,ve=dt;if(mt!==null&&(be=I.get(mt),ve=Ft,ve.setIndex(be)),V.isMesh)Y.wireframe===!0?(vt.setLineWidth(Y.wireframeLinewidth*Qe()),ve.setMode(z.LINES)):ve.setMode(z.TRIANGLES);else if(V.isLine){let Lt=Y.linewidth;Lt===void 0&&(Lt=1),vt.setLineWidth(Lt*Qe()),V.isLineSegments?ve.setMode(z.LINES):V.isLineLoop?ve.setMode(z.LINE_LOOP):ve.setMode(z.LINE_STRIP)}else V.isPoints?ve.setMode(z.POINTS):V.isSprite&&ve.setMode(z.TRIANGLES);if(V.isBatchedMesh)if(V._multiDrawInstances!==null)Gs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ve.renderMultiDrawInstances(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount,V._multiDrawInstances);else if(Ht.get("WEBGL_multi_draw"))ve.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let Lt=V._multiDrawStarts,Ee=V._multiDrawCounts,se=V._multiDrawCount,_n=mt?I.get(mt).bytesPerElement:1,gs=Mt.get(Y).currentProgram.getUniforms();for(let vn=0;vn<se;vn++)gs.setValue(z,"_gl_DrawID",vn),ve.render(Lt[vn]/_n,Ee[vn])}else if(V.isInstancedMesh)ve.renderInstances(te,Pe,V.count);else if(q.isInstancedBufferGeometry){let Lt=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Ee=Math.min(q.instanceCount,Lt);ve.renderInstances(te,Pe,Ee)}else ve.render(te,Pe)};function we(E,B,q){E.transparent===!0&&E.side===Re&&E.forceSinglePass===!1?(E.side=un,E.needsUpdate=!0,ic(E,B,q),E.side=zi,E.needsUpdate=!0,ic(E,B,q),E.side=Re):ic(E,B,q)}this.compile=function(E,B,q=null){q===null&&(q=E),p=Et.get(q),p.init(B),y.push(p),q.traverseVisible(function(V){V.isLight&&V.layers.test(B.layers)&&(p.pushLight(V),V.castShadow&&p.pushShadow(V))}),E!==q&&E.traverseVisible(function(V){V.isLight&&V.layers.test(B.layers)&&(p.pushLight(V),V.castShadow&&p.pushShadow(V))}),p.setupLights();let Y=new Set;return E.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let st=V.material;if(st)if(Array.isArray(st))for(let ft=0;ft<st.length;ft++){let yt=st[ft];we(yt,q,V),Y.add(yt)}else we(st,q,V),Y.add(st)}),p=y.pop(),Y},this.compileAsync=function(E,B,q=null){let Y=this.compile(E,B,q);return new Promise(V=>{function st(){if(Y.forEach(function(ft){Mt.get(ft).currentProgram.isReady()&&Y.delete(ft)}),Y.size===0){V(E);return}setTimeout(st,10)}Ht.get("KHR_parallel_shader_compile")!==null?st():setTimeout(st,10)})};let he=null;function Ti(E){he&&he(E)}function ci(){Ar.stop()}function Ld(){Ar.start()}let Ar=new sm;Ar.setAnimationLoop(Ti),typeof self<"u"&&Ar.setContext(self),this.setAnimationLoop=function(E){he=E,at.setAnimationLoop(E),E===null?Ar.stop():Ar.start()},at.addEventListener("sessionstart",ci),at.addEventListener("sessionend",Ld),this.render=function(E,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),at.enabled===!0&&at.isPresenting===!0&&(at.cameraAutoUpdate===!0&&at.updateCamera(B),B=at.getCamera()),E.isScene===!0&&E.onBeforeRender(v,E,B,C),p=Et.get(E,y.length),p.init(B),y.push(p),tt.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),Zt.setFromProjectionMatrix(tt,$n,B.reversedDepth),Z=this.localClippingEnabled,Dt=ct.init(this.clippingPlanes,Z),g=J.get(E,_.length),g.init(),_.push(g),at.enabled===!0&&at.isPresenting===!0){let st=v.xr.getDepthSensingMesh();st!==null&&Hh(st,B,-1/0,v.sortObjects)}Hh(E,B,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(X,$),ne=at.enabled===!1||at.isPresenting===!1||at.hasDepthSensing()===!1,ne&&Tt.addToRenderList(g,E),this.info.render.frame++,Dt===!0&&ct.beginShadows();let q=p.state.shadowsArray;wt.render(q,E,B),Dt===!0&&ct.endShadows(),this.info.autoReset===!0&&this.info.reset();let Y=g.opaque,V=g.transmissive;if(p.setupLights(),B.isArrayCamera){let st=B.cameras;if(V.length>0)for(let ft=0,yt=st.length;ft<yt;ft++){let mt=st[ft];Ud(Y,V,E,mt)}ne&&Tt.render(E);for(let ft=0,yt=st.length;ft<yt;ft++){let mt=st[ft];zd(g,E,mt,mt.viewport)}}else V.length>0&&Ud(Y,V,E,B),ne&&Tt.render(E),zd(g,E,B);C!==null&&A===0&&($t.updateMultisampleRenderTarget(C),$t.updateRenderTargetMipmap(C)),E.isScene===!0&&E.onAfterRender(v,E,B),ut.resetDefaultState(),b=-1,w=null,y.pop(),y.length>0?(p=y[y.length-1],Dt===!0&&ct.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,_.pop(),_.length>0?g=_[_.length-1]:g=null};function Hh(E,B,q,Y){if(E.visible===!1)return;if(E.layers.test(B.layers)){if(E.isGroup)q=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(B);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||Zt.intersectsSprite(E)){Y&&Nt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(tt);let ft=H.update(E),yt=E.material;yt.visible&&g.push(E,ft,yt,q,Nt.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||Zt.intersectsObject(E))){let ft=H.update(E),yt=E.material;if(Y&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Nt.copy(E.boundingSphere.center)):(ft.boundingSphere===null&&ft.computeBoundingSphere(),Nt.copy(ft.boundingSphere.center)),Nt.applyMatrix4(E.matrixWorld).applyMatrix4(tt)),Array.isArray(yt)){let mt=ft.groups;for(let Ut=0,Bt=mt.length;Ut<Bt;Ut++){let It=mt[Ut],te=yt[It.materialIndex];te&&te.visible&&g.push(E,ft,te,q,Nt.z,It)}}else yt.visible&&g.push(E,ft,yt,q,Nt.z,null)}}let st=E.children;for(let ft=0,yt=st.length;ft<yt;ft++)Hh(st[ft],B,q,Y)}function zd(E,B,q,Y){let V=E.opaque,st=E.transmissive,ft=E.transparent;p.setupLightsView(q),Dt===!0&&ct.setGlobalState(v.clippingPlanes,q),Y&&vt.viewport(R.copy(Y)),V.length>0&&nc(V,B,q),st.length>0&&nc(st,B,q),ft.length>0&&nc(ft,B,q),vt.buffers.depth.setTest(!0),vt.buffers.depth.setMask(!0),vt.buffers.color.setMask(!0),vt.setPolygonOffset(!1)}function Ud(E,B,q,Y){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Y.id]===void 0&&(p.state.transmissionRenderTarget[Y.id]=new Un(1,1,{generateMipmaps:!0,type:Ht.has("EXT_color_buffer_half_float")||Ht.has("EXT_color_buffer_float")?Js:Kn,minFilter:ur,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:re.workingColorSpace}));let st=p.state.transmissionRenderTarget[Y.id],ft=Y.viewport||R;st.setSize(ft.z*v.transmissionResolutionScale,ft.w*v.transmissionResolutionScale);let yt=v.getRenderTarget(),mt=v.getActiveCubeFace(),Ut=v.getActiveMipmapLevel();v.setRenderTarget(st),v.getClearColor(W),D=v.getClearAlpha(),D<1&&v.setClearColor(16777215,.5),v.clear(),ne&&Tt.render(q);let Bt=v.toneMapping;v.toneMapping=Bi;let It=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),p.setupLightsView(Y),Dt===!0&&ct.setGlobalState(v.clippingPlanes,Y),nc(E,q,Y),$t.updateMultisampleRenderTarget(st),$t.updateRenderTargetMipmap(st),Ht.has("WEBGL_multisampled_render_to_texture")===!1){let te=!1;for(let xe=0,Pe=B.length;xe<Pe;xe++){let be=B[xe],ve=be.object,Lt=be.geometry,Ee=be.material,se=be.group;if(Ee.side===Re&&ve.layers.test(Y.layers)){let _n=Ee.side;Ee.side=un,Ee.needsUpdate=!0,Nd(ve,q,Y,Lt,Ee,se),Ee.side=_n,Ee.needsUpdate=!0,te=!0}}te===!0&&($t.updateMultisampleRenderTarget(st),$t.updateRenderTargetMipmap(st))}v.setRenderTarget(yt,mt,Ut),v.setClearColor(W,D),It!==void 0&&(Y.viewport=It),v.toneMapping=Bt}function nc(E,B,q){let Y=B.isScene===!0?B.overrideMaterial:null;for(let V=0,st=E.length;V<st;V++){let ft=E[V],yt=ft.object,mt=ft.geometry,Ut=ft.group,Bt=ft.material;Bt.allowOverride===!0&&Y!==null&&(Bt=Y),yt.layers.test(q.layers)&&Nd(yt,B,q,mt,Bt,Ut)}}function Nd(E,B,q,Y,V,st){E.onBeforeRender(v,B,q,Y,V,st),E.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),V.onBeforeRender(v,B,q,Y,E,st),V.transparent===!0&&V.side===Re&&V.forceSinglePass===!1?(V.side=un,V.needsUpdate=!0,v.renderBufferDirect(q,B,Y,V,E,st),V.side=zi,V.needsUpdate=!0,v.renderBufferDirect(q,B,Y,V,E,st),V.side=Re):v.renderBufferDirect(q,B,Y,V,E,st),E.onAfterRender(v,B,q,Y,V,st)}function ic(E,B,q){B.isScene!==!0&&(B=Ct);let Y=Mt.get(E),V=p.state.lights,st=p.state.shadowsArray,ft=V.state.version,yt=K.getParameters(E,V.state,st,B,q),mt=K.getProgramCacheKey(yt),Ut=Y.programs;Y.environment=E.isMeshStandardMaterial?B.environment:null,Y.fog=B.fog,Y.envMap=(E.isMeshStandardMaterial?ze:He).get(E.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&E.envMap===null?B.environmentRotation:E.envMapRotation,Ut===void 0&&(E.addEventListener("dispose",j),Ut=new Map,Y.programs=Ut);let Bt=Ut.get(mt);if(Bt!==void 0){if(Y.currentProgram===Bt&&Y.lightsStateVersion===ft)return kd(E,yt),Bt}else yt.uniforms=K.getUniforms(E),E.onBeforeCompile(yt,v),Bt=K.acquireProgram(yt,mt),Ut.set(mt,Bt),Y.uniforms=yt.uniforms;let It=Y.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(It.clippingPlanes=ct.uniform),kd(E,yt),Y.needsLights=ry(E),Y.lightsStateVersion=ft,Y.needsLights&&(It.ambientLightColor.value=V.state.ambient,It.lightProbe.value=V.state.probe,It.directionalLights.value=V.state.directional,It.directionalLightShadows.value=V.state.directionalShadow,It.spotLights.value=V.state.spot,It.spotLightShadows.value=V.state.spotShadow,It.rectAreaLights.value=V.state.rectArea,It.ltc_1.value=V.state.rectAreaLTC1,It.ltc_2.value=V.state.rectAreaLTC2,It.pointLights.value=V.state.point,It.pointLightShadows.value=V.state.pointShadow,It.hemisphereLights.value=V.state.hemi,It.directionalShadowMap.value=V.state.directionalShadowMap,It.directionalShadowMatrix.value=V.state.directionalShadowMatrix,It.spotShadowMap.value=V.state.spotShadowMap,It.spotLightMatrix.value=V.state.spotLightMatrix,It.spotLightMap.value=V.state.spotLightMap,It.pointShadowMap.value=V.state.pointShadowMap,It.pointShadowMatrix.value=V.state.pointShadowMatrix),Y.currentProgram=Bt,Y.uniformsList=null,Bt}function Fd(E){if(E.uniformsList===null){let B=E.currentProgram.getUniforms();E.uniformsList=eo.seqWithValue(B.seq,E.uniforms)}return E.uniformsList}function kd(E,B){let q=Mt.get(E);q.outputColorSpace=B.outputColorSpace,q.batching=B.batching,q.batchingColor=B.batchingColor,q.instancing=B.instancing,q.instancingColor=B.instancingColor,q.instancingMorph=B.instancingMorph,q.skinning=B.skinning,q.morphTargets=B.morphTargets,q.morphNormals=B.morphNormals,q.morphColors=B.morphColors,q.morphTargetsCount=B.morphTargetsCount,q.numClippingPlanes=B.numClippingPlanes,q.numIntersection=B.numClipIntersection,q.vertexAlphas=B.vertexAlphas,q.vertexTangents=B.vertexTangents,q.toneMapping=B.toneMapping}function ny(E,B,q,Y,V){B.isScene!==!0&&(B=Ct),$t.resetTextureUnits();let st=B.fog,ft=Y.isMeshStandardMaterial?B.environment:null,yt=C===null?v.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Or,mt=(Y.isMeshStandardMaterial?ze:He).get(Y.envMap||ft),Ut=Y.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,Bt=!!q.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),It=!!q.morphAttributes.position,te=!!q.morphAttributes.normal,xe=!!q.morphAttributes.color,Pe=Bi;Y.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Pe=v.toneMapping);let be=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,ve=be!==void 0?be.length:0,Lt=Mt.get(Y),Ee=p.state.lights;if(Dt===!0&&(Z===!0||E!==w)){let an=E===w&&Y.id===b;ct.setState(Y,E,an)}let se=!1;Y.version===Lt.__version?(Lt.needsLights&&Lt.lightsStateVersion!==Ee.state.version||Lt.outputColorSpace!==yt||V.isBatchedMesh&&Lt.batching===!1||!V.isBatchedMesh&&Lt.batching===!0||V.isBatchedMesh&&Lt.batchingColor===!0&&V.colorTexture===null||V.isBatchedMesh&&Lt.batchingColor===!1&&V.colorTexture!==null||V.isInstancedMesh&&Lt.instancing===!1||!V.isInstancedMesh&&Lt.instancing===!0||V.isSkinnedMesh&&Lt.skinning===!1||!V.isSkinnedMesh&&Lt.skinning===!0||V.isInstancedMesh&&Lt.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Lt.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Lt.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Lt.instancingMorph===!1&&V.morphTexture!==null||Lt.envMap!==mt||Y.fog===!0&&Lt.fog!==st||Lt.numClippingPlanes!==void 0&&(Lt.numClippingPlanes!==ct.numPlanes||Lt.numIntersection!==ct.numIntersection)||Lt.vertexAlphas!==Ut||Lt.vertexTangents!==Bt||Lt.morphTargets!==It||Lt.morphNormals!==te||Lt.morphColors!==xe||Lt.toneMapping!==Pe||Lt.morphTargetsCount!==ve)&&(se=!0):(se=!0,Lt.__version=Y.version);let _n=Lt.currentProgram;se===!0&&(_n=ic(Y,B,V));let gs=!1,vn=!1,Mo=!1,Ce=_n.getUniforms(),Dn=Lt.uniforms;if(vt.useProgram(_n.program)&&(gs=!0,vn=!0,Mo=!0),Y.id!==b&&(b=Y.id,vn=!0),gs||w!==E){vt.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Ce.setValue(z,"projectionMatrix",E.projectionMatrix),Ce.setValue(z,"viewMatrix",E.matrixWorldInverse);let fn=Ce.map.cameraPosition;fn!==void 0&&fn.setValue(z,gt.setFromMatrixPosition(E.matrixWorld)),Ot.logarithmicDepthBuffer&&Ce.setValue(z,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&Ce.setValue(z,"isOrthographic",E.isOrthographicCamera===!0),w!==E&&(w=E,vn=!0,Mo=!0)}if(V.isSkinnedMesh){Ce.setOptional(z,V,"bindMatrix"),Ce.setOptional(z,V,"bindMatrixInverse");let an=V.skeleton;an&&(an.boneTexture===null&&an.computeBoneTexture(),Ce.setValue(z,"boneTexture",an.boneTexture,$t))}V.isBatchedMesh&&(Ce.setOptional(z,V,"batchingTexture"),Ce.setValue(z,"batchingTexture",V._matricesTexture,$t),Ce.setOptional(z,V,"batchingIdTexture"),Ce.setValue(z,"batchingIdTexture",V._indirectTexture,$t),Ce.setOptional(z,V,"batchingColorTexture"),V._colorsTexture!==null&&Ce.setValue(z,"batchingColorTexture",V._colorsTexture,$t));let Ln=q.morphAttributes;if((Ln.position!==void 0||Ln.normal!==void 0||Ln.color!==void 0)&&ot.update(V,q,_n),(vn||Lt.receiveShadow!==V.receiveShadow)&&(Lt.receiveShadow=V.receiveShadow,Ce.setValue(z,"receiveShadow",V.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(Dn.envMap.value=mt,Dn.flipEnvMap.value=mt.isCubeTexture&&mt.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&B.environment!==null&&(Dn.envMapIntensity.value=B.environmentIntensity),vn&&(Ce.setValue(z,"toneMappingExposure",v.toneMappingExposure),Lt.needsLights&&iy(Dn,Mo),st&&Y.fog===!0&&nt.refreshFogUniforms(Dn,st),nt.refreshMaterialUniforms(Dn,Y,P,G,p.state.transmissionRenderTarget[E.id]),eo.upload(z,Fd(Lt),Dn,$t)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(eo.upload(z,Fd(Lt),Dn,$t),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&Ce.setValue(z,"center",V.center),Ce.setValue(z,"modelViewMatrix",V.modelViewMatrix),Ce.setValue(z,"normalMatrix",V.normalMatrix),Ce.setValue(z,"modelMatrix",V.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){let an=Y.uniformsGroups;for(let fn=0,Wh=an.length;fn<Wh;fn++){let Er=an[fn];qt.update(Er,_n),qt.bind(Er,_n)}}return _n}function iy(E,B){E.ambientLightColor.needsUpdate=B,E.lightProbe.needsUpdate=B,E.directionalLights.needsUpdate=B,E.directionalLightShadows.needsUpdate=B,E.pointLights.needsUpdate=B,E.pointLightShadows.needsUpdate=B,E.spotLights.needsUpdate=B,E.spotLightShadows.needsUpdate=B,E.rectAreaLights.needsUpdate=B,E.hemisphereLights.needsUpdate=B}function ry(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(E,B,q){let Y=Mt.get(E);Y.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),Mt.get(E.texture).__webglTexture=B,Mt.get(E.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:q,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,B){let q=Mt.get(E);q.__webglFramebuffer=B,q.__useDefaultFramebuffer=B===void 0};let sy=z.createFramebuffer();this.setRenderTarget=function(E,B=0,q=0){C=E,M=B,A=q;let Y=!0,V=null,st=!1,ft=!1;if(E){let mt=Mt.get(E);if(mt.__useDefaultFramebuffer!==void 0)vt.bindFramebuffer(z.FRAMEBUFFER,null),Y=!1;else if(mt.__webglFramebuffer===void 0)$t.setupRenderTarget(E);else if(mt.__hasExternalTextures)$t.rebindTextures(E,Mt.get(E.texture).__webglTexture,Mt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let It=E.depthTexture;if(mt.__boundDepthTexture!==It){if(It!==null&&Mt.has(It)&&(E.width!==It.image.width||E.height!==It.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");$t.setupDepthRenderbuffer(E)}}let Ut=E.texture;(Ut.isData3DTexture||Ut.isDataArrayTexture||Ut.isCompressedArrayTexture)&&(ft=!0);let Bt=Mt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Bt[B])?V=Bt[B][q]:V=Bt[B],st=!0):E.samples>0&&$t.useMultisampledRTT(E)===!1?V=Mt.get(E).__webglMultisampledFramebuffer:Array.isArray(Bt)?V=Bt[q]:V=Bt,R.copy(E.viewport),L.copy(E.scissor),F=E.scissorTest}else R.copy(et).multiplyScalar(P).floor(),L.copy(pt).multiplyScalar(P).floor(),F=Pt;if(q!==0&&(V=sy),vt.bindFramebuffer(z.FRAMEBUFFER,V)&&Y&&vt.drawBuffers(E,V),vt.viewport(R),vt.scissor(L),vt.setScissorTest(F),st){let mt=Mt.get(E.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+B,mt.__webglTexture,q)}else if(ft){let mt=B;for(let Ut=0;Ut<E.textures.length;Ut++){let Bt=Mt.get(E.textures[Ut]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Ut,Bt.__webglTexture,q,mt)}}else if(E!==null&&q!==0){let mt=Mt.get(E.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,mt.__webglTexture,q)}b=-1},this.readRenderTargetPixels=function(E,B,q,Y,V,st,ft,yt=0){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let mt=Mt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ft!==void 0&&(mt=mt[ft]),mt){vt.bindFramebuffer(z.FRAMEBUFFER,mt);try{let Ut=E.textures[yt],Bt=Ut.format,It=Ut.type;if(!Ot.textureFormatReadable(Bt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ot.textureTypeReadable(It)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=E.width-Y&&q>=0&&q<=E.height-V&&(E.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+yt),z.readPixels(B,q,Y,V,At.convert(Bt),At.convert(It),st))}finally{let Ut=C!==null?Mt.get(C).__webglFramebuffer:null;vt.bindFramebuffer(z.FRAMEBUFFER,Ut)}}},this.readRenderTargetPixelsAsync=async function(E,B,q,Y,V,st,ft,yt=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let mt=Mt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ft!==void 0&&(mt=mt[ft]),mt)if(B>=0&&B<=E.width-Y&&q>=0&&q<=E.height-V){vt.bindFramebuffer(z.FRAMEBUFFER,mt);let Ut=E.textures[yt],Bt=Ut.format,It=Ut.type;if(!Ot.textureFormatReadable(Bt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ot.textureTypeReadable(It))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let te=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,te),z.bufferData(z.PIXEL_PACK_BUFFER,st.byteLength,z.STREAM_READ),E.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+yt),z.readPixels(B,q,Y,V,At.convert(Bt),At.convert(It),0);let xe=C!==null?Mt.get(C).__webglFramebuffer:null;vt.bindFramebuffer(z.FRAMEBUFFER,xe);let Pe=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await P0(z,Pe,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,te),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,st),z.deleteBuffer(te),z.deleteSync(Pe),st}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,B=null,q=0){let Y=Math.pow(2,-q),V=Math.floor(E.image.width*Y),st=Math.floor(E.image.height*Y),ft=B!==null?B.x:0,yt=B!==null?B.y:0;$t.setTexture2D(E,0),z.copyTexSubImage2D(z.TEXTURE_2D,q,0,0,ft,yt,V,st),vt.unbindTexture()};let oy=z.createFramebuffer(),ay=z.createFramebuffer();this.copyTextureToTexture=function(E,B,q=null,Y=null,V=0,st=null){st===null&&(V!==0?(Gs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),st=V,V=0):st=0);let ft,yt,mt,Ut,Bt,It,te,xe,Pe,be=E.isCompressedTexture?E.mipmaps[st]:E.image;if(q!==null)ft=q.max.x-q.min.x,yt=q.max.y-q.min.y,mt=q.isBox3?q.max.z-q.min.z:1,Ut=q.min.x,Bt=q.min.y,It=q.isBox3?q.min.z:0;else{let Ln=Math.pow(2,-V);ft=Math.floor(be.width*Ln),yt=Math.floor(be.height*Ln),E.isDataArrayTexture?mt=be.depth:E.isData3DTexture?mt=Math.floor(be.depth*Ln):mt=1,Ut=0,Bt=0,It=0}Y!==null?(te=Y.x,xe=Y.y,Pe=Y.z):(te=0,xe=0,Pe=0);let ve=At.convert(B.format),Lt=At.convert(B.type),Ee;B.isData3DTexture?($t.setTexture3D(B,0),Ee=z.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?($t.setTexture2DArray(B,0),Ee=z.TEXTURE_2D_ARRAY):($t.setTexture2D(B,0),Ee=z.TEXTURE_2D),z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,B.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,B.unpackAlignment);let se=z.getParameter(z.UNPACK_ROW_LENGTH),_n=z.getParameter(z.UNPACK_IMAGE_HEIGHT),gs=z.getParameter(z.UNPACK_SKIP_PIXELS),vn=z.getParameter(z.UNPACK_SKIP_ROWS),Mo=z.getParameter(z.UNPACK_SKIP_IMAGES);z.pixelStorei(z.UNPACK_ROW_LENGTH,be.width),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,be.height),z.pixelStorei(z.UNPACK_SKIP_PIXELS,Ut),z.pixelStorei(z.UNPACK_SKIP_ROWS,Bt),z.pixelStorei(z.UNPACK_SKIP_IMAGES,It);let Ce=E.isDataArrayTexture||E.isData3DTexture,Dn=B.isDataArrayTexture||B.isData3DTexture;if(E.isDepthTexture){let Ln=Mt.get(E),an=Mt.get(B),fn=Mt.get(Ln.__renderTarget),Wh=Mt.get(an.__renderTarget);vt.bindFramebuffer(z.READ_FRAMEBUFFER,fn.__webglFramebuffer),vt.bindFramebuffer(z.DRAW_FRAMEBUFFER,Wh.__webglFramebuffer);for(let Er=0;Er<mt;Er++)Ce&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Mt.get(E).__webglTexture,V,It+Er),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Mt.get(B).__webglTexture,st,Pe+Er)),z.blitFramebuffer(Ut,Bt,ft,yt,te,xe,ft,yt,z.DEPTH_BUFFER_BIT,z.NEAREST);vt.bindFramebuffer(z.READ_FRAMEBUFFER,null),vt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(V!==0||E.isRenderTargetTexture||Mt.has(E)){let Ln=Mt.get(E),an=Mt.get(B);vt.bindFramebuffer(z.READ_FRAMEBUFFER,oy),vt.bindFramebuffer(z.DRAW_FRAMEBUFFER,ay);for(let fn=0;fn<mt;fn++)Ce?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ln.__webglTexture,V,It+fn):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Ln.__webglTexture,V),Dn?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,an.__webglTexture,st,Pe+fn):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,an.__webglTexture,st),V!==0?z.blitFramebuffer(Ut,Bt,ft,yt,te,xe,ft,yt,z.COLOR_BUFFER_BIT,z.NEAREST):Dn?z.copyTexSubImage3D(Ee,st,te,xe,Pe+fn,Ut,Bt,ft,yt):z.copyTexSubImage2D(Ee,st,te,xe,Ut,Bt,ft,yt);vt.bindFramebuffer(z.READ_FRAMEBUFFER,null),vt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Dn?E.isDataTexture||E.isData3DTexture?z.texSubImage3D(Ee,st,te,xe,Pe,ft,yt,mt,ve,Lt,be.data):B.isCompressedArrayTexture?z.compressedTexSubImage3D(Ee,st,te,xe,Pe,ft,yt,mt,ve,be.data):z.texSubImage3D(Ee,st,te,xe,Pe,ft,yt,mt,ve,Lt,be):E.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,st,te,xe,ft,yt,ve,Lt,be.data):E.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,st,te,xe,be.width,be.height,ve,be.data):z.texSubImage2D(z.TEXTURE_2D,st,te,xe,ft,yt,ve,Lt,be);z.pixelStorei(z.UNPACK_ROW_LENGTH,se),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,_n),z.pixelStorei(z.UNPACK_SKIP_PIXELS,gs),z.pixelStorei(z.UNPACK_SKIP_ROWS,vn),z.pixelStorei(z.UNPACK_SKIP_IMAGES,Mo),st===0&&B.generateMipmaps&&z.generateMipmap(Ee),vt.unbindTexture()},this.initRenderTarget=function(E){Mt.get(E).__webglFramebuffer===void 0&&$t.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?$t.setTextureCube(E,0):E.isData3DTexture?$t.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?$t.setTexture2DArray(E,0):$t.setTexture2D(E,0),vt.unbindTexture()},this.resetState=function(){M=0,A=0,C=null,vt.reset(),ut.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return $n}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=re._getDrawingBufferColorSpace(t),e.unpackColorSpace=re._getUnpackColorSpace()}};function On(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),s={},o={},a=n[0].morphTargetsRelative,l=new ce,c=0;for(let h=0;h<n.length;++h){let f=n[h],u=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in f.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;s[d]===void 0&&(s[d]=[]),s[d].push(f.attributes[d]),u++}if(u!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in f.morphAttributes){if(!r.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(f.morphAttributes[d])}if(t){let d;if(e)d=f.index.count;else if(f.attributes.position!==void 0)d=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(e){let h=0,f=[];for(let u=0;u<n.length;++u){let d=n[u].index;for(let m=0;m<d.count;++m)f.push(d.getX(m)+h);h+=n[u].attributes.position.count}l.setIndex(f)}for(let h in s){let f=hm(s[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(let h in o){let f=o[h][0].length;if(f===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<f;++u){let d=[];for(let x=0;x<o[h].length;++x)d.push(o[h][x][u]);let m=hm(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}return l}function hm(n){let t,e,i,r=-1,s=0;for(let c=0;c<n.length;++c){let h=n[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=h.gpuType),r!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*e}let o=new t(s),a=new me(o,e,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let f=l/e;for(let u=0,d=h.count;u<d;u++)for(let m=0;m<e;m++){let x=h.getComponent(u,m);a.setComponent(u+f,m,x)}}else o.set(h.array,l);l+=h.count*e}return r!==void 0&&(a.gpuType=r),a}var Jr=13081186,Kr=15721160,sh=9067059,um=2760474,kw=new ie({vertexColors:!0,roughness:.95});function oh(n,t){let e=new bt(t),i=new Float32Array(n.attributes.position.count*3);for(let r=0;r<i.length;r+=3)e.toArray(i,r);return n.setAttribute("color",new me(i,3)),n}var ti=(n,t,e,i,r,s,o)=>oh(new ke(1,12,9),n).scale(r,s,o).translate(t,e,i);function yf(n,t,e,i,r=i){let s=new N(...t),o=new N(...e),a=o.clone().sub(s),l=oh(new ue(r,i,a.length(),7),n);return l.applyQuaternion(new Sn().setFromUnitVectors(new N(0,1,0),a.normalize())),l.translate(...s.add(o).multiplyScalar(.5).toArray())}function xa(n,t,e,i,r,s){return oh(new Ys(.02,r,5),n).rotateX(s).rotateZ(-t*5).translate(t,e,i)}function ya(n,t){let e=new St(On(t),kw);return e.layers.set(1),n.add(e),e}function fm(){let n=new Rt,t=new Rt;n.add(t);let e=[ti(Jr,0,.27,.01,.092,.095,.2),ti(Jr,0,.285,-.13,.088,.1,.09),ti(Kr,0,.245,-.165,.066,.08,.062),ti(sh,0,.325,.04,.065,.048,.13)];for(let u=0;u<16;u++)e.push(xa(u%3?Jr:sh,.07*Math.sin(u*2.4),.35-.018*(u%3),-.14+.022*u,.065,.95));for(let u=0;u<7;u++)e.push(xa(Kr,.05*Math.sin(u*1.9),.2,-.19+.012*u,.06,Math.PI-.3));ya(t,e);let i=new Rt;i.position.set(0,.32,.18),t.add(i),ya(i,[yf(Jr,[0,0,0],[0,.12,.055],.024,.017),ti(Kr,0,.145,.055,.026,.045,.026)]);let r=new Rt;r.position.set(0,.35,-.17),t.add(r);let s=[yf(Jr,[0,-.06,.03],[0,.05,-.02],.066,.056),ti(Jr,0,.09,-.045,.076,.07,.078),ti(Kr,0,.064,-.125,.04,.034,.055),ti(um,0,.082,-.18,.017,.013,.012)];for(let u of[-1,1])s.push(ti(um,u*.034,.108,-.108,.012,.013,.009),ti(16777215,u*.031,.113,-.116,.003,.003,.002)),s.push(xa(Kr,u*.035,.138,-.105,.045,-.9),xa(Kr,u*.026,.035,-.135,.06,Math.PI+.35),xa(sh,u*.06,.14,-.03,.05,.3));ya(r,s);let o=[-1,1].map(u=>{let d=new Rt;return d.position.set(u*.055,.142,-.03),r.add(d),ya(d,[oh(new Ys(.032,.085,6),sh).scale(1,1,.45).translate(0,.036,0)]),d}),a=[[-.055,-.12],[.055,-.12],[-.058,.13],[.058,.13]].map(([u,d])=>{let m=new Rt;return m.position.set(u,.22,d),t.add(m),ya(m,[yf(Jr,[0,.02,0],[0,-.17,0],.03,.02),ti(Kr,0,-.2,-.012,.025,.02,.034)]),m}),l=0,c=0,h=0,f=0;return n.pose=(u,d,m)=>{let x=1-Math.exp(-d*8),g=u.mood==="alert"||u.mood==="uneasy",p=u.mood==="working",_=u.mood==="lying down",y=u.swimming?2.4:u.pace||0;l+=d*(y?5+y*3.1:0),c+=((_?1:0)-c)*(1-Math.exp(-d*3)),h+=((g?1:0)-h)*x,f+=((u.mood==="here"&&Math.sin(m*.6)>.75?.42:0)-f)*x,t.position.y=-.135*c+Math.abs(Math.sin(l))*Math.min(.045,y*.008)+.004*Math.sin(m*2.2),a.forEach((S,M)=>{S.rotation.x=Math.min(.75,y*.17)*Math.sin(l+(M===0||M===3?0:Math.PI))+c*(M<2?1.45:-1.45)}),r.rotation.set(u.mood==="uneasy"?-.25:u.mood==="reporting"?.45:p?-.6+.12*Math.sin(m*6):-.42*c+.1*h+.05*Math.sin(m*.9),0,f),r.position.y=.35-.05*c,o[0].rotation.set(.1-.15*h,0,.35-.3*h),o[1].rotation.set(-1.5+1.15*h+.12*Math.sin(l),0,-.5+.2*h);let v=u.mood==="happy"?17:g?0:_?3:9;i.rotation.set(u.mood==="uneasy"?1.7:c*.9,0,g?0:(u.mood==="happy"?.85:.42)*Math.sin(m*v)),t.rotation.z=u.mood==="happy"?.09*Math.sin(m*17):0},n}function ch(){let n=null;return{hear(t,e){let i=e-t;n===null||Math.abs(i-n)>5e3?n=i:n=i<n?n+(i-n)*.25:n+Math.min(1,(i-n)*.005)},then:t=>t-(n??0)-800}}function ah(n=14,t=n){let e=[],i=-1/0,r=-1/0;return{get last(){return e.at(-1)},push(s,o){if(s<=i)return;i=s;let a=e.at(-1),l={t:s,x:o.x,y:o.y??0,z:o.z,yaw:o.yaw??0,d:o};if(!a)return void(e=[l]);let c=Math.hypot(l.x-a.x,l.z-a.z);if(c>45)return void(e=[l]);let h=s-a.t>1200;(h||r>a.t)&&e.push({...a,t:Math.max(h?s-250:0,r,a.t+1)}),l.t=Math.min(s+2500,Math.max(s,e.at(-1).t+1,e.at(-1).t+c/(h?t:n)*1e3)),l.t<=e.at(-1).t&&(l.t=e.at(-1).t+1),e.push(l),e.length>24&&e.shift()},read(s){if(!e.length)return null;for(r=s;e.length>3&&e[2].t<s;)e.shift();let o=e.findIndex(x=>x.t>s);if(o<=0){let x=o===0?e[0]:e.at(-1);return{...x.d,x:x.x,y:x.y,z:x.z,yaw:x.yaw,pace:0}}let a=e[o-1],l=e[o],c=l.t-a.t,h=(s-a.t)/c,f=(x,g,p,_)=>{let y=g&&(p[x]-g[x])/(p.t-g.t),v=_&&(_[x]-p[x])/(_.t-p.t);return g===void 0?v:_===void 0?y:y*v<=0?0:2*y*v/(y+v)},u={...a.d},d=0,m=0;for(let x of["x","y","z"]){let g=f(x,e[o-2],a,l)*c,p=f(x,a,l,e[o+1])*c,_=l[x]-a[x];u[x]=a[x]+g*h+(3*_-2*g-p)*h*h+(g+p-2*_)*h*h*h;let y=(g+2*(3*_-2*g-p)*h+3*(g+p-2*_)*h*h)/c*1e3;x==="x"&&(d=y),x==="z"&&(m=y)}return u.yaw=a.yaw+Math.atan2(Math.sin(l.yaw-a.yaw),Math.cos(l.yaw-a.yaw))*h,u.pace=Math.hypot(d,m),u}}}function Bn(n){let t=ch(),e=new Map,i=-1/0;return{feed(r,s,o=performance.now()){if(s<i-5e3)e.clear();else if(s<i+100)return;i=s,t.hear(s,o);let a=new Set;for(let l of r){a.add(l.id),e.has(l.id)||e.set(l.id,{track:ah(n)});let c=e.get(l.id);c.gone&&Object.assign(c,{track:ah(n),gone:null}),c.track.push(s,l)}for(let[l,c]of e)a.has(l)||(c.gone??=s)},list(r=performance.now()){let s=t.then(r),o=[];for(let[a,l]of e)l.gone&&s>l.gone?e.delete(a):o.push(l.track.read(s));return o}}}function dm(n,t,e){let i=new Map,r=Bn(),s=[],o=0,a=()=>s.find(c=>Math.hypot(c.x-t.x,c.z-t.z)<2.2);function l(c,h){let f=!1,u=new Set;s=r.list();for(let d of s){u.add(d.id);let m=i.get(d.id);m||(m=fm(),m.position.set(d.x,d.y,d.z),m.rotation.y=d.yaw,i.set(d.id,m),n.add(m)),m.position.x=d.x,m.position.z=d.z,m.position.y=d.swimming?d.y+.03*Math.sin(h*5):e(m.position.x,m.position.z);let x=Math.atan2(Math.sin(d.yaw-m.rotation.y),Math.cos(d.yaw-m.rotation.y));m.rotation.y+=zt(x,-1.5,1.5)*(1-Math.exp(-c*8));let g=Math.hypot(m.position.x-t.x,m.position.z-t.z);m.visible=g<160,f||=g<80,m.visible&&m.pose(d,c,h)}for(let[d,m]of i)u.has(d)||(n.remove(m),i.delete(d));o=f?Math.floor(h*4):0}return{update:(c,h=performance.now())=>r.feed(c||[],h),draw:l,near:a,get stamp(){return o}}}var dr=.32,_a=new Map;function jr(n,t,e){let i=[],r=Math.floor((n-e)/dn),s=Math.floor((t-e)/dn),o=Math.floor((n+e)/dn),a=Math.floor((t+e)/dn);for(let l=r;l<=o;l++)for(let c=s;c<=a;c++){let h=l+","+c,f=_a.get(h);f||(f=oc(l,c),_a.size>=32&&_a.delete(_a.keys().next().value),_a.set(h,f));for(let u of f)Math.abs(u.x-n)<=e&&Math.abs(u.z-t)<=e&&i.push(u)}return i}function lh(n,t,e,i,r,s){let o=i*i+r*r,a=1,l=null;if(o>1e-14)for(let c of n){let h=c.x-t,f=c.z-e,u=h*i+f*r;if(u<=0)continue;let d=c.radius+s,m=h*r-f*i,x=d*d*o-m*m;if(x<=0)continue;let g=(u-Math.sqrt(x))/o;g<a&&(a=Math.max(0,g),l=c)}return{fraction:a,tree:l}}function pm(n,t,e,i,r,s,o){for(let a of n){let l=a.w+s,c=a.d+s,h=a.x-t,f=a.z-e,u=(h-Math.sign(i)*l)/i,d=(f-Math.sign(r)*c)/r;i&&u>=0&&u<o&&Math.abs(f-r*u)<=c&&(o=u),r&&d>=0&&d<o&&Math.abs(h-i*d)<=l&&(o=d)}return o}function mm(n,t,e,i,r){let s=jr(n,t,Math.hypot(e,i)+1);return lh(s,n,t,e,i,dr).fraction===1&&pm(r,n,t,e,i,dr,1)===1}function gm(n,t,e,i,r=[]){let s=lh(jr(n,t,Math.hypot(e,i)+.6),n,t,e,i,.19).fraction;return pm(r,n,t,e,i,.19,s)}function Ow(n,t,e,i){let r=n.x,s=n.z,o=t,a=e;for(let l of i){let c=l.w+dr,h=l.d+dr;Math.abs(l.x-r)>=c&&Math.abs(l.x-r-o)<c&&Math.abs(l.z-s)<h&&(o=0),Math.abs(l.z-s)>=h&&Math.abs(l.z-s-a)<h&&Math.abs(l.x-r-o)<c&&(a=0)}return[o,a]}function Bw(n,t){let e=0;if(!t.airborne&&!t.swimming){let i=sc(t.x,t.z);if(i>.74){let r=Q(t.x,t.z);r>.75&&r<85&&(e=.16*ye(.74,.96,i))}}for(let i of n){let r=Math.hypot(i.x-t.x,i.z-t.z),s=i.size*.18+.32;if(r>=s)continue;let o=(t.airborne?t.y:Q(t.x,t.z))+1.78-.54*(t.crouch||0),a=i.y+.125*i.size,l=ye(a-.35,a+.35,o);e=Math.max(e,.41*l*(1-ye(i.radius+dr,s,r)))}return e}function Qr(n,t,e,i=[],r=()=>!1){let s=Math.hypot(t,e),o=jr(n.x,n.z,s+3.6),a=Math.ceil(s/.2),l=n.x,c=n.z,h=!1,f=0,u=!1,d=!1;for(let m=0;m<a;m++){let x=r(n.x,n.z)?0:Bw(o,n);d||=x>0;let g=t*(1-x)/a,p=e*(1-x)/a;for(let _=0;_<3;_++){let{fraction:y,tree:v}=lh(o,n.x,n.z,g,p,dr),S=v?Math.max(0,y-1e-6):1,[M,A]=Ow(n,g*S,p*S,i);if(M!==g*S||A!==p*S){h=!0,u=!0,lh(o,n.x,n.z,M,A,dr).tree||(n.x+=M,n.z+=A,f+=Math.hypot(M,A));break}if(n.x+=g*S,n.z+=p*S,f+=Math.hypot(g,p)*S,!v)break;u=!0;let C=n.x-v.x,b=n.z-v.z,w=(p*C-g*b)*(1-S)/(C*C+b*b);if(g=-b*w,p=C*w,g*g+p*p<1e-14)break}}return!u&&!d&&(n.x=l+t,n.z=c+e,f=s),{distance:f,blocked:u,slowed:d,wall:h}}var _f=jr;function Vn(n,t,e=1.8){let i=null,r=e;for(let s of jr(n,t,e+.5)){let o=Math.hypot(s.x-n,s.z-t)-s.radius;o<r&&(r=o,i=s)}return i}function xm(n){let t=jr(n.x,n.z,4),e=(i,r)=>t.every(s=>Math.hypot(s.x-i,s.z-r)>=s.radius+dr);if(e(n.x,n.z))return n;for(let i=.1;i<=3;i+=.1)for(let r=0;r<24;r++){let s=r*Math.PI/12+n.yaw,o=n.x+i*Math.sin(s),a=n.z+i*Math.cos(s);if(e(o,a)&&Q(o,a)>.4)return{...n,x:o,z:a}}return n}function io(n,t,e,i=1.31,r=1.43){let s=Math.cos(e),o=Math.sin(e);return jr(n,t,2.4).every(a=>{let l=a.x-n,c=a.z-t,h=Math.max(0,Math.abs(s*l-o*c)-i),f=Math.max(0,Math.abs(o*l+s*c)-r);return Math.hypot(h,f)>a.radius})}var Gn=5,ts=(n,t)=>{let e=Q(n,t);return e>.7&&e<82};function vf(n,t){let e=_=>[Math.round(_.x/Gn),Math.round(_.z/Gn)],[i,r]=e(n),[s,o]=e(t),a=14,l=Math.min(i,s)-a,c=Math.max(i,s)+a,h=Math.min(r,o)-a,f=Math.max(r,o)+a,u=(_,y)=>_+","+y,d=new Map([[u(i,r),0]]),m=new Map,x=[[0,i,r]],g=new Set;for(;x.length;){let _=0;for(let M=1;M<x.length;M++)x[M][0]<x[_][0]&&(_=M);let[,y,v]=x.splice(_,1)[0],S=u(y,v);if(!g.has(S)){if(g.add(S),y===s&&v===o)break;for(let M=-1;M<=1;M++)for(let A=-1;A<=1;A++){let C=y+M,b=v+A,w=u(C,b);if(!M&&!A||C<l||C>c||b<h||b>f||g.has(w)||!ts(C*Gn,b*Gn))continue;let R=Math.hypot(M,A)*Gn,L=Math.abs(Q(C*Gn,b*Gn)-Q(y*Gn,v*Gn))/R,F=d.get(S)+R*(1+9*L*L);F<(d.get(w)??1/0)&&(d.set(w,F),m.set(w,[y,v]),x.push([F+Math.hypot(C-s,b-o)*Gn,C,b]))}}}let p=[{x:t.x,z:t.z}];for(let _=m.get(u(s,o));_;_=m.get(u(..._)))p.unshift({x:_[0]*Gn,z:_[1]*Gn});return p[0]=p.length>1?{x:n.x,z:n.z}:p[0],Vw(p)}function Vw(n){for(let t=0;t<3;t++)n=n.map((e,i)=>i&&i<n.length-1?{x:(n[i-1].x+2*e.x+n[i+1].x)/4,z:(n[i-1].z+2*e.z+n[i+1].z)/4}:e);return n.map((t,e)=>{let i=e&&e<n.length-1&&Vn(t.x,t.z,.8);if(!i)return t;let r=Math.hypot(t.x-i.x,t.z-i.z)||1,s=i.radius+1;return{x:i.x+(t.x-i.x)/r*s,z:i.z+(t.z-i.z)/r*s}})}var _m={x:-8,z:100},ro=[{x:-8,z:206},{x:-38,z:238}],vm=n=>n===void 0?"feed":n<4.5||n>=22?"night":n<10||n>=16?"feed":"bed",Gw,hh=()=>Gw||=ro.map(n=>vf(_m,n)),Mm=[{kind:"doe",room:.85,bold:!0,mark:!0},{kind:"doe",room:1.1,mother:!0},{kind:"buck",room:1.2},{kind:"doe",room:1.4},{kind:"fawn",room:1}],Mf=.25,wm=90,bf=-.4;function bm(n,t,e=1){let i=n<0?de(38,60,n/bf):de(38,10,n);return e*i*zt(.55+.107*t,.55,1.8)}function Sm(n,t,e,i){let r=Math.hypot(e-n,i-t);if(r>wm||r>45&&Mn((n+e)/2,(t+i)/2)>.54)return!1;let s=Math.max(0,Q(n,t))+1.4,o=Math.max(0,Q(e,i))+1.4,a=Math.ceil(r/4);for(let l=1;l<a;l++){let c=l/a;if(Q(de(n,e,c),de(t,i,c))>de(s,o,c))return!1}return!0}var Hw=(n,t)=>n<8+3*Math.min(t,9);function Ww(n,t){let e=n.x;for(;e<n.x+160&&Q(e+.5,t)>0;)e+=.5;for(;Q(e+.02,t)>0;)e+=.02;return{x:e,z:t}}function Tm({home:n=_m,seed:t=947,known:e=[],hour:i}={}){let r={home:n,at:n,part:"feed",bed:0,seed:t>>>0,left:0,alarm:0,walls:[],known:new Map(e.map(([s,o])=>[s,zt(Number(o)||0,bf,1)])),seen:new Map};return r.thirst=150+200*va(r),r.interest=30+60*va(r),r.deer=Mm.map((s,o)=>{let a=n.x+Math.sin(o*2.4)*(4+2*o),l=n.z+Math.cos(o*2.4)*(4+2*o);return{...s,id:o,x:a,z:l,y:Q(a,l),yaw:o*1.7,pace:0,mood:"grazing",goal:null,wait:o*2,heed:10,errand:null,file:null,lying:!1,up:0,rest:0}}),Xw(r,i)}function Xw(n,t){let e=vm(t);if(n.alarm=0,n.startled=!1,e===n.part&&e==="feed")return n;n.part=e,n.at=e==="bed"?ro[n.bed]:n.home;for(let i of n.deer){let r=e==="feed"?{x:n.at.x+Math.sin(i.id*2.4)*(4+2*i.id),z:n.at.z+Math.cos(i.id*2.4)*(4+2*i.id)}:Ma(n.at,i);Object.assign(i,r,{y:Q(r.x,r.z),goal:null,errand:null,file:null,lying:e!=="feed",mood:"grazing",rest:Ke(n,120,900),up:0})}return n}function Ma(n,t){let e=Mm.findIndex(i=>i.mother);if(t.kind==="fawn"){let i=Ma(n,{id:e,kind:"doe"});return ym(i.x,i.z,1.7)}return ym(n.x,n.z,3.5+1.6*t.id,t.id*1.9)}function ym(n,t,e,i=0){for(let r=0;r<16;r++){let s=i+(r%2?-1:1)*Math.ceil(r/2)*.4,o={x:n+Math.sin(s)*e,z:t+Math.cos(s)*e};if(ts(o.x,o.z)&&!Vn(o.x,o.z,1))return o}return{x:n,z:t}}var qw=[1,4,0,3,2];function wf(n,t,e){n.at=t,e||=vf(n.deer[1],t);for(let i of n.deer){let r=0;e.forEach((s,o)=>{Math.hypot(s.x-i.x,s.z-i.z)<Math.hypot(e[r].x-i.x,e[r].z-i.z)-.01&&(r=o)}),Object.assign(i,{file:{way:e,n:r,delay:qw.indexOf(i.id)*5+Ke(n,0,2),time:60},goal:null,errand:null,lying:!1,up:0})}}function Yw(n,t){if(t===n.part)return;let e=n.part;n.part=t,t==="bed"?wf(n,ro[n.bed],hh()[n.bed]):e==="bed"&&(wf(n,n.home,hh()[n.bed].toReversed()),n.thirst=20)}function va(n){return n.seed=Math.imul(n.seed,1664525)+1013904223>>>0,n.seed/4294967296}var Ke=(n,t,e)=>t+(e-t)*va(n),Zw=.1;function es(n,t,e,i,r,s,o=!1){let a=Math.atan2(t,e),l=Q(n.x,n.z),c=o?0:Math.min(4,i),h=(f,u)=>ts(f,u)||o&&Q(f,u)>-.05||Q(f,u)>l&&l<.8;for(let f of[0,.5,-.5,1,-1,1.6,-1.6,2.4,-2.4]){let u=a+f,d=Math.sin(u),m=Math.cos(u);if(!(!h(n.x+d*c,n.z+m*c)&&c)&&h(n.x+d*i*r,n.z+m*i*r)){Qr(n,d*i*r,m*i*r,s),n.y=Q(n.x,n.z),n.yaw=Math.atan2(-d,-m),n.pace=i;return}}}function $w(n,t,e){let i=new Set,r=new Map,s=null;for(let o of n.deer)o.sensed=null;for(let o of t){let a=o.id??o.key;i.add(a);let l=n.seen.get(a);l||n.seen.set(a,l={x:o.x,z:o.z,pace:0,rest:0});let c=Math.hypot(o.x-l.x,o.z-l.z);l.pace=c>40?0:l.pace+(c/e-l.pace)*(1-Math.exp(-e/2)),l.x=o.x,l.z=o.z,l.rest=o.seated&&l.pace<.6?l.rest+e:0;let h=de(1,.65,zt(l.rest/600));if(o.under)continue;let f=n.known.get(o.key)||0,u=1/0,d=1/0;for(let m of n.deer){let x=Math.hypot(o.x-m.x,o.z-m.z);x>wm||!Hw(x,l.pace)&&!Sm(m.x,m.z,o.x,o.z)||(x<60&&(!m.sensed||x<m.sensed.d)&&(m.sensed={key:o.key,x:o.x,z:o.z,d:x,pace:l.pace,familiar:f}),u=Math.min(u,x),d=Math.min(d,x-bm(f,l.pace,m.room)*h*(m.lying?.8:1)))}u!==1/0&&(d<0?((!s||d<s.margin)&&(s={...o,margin:d}),r.set(o.key,Math.min(r.get(o.key)??0,l.pace>5?-.15:-.08))):l.pace<.6&&u<75&&!r.has(o.key)&&r.set(o.key,e/480))}if(n.alarm<=0)for(let[o,a]of r)n.known.set(o,zt((n.known.get(o)||0)+a,bf,1));for(let o of n.seen.keys())i.has(o)||n.seen.delete(o);return s}function Jw(n,t,e){if(t.mood="grazing",t.lying){if((t.rest-=e)>0)return;t.lying=!1,t.up=Ke(n,50,110),t.wait=Ke(n,8,20)}let i=Ma(n.at,t);if((t.up-=e)>0&&Math.hypot(i.x-t.x,i.z-t.z)<9){if(t.goal){let a=t.goal.x-t.x,l=t.goal.z-t.z;Math.hypot(a,l)<.5||(t.goal.time-=e)<0?t.goal=null:es(t,a,l,.6,e,n.walls)}else if((t.wait-=e)<0){let a=va(n)*Math.PI*2;t.goal={x:i.x+Math.sin(a)*3,z:i.z+Math.cos(a)*3,time:12},t.wait=Ke(n,10,25)}return}let r=i.x-t.x,s=i.z-t.z,o=Math.hypot(r,s);if(o>.4&&t.up>-45)return es(t,r,s,Math.min(.9,o/e),e,n.walls);t.goal=null,t.lying=!0,t.rest=n.part==="night"?Ke(n,240,600):Ke(n,480,1e3)}function Kw(n,t){let e=va(n)*Math.PI*2,i=t.kind==="fawn"&&n.deer.find(c=>c.mother),r=n.at.x-t.x,s=n.at.z-t.z,o=Math.hypot(r,s);t.wait=Ke(n,6,18);let a,l;if(i)a=i.x+Math.sin(e)*2.5,l=i.z+Math.cos(e)*2.5,t.wait*=.4;else if(o>18){let c=Math.min(14,o)/o;a=t.x+r*c+Math.sin(e)*3,l=t.z+s*c+Math.cos(e)*3,t.wait*=.3}else{let c=Ke(n,3,14);a=n.at.x+Math.sin(e)*c,l=n.at.z+Math.cos(e)*c}ts(a,l)&&(t.goal={x:a,z:l,time:30})}function jw(n,t,e,i){n.alarm<=0&&Yw(n,vm(i));let r=$w(n,t,e);r?(n.alarm=Ke(n,3.5,5),n.from={x:r.x,z:r.z},n.thirst=Math.max(n.thirst,90),n.startled=!0):n.alarm=Math.max(0,n.alarm-e),n.startled&&n.alarm<=0&&(n.startled=!1,n.part==="bed"&&wf(n,ro[n.bed=1-n.bed]));let s=n.deer.some(a=>a.file);if(n.alarm<=0&&n.part==="feed"&&!s&&(n.thirst-=e)<0){n.thirst=Ke(n,420,780);for(let a of n.deer){let l=Ww(n.home,n.home.z+(a.id-2)*3.2);a.errand={...l,delay:Ke(n,0,9),drink:Ke(n,20,45),time:240},a.goal=null}}n.interest-=e,n.interest<-45&&(n.interest=Ke(n,120,360));let o=n.deer.find(a=>a.sensed&&a.heed>0);for(let a of n.deer){if(a.pace=0,a.facing=null,n.alarm>0){a.mood="leaving",a.goal=a.errand=a.file=null,a.lying=!1,a.up=Ke(n,40,120),a.wait=Ke(n,2,6),es(a,a.x-n.from.x,a.z-n.from.z,a.kind==="fawn"?9.8:10.4,e,n.walls);continue}let l=a.sensed,c=l||o!==a&&o;if(a.heed=c?a.heed-e*(l?.pace>2&&a.heed>0?.3:1):Math.min(a.heed+e,8+a.id),l?.pace>2&&a.heed<-6&&(a.heed=Ke(n,4,9)),c&&a.heed>0){a.mood=l?"watching":"alert",a.facing=l?l.key:null,a.lying||(a.yaw=Math.atan2(a.x-c.x,a.z-c.z));continue}if(a.file){let h=a.file,f=h.way[h.n];if(a.mood="grazing",(h.delay-=e)>0)continue;let u=f.x-a.x,d=f.z-a.z;Math.hypot(u,d)<1.6||(h.time-=e)<0?(h.time=30,++h.n>=h.way.length&&(a.file=null)):es(a,u,d,a.kind==="fawn"?1.25:1.15,e,n.walls);continue}if(n.part!=="feed"){Jw(n,a,e);continue}if(a.lying=!1,a.errand){let h=a.errand,f=h.x-a.x,u=h.z-a.z;if(a.mood="grazing",(h.delay-=e)>0)continue;(h.time-=e)<0?a.errand=null:Math.hypot(f,u)>Zw?es(a,f,u,Math.min(1.2,Math.hypot(f,u)/e),e,n.walls,Math.hypot(f,u)<6):(a.mood="drinking",a.yaw=-Math.PI/2,(h.drink-=e)<0&&(a.errand=null));continue}if(a.bold&&n.interest<0&&l&&l.familiar>.7&&l.pace<.2&&l.d<40){let h=l.x-a.x,f=l.z-a.z;a.facing=l.key,l.d>bm(l.familiar,0,1.4)+2?(a.mood="approaching",es(a,h,f,.7,e,n.walls)):(a.mood="watching",a.yaw=Math.atan2(-h,-f));continue}if(a.mood="grazing",a.goal){let h=a.goal.x-a.x,f=a.goal.z-a.z;Math.hypot(h,f)<.8||(a.goal.time-=e)<0?a.goal=null:es(a,h,f,.8,e,n.walls)}else(a.wait-=e)<0&&Kw(n,a)}}function Am(n,t,e,i){for(n.left=Math.min(10,n.left+Math.max(0,e));n.left>=Mf;)jw(n,t,Mf,i),n.left-=Mf}var Em=(n,t)=>n.known.delete(t);var Cm=n=>[...n.known].map(([t,e])=>[t,Math.round(e*1e3)/1e3]),Rm=n=>n.deer.map(({id:t,kind:e,mark:i,x:r,z:s,y:o,yaw:a,pace:l,mood:c,lying:h})=>({id:t,kind:e,mark:i,x:r,z:s,y:o,yaw:a,pace:l,mood:c,...h&&{lying:h}}));var Qw=[.24,.17,.1];function tb(n){let t=[],e=[],i=[],r=0;for(let s=1;s<n.length;s++){let o=n[s-1],a=n[s],l=Math.hypot(a.x-o.x,a.z-o.z),c=Math.max(1,Math.ceil(l/.8)),h=(a.z-o.z)/(l||1),f=-(a.x-o.x)/(l||1);for(let u=s===1?0:1;u<=c;u++){let d=o.x+(a.x-o.x)*u/c,m=o.z+(a.z-o.z)*u/c,x=Math.min(1,Math.min(r,400)/14),g=(.6+.35*Ue(d*.21,m*.21))*x,p=.22+.1*Ue(d*.6+9,m*.6);r+=l/c;for(let[y,v]of[[-p*2.1,0],[0,g],[p*2.1,0]]){let S=d+h*y,M=m+f*y;t.push(S,Q(S,M)+.06,M),e.push(...Qw,v)}let _=t.length/3/3-1;if(_){let y=(_-1)*3;for(let v of[0,1])i.push(y+v,y+v+1,y+v+3,y+v+1,y+v+4,y+v+3)}}}return[t,e,i]}function eb({x:n,z:t},e){let i=[n,Q(n,t)+.04,t],r=[.42,.37,.2,.5],s=[],o=18;for(let a=0;a<o;a++){let l=a/o*Math.PI*2,c=e*(.85+.25*Ue(n+Math.cos(l)*2,t+Math.sin(l)*2)),h=n+Math.cos(l)*c*1.35,f=t+Math.sin(l)*c;i.push(h,Q(h,f)+.04,f),r.push(.42,.37,.2,0),s.push(0,1+(a+1)%o,1+a)}return[i,r,s]}function Im(n){let t=new ie({vertexColors:!0,transparent:!0,depthWrite:!1,roughness:1,polygonOffset:!0,polygonOffsetFactor:-8,polygonOffsetUnits:-8,side:Re}),e=([i,r,s])=>{let o=new ce;o.setAttribute("position",new Vt(i,3)),o.setAttribute("color",new Vt(r,4)),o.setIndex(s),o.computeVertexNormals();let a=new St(o,t);a.layers.set(1),n.add(a)};for(let i of hh())e(tb(i));for(let i of ro)for(let[r,s]of["doe","doe","buck","doe","fawn"].entries())e(eb(Ma(i,{id:r,kind:s}),s==="fawn"?.42:.68))}var ns=.25,Tf=[{x:13,z:15},{x:-9,z:78},{x:16,z:110}],nb=[[-6.5,-3.7],[8.6,-3.7],[1.9,12.6],[-13.5,129],[-9.9,143.5]],ib,rb=()=>ib||=nb.map(([n,t])=>Vn(n,t,1.5)).filter(Boolean);function Pm(n,t,e){return n==="squirrel"?t>=6&&t<18.5:t>=5&&t<9.5||t>=16&&t<21.5?!0:e%2===0}var Dm=n=>(n.seed=Math.imul(n.seed,1664525)+1013904223>>>0)/4294967296,qe=(n,t,e)=>t+(e-t)*Dm(n);function Lm({hour:n=12,seed:t=412}={}){let e={seed:t,left:0,walls:[],seen:new Map,hour:n,snacks:[],tossed:0,fires:[],others:[]};return e.animals=[...Tf.flatMap((i,r)=>[0,1].map(s=>({kind:"rabbit",home:i,n:s,id:`rabbit-${r}-${s}`}))),...rb().map((i,r)=>({kind:"squirrel",home:i,n:r,id:"squirrel-"+r}))],sb(e,n)}function sb(n,t){n.hour=t;for(let e of n.animals)Object.assign(e,{...Um(n,e)||e.home,yaw:qe(n,0,6),pace:0,up:0,mood:"feeding",goal:null,wait:qe(n,0,8),heed:0,fear:null,after:null,treat:0}),e.hidden=!Pm(e.kind,t,e.n),e.hidden&&zm(e),e.y=Q(e.x,e.z);return n}var zm=n=>Object.assign(n,{x:n.home.x,z:n.home.z,pace:0,up:0,goal:null});function Um(n,t){let[e,i]=t.kind==="rabbit"?[1.5,8]:[1.4,6];for(let r=0;r<8;r++){let s=qe(n,0,Math.PI*2),o=qe(n,e,i),a=t.home.x+Math.sin(s)*o,l=t.home.z+Math.cos(s)*o;if(ts(a,l)&&!Vn(a,l,.5))return{x:a,z:l}}return null}var ob=300,ab=12;function Nm(n,t){if(t.under||t.swimming||t.airborne)return"Find your feet first";if(n.snacks.length>=ab)return"There are plenty on the ground already";let e=qe(n,2.2,3),i=qe(n,-.2,.2);for(let r of[0,.6,-.6,1.2,-1.2,1.9,-1.9,2.6,-2.6,Math.PI]){let s=t.yaw+i+r,o=t.x-Math.sin(s)*e,a=t.z-Math.cos(s)*e;if(!(Q(o,a)<.3||Vn(o,a,.35)||n.fires.some(l=>Math.hypot(l.x-o,l.z-a)<1.5)))return n.snacks.push({id:"snack-"+ ++n.tossed,x:o,z:a,left:ob}),"You toss a marshmallow. Now keep still"}return"It would only float away. Find some dry ground"}function cb(n,t,e){let i=null;for(let r of n.snacks){let s=Math.hypot(r.x-t.x,r.z-t.z);s>13||i&&s>=i.d||e.some(o=>o.pace>.5&&Math.hypot(o.x-r.x,o.z-r.z)<9)||n.animals.some(o=>o!==t&&o.after===r.id)||(i={s:r,d:s})}return i?.s??null}function lb(n,t){let e=null;for(let i of t){let r=Math.hypot(i.x-n.x,i.z-n.z);if(r>26)continue;let s=n.kind==="rabbit",o=n.after&&i.pace<.5?.9:i.dog?i.pace>.4?7.5:3:((s?4.4:3.2)+1.05*Math.min(9,i.pace))*i.ease,a=r-o;(!e||a<e.margin)&&(e={...i,d:r,margin:a})}return e}function Sf(n,t,e,i,r){let s=e.x-t.x,o=e.z-t.z,a=Math.hypot(s,o);if(a<.05)return a;let l=Math.min(a,i*r),c=t.x,h=t.z;return Qr(t,s/a*l,o/a*l,n.walls),t.yaw=Math.atan2(-s,-o),t.pace=Math.hypot(t.x-c,t.z-h)/r,Math.hypot(e.x-t.x,e.z-t.z)}function hb(n,t,e){for(let i of n.animals){i.pace=0;let r=Pm(i.kind,n.hour,i.n),s=lb(i,t);if(i.hidden){if((i.wait-=e)<0&&r&&!(s&&s.margin<3)&&(Object.assign(i,{hidden:!1,mood:"watchful",heed:4,wait:0}),i.kind==="squirrel")){let f=qe(n,0,Math.PI*2);Object.assign(i,{x:i.home.x+Math.sin(f)*(i.home.radius+.05),z:i.home.z+Math.cos(f)*(i.home.radius+.05),yaw:f,up:5,mood:"coming down",den:i.home}),i.y=Q(i.home.x,i.home.z)+i.up}continue}if(i.kind==="squirrel"&&i.up>0){fb(n,i,s,e);continue}if(i.mood!=="bolting"&&(s&&s.margin<0||!r)&&(i.fear=s&&s.margin<0?s.id:null,i.mood=i.fear?"bolting":"going home",i.goal=i.after=null,i.den=i.fear&&i.kind==="squirrel"?ub(i,s):i.home),i.mood==="bolting"||i.mood==="going home"){let f=i.mood==="bolting"?i.kind==="rabbit"?8.5:7:1.4,u=i.den.radius??0;i.zig=((i.zig||0)+e*7)%(Math.PI*2);let d=Math.hypot(i.den.x-i.x,i.den.z-i.z),m=i.kind==="rabbit"&&i.fear&&d>2.5?Math.sin(i.zig)*1.1:0,x=(i.den.x-i.x)/(d||1),g=(i.den.z-i.z)/(d||1),p=i.fear&&s&&s.d<4.5&&d>1?(4.5-s.d)*1.6:0,_=Math.sign((s?.x-i.x)*g-(s?.z-i.z)*x)||1,y=p&&(s.x-i.x)*x+(s.z-i.z)*g>0?p:0,v={x:i.den.x+g*m,z:i.den.z-x*m};y&&Object.assign(v,{x:i.x+x*1.5-g*_*y,z:i.z+g*1.5+x*_*y}),Sf(n,i,v,f,e);let S=Math.hypot(i.den.x-i.x,i.den.z-i.z);if(i.y=Q(i.x,i.z),i.long=(i.long||0)+e,S-u<.55||i.long>15){if(i.long=0,i.kind==="squirrel"){let M=Math.atan2(i.x-i.den.x,i.z-i.den.z);i.x=i.den.x+Math.sin(M)*(u+.05),i.z=i.den.z+Math.cos(M)*(u+.05),i.yaw=M,i.up=.1,i.top=i.fear||i.treat>0?qe(n,1.9,2.8):6,i.wait=qe(n,12,26),i.mood="climbing"}else zm(i),i.hidden=!0,i.wait=i.fear?qe(n,45,110):qe(n,20,60);i.kind==="rabbit"&&(i.fear=null)}continue}let o=cb(n,i,t);if(i.after=o?.id??null,o){let f=Math.hypot(o.x-i.x,o.z-i.z);if(i.nerve=(i.nerve??0)-e,f<.3){if(n.snacks=n.snacks.filter(u=>u!==o),i.after=i.goal=null,i.treat=qe(n,9,16),i.kind==="squirrel"){i.mood="going home",i.den=i.home;continue}}else if(i.nerve>0){i.mood="creeping",Sf(n,i,o,1.7,e),i.y=Q(i.x,i.z);continue}else{i.mood="wondering",s&&(i.yaw=Math.atan2(i.x-s.x,i.z-s.z)),i.nerve<-qe(n,.5,s&&s.d<4?3:1.6)&&(i.nerve=qe(n,.4,.9));continue}}if(i.treat>0){i.treat-=e,i.mood="eating";continue}if(s&&s.margin<6&&i.heed>-5){if(i.heed-=e,i.heed>0){i.mood="watchful",i.yaw=Math.atan2(i.x-s.x,i.z-s.z);continue}}else(!s||s.margin>=6)&&(i.heed=Math.min(6,i.heed+e));if(i.goal){i.mood="feeding";let f=Sf(n,i,i.goal,i.kind==="rabbit"?1.5:2.2,e);i.y=Q(i.x,i.z),(f<.2||(i.goal.time-=e)<0)&&(i.goal=null);continue}if((i.wait-=e)>0||(i.wait=qe(n,2.5,9),i.mood=Dm(n)<.18?"washing":"feeding",i.mood==="washing"))continue;let a=Um(n,i);if(!a)continue;let l=a.x-i.x,c=a.z-i.z,h=Math.min(1,qe(n,.8,2.4)/(Math.hypot(l,c)||1));i.goal={x:i.x+l*h,z:i.z+c*h,time:4}}}function ub(n,t){let e=n.home,i=1/0;for(let r of _f(n.x,n.z,9)){if(r.radius<.12||r.y<0)continue;let s=Math.hypot(r.x-n.x,r.z-n.z),o=Math.hypot(r.x-t.x,r.z-t.z),a=s+Math.max(0,s+2.5-o)*4-(Math.hypot(r.x-n.home.x,r.z-n.home.z)<.01?2:0);a<i&&(i=a,e=r)}return e}function fb(n,t,e,i){let r=Q(t.den.x,t.den.z);if(t.mood==="climbing"){if(t.up=Math.min(t.top,t.up+2.4*i),t.pace=2.4,t.up>=t.top){if(t.pace=0,t.treat>0)return t.mood="eating";if(!t.fear)return Object.assign(t,{hidden:!0,wait:qe(n,20,60)},{x:t.home.x,z:t.home.z,up:0});t.mood="scolding"}}else if(t.mood==="eating")(t.treat-=i)<=0&&(t.mood="coming down");else if(t.mood==="scolding")(t.wait-=i)<0&&!(e&&e.margin<2)?t.mood="coming down":e&&(t.fear=e.id);else if(e&&e.margin<0)t.mood="climbing",t.wait=qe(n,8,16);else if(t.up-=1.1*i,t.pace=1.1,t.up<=0){let s=Math.atan2(t.x-t.den.x,t.z-t.den.z),o=t.den.radius+.4;Object.assign(t,{up:0,x:t.den.x+Math.sin(s)*o,z:t.den.z+Math.cos(s)*o,mood:"feeding",fear:null,wait:1,heed:3})}t.y=de(Q(t.x,t.z),r,zt(t.up))+t.up}function Fm(n,t,e,i,r=n.hour){for(n.hour=r,n.left=Math.min(10,n.left+Math.max(0,i));n.left>=ns;){let s=new Set,o=[];for(let a of t){s.add(a.id);let l=n.seen.get(a.id);l||n.seen.set(a.id,l={x:a.x,z:a.z,pace:0,rest:0});let c=Math.hypot(a.x-l.x,a.z-l.z);l.pace=c>40?0:l.pace+(c/ns-l.pace)*(1-Math.exp(-ns/1.2)),l.x=a.x,l.z=a.z,l.rest=a.seated&&l.pace<.6?l.rest+ns:0,a.under||o.push({id:a.id,x:a.x,z:a.z,pace:l.pace,ease:de(1,.4,zt(l.rest/300))})}for(let a of n.seen.keys())s.has(a)||n.seen.delete(a);for(let a of e)o.push({id:a.id,x:a.x,z:a.z,pace:a.pace,ease:1,dog:!0});n.others=o,n.snacks=n.snacks.filter(a=>(a.left-=ns)>0),hb(n,o,ns),n.left-=ns}}var km=n=>n.animals.filter(t=>!t.hidden).map(({id:t,kind:e,x:i,z:r,y:s,yaw:o,pace:a,mood:l,up:c,treat:h})=>({id:t,kind:e,x:i,z:r,y:s,yaw:o,pace:a,mood:l,up:c,...h>0&&{treat:!0}})),Om=n=>n.snacks.map(({id:t,x:e,z:i})=>({id:t,x:e,z:i}));var db=new ie({vertexColors:!0,roughness:.95});function pb(n,t){let e=new bt(t),i=new Float32Array(n.attributes.position.count*3);for(let r=0;r<i.length;r+=3)e.toArray(i,r);return n.setAttribute("color",new me(i,3)),n}var le=(n,t,e,i,r,s,o)=>pb(new ke(1,12,9),n).scale(r,s,o).translate(t,e,i);function is(n,t){let e=new St(On(t),db);e.layers.set(1),n.add(e)}var rs=(n,t,e,i)=>{let r=new Rt;return r.position.set(t,e,i),n.add(r),r},pr=9206370,mb=7168594,Af=15854816,so=1906452,mr=10112806,uh=15325629;function gb(){let n=new Rt,t=rs(n,0,.05,.07);is(t,[le(pr,0,.06,0,.075,.08,.095),le(pr,0,.055,-.1,.06,.064,.085),le(Af,0,.02,-.06,.05,.036,.1),le(mb,0,.105,-.02,.05,.036,.1),le(Af,0,.075,.1,.034,.034,.03),le(pr,-.05,-.028,-.03,.022,.02,.07),le(pr,.05,-.028,-.03,.022,.02,.07)]);let e=rs(t,0,0,-.15);is(e,[le(pr,-.027,-.02,0,.014,.036,.016),le(pr,.027,-.02,0,.014,.036,.016)]);let i=rs(t,0,.1,-.17);i.name="head",is(i,[le(pr,0,.012,-.01,.044,.046,.058),le(Af,0,-.012,-.045,.026,.02,.024),le(so,0,.002,-.069,.007,.006,.005),le(so,-.038,.022,-.022,.009,.011,.011),le(so,.038,.022,-.022,.009,.011,.011)]);let r=rs(i,0,.045,.015);is(r,[-1,1].flatMap(l=>[le(pr,l*.02,.055,0,.014,.062,.009),le(13213836,l*.02,.055,-.006,.008,.046,.006)])),n.scale.setScalar(1.25);let s=0,o=0,a=0;return n.pose=(l,c,h)=>{let f=l.mood==="bolting",u=1-Math.exp(-c*9);s+=c*(l.pace>.2?f?17:11:0);let d=l.pace>.2?Math.abs(Math.sin(s/2)):0;o+=((["watchful","washing","wondering","eating"].includes(l.mood)?.95:0)-o)*u,a+=((f?1.25:l.mood==="watchful"?-.1:.45)-a)*u,t.position.y=.05+d*(f?.15:.07),t.rotation.x=o+(d?.3*Math.cos(s/2):0),i.rotation.x=-o*.85+(l.mood==="feeding"&&!l.pace?-.45+.05*Math.sin(h*13):0)+(l.mood==="washing"?-.35+.16*Math.sin(h*11):0),r.rotation.x=a+(l.mood==="watchful"?.08*Math.sin(h*2.1):0),e.position.y=l.mood==="washing"?.06+.02*Math.sin(h*11):0},n}function xb(){let n=new Rt,t=rs(n,0,.035,.04);is(t,[le(mr,0,.035,0,.042,.046,.065),le(mr,0,.035,-.07,.034,.036,.055),le(uh,0,.012,-.04,.027,.022,.07),...[-1,1].flatMap(a=>[le(mr,a*.034,0,.01,.014,.022,.03),le(mr,a*.026,-.008,-.09,.009,.024,.011)])]);let e=rs(t,0,.066,-.115);e.name="head",is(e,[le(mr,0,0,-.005,.028,.027,.036),le(uh,0,-.012,-.026,.015,.012,.015),le(so,0,-.004,-.041,.005,.004,.004),le(uh,-.022,.008,-.016,.009,.011,.011),le(uh,.022,.008,-.016,.009,.011,.011),le(so,-.026,.008,-.018,.007,.008,.008),le(so,.026,.008,-.018,.007,.008,.008),le(mr,-.017,.032,.008,.007,.015,.006),le(mr,.017,.032,.008,.007,.015,.006)]);let i=rs(t,0,.04,.06);is(i,Array.from({length:18},(a,l)=>{let c=l/17;return le(c>.8?12085306:c>.5?10902062:mr,0,.03+.17*c,.03+.055*Math.sin(c*3.6),.02+.018*Math.sin(c*2.9),.03,.022+.014*Math.sin(c*2.9))})),n.scale.setScalar(1.45);let r=0,s=0,o=0;return n.pose=(a,l,c)=>{let h=1-Math.exp(-l*9),f=a.up>0;r+=l*(a.pace>.2?19:0);let u=a.pace>.2&&!f?Math.abs(Math.sin(r/2)):0;o+=((f?a.mood==="coming down"?-Math.PI/2:Math.PI/2:0)-o)*h,s+=((!f&&["watchful","washing","wondering"].includes(a.mood)?1.05:0)-s)*h,n.rotation.x=0,t.position.y=.035+u*.05,t.rotation.x=o+s+(u?.35*Math.cos(r/2):0),e.rotation.x=-s*.9+(a.mood==="feeding"&&!a.pace?-.4+.06*Math.sin(c*15):0)+(a.mood==="scolding"?.35:0)+(a.mood==="eating"?.25+.09*Math.sin(c*18):0),e.rotation.y=a.mood==="scolding"?.9*Math.sin(c*.9):0;let d=a.mood==="scolding"?Math.max(0,Math.sin(c*9))**3*(Math.sin(c*1.3)>-.5?1:0):0;i.rotation.x=(f?1.15:a.pace>.2?1.1:.05)-.75*d+.04*Math.sin(c*2)},n}function yb({x:n,z:t}){let e=new Rt,i=new St(new ki(.15,18),new De({color:854278}));i.rotation.x=-Math.PI/2+.35,i.scale.y=.75,i.position.set(0,.1,0);let r=new ie({color:5980976,roughness:1});for(let[s,o,a,l,c]of[[0,-.17,.27,.13,.13],[-.18,-.03,.1,.085,.17],[.18,-.03,.1,.085,.17],[.05,.27,.25,.035,.16]]){let h=new St(new ke(1,10,8),r);h.position.set(s,.02,o),h.scale.set(a,l,c),e.add(h)}return e.add(i),e.position.set(n,Q(n,t),t),e.traverse(s=>s.layers.set(1)),e}var _b=new ue(.026,.028,.042,12),vb=new ie({color:16774894,roughness:1});function Bm(){let n=new St(_b,vb);return n.layers.set(1),n}function Vm(n,t,e,i){let r=new Map,s=new Map,o=Bn(),a=[],l=null,c=[],h=0,f=null,u=()=>1;for(let d of Tf)n.add(yb(d));return{start(d){d||(l=Lm({hour:i()}))},update(d,m,x=performance.now()){d&&o.feed(d,x),m&&(a=m)},get solo(){return l},others:()=>l?.others??[],toss:()=>Nm(l,t),listen(d,m){f??=lc(d),u=m},get stamp(){return h},draw(d,m){l&&(l.walls=e(),Fm(l,[{id:"you",x:t.x,z:t.z,under:t.under,seated:Number.isFinite(t.sit)}],[],d,i()),o.feed(km(l),performance.now()-l.left*1e3),a=Om(l));let x=new Set;c=o.list();let g=!1;for(let _ of c){x.add(_.id);let y=r.get(_.id);y||(y=_.kind==="rabbit"?gb():xb(),y.position.set(_.x,_.y,_.z),y.rotation.y=_.yaw,r.set(_.id,y),n.add(y)),y.position.set(_.x,_.up>0?_.y:Q(_.x,_.z),_.z);let v=Math.atan2(Math.sin(_.yaw-y.rotation.y),Math.cos(_.yaw-y.rotation.y));y.rotation.y+=zt(v,-1.5,1.5)*(1-Math.exp(-d*10));let S=Math.hypot(y.position.x-t.x,y.position.z-t.z);y.visible=S<75,g||=S<40,y.visible&&y.pose(_,d,m),y.held||(y.held=Bm(),y.held.scale.setScalar(.7),y.held.rotation.z=Math.PI/2,y.held.position.set(0,_.kind==="rabbit"?-.035:-.03,_.kind==="rabbit"?-.075:-.05),y.children[0].children.find(M=>M.name==="head").add(y.held)),y.held.visible=!!_.treat}let p=new Set(a.map(_=>_.id));for(let _ of a){let y=s.get(_.id);y||(s.set(_.id,y=Bm()),y.rotation.y=_.x*7,y.rotation.z=_.z%2>1?Math.PI/2:0,y.fall=1,n.add(y)),y.fall=Math.max(0,y.fall-d*2.4);let v=1-y.fall;y.position.set(_.x,Q(_.x,_.z)+.03+(v<.6?1.1*(1-(v/.6)**2):.12*Math.sin((v-.6)/.4*Math.PI)),_.z)}for(let[_,y]of s)p.has(_)||(n.remove(y),s.delete(_));for(let[_,y]of r)x.has(_)||(n.remove(y),y.traverse(v=>v.geometry?.dispose()),r.delete(_));if(f){let[_]=c.filter(v=>v.mood==="scolding").sort((v,S)=>Math.hypot(v.x-t.x,v.z-t.z)-Math.hypot(S.x-t.x,S.z-t.z)),y=_&&Math.hypot(_.x-t.x,_.z-t.z)<45;vs(f,t,y?_:null,.5*u())}h=g?Math.floor(m*8):0}}}function Ef(n,t){let e=Math.ceil(Math.hypot(t.x-n.x,t.z-n.z)/3);for(let i=1;i<e;i++){let r=i/e;if(Q(de(n.x,t.x,r),de(n.z,t.z,r))>de(n.y,t.y,r))return!1}return!0}var En={x:6,z:-36},Mb=[[5.4,9.2],[16.4,19.2]],If=n=>Mb.some(([t,e])=>n>=t&&n<e),Cf=.25,wb=26,bb=22,Xm=n=>(n.seed=Math.imul(n.seed,1664525)+1013904223>>>0)/4294967296,gr=(n,t,e)=>t+(e-t)*Xm(n),qm=(n,t)=>Q(n,t)<-.5;function Ym({hour:n=12,seed:t=88}={}){let e={seed:t,left:0,mode:"away",t:0,wait:0};return e.ducks=[0,1,2,3,4].map(i=>({id:"duck-"+i,n:i,kind:i===0||i===3?"drake":"hen",x:0,z:0,y:0,yaw:0,pace:0,mood:"paddling",wait:0,goal:null})),Sb(e,n)}function Sb(n,t){n.wait=0,n.t=0,n.mode=If(t)?"here":"away";for(let e of n.ducks)Object.assign(e,fh(n),{y:0,yaw:gr(n,0,6),pace:0,mood:"paddling",wait:gr(n,0,6),goal:null});return n}function fh(n,t=En,e=13){for(let i=0;i<10;i++){let r=gr(n,0,Math.PI*2),s=gr(n,2,e),o=t.x+Math.sin(r)*s,a=t.z+Math.cos(r)*s;if(qm(o,a)&&Math.hypot(o-En.x,a-En.z)<24)return{x:o,z:a}}return{x:En.x,z:En.z}}var Rf=(n,t,e,i)=>(1-i)*(1-i)*n+2*i*(1-i)*t+i*i*e;function Gm(n,t){let e=(n.n%2?-1:1)*Math.ceil(n.n/2)*1.9*(1-t);return{x:Rf(En.x+190,En.x-70,n.land.x,t)+e,y:Math.max(0,Rf(52,24,0,t)),z:Rf(En.z-270,En.z-170,n.land.z,t)+e*.6}}var Zm=n=>{let t=Q(n.x,n.z);return t>0?{...n,y:Math.max(n.y,t+Math.min(9,1+t*.6))}:n};function Hm(n,t,e){t=Zm(t);let i=t.x-n.x,r=t.z-n.z;Math.hypot(i,r)>.01&&(n.yaw=Math.atan2(-i,-r)),n.pace=Math.hypot(i,r)/e,Object.assign(n,t)}function Wm(n,t){n.mode="going",n.t=0,n.heading=gr(n,-.7,.7),n.rush=!!t;let e=n.ducks.map(i=>i.n);if(t){let i=s=>Math.hypot(s.x-t.x,s.z-t.z),r=[...n.ducks].sort((s,o)=>i(s)-i(o));n.heading=zt(Math.atan2(r[0].x-t.x,t.z-r[0].z),-1.3,1.3),e=n.ducks.map(s=>r.indexOf(s)*.4)}n.ducks.forEach((i,r)=>i.turn=e[r]*.3),n.wait=t?gr(n,240,420):0;for(let i of n.ducks)Object.assign(i,{mood:"flying",goal:null,from:{x:i.x,z:i.z}})}function Tb(n,t,e,i){if(n.t+=e,n.mode==="away"){if(n.wait-=e,If(i)&&n.wait<=0){n.mode="coming",n.t=0;for(let r of n.ducks)r.land=fh(n,En,8),Object.assign(r,Zm(Gm(r,0)),{mood:"flying"})}return}if(n.mode==="coming"){let r=0;for(let s of n.ducks){let o=zt((n.t-s.n*.45)/wb);o>=1?(r++,s.mood==="flying"&&Object.assign(s,{mood:"landing",wait:1.6,y:0,x:s.land.x,z:s.land.z,pace:0})):Hm(s,Gm(s,o),e)}r===n.ducks.length&&(n.mode="here");return}if(n.mode==="going"){let r=0;for(let s of n.ducks){let o=Math.max(0,n.t-s.turn),a=(n.rush?6:3)*o+.42*o*o,l=n.heading+(s.n-2)*.03;o>=bb?r++:o>0&&Hm(s,{x:s.from.x+Math.sin(l)*a,z:s.from.z-Math.cos(l)*a,y:Math.max(0,(o-1)*1.1+.09*Math.max(0,o-1)**2)},e)}r===n.ducks.length&&(n.mode="away");return}if(!If(i))return Wm(n,!1);for(let r of n.ducks){r.pace=0,r.y=0;let s=null;for(let a of t){let l=Math.hypot(a.x-r.x,a.z-r.z),c=l-(5+1.1*Math.min(9,a.pace))*(a.dog?1:a.ease);(!s||c<s.margin)&&(s={...a,far:l,margin:c})}if(s&&s.margin<0){if(s.pace>5||s.far<3+1.2*s.pace)return Wm(n,s);let a=r.x-s.x,l=r.z-s.z,c=Math.hypot(a,l)||1,h=r.x+a/c*4,f=r.z+l/c*4;r.goal=qm(h,f)?{x:h,z:f}:fh(n),r.mood="edging away"}if(r.goal){let a=r.goal.x-r.x,l=r.goal.z-r.z,c=Math.hypot(a,l);if(c<.3)r.goal=null;else{let h=Math.min(c,(r.mood==="edging away"?1.3:.55)*e);r.x+=a/c*h,r.z+=l/c*h,r.yaw=Math.atan2(-a,-l),r.pace=h/e;continue}}if((r.wait-=e)>0)continue;let o=Xm(n);r.mood=o<.45?"paddling":o<.75?"dabbling":o<.88?"preening":"resting",r.wait=r.mood==="dabbling"?gr(n,3,7):gr(n,5,14),r.mood==="paddling"&&(r.goal=fh(n,n.ducks[0]===r?En:{x:de(n.ducks[0].x,En.x,.3),z:de(n.ducks[0].z,En.z,.3)},9))}}function $m(n,t,e,i){for(n.left=Math.min(10,n.left+Math.max(0,e));n.left>=Cf;)Tb(n,t,Cf,i),n.left-=Cf}var Jm=n=>n.mode==="away"?[]:n.ducks.map(({id:t,kind:e,x:i,y:r,z:s,yaw:o,pace:a,mood:l})=>({id:t,kind:e,x:i,y:r,z:s,yaw:o,pace:a,mood:l}));var Ab=new ia(.85,1,40).rotateX(-Math.PI/2);function dh(n){let t=[];return{add(e,i,r,s){let o=new St(Ab,new De({color:15267572,transparent:!0,opacity:.5,depthWrite:!1}));o.position.set(e,.03,i),o.renderOrder=2,o.layers.set(1),n.add(o),t.push({m:o,age:0,size:r,life:s})},draw(e){for(let i=t.length-1;i>=0;i--){let r=t[i],s=(r.age+=e)/r.life;s>=1?(n.remove(r.m),r.m.material.dispose(),t.splice(i,1)):(r.m.scale.setScalar(.15+r.size*s),r.m.material.opacity=.42*(1-s))}}}}var Eb=new ie({vertexColors:!0,roughness:.8});function Cb(n,t){let e=new bt(t),i=new Float32Array(n.attributes.position.count*3);for(let r=0;r<i.length;r+=3)e.toArray(i,r);return n.setAttribute("color",new me(i,3)),n}var gn=(n,t,e,i,r,s,o)=>Cb(new ke(1,14,10),n).scale(r,s,o).translate(t,e,i),Pf=(n,t)=>{let e=new St(On(t),Eb);return n.add(e),e},Df=(n,t,e,i)=>{let r=new Rt;return r.position.set(t,e,i),n.add(r),r};function Rb(n){let t=new Rt,e=Df(t,0,.03,0),i=n==="drake",r=i?12170925:9071173,s=i?5910306:8215867,o=i?2054716:7295797;Pf(e,[gn(r,0,.045,.02,.105,.085,.2),gn(s,0,.055,-.13,.088,.08,.085),gn(i?7168597:6243881,0,.1,.04,.085,.045,.17),gn(i?1645084:7032624,0,.075,.2,.05,.045,.06),gn(i?15789282:11045474,0,.09,.255,.032,.018,.05)]);let a=Df(e,0,.1,-.17);Pf(a,[gn(o,0,.07,-.005,.034,.085,.036),...i?[gn(16052712,0,.012,0,.041,.012,.043)]:[],gn(o,0,.155,-.02,.043,.042,.055),gn(i?14202428:12154415,0,.142,-.095,.021,.01,.042),gn(986380,-.036,.166,-.04,.008,.009,.009),gn(986380,.036,.166,-.04,.008,.009,.009)]);let l=[-1,1].map(d=>{let m=Df(e,d*.07,.1,-.03);return Pf(m,[gn(r,d*.15,0,.02,.16,.012,.085),gn(i?7827551:6572588,d*.34,0,.045,.13,.009,.058),gn(3100584,d*.17,.004,.085,.07,.01,.02)]),m});t.scale.setScalar(1.2);let c=0,h=0,f=0,u=0;return t.pose=(d,m,x)=>{let g=Number(d.id.slice(-1)),p=1-Math.exp(-m*6),_=d.mood==="flying",y=_&&d.y<9&&d.falling;c+=m*(y?9:34),h+=((_||d.mood==="landing"?1:0)-h)*p,l.forEach((v,S)=>{let M=S?1:-1;v.visible=h>.03,v.scale.x=Math.max(.05,h),v.rotation.z=M*(y||d.mood==="landing"?.45+.12*Math.sin(c):.15+.75*Math.sin(c+g))*h}),f+=((d.mood==="dabbling"?1:0)-f)*p*.6,u+=((d.mood==="preening"?1:0)-u)*p,e.rotation.x=-1.35*f+(d.mood==="landing"?.45:y?.3:0)+.05*f*Math.sin(x*4+g),e.position.y=.03+(_?0:.012*Math.sin(x*1.7+g*1.3))-.02*f,a.rotation.x=_?-.95*h:d.pace>.2?-.1+.07*Math.sin(x*6+g):d.mood==="resting"?.55:0,a.rotation.y=2.2*u+.15*u*Math.sin(x*9)},t}function Km(n,t,e){let i=new Map,r=Bn(40),s=dh(n),o=null,a=[],l=0,c=null,h=null,f=()=>1,u=!1,d=s.add;return{start(m){m||(o=Ym({hour:e()}))},update(m,x=performance.now()){m&&r.feed(m,x)},listen(m,x){c??=lc(m,"sounds/ducks.ogg",11),h=m,f=x},get stamp(){return l},draw(m,x,g){o&&($m(o,g(),m,e()),r.feed(Jm(o),performance.now()-o.left*1e3));let p=new Set;a=r.list();let _=1/0,y={x:0,y:0,z:0};for(let M of a){p.add(M.id);let A=i.get(M.id);A||(A=Rb(M.kind),A.position.set(M.x,M.y,M.z),A.rotation.y=M.yaw,i.set(M.id,A),n.add(A));let C=A.position.y;A.position.set(M.x,M.y,M.z);let b=Math.atan2(Math.sin(M.yaw-A.rotation.y),Math.cos(M.yaw-A.rotation.y));if(A.rotation.y+=zt(b,-1.2,1.2)*(1-Math.exp(-m*5)),A.pose({...M,falling:A.position.y<C-.002},m,x),M.mood==="landing"&&A.last!=="landing")for(let w of[1.1,2,3])d(M.x,M.z,w,1.4+w*.5);else M.mood!=="flying"&&M.pace>.3&&x-(A.wake||0)>.9&&(A.wake=x,d(A.position.x,A.position.z,.7,1.8));A.last=M.mood,_=Math.min(_,Math.hypot(A.position.x-t.x,A.position.z-t.z));for(let w of["x","y","z"])y[w]+=A.position[w]/a.length}for(let[M,A]of i)p.has(M)||(n.remove(A),A.traverse(C=>C.geometry?.dispose()),i.delete(M));s.draw(m);let v=a.filter(M=>M.mood==="flying").length>2&&y.y<3&&a.some(M=>M.mood!=="landing"&&M.y<1.5&&M.pace>2);v&&!u&&i.size&&h?.state==="running"&&a.every(M=>M.mood==="flying")&&ep(h,"sounds/ducks-away.ogg",t,y,.9*f(),14),u=a.length?v||u&&a.every(M=>M.mood==="flying"):!1;let S=a.length&&a.every(M=>M.mood!=="flying");c&&vs(c,t,S&&_<160?y:null,.55*f()),l=_<200?Math.floor(x*8):0}}}var je={bluegill:{x:-8,z:-29,reach:9},weeds:{x:-19,z:-32,reach:5},carp:{x:15,z:-33,reach:13},log:{x:-3,z:-46,yaw:.5,length:7},minnows:[{x:5,z:-25,reach:9},{x:-15,z:-26,reach:8}]},Qm={minnows:{cruise:.45,dash:4.2,shy:1.6,lift:.9},bluegill:{cruise:.4,dash:4.6,shy:1.4,lift:1.5},bass:{cruise:.35,dash:5.5,shy:1.9,lift:.8},carp:{cruise:.3,dash:4.2,shy:2.3,lift:.22},catfish:{cruise:.28,dash:4,shy:1.6,lift:.2}},xr=.25,Uf=-.3,Nf=n=>(n.seed=Math.imul(n.seed,1664525)+1013904223>>>0)/4294967296,Ge=(n,t,e)=>t+(e-t)*Nf(n),Ib=n=>n>=5&&n<8.5||n>=16.5&&n<20.5,tg=n=>n>=21||n<5,ph=(n,t)=>Q(n,t)<-1.5;function eg({hour:n=12,seed:t=61}={}){let e={seed:t,left:0,hour:n,seen:new Map,rises:[],rose:0,clock:0},i=(r,s)=>({id:r+"-"+s,kind:r,n:s,x:0,y:0,z:0,vx:0,vy:0,vz:0,yaw:0,pace:0,mood:"drifting",goal:null,wait:0,scare:0});return e.fish=[...[0,1].map(r=>i("minnows",r)),...Array.from({length:12},(r,s)=>i("bluegill",s)),...[0,1].map(r=>i("bass",r)),...[0,1,2].map(r=>i("carp",r)),...[0,1].map(r=>i("catfish",r))],Pb(e,n)}var zf=n=>n.kind==="minnows"?je.minnows[n.n]:n.kind==="bass"?je.weeds:n.kind==="catfish"?je.log:je[n.kind],oo=(n,t)=>Q(n,t),ao=(n,t,e,i=Qm[n.kind].lift)=>Math.min(Uf,oo(t,e)+i);function _r(n,t,e){for(let i=0;i<12;i++){let r=Ge(n,0,Math.PI*2),s=e*Math.sqrt(Nf(n)),o=t.x+Math.sin(r)*s,a=t.z+Math.cos(r)*s;if(ph(o,a))return{x:o,z:a}}return{x:t.x,z:t.z}}var ng=n=>{let t=n.n?1:-1,{x:e,z:i,yaw:r}=je.log;return{x:e+Math.sin(r)*t*1.9+.75*Math.cos(r),z:i+Math.cos(r)*t*1.9-.75*Math.sin(r)}};function Pb(n,t){n.hour=t,n.school={..._r(n,je.bluegill,3),goal:null,wait:Ge(n,4,12),mood:"feeding"},n.rises=[];for(let e of n.fish){let i=zf(e),r=e.kind==="bluegill"?_r(n,n.school,1.4):e.kind==="catfish"&&!tg(t)?ng(e):_r(n,i,e.kind==="minnows"?3:i.reach||4);Object.assign(e,r,{y:ao(e,r.x,r.z),vx:0,vy:0,vz:0,yaw:Ge(n,0,6),pace:0,goal:null,wait:Ge(n,2,14),scare:0,burst:0,kiss:0,hunt:Ge(n,20,80),turn:Ge(n,0,6),out:Ge(n,.5,1.5),mood:"drifting"})}return n}function Cn(n,t,e,i,r=1.6){let s=t.x-n.x,o=t.y-n.y,a=t.z-n.z,l=Math.hypot(s,o,a),c=l<.05?0:Math.min(e,l/.7)/l,h=1-Math.exp(-i*r);n.vx+=(s*c-n.vx)*h,n.vy+=(o*c-n.vy)*h,n.vz+=(a*c-n.vz)*h;let f=n.x+n.vx*i,u=n.z+n.vz*i;ph(f,u)||(n.vx*=-.3,n.vz*=-.3,f=n.x,u=n.z,n.goal=null);let d={x:n.x,y:n.y,z:n.z};return n.x=f,n.z=u,n.y=zt(n.y+n.vy*i,oo(f,u)+.12,n.kiss?-.06:Uf),n.pace=Math.hypot(n.x-d.x,n.y-d.y,n.z-d.z)/i,Math.hypot(n.vx,n.vz)>.06&&(n.yaw=Math.atan2(-n.vx,-n.vz)),l}function Lf(n,t,e){let i=t.x-e.x,r=t.z-e.z,s=(e.vx||0)*r-(e.vz||0)*i>0?-1:1,o=Math.atan2(i||.1,r)+s*1.25*zt(((e.pace||0)-1)/2)+Ge(n,-.35,.35),a=Ge(n,5,8);for(let l of[0,.7,-.7,1.4,-1.4,2.2,-2.2]){let c=t.x+Math.sin(o+l)*a,h=t.z+Math.cos(o+l)*a;if(ph(c,h)){t.goal={x:c,z:h,y:de(t.y,ao(t,c,h),.7)};break}}t.kiss=0,t.mood="darting",t.burst=t.kind==="minnows"?4:0,t.scare=Ge(n,7,16)}var jm=4;function Db(n,t,e,i){n.clock+=e,n.rises=n.rises.filter(c=>n.clock-c.at<20);let r=Ib(i),s=tg(i),o=n.fish.filter(c=>c.kind==="minnows"),a=t.find(c=>!c.dog&&c.rest>jm&&Math.hypot(c.x-n.school.x,c.z-n.school.z)<14),l=n.school;if(l.wait-=e,a&&!s){let c=l.x-a.x,h=l.z-a.z,f=Math.hypot(c,h)||1;l.goal={x:a.x+c/f*2.3,z:a.z+h/f*2.3},l.y=a.y,l.mood="curious"}else l.mood==="curious"&&Object.assign(l,{goal:null,wait:2,mood:"feeding"}),l.y=null,!l.goal&&l.wait<=0&&!s&&Object.assign(l,{goal:_r(n,je.bluegill,je.bluegill.reach),mood:"drifting"});if(l.goal){let c=l.goal.x-l.x,h=l.goal.z-l.z,f=Math.hypot(c,h);if(f<.3)l.mood!=="curious"&&Object.assign(l,{goal:null,wait:Ge(n,8,26),mood:"feeding"});else{let u=Math.min(f,(l.mood==="curious"?.85:.32)*e),d=l.x+c/f*u,m=l.z+h/f*u;ph(d,m)?Object.assign(l,{x:d,z:m}):l.goal=null}}for(let c of n.fish){let h=Qm[c.kind];c.burst=Math.max(0,(c.burst||0)-e);let f=null;for(let u of t){let d=Math.hypot(u.x-c.x,u.y-c.y,u.z-c.z),m=(u.rest>jm?.5:1)*h.shy*(s?.8:1)+.95*Math.min(8,u.pace)+.13*Math.min(8,u.pace)**2+(c.kind==="minnows"?.8:0);d<m&&(!f||d-m<f.margin)&&(f={...u,margin:d-m})}if(f&&c.mood!=="darting"&&(Lf(n,c,f),c.kind==="bluegill"))for(let u of n.fish)u.kind==="bluegill"&&u.mood!=="darting"&&Math.hypot(u.x-c.x,u.z-c.z)<1.6&&Lf(n,u,f);if(c.mood==="darting"){(!c.goal||Cn(c,c.goal,h.dash,e,7)<.8)&&Object.assign(c,{mood:"hiding",goal:null});continue}if(c.mood==="hiding"){Cn(c,{x:c.x,z:c.z,y:ao(c,c.x,c.z)},h.cruise,e),(c.scare-=e)<=0&&Object.assign(c,{mood:"drifting",wait:0,goal:null});continue}if(c.wait-=e,c.kind==="bluegill"){if(c.turn+=e*(.1+.04*(c.n%4))*(c.n%2?1:-1),c.kiss>0){(Cn(c,{x:c.x,z:c.z,y:0},.9,e,3)<.12||(c.kiss-=e)<=0)&&(c.y>-.2&&n.rises.push({id:++n.rose,x:c.x,z:c.z,at:n.clock}),Object.assign(c,{kiss:0,wait:Ge(n,10,30)})),c.mood="rising";continue}if(r&&c.wait<=0&&Nf(n)<.005){c.kiss=9;continue}let u=c.out*(s?.7:1),d=l.x+Math.sin(c.turn)*u,m=l.z+Math.cos(c.turn)*u,x=l.y===null?ao(c,d,m,s?.5:h.lift+.35*Math.sin(c.n*2.4)):zt(l.y+.4*Math.sin(c.n*2.4),oo(d,m)+.3,Uf),g=Cn(c,{x:d,z:m,y:x},l.mood==="curious"?1.3:h.cruise,e);c.mood=s?"resting":l.mood,l.mood==="curious"&&a&&g<.6&&(c.yaw=Math.atan2(c.x-a.x,c.z-a.z))}else if(c.kind==="minnows"){if(!c.goal&&c.wait<=0){let u=_r(n,zf(c),zf(c).reach);c.goal={...u,y:ao(c,u.x,u.z,Ge(n,.6,1.9))}}c.goal&&Cn(c,c.goal,h.cruise,e)<.5&&Object.assign(c,{goal:null,wait:Ge(n,2,9)}),c.goal||Cn(c,{x:c.x,y:c.y,z:c.z},h.cruise,e),c.mood="drifting"}else if(c.kind==="bass"){c.hunt-=e*(r?1:s?0:.35);let u=o.map(d=>({m:d,far:Math.hypot(d.x-c.x,d.z-c.z)})).sort((d,m)=>d.far-m.far)[0];if(c.mood==="stalking"){let d=Cn(c,u.m,.6,e);d<2.6?c.mood="lunging":d>34&&Object.assign(c,{mood:"cruising",goal:null,hunt:Ge(n,60,120)})}else if(c.mood==="lunging")Cn(c,u.m,h.dash,e,8)<1.1&&(Lf(n,u.m,c),Object.assign(c,{mood:"cruising",goal:null,wait:0,hunt:Ge(n,90,200)}));else if(c.hunt<=0&&u.far<30)c.mood="stalking";else{if(!c.goal&&c.wait<=0){let d=_r(n,je.weeds,je.weeds.reach);c.goal={...d,y:ao(c,d.x,d.z)}}c.goal&&Cn(c,c.goal,h.cruise,e)<.4&&Object.assign(c,{goal:null,wait:Ge(n,20,60)}),c.mood=c.goal?"cruising":"hanging",c.goal||Cn(c,{x:c.x,y:c.y,z:c.z},h.cruise,e)}}else if(c.kind==="catfish"&&!s){let d=ng(c),m=Cn(c,{...d,y:oo(d.x,d.z)+.2},h.cruise*1.4,e);c.mood=m<.5?"resting":"going home",m<.5&&(c.yaw=je.log.yaw+(c.n?.25:Math.PI-.25)),c.goal=null}else{if(!c.goal&&c.wait<=0){let d=c.kind==="carp"?_r(n,je.carp,je.carp.reach):_r(n,{x:0,z:-37},13);c.goal=d}c.goal?Cn(c,{...c.goal,y:oo(c.x,c.z)+h.lift+(c.kind==="carp"?.15:0)},h.cruise,e)<.5&&Object.assign(c,{goal:null,wait:c.kind==="carp"?Ge(n,8,22):Ge(n,2,7)}):Cn(c,{x:c.x,z:c.z,y:oo(c.x,c.z)+h.lift},h.cruise,e),c.mood=c.goal?c.kind==="carp"?"cruising":"prowling":c.kind==="carp"?"rooting":"prowling"}}}function ig(n,t,e,i=n.hour){for(n.hour=i,n.left=Math.min(10,n.left+Math.max(0,e));n.left>=xr;){let r=[],s=new Set;for(let o of t){if(Q(o.x,o.z)>-.3||o.y>.3)continue;s.add(o.id);let a=o.dog?-.1:Math.min(-.2,o.y+1),l=n.seen.get(o.id);l||n.seen.set(o.id,l={x:o.x,y:a,z:o.z,pace:0,rest:0});let c=Math.hypot(o.x-l.x,a-l.y,o.z-l.z);l.pace=c>40?0:l.pace+(c/xr-l.pace)*(1-Math.exp(-xr/.25)),l.rest=l.pace<.35?l.rest+xr:0,Object.assign(l,{vx:(o.x-l.x)/xr,vz:(o.z-l.z)/xr,x:o.x,y:a,z:o.z}),r.push({id:o.id,dog:o.dog,...l})}for(let o of n.seen.keys())s.has(o)||n.seen.delete(o);Db(n,r,xr,i),n.left-=xr}}var yr=n=>Math.round(n*100)/100,rg=n=>({fish:n.fish.map(({id:t,kind:e,x:i,y:r,z:s,yaw:o,pace:a,mood:l,burst:c})=>({id:t,kind:e,x:yr(i),y:yr(r),z:yr(s),yaw:yr(o),pace:yr(a),mood:l,...c>0&&{burst:yr(c)}})),rises:n.rises.map(({id:t,x:e,z:i})=>({id:t,x:yr(e),z:yr(i)}))});var Vi=512,wa=new Uint8Array(Vi*Vi*4);for(let n=0;n<Vi;n++)for(let t=0;t<Vi;t++){let e=(n*Vi+t)*4,i=0;for(let r=4;r<512;r*=2){let s=t*r/Vi,o=n*r/Vi,a=s|0,l=o|0,c=(a+1)%r,h=(l+1)%r,f=s-a,u=o-l;i+=((fe(a,l)*(1-f)+fe(c,l)*f)*(1-u)+(fe(a,h)*(1-f)+fe(c,h)*f)*u)*Math.pow(4/r,.72)}wa[e]=Math.min(255,i*123),wa[e+1]=fe(t,n)*255,wa[e+2]=fe(t+122,n+56)*255,wa[e+3]=255}var ss=new mi(wa,Vi,Vi);ss.wrapS=ss.wrapT=Bs;ss.magFilter=$e;ss.minFilter=ua;ss.generateMipmaps=!0;ss.needsUpdate=!0;var Yt={grain:{value:ss},time:{value:0},sun:{value:new N(.55,.287,-.79).normalize()},mirror:{value:null},size:{value:new kt},cloudDrift:{value:0},night:{value:0},moon:{value:new N(0,1,0)},moonAge:{value:0},moonlight:{value:1},dusk:{value:0},under:{value:0},fires:{value:[0,1,2,3,4].map(()=>new oe(0,-999,0,0))},reaches:{value:[1,1,1,1,1]},beams:{value:[0,1].map(()=>new oe(0,-999,0,0))},beamsTo:{value:[0,1].map(()=>new N(0,0,-1))}},os=`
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
`,sg=`
varying vec3 wp;
void main(){
 wp=position;
 gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
}`;function ba(n,t=sg){return new Fe({uniforms:Yt,vertexShader:t,fragmentShader:os+`varying vec3 wp;
`+n,side:Re})}var Ff=ba(`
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
}`,"varying vec3 wp;void main(){wp=cameraPosition+position;gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);gl_Position.z=gl_Position.w;}");Ff.depthWrite=!1;var og=ba(`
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
}`,"attribute float cover;varying vec3 wp,norm;varying float forest;void main(){wp=position;norm=normal;forest=cover;gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);}"),ag=ba(`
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
}`,sg.replace("wp=position","wp=position+vec3(cameraPosition.x,0.,cameraPosition.z)")),kf=ba(`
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
 vec4 w=m*vec4(p,1.);wp=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`),cg=ba(`
varying vec3 tint;varying float up;
void main(){gl_FragColor=vec4(mist(tint*(.75+.75*up),wp),1.);}`,`uniform float time;attribute vec3 tone;varying vec3 wp,tint;varying float up;void main(){
 vec4 w=modelMatrix*instanceMatrix*vec4(position,1.);
 up=position.y;tint=tone;
 float reach=up*up*length(instanceMatrix[1].xyz)*.16;
 w.x+=reach*(sin(time*.7+w.x*.5+w.z*.3+up*1.4)+.6);
 w.z+=reach*cos(time*.55+w.z*.6+up);
 wp=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`);var jt=n=>[(n>>16)/255,(n>>8&255)/255,(n&255)/255],rn=(n,t,e)=>n.map((i,r)=>de(i,t[r],zt(e)));function as(){let n=[],t=[],e=[],i=(r,s)=>(n.push(...r),t.push(...s),n.length/3-1);return{point:i,index:e,loft(r,s,o=30,a=18){let l=u=>{let d=1;for(;d<r.length-1&&r[d][0]<u;)d++;let m=r[Math.max(0,d-2)],x=r[d-1],g=r[d],p=r[Math.min(r.length-1,d+1)],_=(u-x[0])/(g[0]-x[0]);return[1,2,3].map(y=>Math.max(.002,.5*(2*x[y]+(g[y]-m[y])*_+(2*m[y]-5*x[y]+4*g[y]-p[y])*_*_+(3*x[y]-m[y]-3*g[y]+p[y])*_*_*_)))},c=r[0][0],h=r.at(-1)[0],f=n.length/3;for(let u=0;u<=o;u++){let d=de(c,h,u/o),[m,x,g]=l(d);for(let p=0;p<a;p++){let _=p/a*Math.PI*2,y=Math.sin(_);i([Math.cos(_)*m,y*(y>0?x:g),d],s(y,d))}}for(let u=0;u<o;u++)for(let d=0;d<a;d++){let m=f+u*a+d,x=f+u*a+(d+1)%a;e.push(m,m+a,x,x,m+a,x+a)}for(let[u,d]of[[0,1],[o,0]]){let m=u?h:c,x=i([0,0,m],s(0,m)),g=f+u*a;for(let p=0;p<a;p++)e.push(x,g+(d?p:(p+1)%a),g+(d?(p+1)%a:p))}return this},fin(r,s,o=s){let a=r.map((l,c)=>i(l,c?o:s));for(let l=1;l<a.length-1;l++)e.push(a[0],a[l],a[l+1]);return this},eye(r,s,o,a,l){for(let c of[-1,1])for(let[h,f,u]of[[a,0,l],[a*.6,a*.12,[.03,.03,.04]]]){let d=Array.from({length:10},(m,x)=>i([c*(r+f),s+h*Math.sin(x/10*Math.PI*2),o+h*Math.cos(x/10*Math.PI*2)],u));for(let m=1;m<9;m++)e.push(d[0],d[m],d[m+1])}return this},done(){let r=new ce;return r.setAttribute("position",new Vt(n,3)),r.setAttribute("tone",new Vt(t,3)),r.setIndex(e),r.computeVertexNormals(),r}}}var ei=(n,t,e,i)=>{for(let r of[-1,1])n.fin(t.map(([s,o,a])=>[r*s,o,a]),e,i)},lg={bluegill(){let n=jt(4148528),t=jt(8227410),e=jt(14719548),i=jt(12171658),r=jt(5003834),s=jt(1054780),o=jt(5211816),a=jt(6056517),l=jt(3753262),c=as().loft([[-.49,.022,.028,.03],[-.44,.042,.06,.055],[-.32,.07,.14,.12],[-.15,.082,.205,.185],[0,.074,.195,.185],[.15,.048,.125,.12],[.27,.024,.06,.056],[.35,.013,.05,.046]],(h,f)=>{let u=h>0?rn(t,n,h*1.5):rn(t,f<-.05?e:i,-h*2.2);return f>-.18&&h>-.55&&(u=rn(u,r,.75*zt(Math.sin(f*58)*2-.6))),f<-.26&&h<.05&&(u=rn(u,o,.55*zt(1-Math.abs(h+.35)*3))),u},44,22);return ei(c,Array.from({length:12},(h,f)=>[.089,.035+.036*Math.sin(f/12*Math.PI*2),-.2+.028*Math.cos(f/12*Math.PI*2)]),s),c.fin([[0,.17,-.16],[0,.27,-.1],[0,.285,.02],[0,.3,.12],[0,.22,.21],[0,.1,.19]],a,l),c.fin([[0,-.15,.05],[0,-.27,.1],[0,-.2,.21],[0,-.09,.2]],a,l),c.fin([[0,0,.32],[0,.12,.47],[0,.07,.5],[0,0,.46],[0,-.07,.5],[0,-.12,.47]],a,l),ei(c,[[.075,-.05,-.2],[.13,0,-.08],[.15,-.07,-.03],[.1,-.11,-.1]],a,t),ei(c,[[.03,-.17,-.12],[.06,-.27,-.04],[.02,-.18,0]],e,a),c.eye(.052,.035,-.385,.03,jt(13212234)).done()},bass(){let n=jt(3360043),t=jt(8360281),e=jt(15132367),i=jt(1845016),r=jt(5596735),s=jt(3556652),o=as().loft([[-.5,.022,.016,.034],[-.43,.052,.05,.068],[-.3,.074,.093,.098],[-.12,.08,.122,.125],[.05,.07,.108,.115],[.2,.045,.07,.07],[.31,.022,.043,.04],[.38,.013,.045,.042]],(a,l)=>{let c=a>0?rn(t,n,a*1.7):rn(t,e,-a*2.4),h=.2+.1*Math.sin(l*70)+.06*Math.sin(l*131);return rn(c,i,zt((h-Math.abs(a-.08))*9)*.85)},48,22);return ei(o,[[.026,-.008,-.497],[.058,-.022,-.43],[.074,-.044,-.35],[.07,-.054,-.36],[.056,-.034,-.43]],i),o.fin([[0,.09,-.14],[0,.175,-.09],[0,.17,0],[0,.12,.05],[0,.09,.03]],r,s),o.fin([[0,.085,.06],[0,.185,.1],[0,.17,.18],[0,.06,.21]],r,s),o.fin([[0,-.08,.11],[0,-.16,.16],[0,-.13,.22],[0,-.05,.23]],r,s),o.fin([[0,0,.35],[0,.115,.48],[0,.08,.5],[0,0,.455],[0,-.08,.5],[0,-.11,.48]],r,s),ei(o,[[.07,-.04,-.2],[.13,-.03,-.09],[.12,-.08,-.07]],r,t),ei(o,[[.03,-.11,-.14],[.06,-.18,-.07],[.02,-.12,-.05]],r,e),o.eye(.056,.025,-.4,.017,jt(12160314)).done()},carp(){let n=jt(5917222),t=jt(11569726),e=jt(14862468),i=jt(8150826),r=jt(9067056),s=jt(5913122),o=as().loft([[-.5,.018,.012,.022],[-.43,.052,.05,.05],[-.3,.078,.105,.08],[-.12,.09,.152,.105],[.05,.078,.128,.1],[.2,.05,.08,.07],[.31,.025,.05,.042],[.37,.014,.05,.042]],(a,l)=>{let c=a>0?rn(t,n,a*1.3):rn(t,e,-a*1.8);return l>-.27?rn(c,i,.5*zt(Math.sin(l*150+Math.round(a*9)%2*Math.PI))):c},60,26);return o.fin([[0,.12,-.12],[0,.24,-.09],[0,.19,.02],[0,.17,.16],[0,.08,.18]],r,s),o.fin([[0,-.07,.15],[0,-.16,.2],[0,-.05,.25]],r,s),o.fin([[0,0,.34],[0,.15,.5],[0,.06,.47],[0,0,.43],[0,-.06,.47],[0,-.14,.5]],r,s),ei(o,[[.07,-.06,-.24],[.15,-.09,-.13],[.09,-.1,-.12]],r,s),ei(o,[[.04,-.09,-.05],[.09,-.15,.04],[.03,-.09,.04]],r,s),ei(o,[[.02,-.02,-.47],[.045,-.06,-.48],[.024,-.026,-.455]],e,n),o.eye(.058,.03,-.4,.013,jt(14070876)).done()},catfish(){let n=jt(3093304),t=jt(6054495),e=jt(13617851),i=jt(4080454),r=as().loft([[-.49,.065,.022,.026],[-.45,.088,.04,.04],[-.34,.105,.07,.06],[-.2,.088,.09,.08],[0,.066,.085,.078],[.2,.04,.06,.055],[.33,.018,.036,.034],[.39,.01,.034,.032]],(s,o)=>rn(s>-.1?rn(t,n,s*1.6+.2):rn(t,e,(-s-.1)*2.2),n,.35*zt(Math.sin(o*43+s*7)*Math.sin(o*91)*2)),40,22);r.fin([[0,.08,-.16],[0,.19,-.1],[0,.085,-.06]],i),r.fin([[0,.05,.2],[0,.1,.27],[0,.04,.28]],i),r.fin([[0,-.06,.02],[0,-.13,.08],[0,-.11,.24],[0,-.03,.29]],i),r.fin([[0,0,.36],[0,.12,.5],[0,0,.44],[0,-.12,.5]],i),ei(r,[[.085,-.03,-.26],[.19,-.05,-.15],[.09,-.05,-.16]],i);for(let[s,o,a,l,c,h]of[[.08,0,-.47,.24,-.03,-.33],[.035,.02,-.49,.07,.07,-.53],[.05,-.03,-.45,.1,-.09,-.44],[.025,-.03,-.46,.045,-.09,-.47]])ei(r,[[s,o,a],[s,o+.006,a+.006],[l,c,h]],n);return r.eye(.085,.045,-.41,.009,jt(9210486)).done()},minnows(){let n=jt(4872780),t=jt(14871526),e=jt(4608604),i=as().loft([[-.5,.012,.01,.012],[-.38,.042,.055,.05],[-.15,.052,.085,.08],[.1,.038,.06,.058],[.34,.012,.028,.028]],r=>r>.45?n:Math.abs(r-.2)<.16?e:t,10,12);return i.fin([[0,0,.32],[0,.09,.5],[0,0,.42],[0,-.09,.5]],n,t),i.fin([[0,.07,-.02],[0,.14,.05],[0,.05,.1]],n),i.eye(.036,.018,-.41,.019,t).done()}},hg={bluegill:.24,bass:.62,carp:.78,catfish:.86,minnows:.085},Of={bluegill:12,bass:2,carp:3,catfish:2,minnows:140},xn=(n,t)=>fe(n*7.13+t*31.7,n*1.91-t*11.3);function Lb(){let n=as(),t=jt(2375722),e=jt(9413448);for(let o=0;o<7;o++){let a=o*2.4,l=.08+.05*(o%3),c=.7+.3*xn(o,1),h=.02+.008*(o%2),f=null;for(let u=0;u<=7;u++){let d=u/7,m=Math.sin(a)*(.05+l*d*d*2),x=Math.cos(a)*(.05+l*d*d*2),g=h*Math.sin(Math.PI*(.18+.8*d)),p=rn(t,e,d),_=[-1,1].map(y=>n.point([m+y*g*Math.cos(a),d*c,x-y*g*Math.sin(a)],p));f&&n.index.push(f[0],f[1],_[0],_[0],f[1],_[1]),f=_}}let i=[];for(let o=0;i.length<230&&o<900;o++){let a=o%3<2,l=xn(o,2)*Math.PI*2,c=Math.sqrt(xn(o,3)),h=a?je.weeds.x+Math.sin(l)*c*7:de(-34,32,xn(o,4)),f=a?je.weeds.z+Math.cos(l)*c*6:de(-44,-19,xn(o,5)),u=-Q(h,f);u<1.6||!a&&xn(Math.floor(h/4),Math.floor(f/4))<.62||i.push({x:h,z:f,y:-u-.04,tall:Math.min(u-.5,.7+2.1*xn(o,6)),turn:l*3})}let r=new Fn(n.done(),cg,i.length),s=new ae;return i.forEach((o,a)=>{s.position.set(o.x,o.y,o.z),s.rotation.y=o.turn,s.scale.set(1.1,o.tall,1.1),s.updateMatrix(),r.setMatrixAt(a,s.matrix)}),r}function zb(){let{x:n,z:t,yaw:e,length:i}=je.log,r=as(),s=jt(3813158),o=jt(9074780),a=jt(5465658),l=(f,u)=>rn(rn(s,o,.5+.5*Math.sin(u*9+Math.round(f*6)*2.1)),a,f*1.2-.25);r.loft([[-.5,.05,.05,.05],[-.49,.062,.062,.062],[-.2,.056,.058,.056],[.1,.05,.051,.05],[.4,.04,.041,.04],[.5,.034,.035,.034]],(f,u)=>l(f,u*7),36,16);for(let[f,u,d,m]of[[-.12,1,.13,.1],[.14,-1,.15,.06],[.3,1,.06,.13]])for(let x=0;x<3;x++){let g=x*2.1;r.fin([[u*m,d,f+.03],[.012*Math.cos(g),.03+.012*Math.sin(g),f],[.012*Math.cos(g+2.1),.03+.012*Math.sin(g+2.1),f+.012]],o,s)}let c=new St(r.done(),kf),h=f=>Q(n+Math.sin(e)*f*i*.5,t+Math.cos(e)*f*i*.5);return c.scale.setScalar(i),c.rotation.order="YXZ",c.rotation.set(-Math.atan2(h(1)-h(-1),i),e,0),c.position.set(n,(h(1)+h(-1))/2+.42,t),c}function ug(n,t,e){let i=Bn(8),r=dh(n),s=new Rt,o=new Set,a=new Map,l=new ae,c={},h=null,f=[],u=!0,d=0;s.visible=!1,n.add(s);function m(){for(let y of Object.keys(lg)){let v=lg[y](),S=new Fn(v,kf,Of[y]);S.instanceMatrix.setUsage(jl),v.setAttribute("swim",new ar(new Float32Array(Of[y]*2),2).setUsage(jl)),S.frustumCulled=!1,c[y]=S,s.add(S)}let _=Lb();_.frustumCulled=!1,s.add(_,zb()),s.traverse(y=>y.layers.set(1))}let x=Array.from({length:Of.minnows},(_,y)=>({school:"minnows-"+y%2,a:xn(y,1)*Math.PI*2,r:.25+1.15*Math.sqrt(xn(y,2)),h:xn(y,3)*2-1,k:1.6+1.8*xn(y,4),phase:xn(y,5)*9,x:null,y:0,z:0,yaw:0}));function g(_,y,v,S,M,A,C,b,w,R){l.position.set(v,S,M),l.rotation.set(C,A,0,"YXZ"),l.scale.setScalar(b),l.updateMatrix(),c[_].setMatrixAt(y,l.matrix),c[_].geometry.attributes.swim.setXY(y,w,R)}let p=(_,y)=>Math.atan2(Math.sin(y-_),Math.cos(y-_));return{start(_){_||(h=eg({hour:e()}))},update(_,y=performance.now()){_&&(i.feed(_.fish,y),f=_.rises)},get stamp(){return d},draw(_,y){if(h){ig(h,[{id:"you",x:t.x,y:t.y,z:t.z}],_,e());let M=rg(h);i.feed(M.fish,performance.now()-h.left*1e3),f=M.rises}for(let M of f)if(!o.has(M.id)&&(o.add(M.id),!u&&!t.under))for(let A of[.6,1.3])r.add(M.x,M.z,A,1.6+A);if((f.length||h)&&(u=!1),r.draw(_),s.visible=!!t.under,d=t.under?Math.floor(y*20):0,!t.under)return;c.bass||m();let v=i.list(),S={};for(let M of v){if(M.kind==="minnows"){S[M.id]=M;continue}let A=Number(M.id.split("-")[1]),C=a.get(M.id);C||a.set(M.id,C={yaw:M.yaw,pitch:0,phase:A*1.7,y:M.y,amp:0});let b=1-Math.exp(-_*5),w=_?(M.y-C.y)/_:0;C.y=M.y,C.yaw+=p(C.yaw,M.yaw)*b;let R=M.mood==="rooting"?-.5+.12*Math.sin(y*1.3+A*2):M.mood==="rising"?.8:zt(Math.atan2(w,Math.max(.3,M.pace)),-.6,.6);C.pitch+=(R-C.pitch)*b*.6;let L=hg[M.kind]*(.9+.2*xn(A,8));C.phase+=_*(1.6+M.pace*4.2/Math.sqrt(L)),C.amp+=(.022+.075*zt(M.pace/1.6)-C.amp)*b,g(M.kind,A,M.x,M.y+.015*Math.sin(y*1.1+A),M.z,C.yaw,C.pitch,L,C.phase,C.amp)}x.forEach((M,A)=>{let C=S[M.school];if(!C)return;let b=C.burst>0?1+1.3*zt(C.burst/2.5):1,w=M.a+y*.16,R=M.r*b,L=C.x+Math.sin(w)*R+.12*Math.sin(y*.9+M.phase),F=C.z+Math.cos(w)*R+.12*Math.cos(y*.8+M.phase),W=zt(C.y+M.h*.42*b+.06*Math.sin(y+M.phase),Q(L,F)+.12,-.1);(M.x===null||Math.hypot(M.x-L,M.z-F)>12)&&Object.assign(M,{x:L,y:W,z:F,yaw:C.yaw});let D=1-Math.exp(-_*M.k*(C.burst>0?2.4:1)),O=(L-M.x)*D,G=(F-M.z)*D;M.x+=O,M.y+=(W-M.y)*D,M.z+=G;let P=_?Math.hypot(O,G)/_:0,X=P>.55?Math.atan2(-O,-G):C.yaw+.35*Math.sin(M.phase+y*.3);M.yaw+=p(M.yaw,X)*(1-Math.exp(-_*6)),M.phase+=_*2*zt(P,0,3),g("minnows",A,M.x,M.y,M.z,M.yaw,0,hg.minnows*(.8+.4*xn(A,7)),y*9+M.phase*5,.05+.05*zt(P))});for(let M of Object.values(c))M.instanceMatrix.needsUpdate=!0,M.geometry.attributes.swim.needsUpdate=!0}}}var Ub=1.9,Bf=45;var Z3=6*36e5,Sa={x:-5.8,z:-9.6};function Ta(n){return!n.some(t=>t.id==="welcome-fire")||n.some(t=>Vf(t))?null:{...Sa,y:Q(Sa.x,Sa.z)}}var Vf=n=>n.id!=="welcome-fire"&&["deck","fire","sign"].includes(n.kind)&&Math.abs(n.x-Sa.x)<1.8&&Math.abs(n.z-Sa.z)<1.8,fg=(n,t)=>!!n&&!t.under&&!t.airborne&&Math.hypot(t.x-n.x,t.z-n.z)<=Ub,dg=n=>Math.max(0,Math.min(1,1-(n-1.5)/(Bf-1.5)))**2;var co=n=>n.title?`\u201C${n.title}\u201D`:"a song";var Nb=({song:n,sound:t,away:e,far:i})=>!!n&&t&&!e&&i<Bf;function Fb(){let n=new Rt,t=[],e=(o,a,l,c,h,f={})=>{let u=new ie({color:a,roughness:.75,...f}),d=new St(o,u);return t.push(u),d.position.set(l,c,h),n.add(d),d};e(new ue(.29,.34,.52,14),4863526,0,.2,0),e(new ue(.285,.285,.012,14),11898206,0,.466,0),e(new ue(.15,.15,.014,14),10516296,0,.467,0);let i=.6;e(new Je(.5,.25,.13),10238762,0,i,0),e(new Je(.51,.03,.135),14272416,0,i+.075,0);for(let o of[-.155,.155]){let a=e(new ue(.083,.083,.012,20),13223096,o,i-.03,.066,{metalness:.5,roughness:.4}),l=e(new ue(.07,.07,.014,20),1842206,o,i-.03,.068);a.rotation.x=l.rotation.x=Math.PI/2}let r=e(new Je(.12,.04,.012),3813410,0,i-.005,.064,{emissive:16757596,emissiveIntensity:0});for(let o of[-.035,0,.035])e(new Je(.022,.016,.014),14272416,o,i-.075,.066);for(let o of[-.2,.2])e(new Je(.018,.075,.03),2763308,o,i+.155,0);e(new Je(.418,.02,.034),2763308,0,i+.195,0);let s=e(new ue(.004,.005,.42,6),14211288,.27,i+.3,-.03,{metalness:.7,roughness:.3});return s.rotation.z=-.35,{g:n,dial:r}}function kb(n){let t=document.createElement("canvas");t.width=t.height=64;let e=t.getContext("2d");e.fillStyle="#ffdca6",e.font="bold 50px Georgia, serif",e.textAlign="center",e.textBaseline="middle",e.fillText("\u266A",32,34);let i=new Fi(t);return[0,1,2].map(()=>{let r=new Nn(new or({map:i,transparent:!0,depthWrite:!1,opacity:0}));return r.scale.setScalar(.17),r.renderOrder=3,n.add(r),r})}var Ob=({protocol:n,hostname:t,host:e,port:i})=>n+"//"+(t==="127.0.0.1"?"localhost"+(i&&":"+i):e);function pg(n,t,{pieces:e,box:i,tube:r,label:s,finished:o,toast:a,loud:l=()=>1}){let{g:c,dial:h}=Fb(),f=kb(c);c.visible=!1,n.add(c);let u=null,d={now:null,next:[]},m=0,x=null,g=!1,p=-1,_=null,y=!1,v=0,S=0,M=()=>d.now,A=Ob(location),C={offline:"YouTube can\u2019t be reached just now",2:"The radio can\u2019t read that link",5:"That song can\u2019t play in this browser",100:"That video is private or gone. Press E at the radio for the next song",101:"Its owner doesn\u2019t let that one play here. Press E at the radio for the next song",150:"Its owner doesn\u2019t let that one play here. Press E at the radio for the next song"},b=L=>g&&x.contentWindow.postMessage(L,A);function w({id:L}){_=L;let F=()=>_&&M()?.id===_&&b({play:{id:_,video:M().video,since:m},volume:0});if(x)return F();x=document.createElement("iframe"),x.title="YouTube player",x.allow="autoplay; encrypted-media",x.referrerPolicy="strict-origin-when-cross-origin",x.src=A+"/player.html",window.addEventListener("message",({source:W,origin:D,data:O})=>{if(!(W!==x.contentWindow||D!==A||!O?.radio))if(O.open)g=!0,F();else{if(!_||O.id!==_)return;O.state===0?o(_):O.error&&a(C[O.error]||"That song couldn\u2019t play",6)}}),r.append(x)}function R(){_=null,b({stop:!0})}return{near:()=>fg(u,t)&&Math.hypot(t.x-u.x,t.z-u.z),get song(){return M()},get next(){return d.next},get stamp(){return S},get away(){return y},tune(L){y=!L},update(L){L&&(L.now?.id!==d.now?.id&&(m=Date.now()-(L.now?.played||0)),d=L)},draw(L,F,W){u=Ta(e()),c.visible=!!u;let D=u?Math.hypot(u.x-t.x,u.z-t.z):1/0,O=!!u&&!!M();if(u&&(c.position.set(u.x,u.y,u.z),c.rotation.y=.85),h.material.emissiveIntensity+=((O?1.5+.3*Math.sin(F*5):0)-h.material.emissiveIntensity)*Math.min(1,L*5),f.forEach(($,et)=>{let pt=(F*.24+et/3)%1;$.visible=O,$.position.set(.16*Math.sin(pt*5+et*2),.95+pt*.75,.1),$.material.opacity=.8*Math.sin(pt*Math.PI)}),S=O&&D<60?Math.floor(F*10):0,Date.now()-v<200)return;v=Date.now();let G=Nb({song:M(),sound:W,away:y,far:D});G&&_!==M().id?w(M()):!G&&_&&R();let P=G?Math.min(100,Math.round(75*l()*dg(D)*(t.under?.15:1))):-1;G&&P!==p&&b({volume:P}),p=g?P:-1,i.hidden=!G;let X=O?`${co(M())} \xB7 from ${M().by}${M().words?" \xB7 \u201C"+M().words+"\u201D":""}`:"";s.textContent!==X&&(s.textContent=X)}}}var mg=({what:n,title:t,by:e,from:i,note:r})=>`${n}: \u201C${t}\u201D by ${e} (${i})${r?", "+r:""}`;var vr=["deck","wall","window","doorway","rail","roof","sign","fire","door","glass","gable"],gh=["Cedar deck","Timber wall","Window","Doorway","Lantern rail","Gable roof","Signpost","Campfire","Timber door","Window glass","Gable end"],yg=["North","East","South","West"],Ea=[[0,-1],[1,0],[0,1],[-1,0]],Gf=192,gg=240,xg=n=>String(n??"").normalize("NFC").replace(/[\p{Cc}\p{Zl}\p{Zp}]+/gu," ").replace(/\p{Cf}/gu,t=>t==="\u200D"?t:"").replace(/\s+/g," ").trim();function _g(n,t,e,i,r,{hail:s=7,close:o=2.5,ms:a=14e3}={}){let l=Bb(t,e,i,s+4);for(let c of n.keys())l.some(h=>h.sign.id===c)||n.delete(c);for(let{sign:c,d:h}of l){if(h>s)break;if(n.has(c.id)||n.set(c.id,r),h<=o||r-n.get(c.id)<a)return c}return null}var Bb=(n,t,e,i=12)=>n.filter(r=>r.kind==="sign").map(r=>({sign:r,d:Math.hypot(r.x-t,r.z-e)})).filter(r=>r.d<=i).sort((r,s)=>r.d-s.d),lo=n=>Math.round(n/3)*3,ni=(n,t,e)=>n.x===t&&n.z===e;function vg(n,t=!1){let e=t?0:3;return{x:lo(n.x-e*Math.sin(n.yaw)),z:lo(n.z-e*Math.cos(n.yaw))}}var ii=(n,t,e)=>n.find(i=>i.kind==="deck"&&ni(i,lo(t),lo(e)));function xh(n,t,e){return n.some(i=>i.kind==="roof"&&ni(i,lo(t),lo(e)))}function Mg(n,t,e){return Math.max(Q(t,e),ii(n,t,e)?.y??-1/0)}function Aa(n,t){if(!t)return!1;let e=Math.abs(Math.cos(t.yaw)),i=Math.abs(Math.sin(t.yaw));return Math.abs(n.x-t.x)<1.54+1.31*e+1.43*i&&Math.abs(n.z-t.z)<1.54+1.43*e+1.31*i}function Rn(n){let[t,e]=Ea[n.side];return[n.x+t*1.5,n.z+e*1.5]}var yh={door:"doorway",glass:"window"},wg=n=>!["deck","roof","sign","fire","door","glass","gable"].includes(n.kind),Hf=(n,t)=>{let[e,i]=Rn(n),[r,s]=Rn(t);return e===r&&i===s},bg=(n,t)=>n.find(e=>yh[e.kind]===t.kind&&Hf(e,t));function Vb(n){let t=n.filter(e=>e.kind==="roof");return t.flatMap(e=>[e.side,(e.side+2)%4].map(i=>({kind:"end",x:e.x,z:e.z,y:e.y,side:i}))).filter(e=>{let[i,r]=Ea[e.side];return!n.some(s=>s.kind==="gable"&&Hf(s,e))&&!t.some(s=>ni(s,e.x+3*i,e.z+3*r)&&s.y===e.y&&(s.side-e.side)%2===0)})}function Gb(n,t,e){let i=t.kind==="gable"?Vb(n):n.filter(l=>l.kind===yh[t.kind]&&!bg(n,l)),r=i.find(l=>Hf(t,l));if(r)return r;let s=e.x-1.2*Math.sin(e.yaw||0),o=e.z-1.2*Math.cos(e.yaw||0),a=l=>Math.hypot(Rn(l)[0]-s,Rn(l)[1]-o);return i.filter(l=>a(l)<3).sort((l,c)=>a(l)-a(c))[0]}var Sg=2.4;function Wf(n,t,e=!1){let i=null,r=Sg;for(let s of n){if(s.kind!=="door")continue;let[o,a]=Rn(s),l=Math.hypot(o-t.x,a-t.z),c=((t.x-o)*Math.sin(t.yaw)+(t.z-a)*Math.cos(t.yaw))/(l||1);l>r||e&&c<.55||(i=s,r=l)}return i}var Hb={deck:0,wall:1.4,window:.45,doorway:2.55,rail:.6,roof:3.4,sign:1.4,fire:.2,door:1.1,glass:1.6,gable:3.05};function Xf(n,t,e=0){let i=null,r=.9;for(let s of n){if(!s.mine)continue;let[o,a]=["deck","roof","sign","fire"].includes(s.kind)?[s.x,s.z]:Rn(s),l=o-t.x,c=s.y+Hb[s.kind]-((t.y??Q(t.x,t.z))+1.62),h=a-t.z,f=Math.hypot(l,c,h);if(f>7||f<.01)continue;let u=(-l*Math.sin(t.yaw)*Math.cos(e)+c*Math.sin(e)-h*Math.cos(t.yaw)*Math.cos(e))/f;u<=r||(r=u,i=s)}return i}function Tg(n,t,e=[],i){let r=i?n.find(u=>u.kind==="door"&&u.id===i):Wf(n,t);if(!r)return{error:"No door in reach"};let[s,o]=Rn(r),[a,l]=Ea[r.side];if(Math.hypot(s-t.x,o-t.z)>Sg+.8)return{error:"No door in reach"};let c={...r,open:0};if(r.open){if(mh(c,t))return{error:"Step clear of the door first"};let u=e.find(d=>mh(c,d));if(u)return{error:`${u.name||"Someone"} is in the doorway`}}let h=(t.x-s)*a+(t.z-o)*l>0,f=r.open?c:{...r,open:h?1:-1};return{list:n.map(u=>u===r?f:u),result:f.open?"Door open":"Door latched"}}function qf(n){let t=[],e=Ta(n);e&&t.push({x:e.x,z:e.z,w:.27,d:.27,bottom:e.y,top:e.y+.75});for(let i of n){if(!wg(i)&&(i.kind!=="door"||i.open))continue;let[r,s]=Rn(i);for(let[o,a]of i.kind==="doorway"?[[-1.1,.4],[1.1,.4]]:[[0,i.kind==="door"?.7:1.5]]){let l=i.side%2===0;t.push({x:r+(l?o:0),z:s+(l?0:o),w:l?a:.09,d:l?.09:a,bottom:i.y,top:i.y+(i.kind==="rail"?1:2.8)})}}return t}function mh(n,t){return qf([n]).some(e=>Math.abs(e.x-t.x)<e.w+.35&&Math.abs(e.z-t.z)<e.d+.35)}function Ca(n,t,e,i=[]){let{x:r,z:s,kind:o,side:a}=t;if(!vr.includes(o)||!Number.isInteger(a)||!Ea[a]||!Number.isSafeInteger(r)||!Number.isSafeInteger(s)||r%3||s%3||Math.hypot(r-e.x,s-e.z)>5.2)return{error:"Choose a nearby grid square"};let l=ii(n,r,s),c={x:r,z:s,kind:o,side:a,y:l?.y??Q(r,s)+.24},h=f=>({piece:c,error:f});if(n.length>=Gf)return h("Building limit reached");if(e.swimming||e.airborne)return h("Stand on land or a deck");if(Ta(n)&&Vf(c))return h("The radio stands here");if(o==="deck"){if(l)return h("Deck already here");if(n.some(x=>x.kind==="sign"&&ni(x,r,s)))return h("A signpost stands here");if(n.some(x=>x.kind==="fire"&&ni(x,r,s)))return h("There is a fire ring here");let f=[];for(let x=-1;x<=1;x++)for(let g=-1;g<=1;g++)f.push(Q(r+1.5*x,s+1.5*g));let u=Math.max(...f),d=Math.min(...f),m=Ea.map(([x,g])=>ii(n,r+3*x,s+3*g)).filter(Boolean);if(c.y=m[0]?.y??u+.24,m.some(x=>Math.abs(x.y-c.y)>.001))return h("Adjacent decks are at different heights");if(!m.length&&d<.05)return h("Start on land, then extend over water");if(u>c.y-.04)return h("Ground rises above the deck");if(c.y-d>5)return h("Too high for the support posts");if(!io(r,s,0,1.5,1.5))return h("A tree is in the way");if([e,...i].some(x=>Aa(c,x.tent)))return h("Leave room for the tent");if(Zi.some(([,x,g])=>Math.abs(x-r)<1.85&&Math.abs(g-s)<1.85))return h("Keep the trailhead clear");if($i(r,s).some(x=>Math.abs(x.x-r)<1.8&&Math.abs(x.z-s)<1.8))return h("Leave the supply flag clear")}else if(o==="fire"){if(c.y=Q(r,s),l)return h("Not on a wooden deck");if(n.some(f=>ni(f,r,s)))return h("Something stands here");if(c.y<.45)return h("Find dry ground");if(!io(r,s,0,1.3,1.3))return h("Too close to a tree");if(n.some(f=>f.kind==="fire"&&Math.hypot(f.x-r,f.z-s)<12))return h("Another fire is close by");if([e,...i].some(f=>Aa(c,f.tent)))return h("Too close to a tent");if($i(r,s).some(f=>Math.hypot(f.x-r,f.z-s)<1.6))return h("Leave the supply flag clear");if([e,...i].some(f=>Math.hypot(f.x-r,f.z-s)<.9))return h("Move away from this spot")}else if(o==="sign"){if(n.some(f=>f.kind==="fire"&&ni(f,r,s)))return h("There is a fire ring here");if(n.some(f=>f.kind==="sign"&&ni(f,r,s)))return h("A signpost stands here");if(!l){if(c.y=Q(r,s),c.y<.35)return h("Find dry ground or a deck");if(!io(r,s,0,.8,.35))return h("A tree is in the way");if([e,...i].some(f=>Aa(c,f.tent)))return h("Leave room for the tent");if($i(r,s).some(f=>Math.hypot(f.x-r,f.z-s)<1.2))return h("Leave the supply flag clear")}if([e,...i].some(f=>Math.hypot(f.x-r,f.z-s)<.5))return h("Move away from this spot")}else if(yh[o]||o==="gable"){let f=Gb(n,c,e);if(!f)return{error:{door:"A door hangs in a doorway \xB7 Stand by an empty one",glass:"Glass goes in a window \xB7 Stand by an empty one",gable:"A gable closes the open end of a roof \xB7 Stand near one"}[o]};if(Object.assign(c,{x:f.x,z:f.z,side:f.side,y:f.y}),o==="door"&&(c.open=0,[e,...i].some(u=>mh(c,u))))return h("Move away from this doorway")}else{if(!l)return h(`${o==="roof"?"A roof stands":"Walls stand"} on a deck \xB7 Press 1 and lay one here`);if(o==="roof"){if(n.some(f=>f.kind==="roof"&&ni(f,r,s)))return h("Roof already here")}else{let[f,u]=Rn(c);if(n.some(d=>wg(d)&&Rn(d)[0]===f&&Rn(d)[1]===u))return h("Edge occupied \xB7 R to rotate");if([e,...i].some(d=>mh(c,d)))return h("Move away from this edge")}}return{piece:c}}function Ag(n,t,e,i,r){if(t.undo===!0||t.remove){if(!t.remove&&!t.undoId)return{error:"Say which piece: undo needs your undoId"};let a=t.remove?n.find(c=>c.id===t.remove&&c.owner===r):n.findLast(c=>c.owner===r);if(!a)return{error:t.remove?"Only the one who built it can take it down":"Nothing of yours to undo"};if(!t.remove&&a.id!==t.undoId)return{error:"Plans changed \xB7 check before undoing"};if(t.remove&&Math.hypot(a.x-e.x,a.z-e.z)>8.5)return{error:"Come closer to take it down"};if(a.kind==="roof"&&n.some(c=>c.kind==="gable"&&ni(c,a.x,a.z)))return{error:"A gable rests on this roof"};if(a.kind==="deck"&&n.some(c=>c!==a&&ni(c,a.x,a.z)))return{error:"Another piece depends on this deck"};let l=Object.values(yh).includes(a.kind)&&bg(n,a);return l?{error:l.kind==="door"?"A door hangs here":"There is glass in this window"}:a.kind==="deck"&&i.some(c=>Math.abs(c.x-a.x)<1.5&&Math.abs(c.z-a.z)<1.5)?{error:"Someone is standing on this deck"}:{list:n.filter(c=>c!==a),result:(t.remove?"Took down the ":"Undid ")+a.kind}}let{piece:s,error:o}=Ca(n,t,e,i);if(o)return{error:o};if(s.kind==="sign"){let a=xg(t.text);if(!a)return{error:"A sign needs a few words"};let l=Array.from(a).length;if(l>gg)return{error:`That is ${l} characters. A sign holds ${gg}`};Object.assign(s,{text:a,maker:xg(e.name).slice(0,24)||"Explorer",made:Date.now()})}return{list:[...n,{...s,owner:r,id:crypto.randomUUID?.()??crypto.getRandomValues(new Uint32Array(4)).join("-")}],result:gh[vr.indexOf(s.kind)]+" placed"}}function Eg(n,t){return n.map(({owner:e,...i})=>({...i,mine:e===t}))}function Cg(n,t,{gain:e=1,side:i=0}={}){if(!(e>.001)||n.state!=="running")return;let r=n.currentTime,s=n.createGain(),o=n.createStereoPanner();s.gain.value=e,o.pan.value=i,s.connect(o).connect(n.destination);let a=(x,g,p,_)=>{let y=n.createOscillator(),v=n.createGain();y.type="triangle",y.frequency.setValueAtTime(g,x),y.frequency.exponentialRampToValueAtTime(g*.55,x+p),v.gain.setValueAtTime(_,x),v.gain.exponentialRampToValueAtTime(1e-4,x+p),y.connect(v).connect(s),y.start(x),y.stop(x+p)},l=t?.55:.3,c=Math.ceil(n.sampleRate*l),h=n.createBuffer(1,c,n.sampleRate),f=h.getChannelData(0);for(let x=0,g=0;x<c;x++)x<g||(f[x]=.5+Math.random()*.5,g=x+n.sampleRate/(42+50*(x/c)+Math.random()*22));let u=n.createBufferSource(),d=n.createBiquadFilter(),m=n.createGain();u.buffer=h,d.type="bandpass",d.frequency.value=720,d.Q.value=5,m.gain.setValueAtTime(0,r),m.gain.linearRampToValueAtTime(.9,r+.05),m.gain.linearRampToValueAtTime(0,r+l),u.connect(d).connect(m).connect(s),u.start(r+.04),t?(a(r,1900,.035,.12),a(r+.012,260,.06,.2)):(a(r+.34,112,.2,.9),a(r+.345,310,.07,.35),a(r+.43,2100,.04,.14))}function Mr(n,t){if(!n)return 0;let e=n-t;return e>=6*6e4?1:e>0?.3+.7*e/(6*6e4):e>-72e4?.12*(1+e/72e4):0}function _h(n,t){let e=Mr(n,t);if(e<=0)return 0;let i=n-t;return i>0?7+17*Math.sqrt(Math.min(1,i/(75*6e4))):3+33*e}var Ra=n=>n.filter(t=>t.kind==="fire");function ho(n,t,e,i=2.4){let r=null,s=i;for(let o of Ra(n)){let a=Math.hypot(o.x-t,o.z-e);a<=s&&(s=a,r=o)}return r}function Rg(n,t,e){let i=n.get(t)||0;return i<=e?(n.set(t,e+27e5),Mr(i,e)>0?"You blow on the embers and the fire catches":"You light the fire"):i-e>72e5-5*6e4?"The fire has all the wood it needs":(n.set(t,Math.min(e+72e5,i+18e5)),"You add wood to the fire")}var Wb=10*6e4;var Yf=(n,t)=>{let e=(n||0)-t;return e<=0?0:e>6e4?1:.35+.65*(e/6e4)};function Ig(n,t,e,i,r){if(t==="off"||t&&t===n.light&&t==="flashlight"){let s=n.light;return n.light=n.lightUntil=null,s==="torch"?"You put the torch out":s?"Flashlight off":"You carry no light"}if(t==="torch"){if(n.swimming||n.under)return"Not in the water";let s=ho(e,n.x,n.z);return!s||Mr(i.get(s.id),r)<=.13?"Light a torch at a burning fire":(n.light="torch",n.lightUntil=r+Wb,"Torch lit \xB7 It burns for ten minutes")}return t!=="flashlight"?"Carry a torch or a flashlight, or say off":(n.light="flashlight",n.lightUntil=null,"Flashlight on")}function Pg(n,t){if(n.light!=="torch")return"";let e=n.swimming||n.under;return!e&&Yf(n.lightUntil,t)>0?"":(n.light=n.lightUntil=null,e?"The water put your torch out":"Your torch burned out")}var vh=({x:n,y:t,z:e,yaw:i,sit:r,crouch:s=0},o=1.42)=>{let a=Number.isFinite(r)?r:i,l=Number.isFinite(r)?.7:.45*s;return{x:n-.5*Math.sin(a)+.4*Math.cos(a),y:t+o-l,z:e-.5*Math.cos(a)-.4*Math.sin(a)}};var Xb=new ie({color:2304043,roughness:.5,metalness:.4}),qb=new De({color:16774098}),Yb=new ue(.024,.032,.2,10),Zb=new ki(.03,12);function Dg(n){let t=new Map,e=new aa(16773590,0,48,.34,.55,1.1),i=new N;n.add(e,e.target);let r="";return{get stamp(){return r},draw(s,o,a=0,l=0){let c=s.filter(u=>u.light==="flashlight");for(let[u,d]of t)c.some(m=>m.id===u)||(n.remove(d),t.delete(u));let h=Math.max(Yt.night.value,Yt.dusk.value*.8,.08);c.sort((u,d)=>Math.hypot(u.x-o.x,u.z-o.z)-Math.hypot(d.x-o.x,d.z-o.z)),c.forEach(u=>{if(!t.has(u.id)){let x=new Rt,g=new St(Yb,Xb),p=new St(Zb,qb);g.rotation.x=Math.PI/2,p.position.z=-.101,p.rotation.y=Math.PI,x.add(g,p),x.rotation.order="YXZ",n.add(x),t.set(u.id,x)}let d=t.get(u.id),m=vh(u,1.3);d.position.set(m.x,m.y,m.z),d.rotation.set(u.look||0,Number.isFinite(u.sit)?u.sit:u.yaw,0)});let f=1;for(let u of[0,1]){let d=c[u];if(!d){Yt.beams.value[u].set(0,-999,0,0);continue}let m=t.get(d.id);i.set(0,0,-1).applyEuler(m.rotation);let x=d.id==="me"?1-a*(.45+.55*Math.max(0,Math.sin(l*23)*Math.sin(l*7.3)>.25?1:Math.sin(l*3.1))):1;u||(f=x),Yt.beams.value[u].set(m.position.x,m.position.y,m.position.z,h*x),Yt.beamsTo.value[u].copy(i),u||(e.position.copy(m.position),e.target.position.copy(m.position).addScaledVector(i,5))}e.intensity=c.length?22*h*f:0,r=(a>0&&c.length?Math.floor(l*30):"")+c.map(u=>[u.id,u.x.toFixed(2),u.z.toFixed(2),u.yaw.toFixed(3),(u.look||0).toFixed(3)].join()).join(";")}}}var yi=64,Lg=new Uint8Array(yi*yi*4);for(let n=0;n<yi;n++)for(let t=0;t<yi;t++){let e=Math.min(1,Math.hypot(t-(yi-1)/2,n-(yi-1)/2)/(yi/2)),i=(1-e)**2*.75+(1-e)**9*.25;Lg.set([255,255,255,255*i],4*(t+yi*n))}var $f=new mi(Lg,yi,yi);$f.magFilter=$e;$f.needsUpdate=!0;var Ia=new or({map:$f,color:16755021,transparent:!0,opacity:0,depthWrite:!1,blending:hr});function Pa(n){let t=Ia.clone();return t.color.set(n),t.visible=!0,t}var zg=new Set,$b=({night:n,dusk:t})=>Math.min(1,Math.max(n,(t-.35)*.9,0));function Da(n,t,e,i,r){let s=new Nn(Ia);return s.position.set(t,e,i),s.scale.setScalar(r),s.renderOrder=3,n.add(s),s}var Jb=n=>zt((n-7)/9)*(1-zt((n-45)/45)),Zf=7,Ug=0;function uo(n,t,e,i,r,s=()=>Ug,o=1){let a=Ia.clone(),l=new Nn(a),c=new N;a.visible=!0;let h=-1e9,f=!1;return l.position.set(t,e,i),l.scale.setScalar(r),l.renderOrder=4,l.layers.set(1),l.onBeforeRender=(u,d,m)=>{c.setFromMatrixPosition(l.matrixWorld);let x=m.position.distanceTo(c),g=s()*Jb(x/o);if(g<=0||m.position.y<=0){a.opacity=0;return}let p=performance.now();p-h>250&&(h=p,f=Ef(m.position,c)),a.opacity=f?.5*g:0,c.sub(m.position).multiplyScalar(Zf/x).add(m.position),l.matrixWorld.makeScale(r*Zf/x,r*Zf/x,1).setPosition(c)},n.add(l),l}var Ng=n=>zg.add(n);function Fg(n){let t=$b(n);Ug=t,Ia.opacity=.85*t,Ia.visible=t>.01;for(let e of zg)e.emissiveIntensity=.5*t}function kg(n,t){if(n.light!=="flashlight")return!1;let e=t.x-n.x,i=t.z-n.z,r=Math.hypot(e,i);return r>36?!1:r<.6?!0:(-e*Math.sin(n.yaw)-i*Math.cos(n.yaw))/r>.955&&Math.abs((n.look||0)-Math.atan2((t.y??0)+.6-(n.y??0)-1.3,r))<.42}function Jf(n,t){let e=9;for(let i of n)i.eyes==="yellow"&&(e=Math.min(e,Math.hypot(i.x-t.x,i.z-t.z)));return Math.max(0,Math.min(1,(9-e)/3))}var Og=(n,t,e)=>t.light==="torch"?3e3*e*Jf(n,t):0,Mh=5,Kb=2.5;function Bg(n){return n.cooties=Math.min(Mh,(n.cooties||0)+1),n.washed=0,n.cooties>=Mh}function Vg(n,t,e){return n.cooties?e?(n.washed=(n.washed||0)+t,n.washed<Kb?"":(n.cooties=n.washed=0,"All clean. No more cooties")):(n.washed=0,n.thirst=Math.max(0,n.thirst-.07*n.cooties*t),n.hunger=Math.max(0,n.hunger-.07*n.cooties*t),""):""}var jb=new ie({color:461066,roughness:.16,metalness:.25}),Qb=new De({color:16769597}),tS=new De({color:16722450}),eS=new De({color:329220}),Kf=new ke(1,18,14),wh={yellow:Pa(16765498),red:Pa(16726556)};wh.yellow.opacity=.2;wh.red.opacity=.26;function nS({n,size:t,eyes:e}){let i=new Rt,r=new Rt,s=[];i.add(r);let o=(h,f,u,d,m,x)=>{let g=new St(Kf,jb);return g.position.set(h,f,u),g.scale.set(d,m,x),r.add(g),g};o(0,.42,0,.42,.5,.38),o(.03,.8,.02,.27,.3,.25),o(0,.05,.05,.64,.07,.58);let a=[o(-.33,.4,-.12,.09,.17,.09),o(.34,.33,.1,.1,.2,.1)],l=e==="red",c=(h,f,u)=>{let d=new Rt,m=new St(Kf,l?tS:Qb),x=new St(Kf,eS),g=new Nn(wh[e]||wh.yellow);m.scale.set(u*(l?1.12:.86),u*(l?.66:1.22),u*.5),x.position.z=-u*.4,d.rotation.z=l?h<0?-.42:.42:0,d.r=u,g.scale.setScalar(u*5),g.renderOrder=3,d.add(m,x,g),d.position.set(h,f,-.27),r.add(d),s.push(d),d.pupil=x};return c(-.135,.8,.125),c(.135,.82,.112),n%6===2&&c(.02,.56,.075),i.scale.setScalar(t),i.tall=1,i.pose=(h,f,u)=>{let d=f*1.7+n*2.1,m=u||h.mood==="frozen",x=m?1:{hiding:.3,crouching:.55+.05*Math.sin(f*22),darting:.8,running:.85,fleeing:.75,pouncing:1.45}[h.mood]??1;if(i.tall+=(x-i.tall)*.16,!m){let g=1/Math.sqrt(i.tall);r.scale.set(g*(1+.05*Math.sin(d)),i.tall*(1+.07*Math.sin(d*1.3+1)),g*(1+.05*Math.cos(d))),r.position.y=h.mood==="pouncing"?Math.min(.7,r.position.y+.07):r.position.y*.8,r.rotation.x=h.mood==="pouncing"?-.5:h.mood==="running"||h.mood==="darting"?-.22:0,r.rotation.z=.07*Math.sin(d*.7),a.forEach((p,_)=>p.position.y=.42-.3*((f*.13+_*.5+n*.37)%1))}s.forEach((g,p)=>{let _=(f*.23+n*.31+p*.013)%1;g.scale.y=m?1.25:_<.03?.08:1;let y=g.r*(m?.4:1);g.pupil.scale.set(y*(l?.17:.4),y*(l?.62:.5),g.r*.3)})},i}function Gg(n,t,e){let i=Bn(10),r=new Map,s=0,o=[],a=null,l=()=>1,c=0;function h(m){let x=a.currentTime,g=a.createOscillator(),p=a.createGain(),_=a.createStereoPanner(),y=Math.hypot(m.x-t.x,m.z-t.z),v=70+60*Math.random(),S=.3*l()/(1+(y/4)**2);S<.002||(_.pan.value=.8*((m.x-t.x)*Math.cos(t.yaw)-(m.z-t.z)*Math.sin(t.yaw))/Math.max(1.5,y),g.frequency.setValueAtTime(v,x),g.frequency.exponentialRampToValueAtTime(v*2.6,x+.13),p.gain.setValueAtTime(0,x),p.gain.linearRampToValueAtTime(S,x+.02),p.gain.exponentialRampToValueAtTime(1e-4,x+.17),g.connect(p).connect(_).connect(a.destination),g.start(x),g.stop(x+.2))}let f=document.createElement("div");f.id="got",f.innerHTML="<i></i><i></i>",document.body.append(f);function u(){if(a?.state!=="running")return;let m=a.currentTime,x=a.createOscillator(),g=a.createGain();x.frequency.setValueAtTime(52,m),x.frequency.exponentialRampToValueAtTime(210,m+.16),x.frequency.exponentialRampToValueAtTime(45,m+.5),g.gain.setValueAtTime(0,m),g.gain.linearRampToValueAtTime(.75*l(),m+.03),g.gain.exponentialRampToValueAtTime(1e-4,m+.62),x.connect(g).connect(a.destination),x.start(m),x.stop(m+.65)}let d=null;return{listen(m,x){a=m,l=x},got(m=[]){let x=m.at(-1)?.n??0,g=d!==null&&x>d?m.at(-1):null;return d=Math.max(d??0,x),g?(u(),g.how==="pounce"&&(f.className="",f.offsetWidth,f.className=g.eyes),g.how):null},update(m,x=performance.now()){i.feed(m||[],x)},get stamp(){return s},get list(){return o},hunger:()=>Jf(o,t),draw(m,x,g=0){let p=new Set;o=i.list();for(let _ of o){p.add(_.id);let y=r.get(_.id),v=!y;v&&(y=nS(_),r.set(_.id,y),n.add(y));let S=!v&&kg({...t,look:g},y.position);(v||!S||Math.hypot(_.x-y.position.x,_.z-y.position.z)>1.5)&&y.position.set(_.x,e(_.x,_.z),_.z),y.rotation.y=_.yaw,y.pose(_,x,S)}for(let[_,y]of r)p.has(_)||(n.remove(y),r.delete(_));if(a?.state==="running"&&r.size&&x>c){c=x+1.2+4*Math.random();let _=[...r.values()];h(_[Math.floor(Math.random()*_.length)].position)}s=r.size?Math.floor(x*12):0}}}var iS=150,rS=82,Hg=(n,t,e,i,r)=>Ra(n).some(s=>{let o=_h(t.get(s.id),r);return o>0&&Math.hypot(s.x-e,s.z-i)<Math.max(3,o*.6)});function sS({ground:n,wet:t,night:e=0,fire:i,roof:r,torch:s}){let o=(l,c)=>l+(c-l)*e;if(t)return-o(.28,.5);if(i)return 2.2;let a=n>iS?o(.12,.3):n>rS?o(0,.12):0;return a>0?-a*(r?.25:1)*(s?.55:1):r?.6:.25}function Wg(n,t,e){let i=n.warmth??100;return n.hardy?(n.warmth=100,""):(n.warmth=Math.max(0,Math.min(100,i+sS(e)*t)),n.warmth<=0?"frozen":i>20&&n.warmth<=20?"You\u2019re freezing \xB7 Get to a fire":i>50&&n.warmth<=50?"You\u2019re getting cold \xB7 A fire would help":"")}function Xg({text:n,maker:t,made:e}){let s=document.createElement("canvas"),o=s.getContext?.("2d");if(!o)return null;s.width=768,s.height=448,o.fillStyle="#c9955c",o.fillRect(0,0,768,448);for(let m=6;m<448;m+=9)o.fillStyle=`rgba(70,38,18,${.05+.05*Math.abs(Math.sin(m*1.7))})`,o.fillRect(0,m,768,3);o.fillStyle="#2c170c",o.textAlign="center",o.textBaseline="middle";let a=[],l=92;for(;l>=26;l-=3){o.font=`600 ${l}px Georgia, serif`,a=[""];for(let m of n.split(" ")){let x=(a.at(-1)+" "+m).trim();o.measureText(x).width<=698||!a.at(-1)?a[a.length-1]=x:a.push(m)}if(a.length*l*1.18<338&&a.every(m=>o.measureText(m).width<=728))break}let c=388/2-(a.length-1)*l*1.18/2;a.forEach((m,x)=>o.fillText(m,768/2,c+x*l*1.18,728)),o.font="italic 27px Georgia, serif",o.globalAlpha=.75,o.fillText(`${t} \xB7 ${new Date(e).toLocaleDateString([],{year:"numeric",month:"long",day:"numeric"})}`,768/2,412,708);let h=new Fi(s);h.colorSpace=ln,h.anisotropy=8;let f=new ie({map:h,roughness:.9}),u=new Tn(1.5,.875),d=new Rt;for(let m of[0,1]){let x=new St(u,f);x.position.set(0,1.42,m?-.056:.056),x.rotation.y=m*Math.PI,d.add(x)}return d.dispose=()=>{h.dispose(),f.dispose(),u.dispose()},d}var jf=new Je,oS=Ji(49,22),qg=new Uint8Array(16384*4);for(let n=0;n<128;n++)for(let t=0;t<128;t++){let e=213+14*Math.sin(n*2.4+1.3*Math.sin(t*Math.PI/64+n*.09))+oS()*27;qg.set([e,e,e,255],4*(t+128*n))}var za=new mi(qg,128,128);za.magFilter=$e;za.minFilter=ua;za.generateMipmaps=!0;za.needsUpdate=!0;var aS=new ie({map:za,roughness:.86}),Yg=n=>new De({color:n?8519641:16744549,transparent:!0,opacity:.52,depthWrite:!1}),Zg=Yg(!0),$g=Yg(!1),Hn=6632735,sn=10048557,ri=3421233,cs=12879691,La=new ae,cS=new ie({color:12180696,transparent:!0,opacity:.09,roughness:.12,metalness:.15,side:Re,depthWrite:!1}),Qf=(n,t)=>(n.position.set(t.x,t.y,t.z),n.rotation.y=-t.side*Math.PI/2,n);function lS(n,t,e){let i=new St(jf,t?e?Zg:$g:cS),r=Qf(new Rt,n);return i.position.set(0,1.59,-1.5),i.scale.set(1.98,1.27,.018),t&&i.layers.set(1),r.add(i),r.dispose=()=>{},r}function td(n,t=!1,e=!0){if(n.kind==="glass")return lS(n,t,e);let i=[],r=Ji(n.x+11,n.z+13);function s(l,c,h,f,u,d,m=sn,x=0){i.push({x:l,y:c,z:h,w:f,h:u,d,color:m,angle:x})}let o=()=>new bt([11760451,13142357,11363129,13538141,12351561][Math.floor(r()*5)]);if(n.kind==="deck"){for(let l=0;l<14;l++)s(0,-.055,(l-6.5)*3/14,2.994,.11,.204,o());for(let l of[-1,1]){s(0,-.23,l*1.39,2.99,.24,.19,Hn),s(l*1.39,-.23,0,.19,.24,2.59,Hn);for(let c of[-1,1]){let h=l*1.21,f=c*1.21,u=-n.side*Math.PI/2,d=Math.cos(u),m=Math.sin(u),x=Math.max(.37,n.y-Q(n.x+h*d+f*m,n.z+f*d-h*m)+.4);s(h,-.1-x/2,f,.235,x,.235,sn),s(h,-.39,f,.258,.088,.258,ri),s(h,-.004,f,.075,.014,.075,ri),x>1&&s(l*.94,-.55,c*1.22,.93,.105,.12,Hn,-l*.8)}}}else if(n.kind==="fire"){for(let l=0;l<11;l++){let c=l/11*Math.PI*2,h=.17+.07*r();s(.62*Math.sin(c),.05,.62*Math.cos(c),h*1.15,h,h,[7828332,9078139,6644575][l%3],c*2.3)}s(0,.03,0,.95,.03,.95,2761503);for(let l of[-1,1])s(.13*l,.24,.02*l,.085,.56,.085,Hn,.62*l),s(0,.1,.16*l,.7,.095,.095,l>0?Hn:sn,.06*l);s(.02,.2,0,.1,.09,.66,4860443)}else if(n.kind==="sign")s(0,.82,0,.13,2.2,.075,Hn),s(0,1.42,0,1.62,.98,.1,sn),s(0,1.95,0,1.78,.075,.2,cs),s(0,.06,0,.2,.16,.16,ri);else if(n.kind==="roof"){for(let l of[-1,1]){for(let c of[-1,1])s(1.395*l,1.42,1.395*c,.155,2.84,.155,Hn),s(1.16*l,2.47,1.39*c,.79,.105,.118,sn,.81*l),s(.715*l,3.21,1.39*c,1.7,.15,.14,cs,-.5*l);s(0,2.75,l*1.39,2.95,.18,.17,Hn),s(0,3.18,l*1.39,.12,.8,.12,sn),s(l*1.39,2.8,0,.17,.2,2.96,Hn),s(.75*l,3.24,0,1.71,.135,2.99,3624784,-.5*l);for(let c=-4;c<=4;c++)s(.75*l,3.315,c*.36,1.715,.044,.04,2374720,-.5*l);s(1.49*l,2.83,0,.115,.18,3,cs)}s(0,3.698,0,.18,.12,3,ri)}else if(n.kind==="gable"){for(let l=0;l<12;l++){let c=(l-5.5)*.2367,h=3.163-(Math.abs(c)-.75)*.5463+.07;s(c,(2.76+h)/2,-1.5,.232,h-2.76,.07,o())}s(0,2.86,-1.5,2.84,.1,.12,sn),s(0,3.2,-1.5,.12,.62,.12,sn);for(let l of[-1,1])s(.752*l,3.232,-1.55,1.73,.2,.07,cs,-.5*l);s(0,3.6,-1.56,.2,.24,.08,Hn)}else if(n.kind==="door"){for(let l=0;l<5;l++)s(.142+l*.274,1.115,0,.268,2.19,.058,o());for(let l of[-1,1])s(.69,.3,l*.045,1.3,.15,.035,sn),s(.69,1.93,l*.045,1.3,.15,.035,sn),s(.69,1.115,l*.043,1.86,.13,.03,sn,.88),s(.27,.3,l*.067,.56,.05,.014,ri),s(.27,1.93,l*.067,.56,.05,.014,ri),s(1.26,1.06,l*.062,.07,.24,.03,ri),s(1.26,1.06,l*.1,.04,.15,.05,cs)}else{let c=n.kind==="rail",h=n.kind==="doorway",f=n.kind==="window",u=c?1:2.82;for(let d of[-1,1])s(d*1.416,u*.5,-1.5,.17,u,.17,Hn),s(d*1.416,.145,-1.5,.185,.23,.185,ri);if(s(0,u-.065,-1.5,3,.13,.205,cs),c){s(0,.21,-1.5,2.83,.115,.105,sn);for(let d of[-1,1])s(0,.57,-1.5+d*.035,2.76,.081,.065,sn,.245*d);s(1.416,1.06,-1.5,.29,.12,.29,ri),s(1.416,1.255,-1.5,.205,.28,.205,16760662),s(1.416,1.43,-1.5,.285,.07,.285,ri);for(let d of[-1,1])for(let m of[-1,1])s(1.416+d*.1,1.255,-1.5+m*.1,.022,.28,.022,ri)}else{for(let d=0;d<12;d++){let m=.1125+d*.225;if(h&&d<10||f&&d>=4&&d<10){let x=h?.7:.99;for(let g of[-1,1])s(g*(1.335+x)/2,m,-1.5,1.335-x,.217,.1,o())}else s(0,m,-1.5,2.67,.217,.1,o())}if(f||h){let d=h?0:.9,m=h?.7:.99;for(let x of[-1,1])s(x*(m+.035),(2.25+d)/2,-1.5,.1,2.25-d,.185,Hn);s(0,2.29,-1.5,2*m+.25,.14,.2,sn),f&&(s(0,.9,-1.5,2.31,.12,.3,cs),s(0,1.55,-1.5,.058,1.32,.07,sn),s(0,1.92,-1.5,2,.052,.068,sn))}}}let a=new Fn(jf,t?e?Zg:$g:aS,i.length);if(i.forEach(({x:l,y:c,z:h,w:f,h:u,d,color:m,angle:x},g)=>{La.position.set(l,c,h),La.rotation.set(0,0,x),La.scale.set(f,u,d),La.updateMatrix(),a.setMatrixAt(g,La.matrix),t||a.setColorAt(g,new bt(m))}),!t&&n.kind==="rail"){let l=new St(jf,uS);l.position.set(1.416,1.255,-1.5),l.scale.set(.207,.274,.207),a.add(l),Da(a,1.416,1.255,-1.5,2.6),uo(a,1.416,1.6,-1.5,3.5)}if(!t&&n.kind==="sign"){let l=Xg(n);l&&(a.add(l),a.addEventListener("dispose",l.dispose))}return t&&a.layers.set(1),n.kind==="door"?hS(a,n):Qf(a,n)}function hS(n,t){let e=Qf(new Rt,t),i=s=>-(s||0)*1.75,r=i(t.open);return n.position.set(-.69,0,-1.5),n.rotation.y=r,e.add(n),e.hang=s=>{let o=r!==i(s);return r=i(s),o},e.turn=s=>{let o=r-n.rotation.y;n.rotation.y=Math.abs(o)<.004?r:n.rotation.y+o*(1-Math.exp(-s*7))},e.dispose=()=>n.dispose(),e}var uS=new De({color:16766846});var Jg="welcome",fS=Date.parse("2026-12-22T21:50:00-07:00"),dS=[{kind:"deck",x:0,z:-9,side:0},{kind:"rail",x:0,z:-9,side:0},{kind:"roof",x:0,z:-9,side:0},{kind:"fire",x:-3,z:-9,side:0},{kind:"sign",x:0,z:-6,side:0,maker:"Wren",made:fS,text:"You are welcomed and loved. Pitch your tent wherever the ground is kind; that is where you will wake. Crown Peak is north, across the water. Some peaks you save for company."}],pS=dS.reduce((n,t)=>{let{piece:e,error:i}=Ca(n,t,{x:t.x,z:t.z+3,yaw:0});if(i)throw Error("Welcome camp: "+i);return[...n,{...t,...e,owner:Jg,id:"welcome-"+t.kind}]},[]);function Kg(n){let t=(a,l,c)=>n.some(h=>(!a||h.kind===a)&&h.x===l&&h.z===c),e=!t(null,0,-9),i=!t("sign",0,-6),r=!n.some(a=>Math.hypot(a.x+3,a.z+9)<(a.kind==="fire"?12:1)),s=pS.filter(a=>a.kind==="sign"?i:a.kind==="fire"?r:e),o=ii(n,0,-6);return[...s.map(a=>a.kind==="sign"&&o?{...a,y:o.y}:a),...n]}var ed=n=>n.filter(t=>t.owner!==Jg);var Ye=n=>document.getElementById(n),bh="1234567890-",mS=["M2 15 13 9 30 15 19 22Z M2 15v4l17 7 11-7v-4M7 12l17 7M13 10l16 6","M4 5h24v22H4Z M4 11h24M4 16h24M4 21h24M8 5v22M24 5v22","M4 5h24v22H4Z M8 10h16v11H8Z M16 10v11M8 15h16","M4 27V5h24v22h-7V11H11v16Z M4 9h24","M3 27V11m25 16V11M2 12h28M3 24h25M4 13l23 10M4 23l23-10M23 11V5h5v6M22 5h7","M2 15 16 4 30 15M6 12v15M26 12v15M5 14h22M16 4v10M6 21l7-7M26 21l-7-7","M4 5h24v12H4Z M16 17v11 M8 9h16 M8 13h10","M16 4c1 6 7 8 7 14a7 7 0 0 1-14 0c0-4 3-5 4-9 2 2 2 4 2 6 2-2 2-7 1-11Z M5 28h22 M8 25l16 3 M24 25 8 28","M8 28V4h16v24M4 28h24M13 4v24M18.5 4v24M8 9h16M8 23h16M21 17v-2","M4 5h24v22H4Z M16 5v22M4 16h24M7 13l5-5M19 24l6-6","M3 23 16 8 29 23Z M9 16v7M13 12v11M19 12v11M23 16v7M3 27h26"];function jg(n,t,e,i,r,s=()=>{},o=()=>0){let a="farwater.structures.1",l="farwater.builder.1:"+e,c=localStorage.getItem(l);c||(c=crypto.getRandomValues(new Uint32Array(4)).join("-"),localStorage.setItem(l,c));let h=[],f=[],u=null,d="loading",m=!1,x=!1,g=0,p=0,_=!1,y=!1,v,S="",M=0,A=new Map,C=()=>Kg(JSON.parse(localStorage.getItem(a)||"[]"));function b(P){if(P){u=P.revision,h=P.pieces,f=qf(h);for(let[X,$]of A)h.some(et=>et.id===X)||(n.remove($),$.dispose(),A.delete(X));for(let X of h)if(A.has(X.id))A.get(X.id).hang?.(X.open)&&s(X);else{let $=td(X);n.add($),A.set(X.id,$)}M++,S=""}}function w(){b({pieces:Eg(C(),c)})}window.addEventListener("storage",P=>{d==="local"&&P.key===a&&w()});function R(){let P=vr[g]==="sign"?{text:Ye("words").value}:{};return{...vg(t,_),kind:vr[g],side:p,...P}}function L(){v&&(n.remove(v),v.dispose(),v=null),S="",M++}function F(){if(!x)return;let P=y&&Xf(h,t,o()),{piece:X,error:$}=y?{piece:P,error:"x"}:Ca(h,R(),t,i()),et=[X?.x,X?.z,p,g,$,_,m,d,y&&(P?.id??"none")].join(":");if(S!==et){L(),S=et,X&&!/already here|Edge occupied/.test($||"")&&(v=td(X,!0,!$),n.add(v)),Ye("buildHint").textContent=m?"Saving\u2026":y?P?"F takes down this "+gh[vr.indexOf(P.kind)].toLowerCase():"Look at something you built":$||"Ready to place",Ye("buildHint").classList.toggle("blocked",!!$),Ye("buildInfo").textContent=(_?"At feet":"Ahead")+"   /   "+yg[p]+"   /   "+h.length+" of "+Gf,Ye("words").hidden=y||vr[g]!=="sign",Ye("takeDown").setAttribute("aria-pressed",y);for(let[pt,Pt]of Array.from(Ye("cuts").children).entries())Pt.setAttribute("aria-pressed",!y&&pt===g)}}function W(P=!x){x=P,Ye("ui").hidden=!1,Ye("ui").classList.toggle("building",x),Ye("workshop").hidden=!x,y=!1,x?F():L()}async function D(P=!1){if(!x||m)return;if(d==="loading")return r("Connecting to the world\u2026",2);let X=P?{undo:!0,undoId:h.findLast($=>$.mine)?.id}:y?{remove:Xf(h,t,o())?.id}:R();if(!(y&&!P&&!X.remove)){m=!0;try{let $;if(d==="host"){let et=await fetch("/trail/build",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({...t,builder:c,command:X})});if(!et.ok)throw Error();$=await et.json(),b($.site)}else{let et=()=>{let pt=Ag(C(),X,t,i(),c);return pt.list&&localStorage.setItem(a,JSON.stringify(ed(pt.list))),w(),pt};$=navigator.locks?await navigator.locks.request(a,et):et()}r($.error||$.result,1.6),!P&&!y&&!$.error&&(Ye("words").value="")}catch{r(d==="host"?"Check the room connection before retrying":"Unable to save \xB7 Check browser storage")}finally{m=!1,F()}}}async function O({id:P}){try{let X;if(d==="host"){let $=await fetch("/trail/door",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({...t,builder:c,door:P})});if(!$.ok)throw Error();let et=await $.json();b(et.site),X=et.result}else{let $=()=>{let et=Tg(C(),t,i(),P);return et.list&&localStorage.setItem(a,JSON.stringify(ed(et.list))),w(),et.error??et.result};X=navigator.locks?await navigator.locks.request(a,$):$()}r(X,1.2)}catch{r("Check the room connection and try again",2)}}function G(P){if(P==="b")return W(),!0;if(!x)return!1;if(P==="escape")return W(!1),!1;if(P==="x")y=!y;else if(P==="r")p=(p+1)%4;else if(P==="q")_=!_;else if(P==="f")!y&&vr[g]==="sign"&&!Ye("words").value?.trim()?Ye("words").focus?.():D();else if(P==="z")D(!0);else if(bh.includes(P))g=bh.indexOf(P),y=!1;else return!1;return F(),!0}Ye("buildButton").onclick=()=>W(),Ye("words").onkeydown=P=>{P.stopPropagation(),!(P.key!=="Enter"&&P.key!=="Escape")&&(P.preventDefault(),Ye("words").blur(),P.key==="Enter"&&D())},gh.forEach((P,X)=>{let $=document.createElement("button");$.innerHTML="<b>"+bh[X]+'</b><svg viewBox="0 0 32 32"><path d="'+mS[X]+'"/></svg>'+P,$.onclick=()=>G(bh[X]),Ye("cuts").append($)});for(let P of Ye("workshop").querySelectorAll("[data-key]"))P.onclick=()=>G(P.dataset.key);return{draw:F,useDoor:O,door:()=>Wf(h,t,!0),turn:P=>{for(let X of A.values())X.turn?.(P)},keyDown:G,close:()=>W(!1),builder:c,start(P){d=P?"host":"local",P||w()},update(P){m||b(P)},get revision(){return u},get stamp(){return M},get walls(){return f},get pieces(){return h},floor:(P,X)=>Mg(h,P,X),onDeck:(P,X)=>ii(h,P,X),fits:P=>!h.some(X=>X.kind==="deck"&&Aa(X,P))}}var wr=9398855,nd=13481361,Sh=3877408,Th=15327179,Ua=13218959,gS=new ie({vertexColors:!0,roughness:.92});function id(n,t){let e=new bt(t),i=n.attributes.position.count,r=new Float32Array(i*3);for(let s=0;s<i;s++)e.toArray(r,s*3);return n.setAttribute("color",new me(r,3)),n}var In=(n,t,e,i,r,s,o)=>id(new ke(1,14,10),n).scale(r,s,o).translate(t,e,i),Qg=(n,t,e,i,r,s)=>id(new ke(1,10,8),n).scale(e,i,r).rotateZ(-t*.95).translate(t*.155,.6,s);function Gi(n,t,e,i,r=i){let s=new N(...t),o=new N(...e),a=o.clone().sub(s),l=id(new ue(r,i,a.length(),7),n);return l.applyQuaternion(new Sn().setFromUnitVectors(new N(0,1,0),a.normalize())),l.translate(...s.add(o).multiplyScalar(.5).toArray())}function Ah(n,t){let e=new St(On(t),gS);e.layers.set(1),n.add(e)}function tx({kind:n,mark:t}){let e=new Rt,i=new Rt;e.add(i);let r=[In(wr,0,.88,.02,.2,.225,.5),In(wr,0,.92,-.32,.175,.23,.24),In(wr,0,.91,.36,.195,.23,.23),In(nd,0,.77,.02,.15,.13,.4),In(Th,0,.93,.51,.115,.15,.09)];if(t&&r.push(In(Th,.158,.99,-.3,.03,.055,.045)),n==="fawn")for(let d=0;d<14;d++)r.push(In(Th,(d%2?1:-1)*.183,.92+.05*Math.sin(d*2.1),-.28+.045*d,.022,.022,.024));Ah(i,r);let s=new Rt;s.position.set(0,1.02,.55),i.add(s),Ah(s,[Gi(Th,[0,0,0],[0,-.13,.03],.022),In(Sh,0,-.17,.035,.024,.045,.024)]);let o=new Rt;o.position.set(0,1,-.42),i.add(o);let a=[Gi(wr,[0,-.08,.06],[0,.42,-.2],.125,.075),In(wr,0,.48,-.26,.082,.092,.125),In(nd,0,.44,-.39,.052,.054,.1),In(Sh,0,.45,-.482,.033,.028,.022)];for(let d of[-1,1])a.push(In(Sh,d*.073,.5,-.31,.014,.018,.02),Qg(wr,d,.046,.125,.02,-.19),Qg(nd,d,.03,.095,.014,-.203)),n==="buck"&&a.push(Gi(Ua,[d*.045,.55,-.22],[d*.2,.78,-.17],.017,.014),Gi(Ua,[d*.2,.78,-.17],[d*.18,.99,-.26],.014,.006),Gi(Ua,[d*.2,.78,-.17],[d*.33,.95,-.1],.014,.01),Gi(Ua,[d*.33,.95,-.1],[d*.32,1.08,-.2],.01,.005),Gi(Ua,[d*.33,.95,-.1],[d*.42,1.06,-.02],.01,.005));Ah(o,a);let l=new ae;l.name="nose",l.position.set(0,.45,-.482),o.add(l);let c=[];for(let[d,m]of[[-.1,-.34],[.1,-.34],[-.11,.38],[.11,.38]]){let x=new Rt,g=m>0?1:0;x.position.set(d,.82,m),i.add(x),Ah(x,[Gi(wr,[0,.06,0],[0,-.38,g*.07],g?.085:.062,.032),Gi(wr,[0,-.38,g*.07],[0,-.76,g*.02],.03,.02),In(Sh,0,-.785,g*.02-.012,.029,.035,.042)]),c.push(x)}e.scale.setScalar(n==="fawn"?.58:n==="buck"?1.12:1);let h=0,f=0,u=null;return e.pose=(d,m,x)=>{let g=d.pace||0,p=d.mood==="leaving"&&g>3;f+=m*(p?9:g*5.2),u=u===null?d.lying?1:0:u+((d.lying?1:0)-u)*(1-Math.exp(-m*1.6));let _=!d.lying&&(d.mood==="drinking"||d.mood==="grazing"&&g<.1),y=_&&Math.sin(x*.37+d.id*2.3)>.86,v=_&&!y?-2.05+.05*Math.sin(x*5+d.id):p?-.12:d.mood==="watching"||d.mood==="alert"?.12:-.35;h+=(v-h)*(1-Math.exp(-m*3.2)),o.rotation.x=h;let S=Math.max(0,Math.min(1,(-h-.5)/1.5)),M=d.mood==="drinking"?.33:.27;if(o.position.set(0,1-M*S,-.42-.07*S),d.lying&&d.mood==="grazing"&&(o.rotation.x+=.02*Math.sin(x*7+d.id)*(Math.sin(x*.5+d.id)>-.7?1:0)),s.rotation.x=p?-1.5:.18*Math.max(0,Math.sin(x*2.7+d.id*4))**12,p){let A=Math.abs(Math.sin(f/2));u=0,c.forEach(C=>C.scale.y=1),i.position.y=.52*A,i.rotation.x=.13*Math.cos(f),c.forEach((C,b)=>C.rotation.x=(b<2?1:-1)*.32*A)}else{i.position.y=0,i.rotation.x=0;let A=Math.min(1,g)*.34;if(c.forEach((C,b)=>C.rotation.x=A*Math.sin(f+[0,Math.PI,Math.PI*1.5,Math.PI/2][b])),u>.001){let C=Math.min(1,u*1.5),b=Math.max(0,u*1.5-.5);i.position.y=-.31*(C+b),i.rotation.x=-.35*(C-b),c.forEach((w,R)=>{let L=R<2?C:b;w.rotation.x+=(R<2?-1.35:1.35)*L,w.scale.y=1-.55*L})}else c.forEach(C=>C.scale.y=1)}},e}function ex(n,t,e,i,r){let s="farwater.wildlife.1:"+e,o=new Map,a=null,l=[],c=0,h=0,f=Bn();function u(g,p=performance.now()){g&&f.feed(g,p)}function d(g){if(g)return;let p=[];try{p=JSON.parse(localStorage.getItem(s))||[]}catch{}a=Tm({known:p,hour:r()})}async function m(g){if(a)return Em(a,"you"),localStorage.removeItem(s),!0;try{return(await fetch("/trail/forget",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({builder:g})})).ok}catch{return!1}}function x(g,p){if(a&&(a.walls=i(),Am(a,[{key:"you",x:t.x,z:t.z,under:t.under,seated:Number.isFinite(t.sit)}],g,r()),f.feed(Rm(a),performance.now()-a.left*1e3),p-c>5)){c=p;try{localStorage.setItem(s,JSON.stringify(Cm(a)))}catch{}}let _=!1;l=f.list();for(let y of l){let v=o.get(y.id);v||(v=tx(y),v.position.set(y.x,y.y,y.z),v.rotation.y=y.yaw,o.set(y.id,v),n.add(v)),v.position.x=y.x,v.position.z=y.z,v.position.y=Q(v.position.x,v.position.z);let S=Math.atan2(Math.sin(y.yaw-v.rotation.y),Math.cos(y.yaw-v.rotation.y));v.rotation.y+=zt(S,-1,1)*(1-Math.exp(-g*5));let M=Math.hypot(v.position.x-t.x,v.position.z-t.z);v.visible=M<280,_||=M<120,v.visible&&v.pose(y,g,p)}h=_?Math.floor(p*4):0}return{update:u,start:d,draw:x,forget:m,get stamp(){return h}}}var Eh={berries:{feeds:9,name:"huckleberries"},mushroom:{feeds:8,name:"golden mushroom"},root:{feeds:12,name:"biscuitroot"}},rd=2400*1e3,sd=1.9,po=56,xS=(()=>{let n=[];for(let t=-20;t<300;t++){let e=li(t)-li(t-1),i=li(t+1)-li(t);e*i<0&&n.push({z:t,side:e>0?-1:1})}return n})(),yS=(n,t)=>{let e=Q(n,t);return e>.75&&e<80&&!Vn(n,t,.55)&&Zi.every(i=>Math.hypot(i[1]-n,i[2]-t)>4)&&$i(n,t).every(i=>Math.hypot(i.x-n,i.z-t)>2.5)};function Na(n,t,e,i,r,s){let o=[];for(let a=0;o.length<r&&a<r*5;a++){let l=fe(n*31+a,71)*Math.PI*2,c=Math.sqrt(fe(n*17+a,137))*s,h=e+Math.sin(l)*c,f=i+Math.cos(l)*c;!yS(h,f)||o.some(u=>Math.hypot(u.x-h,u.z-f)<.9)||o.push({id:`${t}:${n}:${a}`,kind:t,x:h,z:f,y:Q(h,f),turn:l,size:.8+.45*fe(a,n)})}return o}var _S=xS.map(({z:n,side:t},e)=>{let i=li(n);for(;Math.abs(i-li(n))<40&&Q(i,n)<1.3;)i+=t*.5;return Na(9e5+e,"berries",i+t*2.5,n,9,4.5)}),fo=new Map;function vS(n,t){let e=n+","+t;if(fo.has(e))return fo.get(e);let i=(n&1023)<<10|t&1023,r=(n+.2+.6*fe(n,t+4001))*po,s=(t+.2+.6*fe(n+4001,t))*po,o=fe(n+77,t+991),a=Mn(r,s),l=Q(r,s),c=[];return l>.75&&l<80&&(a>.62&&o<.62?c=Na(i,"mushroom",r,s,6,3.4):l<7&&o<.6?c=Na(i,"root",r,s,5,5):a>.42&&a<=.62&&o<.5?c=Na(i,"berries",r,s,7,4):a<=.42&&o<.3&&(c=Na(i,o<.15?"root":"berries",r,s,5,4.5))),fo.size>400&&fo.delete(fo.keys().next().value),fo.set(e,c),c}function od(n,t,e){let i=[],r=s=>{for(let o of s){let a=Math.hypot(o.x-n,o.z-t);a<=e&&i.push({...o,d:a})}};for(let s of _S)r(s);for(let s=Math.floor((n-e-6)/po);s<=Math.floor((n+e+6)/po);s++)for(let o=Math.floor((t-e-6)/po);o<=Math.floor((t+e+6)/po);o++)r(vS(s,o));return i.sort((s,o)=>s.d-o.d)}function Ch(n,t){for(let[e,i]of n)t-i>=rd&&n.delete(e);return n}var ad=(n,t,e,i,r)=>(Ch(n,r),od(t,e,i).filter(s=>!n.has(s.id)));function nx(n,t,e,i,r){let s=ad(n,t,e,sd,i).find(o=>!r||o.id===r);return s?(n.set(s.id,i),s):null}var MS=new ie({vertexColors:!0,roughness:.9,side:Re});function ox(n,t){let e=new bt(t),i=new Float32Array(n.attributes.position.count*3);for(let r=0;r<i.length;r+=3)e.toArray(i,r);return n.setAttribute("color",new me(i,3)),n}var Rh=(n,t,e,i,r,s=r,o=r)=>ox(new na(1,r>.03?1:0),n).scale(r,s,o).translate(t,e,i),Ih=(n,t,e,i,r,s=0)=>ox(new ue(r*.7,r,i,6),n).toNonIndexed().rotateZ(s).translate(t,i/2,e),mo=n=>[Math.sin(n*2.4),Math.cos(n*2.4)];function ax(n,t,e,i,r,s){let o=[],a=[],l=[],c=new bt(r),h=new bt(s),f=new bt,u=new N,d=new N,m=new N,x=new N;for(let p=0;p<n;p++){let _=(p+.5)/n,[y,v]=mo(p),S=Math.sqrt(1-(1-_)**2)*t*(.72+.4*Math.abs(Math.sin(p*7.3))),M=e*(1-_*.86)*(.8+.3*Math.abs(Math.sin(p*3.7)));x.set(y*S,M,v*S),d.set(y+.5*Math.sin(p*5.1),.35+.6*Math.sin(p*1.9),v+.5*Math.cos(p*4.3)).normalize(),m.set(-d.z,.25*Math.sin(p),d.x).normalize(),u.crossVectors(m,d).normalize();let A=i*(.8+.45*Math.abs(Math.sin(p*2.9))),C=A*.36,b=x.clone().addScaledVector(d,A),w=x.clone().addScaledVector(d,A*.45).addScaledVector(m,C).addScaledVector(u,C*.35),R=x.clone().addScaledVector(d,A*.45).addScaledVector(m,-C).addScaledVector(u,C*.35);f.copy(c).lerp(h,Math.min(1,M/e*.75+.35*Math.abs(Math.sin(p*11.7))));let L=new N(y*.55,1,v*.55).normalize();for(let F of[x,R,b,x,b,w])o.push(F.x,F.y,F.z),a.push(L.x,L.y,L.z),l.push(f.r,f.g,f.b)}let g=new ce;return g.setAttribute("position",new Vt(o,3)),g.setAttribute("normal",new Vt(a,3)),g.setAttribute("uv",new Vt(new Float32Array(o.length/3*2),2)),g.setAttribute("color",new Vt(l,3)),g}function ix(n){let t=[ax(150,.42,.46,.115,3099170,8822858)];for(let e=0;e<7;e++){let[i,r]=mo(e);t.push(Ih(5979946,i*.1,r*.1,.34,.011,-i*.5))}if(n)for(let e=0;e<26;e++){let[i,r]=mo(e*1.7+.3),s=(e+.5)/26,o=.14+.31*Math.sqrt(s);t.push(Rh([3811939,4930173,2892624,8007509][e%4],i*o,.43-.27*s,r*o,.021))}return On(t)}function rx(n){let t=[];for(let[e,i,r]of[[0,0,.17],[.13,.06,.12],[-.07,.12,.09]])t.push(Ih(15326400,e,i,n?r:.03,.026)),n&&t.push(Rh(14260789,e,r,i,.075,.042),Rh(15779960,e,r-.012,i,.06,.03));return On(t)}function sx(n){let t=[];for(let e=0;e<6;e++){let[i,r]=mo(e);n&&t.push(Ih(7177552,i*.05,r*.05,.16,.009,-i*.6))}if(t.push(ax(n?46:14,.24,n?.2:.07,.12,5074485,10139752)),n)for(let e=0;e<4;e++){let[i,r]=mo(e);t.push(Ih(8362583,i*.06,r*.06,.34+.05*e,.012));for(let s=0;s<5;s++){let[o,a]=mo(s);t.push(Rh(15851658,i*.06+o*.05,.35+.05*e,r*.06+a*.05,.026,.016))}}return On(t)}var wS={berries:[ix(!1),ix(!0)],mushroom:[rx(!1),rx(!0)],root:[sx(!1),sx(!0)]},Fa=new ae;function cx(n,t=85){let e=new Map,i="",r=0;for(let[s,o]of Object.entries(wS))o.forEach((a,l)=>{let c=new Fn(a,MS,160);c.count=0,c.frustumCulled=!1,c.layers.set(1),n.add(c),e.set(s+l,c)});return{draw(s,o,a,l){Ch(a,l);let c=[Math.round(s/9),Math.round(o/9),a.size,[...a.keys()].at(-1)].join();if(c!==i){i=c,r++;for(let h of e.values())h.count=0;for(let h of od(s,o,t)){let f=e.get(h.kind+(a.has(h.id)?0:1));f.count>=160||(Fa.position.set(h.x,h.y-.02,h.z),Fa.rotation.set(0,h.turn,0),Fa.scale.setScalar(h.size*(h.kind==="berries"?1.25:1.1)),Fa.updateMatrix(),f.setMatrixAt(f.count++,Fa.matrix))}for(let h of e.values())h.instanceMatrix.needsUpdate=!0}},get stamp(){return r}}}function lx(n){let t="farwater.picked.1:"+n,e=new Map,i=!1;return{picked:e,start(r){if(i=!r,!!i)try{for(let[s,o]of JSON.parse(localStorage.getItem(t))||[])Date.now()-o<rd&&e.set(s,o)}catch{}},save(){if(i)try{localStorage.setItem(t,JSON.stringify([...Ch(e,Date.now())]))}catch{}},update(r){if(!(!r||i)){for(let s of e.keys())r.includes(s)||e.delete(s);for(let s of r)e.has(s)||e.set(s,Date.now())}},get solo(){return i}}}var hx=new Tn(1.6,1.7).translate(0,.85,0),bS=`
 vec3 c=(modelMatrix*vec4(0.,0.,0.,1.)).xyz;
 vec3 look=normalize(vec3(cameraPosition.x-c.x,0.,cameraPosition.z-c.z));
 vec3 side=vec3(look.z,0.,-look.x);`;function SS(n,t,e=1){return new Fe({uniforms:{...Yt,heat:n,seed:{value:t},size:{value:e}},transparent:!0,depthWrite:!1,blending:hr,vertexShader:`uniform float heat,size;varying vec2 v;void main(){v=uv;${bS}
 vec3 p=c+size*(side*position.x*(.55+.45*heat)+vec3(0.,position.y*(.3+.7*heat),0.)+look*.08);
 gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,fragmentShader:os+`uniform float heat,seed;varying vec2 v;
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
 }`})}function TS(n,t=1){let e=t<1?9:34,i=new ce,r=new Float32Array(e*3);for(let a=0;a<r.length;a++)r[a]=Math.sin(a*127.1)*43758.5453%1;i.setAttribute("position",new me(r,3));let s=new Fe({uniforms:{time:Yt.time,heat:n,size:{value:t}},transparent:!0,depthWrite:!1,blending:hr,vertexShader:`uniform float time,heat,size;varying float k;void main(){
 vec3 s=abs(position);float life=fract(time*(.16+.2*s.x)+s.y*7.);
 vec3 p=(modelMatrix*vec4(0.,0.,0.,1.)).xyz;
 p.y+=size*(.35+life*(1.3+2.2*s.z)*(.4+.6*heat));
 float a=s.x*40.+life*(2.+3.*s.z);
 p.x+=size*sin(a)*(.1+.34*life);p.z+=size*cos(a*1.3)*(.1+.34*life);
 k=(1.-life)*smoothstep(0.,.08,life)*step(.4,heat+s.z*.5)*step(.13,heat);
 vec4 q=viewMatrix*vec4(p,1.);gl_Position=projectionMatrix*q;gl_PointSize=clamp(17./-q.z,1.2,5.);}`,fragmentShader:"varying float k;void main(){float r=length(gl_PointCoord-.5);if(r>.5||k<.02)discard;gl_FragColor=vec4(vec3(1.,.56,.17)*k*1.5,1.);}"}),o=new Ko(i,s);return o.frustumCulled=!1,o}function ux(n){let t=new Map,e=[0,1].map(()=>{let l=new Gr(16747325,0,20,1.6);return n.add(l),l}),i=null,r=()=>1;function s(l,c=1){let h={value:0},f=new Rt;f.position.set(l.x,l.y+.1,l.z);for(let m=0;m<2;m++){let x=new St(hx,SS(h,.37+m*.41,c));x.frustumCulled=!1,x.renderOrder=3,x.scale.setScalar(1),f.add(x)}f.add(TS(h,c));let u=Pa(16747066),d=new Nn(u);return d.position.y=.6,d.scale.setScalar(6.5),d.renderOrder=3,f.add(d),uo(f,0,1.4,0,10,()=>h.value*Math.max(Yt.night.value,Yt.dusk.value*.8),2.6),n.add(f),{group:f,heat:h,mat:u,a:l}}function o(l){let c=s({id:l,x:0,y:0,z:0},.27),h=new St(new ue(.02,.026,.62,7),new ie({color:5977633,roughness:.9}));return c.group.scale.setScalar(.34),h.scale.setScalar(1/.34),h.position.y=-.8,c.group.add(h),Object.assign(c,{torch:!0})}function a(l){let c=t.get(l);n.remove(c.group),c.group.traverse(h=>{h.geometry!==hx&&h.geometry?.dispose?.(),h.material?.dispose?.()}),t.delete(l)}return{listen(l,c=()=>1){i??=Kd(l),r=c},draw(l,c,h,f,u,d=[]){let m=new Set;for(let _ of Ra(l)){let y=Mr(c.get(_.id),f);if(y<=0)continue;m.add(_.id),t.has(_.id)||t.set(_.id,s(_));let v=t.get(_.id);v.heat.value+=(y-v.heat.value)*.04,v.far=Math.hypot(_.x-h.x,_.z-h.z),v.reach=_h(c.get(_.id),f),v.flicker=v.heat.value*(.86+.09*Math.sin(u*9.1+_.x)+.07*Math.sin(u*15.7+_.z)+.05*Math.sin(u*27.3));let S=Math.max(Yt.night.value,Yt.dusk.value*.8,.16);v.mat.opacity=.42*v.flicker*S}for(let _ of d){if(_.light!=="torch")continue;let y="torch:"+_.id,v=vh(_,1.5);m.add(y),t.has(y)||t.set(y,o(y));let S=t.get(y),M=_.lightUntil?Yf(_.lightUntil,f):1;S.heat.value=M,Object.assign(S.a,{x:v.x,y:v.y-.45,z:v.z}),S.group.position.set(v.x,v.y,v.z),S.far=Math.hypot(v.x-h.x,v.z-h.z),S.reach=6+7*M,S.flicker=.62*M*(.84+.1*Math.sin(u*11.3+v.x*.1)+.09*Math.sin(u*19.1)+.06*Math.sin(u*31.7)),S.mat.opacity=.3*S.flicker*Math.max(Yt.night.value,Yt.dusk.value*.8,.16)}for(let _ of[...t.keys()])m.has(_)||a(_);let x=[...t.values()].sort((_,y)=>_.far-y.far),g=Math.max(Yt.night.value,Yt.dusk.value*.8,.12);Yt.fires.value.forEach((_,y)=>{let v=x[y];v?(_.set(v.a.x,v.a.y+.55,v.a.z,v.flicker*g),Yt.reaches.value[y]=v.reach):_.set(0,-999,0,0)}),e.forEach((_,y)=>{let v=x[y];_.intensity=v?17*v.flicker*g:0,v&&(_.position.set(v.a.x,v.a.y+.85,v.a.z),_.distance=v.reach+1)});let p=x[0];return i&&vs(i,h,p&&{x:p.a.x,y:p.a.y,z:p.a.z},p?Math.min(1,p.heat.value*1.2)*r():0),x.length?Math.floor(u*12):0}}}var cd="farwater.preferences.1",ka={all:"Everything",wind:"Wind",streams:"Water",animals:"Animals",hearth:"Fire",radio:"Radio",voices:"Friends\u2019 voices"},AS={wind:25,streams:25,hearth:25},br=(n,t)=>(n.sound.all*n.sound[t]/1e4)**1.6;function Ph(n={},t=!0){let e=(i,r,s,o)=>Number.isFinite(i)?Math.max(r,Math.min(i,s)):o;return{fov:e(n?.fov,45,100,62),sensitivity:e(n?.sensitivity,20,250,100),resolution:e(n?.resolution,50,100,100),sound:Object.fromEntries(Object.keys(ka).map(i=>[i,e(n?.sound?.[i],0,150,AS[i]??100)])),invert:n?.invert===!0,gentle:n?.gentle===!0,hardy:n?.hardy===!0,high:typeof n?.high=="boolean"?n.high:t}}function fx(n,t,e){let i=e.sensitivity/100;return[-n*.005*i,t*.004*i*(e.invert?1:-1)]}function dx(n,t,e,i,r){let s=r.high&&!i?Math.min(2560/n,Math.sqrt(3686400/(n*t))):(r.high?1640:i?808:980)/n;return Math.min(e,s,r.high?2:1)*(r.resolution/100)}function px(n,t,e){let i=n.ownerDocument,r=!0,s=!1,o=null;function a(){s&&(r=!1),s=!1,o=null,i.pointerLockElement===n&&i.exitPointerLock()}function l(){if(!i.pointerLockElement){r=!1,s=!0;try{n.requestPointerLock?.()?.catch(()=>{})}catch{}e("Mouse look \xB7 Esc releases the cursor")}}return i.addEventListener("pointerlockchange",()=>{i.pointerLockElement!==n?(s&&e("Click the landscape to resume mouse look"),s=!1):s||i.exitPointerLock()}),i.addEventListener("mousemove",c=>{s&&(i.pointerLockElement===n||c.target===n)&&t(c.movementX,c.movementY)}),n.addEventListener("pointerdown",c=>{if(c.pointerType==="mouse"){c.button===0&&l();return}o||(n.setPointerCapture(c.pointerId),o=c)}),n.addEventListener("lostpointercapture",c=>{c.pointerId===o?.pointerId&&(o=null)}),n.addEventListener("pointermove",c=>{c.pointerId===o?.pointerId&&(t(c.clientX-o.clientX,c.clientY-o.clientY),o=c)}),{release:a,key(c){c==="escape"&&a(),r&&/^[wasd]$/.test(c)&&l()}}}function mx(n){let t=n.x-2.5*Math.sin(n.yaw),e=n.z-2.5*Math.cos(n.yaw),i=Q(t,e),r=0;for(let s=0;s<8;s++)r=Math.max(r,Math.abs(Q(t+1.6*Math.cos(s*.785),e+1.6*Math.sin(s*.785))-i));return i<.67||Q(n.x,n.z)<.4||r>.58?null:io(t,e,n.yaw)?{x:t,z:e,yaw:n.yaw}:null}function ld(n){return n?xm({x:n.x+Math.sin(n.yaw)*2.5,z:n.z+Math.cos(n.yaw)*2.5,yaw:n.yaw}):{x:0,z:0,yaw:0}}function gx(n,t){if(Bd(n,t))return!0;for(let e=0;e<6;e++)if(Q(n+Math.sin(e*1.047)*2,t+Math.cos(e*1.047)*2)<.08)return!0;return!1}function xx(n,t=[],e=[]){if(n.swimming||n.airborne)return null;let i={x:n.x,z:n.z,sit:n.yaw,against:!1},r=ho(t,n.x,n.z,3.4);if(r){let u=n.x-r.x,d=n.z-r.z||(n.x===r.x?1:0),m=Math.hypot(u,d),x=zt(m,1.55,2.2),g=r.x+u/m*x,p=r.z+d/m*x;if(ii(t,g,p)||Q(g,p)>.1)return{x:g,z:p,sit:Math.atan2(u,d),against:!1,fire:!0}}if(ii(t,n.x,n.z))return i;if(Q(n.x,n.z)<.1)return null;let s=Vn(n.x,n.z);if(!s)return i;let o=n.x-s.x,a=n.z-s.z,l=Math.hypot(o,a)||1,c=s.radius+.46,h=s.x+o/l*c,f=s.z+a/l*c;return Q(h,f)<.1||ii(t,h,f)||!mm(n.x,n.z,h-n.x,f-n.z,e)?i:{x:h,z:f,sit:Math.atan2(-o,-a),against:!0}}var ES=.05;function yx(n,t,e){return Number.isFinite(n.sit)&&(t*=ES),n.thirst-=t*(e?.094:.04),n.hunger-=t*(e?.069:.032),n.thirst<=0||n.hunger<=0?(Object.assign(n,ld(n.tent),{thirst:100,hunger:100,sit:null}),!0):!1}var hd=[{radius:42,count:164,light:66},{radius:17,count:620,light:209}];function CS(n,t){let e=new Map,i=Math.floor(n/12),r=Math.floor(t/12);for(let[s,o]of hd.entries()){let a=o.radius+12,l=Math.ceil(a/12);for(let c=-l;c<=l;c++)for(let h=-l;h<=l;h++){let f=Math.hypot(Math.max(0,Math.abs(c)-1),Math.max(0,Math.abs(h)-1))*12;if(f>a)continue;let u=i+c,d=r+h;e.set([u,d,s].join(","),{i:u,j:d,layer:s,margin:f-o.radius})}}return e}function _x(n,t){let e=new Map,i="",r=[];return(s,o,a=!1)=>{let l=Math.floor(s/12)+","+Math.floor(o/12);if(i!==l){i=l;let h=CS(s,o);for(let[f,u]of e)h.has(f)||(t(u),e.delete(f));r=[...h].filter(([f])=>!e.has(f)).sort((f,u)=>u[1].margin-f[1].margin)}let c=performance.now();for(;r.length&&(a||performance.now()-c<1.8);){let[h,f]=r.pop();e.set(h,n(f))}for(let h of e.values()){let f=h.userData?.patch;f&&(h.visible=Math.hypot(s-f.x,o-f.z)<f.radius)}return!r.length}}function vx(n,t,e,i){let r=i+3,s=new Float64Array(r*r),o=[],a=[];for(let l=0;l<r;l++)for(let c=0;c<r;c++)s[l*r+c]=Q(n+(c-1)*e,t+(l-1)*e);for(let l=1;l<=i+1;l++)for(let c=1;c<=i+1;c++){let h=l*r+c,f=s[h-1]-s[h+1],u=s[h-r]-s[h+r],d=Math.hypot(f,2*e,u);o.push(s[h]),a.push(f/d,2*e/d,u/d)}return{ys:o,normals:a}}function RS(){let n=document.createElement("canvas");n.width=384,n.height=768;let t=n.getContext("2d",{willReadFrequently:!0}),e=Ji(14,20);t.fillStyle="#635046",t.beginPath(),t.moveTo(186,768),t.lineTo(192,6),t.lineTo(199,768),t.fill();function i(s,o,a,l,c,h,f){let u=Math.cos(l)*a,d=Math.sin(l)*a;if(t.lineWidth=c,t.strokeStyle="rgb("+f*.65+","+f+","+f*.77+")",t.beginPath(),t.moveTo(s,o),t.lineTo(s+u,o+d),t.stroke(),!!h)for(let m=0;m<11;m++){let x=e()*.94;i(s+u*x,o+d*x,a*(.12+e()*.25)*(1.15-x*.8),l+(m%2?1:-1)*(.25+e()*.81),c*.52,h-1,f*(.8+e()*.5))}}for(let s=0;s<210;s++){let o=s/210,a=16+652*o,l=s%2?-1:1,c=(9+145*Math.pow(o,.79))*(.36+.8*e()),h=e()*.55+.3*o-.25;i(192,a,c,l<0?Math.PI-h:h,3.25+e()*3,2,75+75*e()+40*(1-o))}let r=new Fi(n);return r.colorSpace=Qn,r}var Mx=new Fe({uniforms:{...Yt,tree:{value:RS()}},side:Re,vertexShader:`varying vec2 v;varying vec3 wp;varying float k; attribute float shade;
 void main(){v=uv;wp=position;k=shade;gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);}`,fragmentShader:os+`varying vec2 v;varying vec3 wp;varying float k;uniform sampler2D tree;
 void main(){vec4 a=texture2D(tree,v);if(a.a<.32||distance(cameraPosition,wp)<1.7)discard;
 vec3 c=mix(vec3(.05,.108,.103),vec3(.25,.392,.174),k)*(.46+a.g*1.14)*(.63+.58*v.y);
 c+=vec3(.19,.13,.038)*smoothstep(.52,1.,v.x)*v.y*k;
 if(v.y<.12)c=vec3(.24,.17,.12);
 gl_FragColor=vec4(mist(c,wp),1.);}`}),IS=new Fe({uniforms:Yt,vertexShader:`varying vec2 v; varying vec3 wp,n;
  void main(){
    v=uv;
    wp=(instanceMatrix*vec4(position,1.)).xyz;
    n=normalize(mat3(instanceMatrix)*vec3(normal.x,0.,normal.z));
    gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
  }`,fragmentShader:os+`
  varying vec2 v; varying vec3 wp,n;
  void main(){
    vec2 p=vec2(v.x,wp.y*.048);
    float fissure=cloud(p*1.5+cloud(p*.64)*.08);
    float grainLight=.62+.42*fissure+.24*grit(p*vec2(2.,8.));
    float light=.74+.47*max(mix(dot(normalize(n),sun),dot(normalize(n),moon)*moonlight,night),0.);
    vec3 wood=mix(vec3(.115,.074,.051),vec3(.35,.255,.173),smoothstep(.28,.75,fissure));
    gl_FragColor=vec4(mist(wood*grainLight*light,wp),1.);
  }`}),Oa=new ae;function ud(n,t,e){if(t===Mx){let r=[],s=[],o=[],a=[];for(let[c,h,f,u,d,m,x,g]of e){let p=Math.cos(x)*u*.5,_=-Math.sin(x)*u*.5,y=r.length/3;r.push(c-p,h,f-_,c+p,h,f+_,c+p,h+d,f+_,c-p,h+d,f-_),s.push(0,0,1,0,1,1,0,1),o.push(g,g,g,g),a.push(y,y+1,y+2,y,y+2,y+3)}n.dispose();let l=new ce;for(let[c,h,f]of[["position",r,3],["uv",s,2],["shade",o,1]])l.setAttribute(c,new Vt(h,f));return l.setIndex(a),new St(l,t)}let i=new Fn(n,t,e.length);return t===wx&&i.layers.set(1),e.forEach(([r,s,o,a,l,c,h,f],u)=>{Oa.position.set(r,s,o),Oa.rotation.set(0,h,0),Oa.scale.set(a,l,c),Oa.updateMatrix(),i.setMatrixAt(u,Oa.matrix)}),i.computeBoundingSphere(),i}var wx=new ie({color:8550507,flatShading:!0,roughness:1}),bR=new De({color:1710351,transparent:!0,opacity:.28,depthWrite:!1});function fd(n){n.traverse(t=>{t.geometry?.dispose(),t.isInstancedMesh&&t.dispose()}),n.removeFromParent()}var Dh=!1;function PS(n,t,e){let i=(Dh?[32,20,12,8,4]:[64,32,20,12,6])[e],r=dn/i,s=n*dn,o=t*dn,a=new Rt,l=new ce,c=[],h=[],f=[],{ys:u,normals:d}=vx(s,o,r,i);for(let _=0;_<=i;_++)for(let y=0;y<=i;y++){let v=s+y*r,S=o+_*r,M=u[_*(i+1)+y];if(c.push(v,M,S),f.push(Mn(v,S)),y<i&&_<i){let A=_*(i+1)+y;h.push(A,A+i+1,A+1,A+1,A+i+1,A+i+2)}}for(let _ of[y=>y,y=>i*(i+1)+y,y=>y*(i+1),y=>y*(i+1)+i])for(let y=0;y<=i;y++){let v=_(y),S=c.length/3;c.push(c[3*v],c[3*v+1]-[.55,1.8,6,21,35][e],c[3*v+2]),f.push(f[v]),d.push(d[3*v],d[3*v+1],d[3*v+2]),y&&h.push(_(y-1),S-1,v,v,S-1,S)}if(l.setAttribute("position",new Vt(c,3)),l.setAttribute("cover",new Vt(f,1)),l.setIndex(h),l.setAttribute("normal",new Vt(d,3)),a.add(new St(l,og)),e>2)return a;let m=[],x=[],g=[],p=Ji(n+658,t);for(let{x:_,y,z:v,size:S,angle:M,shade:A,planted:C,radius:b}of oc(n,t,p,e===2?250:395)){for(let w=0;w<2;w++)m.push([_,y,v,S*(C?.53:.54),S,S,M+w*(C?1.5:1.57),A]);e===0&&g.push([_,y,v,b,S,b,M])}if(g.length&&a.add(ud(new ue(.12,1.05,.88,10,1,!0).translate(0,.44,0),IS,g)),m.length&&a.add(ud(new Tn(1,1).translate(0,.5,0),Mx,m)),e<2){for(let _=0;_<(Dh?36:140);_++){let y=s+p()*96,v=o+p()*96,S=.1+Math.pow(p(),5)*1.7,M=Q(y,v);if(M<-1||Math.hypot(y,v)<4||M>2&&M<58&&_%3)continue;let A=[y,M-.1*S,v,S,S*(.45+p()*.59),S*(.52+p()*.5),p()*6];(S<.3||Math.hypot(y+3,v+8)>5)&&x.push(A)}x.length&&a.add(ud(new ea(1,0),wx,x))}return a}var DS=new Fe({uniforms:Yt,side:Re,vertexShader:`attribute vec3 color,root;varying vec3 tint,wp;uniform float time;void main(){
 float dist=distance(root.xz,cameraPosition.xz);
 float visible=1.-smoothstep(uv.x*.48,uv.x,dist);
 wp=mix(root,position,visible);
 tint=color;wp.x+=visible*.068*uv.y*sin(1.55*time+wp.x*.7+wp.z*.34);
 gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);}`,fragmentShader:os+"varying vec3 tint,wp;void main(){gl_FragColor=vec4(mist(tint,wp),1.);}"});function LS({i:n,j:t,layer:e}){let i=n*12,r=t*12,s=hd[e],o=[],a,l,c,h,f=[],u=[],d=[],m=Ji(n*2+e,t+367),x=new ce;function g(_,y,v,S,M){f.push(_,y,v),u.push(...S),d.push(h,M),o.push(a,l,c)}for(let _=0;_<(Dh?s.light:s.count);_++){let y=i+m()*12,v=r+m()*12,S=Q(y,v),M=sc(y,v);if(S<.75||S>85||M<.19)continue;a=y,c=v,l=S-.13,h=s.radius*(.8+.2*m());let A=Mn(y,v),C=(.23+m()*.58)*(.25+M),b=m()*.29+.6,w=zt(1.46-A),R=[.27*w,.29,.08],L=[(.46+.32*M)*w*b,(.53+.32*M)*b,.16+.15*M],F=m()<.15,W=m(),D=W<.4?[.86,.67,1]:W<.69?[1,.78,.18]:[1,.98,.86];for(let O=0;O<6;O++){let G=y+m()*.37-.18,P=v+m()*.37-.18,X=C*(.35+m()*.86),$=m()*6.28,et=.018+m()*.033,pt=Math.sin($)*et,Pt=Math.cos($)*et;if(g(G-pt,S-.12,P-Pt,R,0),g(G+pt,S-.12,P+Pt,R,0),g(G+Pt*3,S+X,P-pt*3,L,1),F&&O===1)for(let Zt=0;Zt<5;Zt++){let Dt=Zt*1.256,Z=Dt+1.05,tt=.06;g(G+Pt*3,S+X,P-pt*3,[1,.68,.1],1),g(G+Pt*3+tt*Math.cos(Dt),S+X+.044,P-pt*3+tt*Math.sin(Dt),D,1),g(G+Pt*3+tt*Math.cos(Z),S+X+.029,P-pt*3+tt*Math.sin(Z),D,1)}}}for(let[_,y,v]of[["position",f,3],["root",o,3],["color",u,3],["uv",d,2]])x.setAttribute(_,new Vt(y,v));let p=new St(x,DS);return p.layers.set(1),p.userData.patch={x:i+12/2,z:r+12/2,radius:s.radius+12*.71+5},p}function bx(n,t=!1){Dh=t;let e=new Map,i=_x(o=>{let a=LS(o);return n.add(a),a},fd),r="",s=[];return(o,a,l=!1)=>{let c=Math.floor(o/96),h=Math.floor(a/96);if(r!==c+","+h){r=c+","+h,s=[];for(let u=-10;u<=10;u++)for(let d=-10;d<=10;d++){let m=Math.hypot(u,d);if(m>10.4)continue;let x=m<2?0:m<3?1:m<4.5?2:m<8?3:4,g=c+u+","+(h+d);e.get(g)?.l!==x&&s.push({i:c+u,j:h+d,key:g,l:x,d:m})}s.sort((u,d)=>d.d-u.d);for(let[u,d]of e)Math.hypot(d.i-c,d.j-h)>10.5&&(fd(d.obj),e.delete(u))}let f=performance.now();for(;s.length&&(l||performance.now()-f<5);){let u=s.pop(),d=e.get(u.key);d&&fd(d.obj),u.obj=PS(u.i,u.j,u.l),n.add(u.obj),e.set(u.key,u)}return i(o,a,l)&&!s.length}}var dd=new Map;function us(n,t,e,i,r,s){dd.has(e)||dd.set(e,new ie({color:e,roughness:.87}));let o=new St(t,dd.get(e));return o.position.set(i,r,s),n.add(o),o}function yn(n,t,e,i,r,s,o,a){let l=us(n,new ke(1,16,12),t,e,i,r);return l.scale.set(s,o,a),l}function Wn(n,t,e,i,r,s,o,a){return us(n,new Je(s,o,a),t,e,i,r)}function Lh(n,t,e,i,r){let s=new N(...e),o=new N(...i),a=us(n,new ue(r,r,s.distanceTo(o),7),t,...s.clone().lerp(o,.5).toArray());return a.quaternion.setFromUnitVectors(new N(0,1,0),o.sub(s).normalize()),a}function pd(n,t){let e=new St(new ki(t,30),new De({transparent:!0,opacity:.36,color:1314566,depthWrite:!1}));return e.rotation.x=-Math.PI/2,e.position.y=.038,n.add(e),e}var hs=4795425,Ba=1911346,zS=15054711;function md(n=13065509){let t=new Rt,e=new Rt,i=[],r=[];t.add(e);let s=pd(t,.36);yn(e,n,0,1.13,0,.278,.42,.19),yn(e,n,0,1.39,.06,.26,.134,.204),yn(e,11630933,0,1.59,-.035,.15,.195,.145),yn(e,hs,0,1.61,.007,.16,.183,.151),yn(e,Ba,0,1.71,0,.178,.149,.169),us(e,new ue(.18,.18,.073,22),2900041,0,1.676,0),yn(e,9322537,0,1.428,0,.191,.075,.174);for(let l of[-1,1]){let c=new Rt,h=new Rt;c.position.set(.122*l,.88,0),h.position.set(.261*l,1.34,0),e.add(h,c),i.push(c),r.push(h),yn(c,Ba,0,-.192,0,.122,.299,.133),yn(c,Ba,0,-.568,0,.094,.263,.103),yn(c,hs,0,-.759,0,.104,.128,.122),yn(c,3745566,0,-.797,-.054,.107,.081,.17),Wn(c,1383200,0,-.85,-.045,.19,.038,.275),yn(h,n,.043*l,-.247,0,.105,.334,.117),yn(h,Ba,.046*l,-.573,-.012,.071,.121,.081),yn(e,hs,.17*l,1.34,0,.05,.118,.205)}Wn(e,5065012,0,1.16,.218,.397,.473,.22),yn(e,7827792,0,1.353,.24,.222,.104,.149),Wn(e,7496770,0,1.096,.335,.32,.207,.084);let o=us(e,new ue(.074,.074,.52,16),11049076,0,.938,.239);o.rotation.z=Math.PI/2;for(let l of[-1,1]){Wn(e,hs,l*.115,1.205,.38,.036,.316,.019),Wn(e,zS,l*.115,1.226,.393,.05,.042,.014);let c=us(e,new ue(.078,.078,.034,16),hs,l*.141,.938,.239);c.rotation.z=Math.PI/2}t.stride=(l,c,h={},f=0)=>{a(l,c,h,f),h.light&&!h.swimming&&(r[1].rotation.x=h.light==="torch"?1.5:1.25,r[1].rotation.z=0)};let a=(l,c,h,f)=>{let u=h.swimming,d=h.crouch||0;if(s.visible=!u&&!h.airborne,Number.isFinite(h.sit)){e.scale.y=1,e.rotation.set(.1,0,0),e.position.y=-.71+.006*Math.sin(f*1.6),i.forEach((m,x)=>{m.rotation.x=x?1.32:1.46,r[x].rotation.x=.62,r[x].rotation.z=0});return}if(e.scale.y=1-.31*d,e.rotation.x=u?-.78*c:h.airborne?-.15:-.21*d,u){let m=f*4.8;e.position.y=(1-Math.cos(e.rotation.x))*1.54+.03*Math.sin(m),e.rotation.z=.11*Math.cos(m),i.forEach((x,g)=>{let p=m+g*Math.PI;x.rotation.x=.32*Math.sin(p*1.5),r[g].rotation.x=1.5+1.28*Math.sin(p),r[g].rotation.z=(g?1:-1)*(.45+.32*Math.cos(p))});return}if(r.forEach(m=>m.rotation.z=0),h.airborne){e.position.y=.04,e.rotation.z=0,i[0].rotation.x=.76,i[1].rotation.x=-.32,r[0].rotation.x=-.5,r[1].rotation.x=.96;return}i.forEach((m,x)=>{m.rotation.x=c*(x?1:-1)*.51*Math.sin(l),r[x].rotation.x=-m.rotation.x*.8}),e.position.y=.042*c*Math.abs(Math.sin(l)),e.rotation.z=.021*Math.sin(l*.58)};return t}function gd(){let n=new Rt;pd(n,1.22);let t=13926950,e=16243360;for(let r of[-1,1]){let s=Wn(n,t,.63*r,.74,0,.045,2.12,2.86);s.rotation.z=r*.66,s.material.emissive.set(12871194),Ng(s.material);for(let o of[-1,1])Lh(n,hs,[r*1.31,-.17,o*1.41],[0,1.65,o*1.41],.035),Lh(n,e,[0,1.61,o*1.41],[r*1.68,0,o*1.79],.014)}Lh(n,Ba,[0,1.6,-1.6],[0,1.6,1.6],.052);for(let r of[-1,1]){let s=new ce;s.setAttribute("position",new Vt([-1.27,-.15,r*1.36,1.27,-.15,r*1.36,0,1.63,r*1.36],3)),s.computeVertexNormals();let o=us(n,s,r===1?4666409:9785383,0,0,0);o.material.side=Re}Wn(n,16767875,1.39,.21,1.49,.157,.29,.157);let i=new Gr(16751160,2,3);return i.position.set(1.4,.46,1.5),n.add(i),Da(n,1.39,.3,1.49,1.5),Da(n,0,.9,0,5),uo(n,0,2.2,0,7),n}function Sx(){let n=new Rt;pd(n,.49),Wn(n,11233596,0,.274,0,.74,.53,.62);for(let t of[-1,1])Wn(n,16044692,.24*t,.278,0,.072,.55,.64);return Lh(n,hs,[.25,0,0],[.25,1.62,0],.018),Wn(n,16741947,.46,1.47,0,.42,.24,.02),Wn(n,16773327,.465,1.47,0,.135,.038,.024),Wn(n,16773327,.465,1.47,0,.038,.135,.024),n}function Tx({box:n,log:t,form:e,line:i,view:r,say:s,hold:o}){let a=!1;function l(){if(a)return i.focus();a=!0,o(),n.classList.add("open"),i.focus(),t.scrollTop=t.scrollHeight}function c(){a&&(a=!1,i.value="",i.blur(),n.classList.remove("open"),t.scrollTop=t.scrollHeight)}e.onsubmit=u=>{u.preventDefault();let d=i.value.trim();d&&s(d),c()},i.addEventListener("keydown",u=>{u.stopPropagation(),u.repeat&&!i.value&&u.key.toLowerCase()==="t"&&u.preventDefault(),u.key==="Escape"&&c()}),i.addEventListener("blur",c);let h=r.ownerDocument;h.addEventListener("pointerlockchange",()=>{h.pointerLockElement!==r&&c()});function f(u,d,m="Human"){let x=h.createElement("p"),g=h.createElement("b");for(g.className=m.toLowerCase(),g.textContent=u+(m==="Agent"?" \xB7 AI":""),x.append(g," "+d),t.append(x);t.children.length>100;)t.firstChild.remove();t.scrollTop=t.scrollHeight,setTimeout(()=>x.classList.add("read"),12e3)}return{open:l,close:c,add:f,get active(){return a}}}var rt=n=>document.getElementById(n),Le=(n,t)=>rt(n).textContent=t,_o=(new URLSearchParams(location.search).get("profile")||"").trim().slice(0,24),Ix="farwater.1"+(_o?"."+_o:""),Tr=window.localStorage,Px="farwater.dawn.1",Va=Number(Tr.getItem(Px));(!Number.isSafeInteger(Va)||Va<=0)&&(Va=Date.now(),Tr.setItem(Px,String(Va)));var qi=qd(Va),_d=JSON.parse(Tr.getItem(Ix)||"{}"),U={name:_d.name||_o||"Explorer",x:0,z:0,yaw:0,tent:_d.tent||null,kind:"Human",id:crypto.randomUUID?.()||Array.from(crypto.getRandomValues(new Uint32Array(4))).join("-")},Nh=_d.eaten||{},Ze=.07,Fh=!1,Ax=0,Pn=0,xd=0,Dx=0,Sr=!1,go=0;U.thirst=100;U.hunger=100;U.sit=null;var zh=0;function Sd(){Tr.setItem(Ix,JSON.stringify({name:U.name,tent:U.tent,eaten:Nh}))}var Ie=new $o,ge=new Xe(62,1,.055,2400),_i=ge.clone();function US(){try{return new ih({antialias:!1,powerPreference:"high-performance"})}catch(n){throw Le("progress","WebGL 2 required \xB7 Enable hardware acceleration and reload"),n}}var vi=US();vi.domElement.id="view";document.body.prepend(vi.domElement);var Lx=rt("view"),Td=new Un(800,450),zx=vi.getContext(),Ex=zx.getExtension("WEBGL_debug_renderer_info"),yo=!Ex||/swiftshader|llvmpipe|software/i.test(zx.getParameter(Ex.UNMASKED_RENDERER_WEBGL)),Ad=innerWidth>750&&!yo,Kt=Ph({},Ad);try{Kt=Ph(JSON.parse(Tr.getItem(cd)),Ad)}catch{}var ps=Kt.high;for(let n in ka){let t=document.createElement("label"),e=document.createElement("output"),i=document.createElement("input");e.id="vol-"+n+"-value",Object.assign(i,{id:"vol-"+n,type:"range",min:0,max:150,step:5}),t.htmlFor=i.id,t.append(ka[n]+" ",e),i.oninput=()=>ms({...Kt,sound:{...Kt.sound,[n]:Number(i.value)}}),rt("volumes").append(t,i)}function Ux(){for(let n of["fov","sensitivity","resolution"])rt(n).value=Kt[n],rt(n+"Value").textContent=Kt[n]+(n==="fov"?"\xB0":"%");for(let n in ka)rt("vol-"+n).value=Kt.sound[n],rt("vol-"+n+"-value").textContent=Kt.sound[n]?Kt.sound[n]+"%":"Off";rt("invert").checked=Kt.invert,rt("gentle").checked=Kt.gentle,U.gentle=Kt.gentle,rt("hardy").checked=Kt.hardy,U.hardy=Kt.hardy,rt("quality").textContent="Graphics \xB7 "+(ps?"High":"Light")}function ms(n){let t=Kt.high!==n.high||Kt.resolution!==n.resolution;Kt=n,ps=Kt.high,Ux(),t?Ed():ge.fov!==Kt.fov&&(ge.fov=Kt.fov,ge.updateProjectionMatrix(),_i.fov=ge.fov,_i.updateProjectionMatrix());try{Tr.setItem(cd,JSON.stringify(Kt))}catch{Qt("Settings apply for this visit only")}}for(let n of["fov","sensitivity","resolution"])rt(n).oninput=t=>ms({...Kt,[n]:Number(t.target.value)});rt("gentle").onchange=n=>ms({...Kt,gentle:n.target.checked});rt("hardy").onchange=n=>ms({...Kt,hardy:n.target.checked});rt("invert").onchange=n=>ms({...Kt,invert:n.target.checked});rt("forget").onclick=async()=>{let n=await Ka.forget(Xt.builder);on.close(),Qt(n?"The animals no longer know you":"That did not go through \xB7 Try again",3)};rt("defaults").onclick=()=>ms(Ph({},Ad));Ux();function Ed(){let n=innerWidth,t=innerHeight;ge.fov=Kt.fov,ge.aspect=n/t,ge.updateProjectionMatrix(),_i.copy(ge),_i.layers.set(0),vi.setPixelRatio(dx(n,t,devicePixelRatio,yo,Kt)),vi.setSize(n,t),vi.getDrawingBufferSize(Yt.size.value),Td.setSize(Math.round(Yt.size.value.x*.58),Math.round(Yt.size.value.y*.58)),Le("quality","Graphics \xB7 "+(ps?"High":"Light"))}window.onresize=Ed;Ed();var Cd=new St(new ke(1200,32,20),Ff);Cd.frustumCulled=!1;Cd.renderOrder=-10;Ie.add(Cd);var $a=new St(new Tn(3800,3800).rotateX(-Math.PI/2),ag);$a.frustumCulled=!1;$a.renderOrder=2;Ie.add($a);Yt.mirror.value=Td.texture;var Xa=new Zs(16768938,2.1);Xa.position.copy(Yt.sun.value);var vd=new sa(16775410,12042206,1.62),Md=new Zs(11783935,0);Ie.add(vd,Xa,Md);ge.layers.enable(1);var Nx=bx(Ie,yo||innerWidth<750),Ga=md(),Rd=gd();Ie.add(Ga,Rd);var Wi=!1,xo=1,Ha=new Map,Wa=[],qa,wd,kh="",Yi={},wi=[0,0];function Qt(n,t=4){Dx=performance.now()+t*1e3,Le("notice",n)}function Id(n,t){n.visible=!!t,t&&(n.position.set(t.x,Q(t.x,t.z),t.z),n.rotation.y=t.yaw)}function Fx(n,t,e=0){Object.assign(U,{x:n,z:t,yaw:e,sit:null}),jh(U,Q(n,t)),Wi=!1,Ze=.07,xo=1,Nx(n,t,!0),go=0,kh=""}function Ja(n=!1){let t=U.tent;n&&(U.thirst=U.hunger=U.warmth=100);let e=ld(t);Fx(e.x,e.z,e.yaw)}var Xt=jg(Ie,U,_o,()=>Array.from(oi.values(),n=>n.data),Qt,n=>{if(!Sr||!Xn)return;let[t,e]=Rn(n),i=Math.hypot(t-U.x,e-U.z);if(i>45)return;let r=((t-U.x)*Math.cos(U.yaw)-(e-U.z)*Math.sin(U.yaw))/Math.max(1.5,i);Cg(Xn,n.open,{gain:.6*(Kt.sound.all/100)**1.6/(1+(i/4)**2),side:.7*r})},()=>Ze),Ka=ex(Ie,U,_o,()=>Xt.walls,()=>qi.read().hour);Im(Ie);var Xi=Vm(Ie,U,()=>Xt.walls,()=>qi.read().hour),ja=Km(Ie,U,()=>qi.read().hour),Vh=ug(Ie,U,()=>qi.read().hour),Qa=dm(Ie,U,(n,t)=>Xt.floor(n,t)),ds=Gg(Ie,U,(n,t)=>Xt.floor(n,t)),ai=pg(Ie,U,{pieces:()=>Xt.pieces,box:rt("player"),tube:rt("tube"),label:rt("songLine"),finished:n=>Gh({ended:n}),toast:Qt,loud:()=>br(Kt,"radio")}),kx=cx(Ie,ps?85:45),Mi=lx(_o),Ya=null,Za=null,bi=null,Ox=0,Si=new Map,Bx=ux(Ie),Vx=Dg(Ie),Gx="farwater.fires.1";try{for(let[n,t]of JSON.parse(Tr.getItem(Gx))||[])Si.set(n,t)}catch{}function Hx(n){if(n){Si.clear();for(let[t,e]of n)Si.set(t,Date.now()+e)}}Id(Rd,U.tent);Ja();function Wx(){if(U.airborne||U.swimming)return Qt("Stand on dry ground to pitch your tent");let n=mx(U);if(!n)return Qt("Find flat, dry ground clear of trunks");if(!Xt.fits(n))return Qt("Leave room for the deck");U.tent=n,Id(Rd,U.tent),Sd(),bd(),Qt("Camp saved \xB7 You\u2019ll return here next time")}function Oh(){let n=Math.round(U.x/68)+":"+Math.round(U.z/68);if(n!==kh||Date.now()-(Oh.time||0)>5e3){Oh.time=Date.now(),kh=n,Wa=$i(U.x,U.z).filter(t=>!Nh[t.id]||Date.now()-Nh[t.id]>12e4);for(let[t,e]of Ha)Wa.find(i=>i.id===t)||(Ie.remove(e),Ha.delete(t));for(let t of Wa)if(!Ha.has(t.id)){let e=Sx();e.position.set(t.x,t.y,t.z),Ie.add(e),Ha.set(t.id,e)}}qa=null;for(let t of Wa)Math.hypot(t.x-U.x,t.z-U.z)<3&&(qa=t);Za=U.under||U.airborne?null:ad(Mi.picked,U.x,U.z,sd,Date.now())[0],bi=U.under||U.airborne?null:ho(Xt.pieces,U.x,U.z),Ya=U.under||U.airborne?null:Xt.door(),wd=!U.under&&!U.airborne&&gx(U.x,U.z),performance.now()>Dx&&Le("notice",U.under?"":Ya?"E  \xB7  "+(Ya.open?"Close the door":"Open the door"):qa?"E  \xB7  Eat provisions":Za?"E  \xB7  Eat "+Eh[Za.kind].name:Zx()?"E  \xB7  Radio"+(ai.song?" \xB7 "+co(ai.song):""):bi?"E  \xB7  "+(Si.get(bi.id)>Date.now()?"Add wood"+(U.light==="torch"?"":"   \xB7   L  \xB7  Light a torch"):"Light the fire"):wd?"E  \xB7  Drink water":FS())}var NS=new Map;function FS(){let n=_g(NS,Xt.pieces,U.x,U.z,performance.now());if(!n)return"";let{text:t,maker:e,made:i}=n;return`\u201C${t}\u201D  \u2014 ${e}, ${new Date(i).toLocaleDateString([],{month:"long",day:"numeric",year:"numeric"})}`}var Xx=0,yd=0;function kS(){if(Date.now()<Xx)return Qt("Click. Click. Nothing",1.2);let n=Date.now(),t=bi&&Mr(Si.get(bi.id),n)>.13;Qt(Ig(U,U.light==="torch"?t?"torch":"off":t?"torch":"flashlight",Xt.pieces,Si,n),2)}async function OS({id:n}){if(Mi.solo){Qt(Rg(Si,n,Date.now()),2),Tr.setItem(Gx,JSON.stringify([...Si]));return}try{let t=await fetch("/trail/tend",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({...U,builder:Xt.builder})});if(!t.ok)throw Error();let{result:e,fires:i}=await t.json();Hx(i),Qt(e,2)}catch{Qt("Check the room connection and try again",2)}}async function BS({id:n,kind:t}){let e=t;if(Mi.solo)e=nx(Mi.picked,U.x,U.z,Date.now(),n)?.kind;else try{let i=await fetch("/trail/pick",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({...U,builder:Xt.builder,plant:n})});if(!i.ok)throw Error();let{plant:r,picked:s}=await i.json();Mi.update(s),e=r}catch{return Qt("Check the room connection and try again",2)}if(!e)return Qt("Someone picked it first",2);U.hunger=Math.min(100,U.hunger+Eh[e].feeds),Mi.save(),Qt("You ate "+Eh[e].name,2)}function qx(){U.under||U.airborne||(Oh(),Ya?Xt.useDoor(Ya):qa?(U.hunger=100,Nh[qa.id]=Date.now(),Sd(),kh="",Qt("Provisions collected \xB7 Food replenished",2)):Qa.near()?Yx():Za?BS(Za):Zx()?GS():bi?OS(bi):wd?(U.thirst=100,Qt("Fresh water \xB7 Thirst quenched",2)):Qt("Look for berries, an orange flag or the water\u2019s edge",3))}rt("thanks").ontoggle=async()=>{if(!(!rt("thanks").open||rt("creditList").children.length))try{let n=await(await fetch("sounds/credits.json")).json();rt("creditList").append(...[...n.map(mg),"Radio: whoever each song is by, through YouTube\u2019s own player","Wind, water, owls and the fire: made in code for Farwater"].map(t=>Object.assign(document.createElement("li"),{textContent:t})))}catch{rt("thanks").open=!1}};async function VS(){let n=Qa.near(),t=n&&Math.cos(Math.atan2(U.x-n.x,U.z-n.z)-U.yaw);if(n&&t>.6)return Yx("snack");if(Xi.solo)return Qt(Xi.toss(),3);try{let e=await fetch("/trail/toss",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({...U,builder:Xt.builder})}),{result:i,snacks:r}=await e.json();Xi.update(null,r),Qt(i,3)}catch{}}async function Yx(n="pet"){try{let t=await fetch("/trail/"+n,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({...U,builder:Xt.builder})});Qt((await t.json()).result,3)}catch{}}function Zx(){let n=ai.near();return n!==!1&&!Mi.solo&&(!bi||n<Math.hypot(bi.x-U.x,bi.z-U.z))}function Bh(n=""){let{song:t,next:e,away:i}=ai;Le("playing",t?`${co(t)}, from ${t.by}${t.words?": \u201C"+t.words+"\u201D":""}`:"The radio is quiet."),Le("waiting",e.length?"Next: "+e.map(r=>`${co(r)} (${r.by})`).join(" \xB7 "):""),Le("radioNote",n||(t&&!Sr?"Your sound is off. Close this and click the speaker at the top right to listen.":"")),Le("tuneOut",i?"Listen again":"Not for me"),rt("skipSong").hidden=rt("radioOff").hidden=rt("tuneOut").hidden=!t}function GS(){tc("radio","Radio by the fire"),Bh(),rt("song").focus()}async function Gh(n){try{let t=await fetch("/trail/radio",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({...U,builder:Xt.builder,...n})});if(!t.ok)throw Error();let{result:e,radio:i}=await t.json();return ai.update(i),n.ended||Bh(e),e}catch{n.ended||Bh("Check the room connection and try again")}}rt("tuneForm").onsubmit=async n=>{n.preventDefault();let t=rt("song").value.trim();if(!t)return;rt("putOn").disabled=!0;let e=await Gh({link:t.slice(0,300),words:rt("why").value});rt("putOn").disabled=!1,/^You put on| is (next|number)/.test(e||"")&&(rt("song").value=rt("why").value="",ai.tune(!0),Sr||rt("sound").click(),on.close(),Qt(e,4))};rt("skipSong").onclick=()=>Gh({tune:"next"});rt("radioOff").onclick=()=>Gh({tune:"off"});rt("tuneOut").onclick=()=>{ai.tune(ai.away),Bh()};function $x(){if(Number.isFinite(U.sit)){U.sit=null;return}let n=xx(U,Xt.pieces,Xt.walls);if(!n)return Qt("Find dry ground to sit");Object.assign(U,{x:n.x,z:n.z,yaw:n.sit,sit:n.sit}),Qt(n.fire?"Settled by the fire \xB7 Move to stand":n.against?"Settled against the fir \xB7 Move to stand":"Seated \xB7 Move to stand",3)}rt("rest").onclick=$x;function Jx(){Fh=!Fh}rt("camera").onclick=Jx;rt("camp").onclick=Wx;rt("act").onclick=qx;var on=rt("sheet"),Pd=px(Lx,(n,t)=>{let[e,i]=fx(n,t,Kt);U.yaw+=e,Ze=zt(Ze+i,-1.13,1.18)},n=>Qt(n,2));rt("another").onclick=()=>{let n=rt("newname").value.trim();if(!n)return;let t=new URL(location.href);t.searchParams.set("profile",n),window.open(t,"_blank","noopener")};function tc(n,t){ec.close(),Xt.close(),Pd.release(),Wi=!1,Yi={},wi=[0,0],on.classList.toggle("adjust",n==="options");for(let e of["social","map","guide","options","radio"])rt(e+"Page").hidden=e!==n;Le("title",t),on.open||on.showModal(),on.scrollTop=0,n==="map"&&ZS()}rt("help").onclick=rt("guide").onclick=()=>tc("guide","Field guide");rt("mapBtn").onclick=()=>tc("map","Basin map");rt("people").onclick=()=>tc("social","Explorers");rt("close").onclick=()=>on.close();rt("back").onclick=()=>{Ja(),on.close()};rt("quality").onclick=()=>ms({...Kt,high:!ps});rt("options").onclick=()=>tc("options","Settings");rt("done").onclick=()=>on.close();var fs=0,Cx="",HS=new bt(16768938),WS=new bt(16754024),XS=new bt(16775410),qS=new bt(10009343);function YS(){let n=qi.read(),{x:t,y:e,z:i,night:r,dusk:s,drift:o,moon:a}=$d(n,fs);Yt.cloudDrift.value=o,Yt.sun.value.set(t,e,i).normalize(),Yt.night.value=r,Yt.dusk.value=s,Xa.position.copy(Yt.sun.value),Xa.color.copy(HS).lerp(WS,s),Xa.intensity=(2.1-1.15*s)*(1-r),Yt.moon.value.set(a.x,a.y,a.z).normalize(),Yt.moonAge.value=a.age,Yt.moonlight.value=a.light,Md.position.copy(Yt.moon.value),Md.intensity=.52*r*a.light,vd.color.copy(XS).lerp(qS,r),vd.intensity=1.62-(1.18+.37*(1-a.light))*r-.23*s,Fg({night:r,dusk:s});let l=Xd(n)+[""," \xB7 Evening preview"," \xB7 Morning preview"][fs];return l!==Cx&&(Le("worldTime",l),Cx=l),fs+"/"+Math.floor(n.hour*600)}rt("light").onclick=()=>{fs=(fs+1)%3,Le("light",["Evening light","Morning light","Live sky"][fs]),Qt(["Live sky","Evening preview \xB7 Only you","Morning preview \xB7 Only you"][fs],3),on.close()};var Xn,Kx;rt("sound").onclick=()=>{Xn||(Xn=new AudioContext,Bx.listen(Xn,()=>br(Kt,"hearth")),Xi.listen(Xn,()=>br(Kt,"animals")),ja.listen(Xn,()=>br(Kt,"animals")),ds.listen(Xn,()=>br(Kt,"animals")),Kx=pp(Xn,n=>br(Kt,n)),vo.listen(Xn)),Sr=!Sr,Sr?Xn.resume():Xn.suspend(),rt("audioIcon").setAttribute("d","M3 9H7L13 4V20L7 15H3Z"+(Sr?"M17 8Q21 12 17 16M20 5Q26 12 20 19":"M17 9L22 14M17 14L22 9"))};window.addEventListener("keydown",n=>{if(on.open||n.metaKey||n.altKey||n.ctrlKey&&n.key!=="Control")return;let t=n.key.toLowerCase();if(t===" "&&(n.preventDefault(),n.repeat||(Wi=!0)),t==="h"&&(rt("ui").hidden=!rt("ui").hidden),t==="escape"&&(rt("ui").hidden=!1),!n.repeat){if(Pd.key(t),Xt.keyDown(t)){n.preventDefault();return}if(t==="k"&&Jx(),t==="v"&&vo.press(),t==="t"||t==="enter"){n.preventDefault(),ec.open();return}t==="p"&&Wx(),t==="x"&&$x(),t==="e"&&qx(),t==="g"&&VS(),t==="l"&&kS(),t==="m"&&rt("mapBtn").click(),t==="o"&&rt("options").click(),t==="?"&&rt("help").click()}Yi[t]=!0});window.addEventListener("beforeunload",n=>{Yi.control&&(n.preventDefault(),n.returnValue="")});window.onkeyup=n=>{delete Yi[n.key.toLowerCase()],n.key.toLowerCase()==="v"&&vo.release()};window.onblur=()=>{vo.release(),Pd.release(),Wi=!1,Yi={},wi=[0,0]};for(let[n,t]of[["lift"," "],["dive","c"]]){let e=rt(n);e.onpointerdown=i=>{i.preventDefault(),e.setPointerCapture(i.pointerId),Yi[t]=!0,t===" "&&(Wi=!0)},e.onlostpointercapture=()=>delete Yi[t],e.oncontextmenu=i=>i.preventDefault()}var Hi=rt("pad");Hi.onpointerdown=n=>{Hi.setPointerCapture(n.pointerId),Hi.onpointermove(n)};Hi.onpointermove=n=>{if(!Hi.hasPointerCapture(n.pointerId))return;let t=Hi.getBoundingClientRect(),e=n.clientX-t.left-51,i=n.clientY-t.top-51,r=Math.max(35,Math.hypot(e,i));wi=[e/r,-i/r],Hi.firstChild.style.transform="translate("+35*wi[0]+"px,"+-35*wi[1]+"px)"};Hi.onlostpointercapture=()=>{wi=[0,0],Hi.firstChild.style.transform=""};for(let[n,t,e,i]of Zi){let r=document.createElement("button");r.textContent=n,r.onclick=()=>{Fx(t,e,i),on.close(),Qt(n,2)},rt("places").append(r)}function ZS(){let n=rt("atlas").getContext("2d"),t=U.x/2,e=U.z/2,i=n.createImageData(520,420);for(let s=0;s<420;s++)for(let o=0;o<520;o++){let a=(o-260+t)*2,l=(s-210+e)*2,c=Q(a,l),h=zt((Q(a+3,l)-c)*.11+.9,.58,1.26),f=c<=0?[55,121,144]:c>152?[226,232,221]:c>74?[159,147,126]:Ue(a*.008+31,l*.008)>.54?[76,110,75]:[155,162,98];c>0&&c%20<1.1&&(h*=.8);let u=(s*520+o)*4;for(let d=0;d<3;d++)i.data[u+d]=f[d]*h;i.data[u+3]=255}n.putImageData(i,0,0),n.shadowColor="black",n.shadowBlur=4,n.font="bold 14px system-ui";function r(s,o,a,l="#fff"){n.fillStyle=l,n.fillText(a,s/2-t+255,o/2-e+215)}for(let[s,o,a]of Zi)s==="Loch Sentinel"?r(-400,190,s):r(o+15,a-25,s);for(let s of Wa)r(s.x,s.z,"\u25C6","#ff9a38");for(let{data:s}of oi.values())r(s.x,s.z,s.name,"#abfbff");n.font="22px sans-serif";for(let s of Xt.pieces)s.kind==="deck"&&r(s.x,s.z,"\u25AA","#acedda");U.tent&&r(U.tent.x,U.tent.z,"\u25B2","#ffda72"),r(U.x,U.z,"\u25CF"),n.fillStyle="white",n.fillText("\u2191 N",15,31)}function bd(){let{x:n,z:t,yaw:e}=U,i=Q(n,t),r=(Math.round(-e*180/Math.PI)%360+360)%360,s=Zi.slice().sort((o,a)=>Math.hypot(n-o[1],t-o[2])-Math.hypot(n-a[1],t-a[2]))[0];Le("region",rc(n,t)?"Loch Sentinel":Math.hypot(n-s[1],t-s[2])>300?"Backcountry":s[0]),Le("bio",qh(n,t)+"  \xB7  "+Math.round(1840+Math.max(i,0)).toLocaleString()+" m"),Le("bearing",["N","NE","E","SE","S","SW","W","NW"][Math.round(r/45)%8]+"   "+String(r).padStart(3,"0")+"\xB0"),Le("status",U.tent?"\u25B3  Camp   "+Math.round(Math.hypot(U.tent.x-n,U.tent.z-t))+" m":"No camp yet"),rt("water").value=U.thirst,rt("food").value=U.hunger,rt("warm").hidden=!(U.warmth<99),rt("warmth").value=U.warmth,rt("frost").style.opacity=Math.max(0,Math.min(1,(35-U.warmth)/35)),Oh()}var jx=ch(),oi=new Map,Dd=new BroadcastChannel("farwater1"),Uh=!1,Rx=new Set;function Qx(n){if(n.id===U.id)return;let t=oi.get(n.id);if(!t){let s=md(n.kind==="Agent"?2125682:5527962),o=gd(),a=document.createElement("span");a.append(document.createElement("b"),document.createElement("q")),rt("labels").append(a),Ie.add(s,o),t={avatar:s,s:o,tag:a,clock:n.moved===void 0?ch():jx,track:ah(14,n.kind==="Agent"?5.6:14),walked:0},oi.set(n.id,t),s.position.set(n.x,0,n.z)}t.data=n;let e=n.moved??performance.now();n.moved===void 0&&t.clock.hear(e,performance.now()),t.track.push(e,n),t.at=performance.now();let[i,r]=t.tag.children;i.textContent=n.name+(n.kind==="Agent"?" \xB7 AI":"")+(n.resting?n.following?" \xB7 lost in thought":" \xB7 resting":""),r.textContent&&performance.now()>t.quiet&&(r.textContent=""),Id(t.s,n.tent),n.say&&Date.now()-n.say.when<15e3&&!Rx.has(n.say.id)&&(Rx.add(n.say.id),ec.add(n.name,n.say.text,n.kind),r.textContent=n.say.text,n.say.voiced&&vo.heard({id:n.id,at:()=>t.data},n.say.id),t.quiet=performance.now()+9e3)}Dd.onmessage=n=>Qx(n.data);rt("nickname").value=U.name;rt("nickname").onchange=()=>{U.name=rt("nickname").value.trim()||"Explorer",Sd()};var ec=Tx({box:rt("talk"),log:rt("log"),form:rt("chat"),line:rt("line"),view:Lx,hold(){rt("ui").hidden=!1,Wi=!1,Yi={},wi=[0,0]},say:ty});rt("speak").onclick=()=>ec.open();var vo=gp({say:ty,toast:Qt,mark:n=>Le("mic",n),loud:()=>br(Kt,"voices")});function ty(n){U.say={text:n,when:Date.now(),id:crypto.randomUUID?.()||Array.from(crypto.getRandomValues(new Uint32Array(4))).join("-")},ec.add(U.name,n,"self"),Dd.postMessage(U)}async function ey(){try{let n=performance.now(),t=await fetch("/trail/sync",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({...U,builder:Xt.builder,revision:Xt.revision})});if(!t.ok)throw Error();let{players:e,site:i,picked:r,fires:s,wildlife:o,dogs:a,moved:l,small:c,snacks:h,ducks:f,fish:u,oogles:d,caught:m,radio:x,elapsedMs:g}=await t.json();qi.sample(g,n),jx.hear(l,performance.now()),e.forEach(Qx),Xt.update(i),Ka.update(o,l),Qa.update(a,l),Xi.update(c,h,l),ja.update(f,l),Vh.update(u,l),ds.update(d,l);let p=ds.got(m);p==="snatch"?(U.light=U.lightUntil=null,Xx=Date.now()+4e3,Qt("Something drank your light",3)):p&&(Bg(U)?(U.cooties=0,Ja(!0),Qt("Too many cooties! You woke at "+(U.tent?"your tent":"First Light"),5)):Qt(`Cooties! ${U.cooties} of ${Mh} \xB7 Wash them off in the lake`,4)),Mi.update(r),Hx(s),ai.update(x),Uh=!0}catch{Uh=!1}setTimeout(ey,Uh?260:4500)}async function $S(){let n=await Od(location.protocol,qi);Xt.start(n),Ka.start(n),Xi.start(n),ja.start(n),Vh.start(n),Mi.start(n),n&&ey()}$S();setInterval(()=>{Dd.postMessage(U);for(let[t,e]of oi)performance.now()-e.at>5500&&(Ie.remove(e.s,e.avatar),e.tag.remove(),oi.delete(t));let n=[...oi.values()].map(t=>t.data.name+" ("+t.data.kind+")");Le("count",n.length+1),Le("roster",[U.name+" (you)",...n].join(" \xB7 ")),Le("mode",Uh?"Connected to the shared trail host":"Local trail \xB7 Open another tab here to meet. Separate devices need the shared host.")},220);function JS(n){let t=w=>Yi[w]?1:0;U.yaw+=(t("arrowleft")-t("arrowright"))*n*1.55;let e=t("w")-t("s")+t("arrowup")-t("arrowdown")+wi[1],i=t("d")-t("a")+wi[0],r=Math.hypot(e,i),s=Math.sin(U.yaw),o=Math.cos(U.yaw),a=Xt.floor(U.x,U.z),l=0,c=t("c")||t("control");if((r>.01||Wi)&&!on.open&&(U.sit=null),r>.01&&!on.open){let w=(i*o-e*s)/r,R=(-i*s-e*o)/r,L=Q(U.x+w,U.z+R)-a,F=n*(a<-.75?3.9:c?1.85:t("shift")||Math.hypot(...wi)>.94?9:4.2)*Math.min(1,r)/Math.hypot(1,U.swimming||U.airborne?0:L),{distance:W}=Qr(U,F*w,F*R,Xt.walls,Xt.onDeck);l=F>0?Math.min(1,r)*W/F:0,Ax+=W*2.56,a=Xt.floor(U.x,U.z)}if(!on.open){let w=ip(U,a,n,{jump:Wi,up:t(" "),down:c,crouch:c});Wi=!1,(w||yx(U,n,l))&&(Ja(!0),a=Xt.floor(U.x,U.z),Qt((w?"Out of air":"You died")+" \xB7 Returned to "+(U.tent?"your tent":"First Light")))}Xt.draw(),Xt.turn(n),Ka.draw(n,Pn),Xi.draw(n,Pn),ja.draw(n,Pn,Xi.others),Vh.draw(n,Pn),Qa.draw(n,Pn),ds.draw(n,Pn,Ze),kx.draw(U.x,U.z,Mi.picked,Date.now()),U.light==="torch"&&(U.lightUntil-=Og(ds.list,U,n));let h=Pg(U,Date.now());h&&Qt(h,3);let f=Vg(U,n,U.swimming||Xt.floor(U.x,U.z)<-.35);f&&Qt(f,3),U.cooties!==yd&&(yd=U.cooties,rt("goo").style.opacity=(yd||0)*.2);let u=Wg(U,n,{ground:Q(U.x,U.z),wet:U.swimming||Xt.floor(U.x,U.z)<-.35,night:ac(qi.read().hour).night,fire:Hg(Xt.pieces,Si,U.x,U.z,Date.now()),roof:xh(Xt.pieces,U.x,U.z),torch:U.light==="torch"});u==="frozen"?(Ja(!0),U.warmth=100,Qt("You got too cold \xB7 You woke at "+(U.tent?"your tent":"First Light"),5)):u&&Qt(u,4),U.look=Ze;let d=[{id:"me",x:U.x,y:U.y,z:U.z,yaw:U.yaw,sit:U.sit,crouch:U.crouch,look:Ze,light:U.light,lightUntil:U.lightUntil},...[...oi].map(([w,R])=>({id:w,x:R.avatar.position.x,y:R.avatar.position.y,z:R.avatar.position.z,yaw:R.avatar.rotation.y,sit:null,crouch:R.data.crouch,look:R.data.look,light:R.data.light}))];Ox=Bx.draw(Xt.pieces,Si,U,Date.now(),Pn,d),Vx.draw(d,U,ds.hunger(),Pn),Kx?.draw(U,qi.read()),ai.draw(n,Pn,Sr),vo.draw(U);let m=Nx(U.x,U.z),x=Math.max(0,-U.y-hi),g=rt("airPanel");if(g.hidden=!(U.swimming||U.air<So),!g.hidden){rt("oxygen").value=U.air;let w=U.air<9&&U.under;g.classList.toggle("urgent",w);let R=U.under?(w?"Low air \xB7 ":"")+"Air "+Math.ceil(U.air)+" s \xB7 "+x.toFixed(1)+" m \xB7 Hold Space / Rise":U.air<So?"Breathing \xB7 "+Math.ceil(U.air)+" s":"Swimming \xB7 C to dive \xB7 Space to rise";rt("airText").textContent!==R&&Le("airText",R)}rt("lift").textContent!==(U.swimming?"Rise":"Jump")&&(Le("lift",U.swimming?"Rise":"Jump"),Le("dive",U.swimming?"Dive":"Duck")),Yt.under.value=U.under?1:0;let p=U.y;Ga.position.set(U.x,p,U.z);let _=Number.isFinite(U.sit);Ga.rotation.y=_?U.sit:U.yaw,zh+=((_?.72:0)-zh)*(1-Math.exp(-n*5)),Ga.stride(Ax,l,U,Pn);let y=Fh||U.under||xh(Xt.pieces,U.x,U.z),v=4.35*Math.cos(Ze),S=y?1:gm(U.x,U.z,v*s,v*o,Xt.walls);xo=Math.min(S,xo+(1-xo)*(1-Math.exp(-n*7)));let M=y?0:4.35*xo,A=1-ye(.65,2.6,M);if(Ga.visible=!y&&M>.85,p-=Math.max(U.crouch*.54,zh),ge.position.set(U.x+M*s*Math.cos(Ze),U.under?Math.min(-.07,p+hi):Math.max(.09,p+(y?hi:2.08)-M*Math.sin(Ze)),U.z+M*o*Math.cos(Ze)),!y){for(let R=1;R<=9;R++){let L=M*R/9,F=U.x+L*s*Math.cos(Ze),W=U.z+L*o*Math.cos(Ze);if(Q(F,W)+.42-(p+2.08-L*Math.sin(Ze))>.36&&R>2){ge.position.x=F,ge.position.z=W;break}}let w=Math.hypot(ge.position.x-U.x,ge.position.z-U.z);ge.position.y=Math.max(.44,Xt.floor(ge.position.x,ge.position.z)+.44,p+2.08-A*(2.08-hi)-w*Math.tan(Ze))}ge.rotation.order="YXZ";let C=Math.hypot(ge.position.x-U.x,ge.position.z-U.z),b=y?Ze:Math.atan2(p+1.25-ge.position.y,C)+Math.atan2(.83,M);y||(b-=.15*(1-ye(2.8,3.4,C)),b+=(Ze-b)*A),ge.rotation.set(b,U.yaw,0),ge.updateMatrixWorld();for(let w of oi.values()){let{avatar:R,tag:L}=w,F=w.track.read(w.clock.then(performance.now())),W=1-Math.exp(-n*14);R.position.x=F.x,R.position.z=F.z;let D=Q(R.position.x,R.position.z),O=Number.isFinite(w.data.y)?Math.max(D,F.y):Math.max(-1.31,D);R.position.y+=(O-R.position.y)*W;let G=Number.isFinite(F.sit)?F.sit:F.yaw;R.rotation.y+=Math.atan2(Math.sin(G-R.rotation.y),Math.cos(G-R.rotation.y))*W,w.walked+=F.pace*n*2.56,R.stride(w.walked,Math.min(1,F.pace/2.2),{...F,light:w.data.light},Pn);let P=R.position.clone();P.y+=2.13,P.project(ge),L.hidden=Math.abs(P.z)>1||R.position.distanceTo(ge.position)>80,L.style.left=(P.x+1)*50+"%",L.style.top=(1-P.y)*50+"%"}return m}function si(n){let t=xd?Math.min(.1,(n-xd)*.001):0;xd=n,Pn+=t,Yt.time.value=Pn;let e=JS(t),i=[U.x,U.z,U.yaw,Math.round(xo*1e3),U.y,Math.round(U.crouch*100),Math.round(zh*50),e,Ze,Fh,U.tent?.x,U.tent?.z,YS(),innerWidth,innerHeight,ps,Kt.resolution,Kt.fov,oi.size,Ha.size,Xt.stamp,Ka.stamp,Xi.stamp,ja.stamp,Vh.stamp,Qa.stamp,ai.stamp,kx.stamp,Vx.stamp,ds.stamp,Ox].join("|");if(yo&&i===si.sig&&go>=1&&(!oi.size||n-si.at<460)){n-(si.lastHud||0)>300&&(bd(),si.lastHud=n),requestAnimationFrame(si);return}if(si.at=n,si.sig=i,(go%6===0||yo)&&bd(),!U.under&&(ps||yo||on.open||go%2===0||Math.abs(U.yaw-(si.lastYaw||0))>.05)){si.lastYaw=U.yaw;let r=ge.getWorldDirection(new N);r.y*=-1,_i.position.copy(ge.position),_i.position.y*=-1,_i.up.set(0,-1,0),_i.lookAt(r.add(_i.position)),$a.visible=!1,vi.setRenderTarget(Td),vi.render(Ie,_i),vi.setRenderTarget(null),$a.visible=!0}vi.render(Ie,ge),go++,go===1&&(rt("load").style.display="none"),requestAnimationFrame(si)}requestAnimationFrame(si);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
