(()=>{async function Kd(n,t,e=fetch){if(n!=="http:"&&n!=="https:")return!1;try{let i=performance.now(),r=await e("/trail/info");if(!r.ok)return!1;let s=await r.json();return s?.farwater!==!0?!1:(t.sample(s.elapsedMs,i),!0)}catch{return!1}}var zt=(n,t=0,e=1)=>Math.max(t,Math.min(e,n)),de=(n,t,e)=>n+(t-n)*e,tu=n=>n*n*(3-2*n),ye=(n,t,e)=>tu(zt((e-n)/(t-n)));function fe(n,t){let e=Math.imul(n,1597334677)^Math.imul(t,3812015801)^947;return e=Math.imul(e^e>>>16,2146121005),e=Math.imul(e^e>>>15,2221713035),((e^e>>>16)>>>0)/4294967296}function Ue(n,t){let e=Math.floor(n),i=Math.floor(t),r=tu(n-e),s=tu(t-i);return de(de(fe(e,i),fe(e+1,i),r),de(fe(e,i+1),fe(e+1,i+1),r),s)}var ui=n=>46+Math.sin(n*.049)*11+Math.sin(n*.017)*28;function Pr(n,t){return 1-Math.abs(Ue(n,t)*2-1)}function Q(n,t){let e=n+Ue(t*.005,n*.005)*80-40,i=t+Ue(n*.006,t*.006)*60-30,r=Math.sqrt(n*n*.68+(t+155)**2),s=r-142+26*(Ue(n*.012,t*.012)-.5)+6*(Ue(n*.04,t*.04)-.5),o=Ue(n*.009,t*.009),a=Ue(t*.028,n*.028),l=Ue(n*.106,t*.106),c=s*.218+(o-.5)*ye(0,55,s)*18+1.7*(a-.5)+.44*(l-.5),u=6+(Ue(e*.0022,i*.0022+31)-.29)*120+20*(o-.5)+4*(a-.5)+.6*(l-.5),f=Pr(e*.0027+1,i*.0027),d=Pr(e*.0067,i*.0067),m=Pr(e*.017,i*.017),x=Math.max(0,1-Math.hypot(e+114,(i+633)*1.05)/278,.82-Math.hypot(e+232,i+588)/235,.73-Math.hypot(e-25,i+575)/206,.69-Math.hypot(e-132,i+685)/211,.91-Math.hypot(e-387,i+479)/300,.88-Math.hypot(e+496,i+324)/295,.76-Math.hypot(e-403,i-168)/300),g=Math.max(x,ye(.48,.9,Ue(i*.0015,e*.0015))*ye(330,780,r)*.84),p=g*(138+150*f+87*d+53*m+28*Pr(e*.052,i*.052)+5*Pr(n*.12,t*.12)),_=de(c,u,ye(186,330,r))+p*.91,y=ye(160,258,r)*(1-ye(254,370,r));if(_+=y*(20+19*o+14*a+4*l)*(1-ye(-120,0,t)),_+=g*23*(Pr((n+o*24)*.07,t*.014)-.45),t<-245&&t>-500&&(_+=ye(-245,-332,t)*(1-ye(-330,-500,t))*(10+32*Pr(e*.007,i*.004))),t>-90&&t<450){let v=Math.abs(n-ui(t))+(a-.5)*3;_=de(_,Math.min(_,-1.12+.3*v+.008*v*v+.4*(l-.5)),(1-ye(310,450,t))*ye(-90,-26,t)*(1-ye(14,42,v)))}return _}var jd=(n,t)=>Q(n,t)<.68;function eu(n,t){let e=Q(n,t);return e>150?"High snowfields":e>82?"Alpine ridge":e<0?"Open water":e<2?"Water\u2019s edge":Ue(n*.008+31,t*.008)>.54?"Fir forest":n>180?"Golden steppe":"Wildflower meadow"}var Ji=[["First Light",0,0,0],["Willow Run",63,70,-.42],["West Bluff",-212,-106,1.23],["Crown Peak",-93,-625,3.15],["Sunlit Pass",336,-318,-1.15],["South Wood",-75,185,0],["Loch Sentinel",-117,129,1.93]],hc=(n,t)=>n>-1480&&n<-100&&t>-290&&t<760&&Math.sqrt(n*n*.68+(t+155)**2)>250&&Q(n,t)<0;function Ki(n,t){let e=Math.round(n/68),i=Math.round(t/68),r=[];for(let s=e-2;s<=e+2;s++)for(let o=i-2;o<=i+2;o++){let a=s*68+36*fe(s,o)-18,l=o*68+36*fe(o,s+26)-18;!s&&!o&&(a=-5,l=-5);let c=Q(a,l);c>.5&&r.push({id:s+":"+o,x:a,z:l,y:c,d:Math.hypot(a-n,l-t)})}return r.sort((s,o)=>s.d-o.d)}var dn=96,uc=(n,t)=>Ue(n*.25,t*.25),ji=(n,t)=>{let e=fe(n,t)*2147483647|0;return()=>(e=Math.imul(e,1664525)+1013904223>>>0)/4294967296},Mn=(n,t)=>Ue(n*.008+31,t*.008);function fc(n,t,e=ji(n+658,t),i=395){let r=[],s=n*dn,o=t*dn;function a(l,c,h,u,f,d,m=!1){r.push({x:l,y:c,z:h,size:u,angle:f,shade:d,planted:m,radius:.045+u*.013})}for(let l=0;l<i;l++){let c=s+e()*dn,h=o+e()*dn,u=e(),f=e(),d=e()*Math.PI,m=e(),x=Mn(c,h);if(u>Math.max(h<-240?.48:.11,(x-.29)*1.8)||Math.abs(c)<5+Math.max(0,-h)*.67&&h>-58&&h<12)continue;let g=Q(c,h);if(g<1.3||g>108+m*23||Math.hypot(c-63,h-70)<6)continue;let p=5+f*10+3*x;a(c,g-.59,h,p,d,m)}if(n===0&&t===-1||n===-1&&t===-1)for(let[l,c,h]of[[-6.5,-3.7,12],[-8.4,-4.8,8],[7.2,-4.4,11],[8.6,-3.7,14],[6.9,-6.3,6.3],[-9.3,-6.6,15]])Math.floor(l/dn)===n&&a(l,Q(l,c)-.32,c,h,0,.55,!0);return r}var Fy=["north","northeast","east","southeast","south","southwest","west","northwest"];function Dr(n,t){return(Math.atan2(n,-t)*180/Math.PI+360)%360}var Lr=n=>Fy[Math.round(n/45)%8];function Qd(n,t){return t>-26&&t<310&&Math.abs(n-ui(t))<14}var tp=(n,t)=>hc(n,t)?{name:"Loch Sentinel"}:{};function ep(n,t,e=40){if(Q(n,t)<0)return{distance:0,bearing:null,toward:"here",flowing:Qd(n,t),...tp(n,t)};for(let i=2;i<=e;i+=2){let r=Math.max(16,Math.ceil(i*1.6)),s=null;for(let o=0;o<r;o++){let a=o/r*Math.PI*2,l=Math.sin(a)*i,c=-Math.cos(a)*i;if(Q(n+l,t+c)<0){let h=Dr(l,c);s||(s={distance:i,bearing:Math.round(h),toward:Lr(h),flowing:Qd(n+l,t+c),...tp(n+l,t+c)})}}if(s)return s}return null}function ru(n){let t=7.25+Math.max(0,n)*24/18e6,e=1+Math.floor(t/24),i=t%24,r=i<5?"night":i<7?"dawn":i<11?"morning":i<14?"midday":i<17?"afternoon":i<19?"dusk":"night";return{day:e,hour:i,phase:r}}var np=({day:n,hour:t})=>((n-1)*24+t-7.25)*18e6/24;function ip({day:n,hour:t,phase:e}){let i=Math.floor(t*60+1e-8)%1440,r=l=>String(l).padStart(2,"0"),s=op({day:n,hour:t}),a=t<5||t>=19?` \xB7 ${s}`:/^(full|new)/.test(s)?` \xB7 ${s} tonight`:"";return`Day ${n} \xB7 ${r(Math.floor(i/60))}:${r(i%60)} \xB7 ${e}${a}`}function rp(n,t=Date.now,e=()=>performance.now()){let i;return{sample(r,s){if(!Number.isFinite(r)||r<0)return;let o=e(),a=Math.max(0,o-s);if(i!==void 0&&a>2e3)return;let l=o-r-a/2;(i===void 0||Math.abs(l-i)>250)&&(i=l)},read(){return ru(i===void 0?t()-n:e()-i)}}}var nu=8,sp=10,ky=["full moon","waning gibbous","last quarter","waning crescent","new moon","waxing crescent","first quarter","waxing gibbous"],iu=(n,t)=>(n%t+t)%t,op=({day:n,hour:t})=>ky[iu((t<5?n-1:n)-sp,nu)];function Oy({day:n,hour:t}){let e=iu(n-1+t/24-sp,nu)/nu,i=dc(iu(t-24*e,24)),r=(1+Math.cos(2*Math.PI*e))/2,s=Math.min(1,Math.max(0,(.06-i.y)/.26));return{x:-i.x,y:-i.y,z:-i.z,age:e,lit:r,light:r*s*s*(3-2*s)}}function dc(n){let t=(n-6)*Math.PI/12,e=Math.sin(t),i=r=>(r=Math.min(1,Math.max(0,r)),r*r*(3-2*r));return{x:Math.cos(t),y:.95*e,z:1.1*e-.88,dusk:1-i(Math.abs(e)/.44),night:1-i((e+.26)/.33)}}function By({day:n,hour:t}){return((n-1)*24+t-7.25)*18e6/24e3*95e-5%10}function ap(n,t=0){let e=t===1?17.5:t===2?7.25:n.hour;return{...dc(e),drift:By(n),moon:Oy({day:n.day,hour:e})}}var Ao=1e3,Ms={wolf:{name:"a wolf howling",slot:480*Ao,chance:.6,reach:2400,shy:260,long:9,hours:[18.5,6.75]},pack:{name:"wolves howling together",reach:2400,shy:260,long:28,hours:[18.5,6.75]},owl:{name:"an owl calling",slot:80*Ao,chance:.12,reach:480,shy:14,long:4,hours:[19,5.5],cell:170,share:.75},thrush:{name:"a thrush singing",slot:42*Ao,chance:.55,reach:170,shy:8,long:10,hours:[4.75,8.5,16.5,19.25],cell:110,share:.6}},Eo=[[-620,-420],[620,-520],[520,420],[-250,700],[-900,-300]],Vy=(n,t)=>{for(let e=0;e<n.length;e+=2){let[i,r]=[n[e],n[e+1]];if(i<r?t>=i&&t<r:t>=i||t<r)return!0}return!1},su=["wolf","owl","thrush"],pn=(n,t,e,i)=>fe(t*31+i,su.indexOf(n)*7919+e);function Gy(n,t,e){let{cell:i,share:r}=Ms[n],s=su.indexOf(n)*101;if(fe(t+s,e-s)>r)return null;for(let o=0;o<6;o++){let a=(t+.1+.8*fe(t*13+o,e+57))*i,l=(e+.1+.8*fe(t+91,e*13+o+s))*i,c=Q(a,l);if(c>1.3&&c<105&&Mn(a,l)>.52)return{x:a,y:c+7,z:l,who:(t&1023)<<10|e&1023}}return null}var vs=new Map;function Hy(n,t,e){let{cell:i,reach:r}=Ms[n],s=[];for(let o=Math.floor((t-r)/i);o<=Math.floor((t+r)/i);o++)for(let a=Math.floor((e-r)/i);a<=Math.floor((e+r)/i);a++){let l=n+o+","+a;vs.has(l)||(vs.size>4e3&&vs.clear(),vs.set(l,Gy(n,o,a))),vs.get(l)&&s.push(vs.get(l))}return s}function*Wy(n){let{slot:t,chance:e}=Ms.wolf;if(pn("wolf",n,0,0)>e)return;let i=n*t+pn("wolf",n,0,1)*t*.75,r=Math.floor(pn("wolf",n,0,2)*Eo.length),s=1+Math.floor(pn("wolf",n,0,3)*3.4);for(let o=0;o<s;o++){let[a,l]=Eo[r],c=(pn("wolf",n,o,4)-.5)*90,h=(pn("wolf",n,o,5)-.5)*90;yield{at:i,x:a+c,y:Q(a+c,l+h)+1,z:l+h,id:`wolf:${n}:${o}`},i+=(10+9*pn("wolf",n,o,6))*Ao,pn("wolf",n,o,7)<.45&&(r=(r+1+Math.floor(pn("wolf",n,o,8)*(Eo.length-1)))%Eo.length)}if(pn("wolf",n,0,10)<.3){let[o,a]=Eo[r];yield{at:i+4*Ao,x:o,y:Q(o,a)+1,z:a,id:`wolf:${n}:pack`,kind:"pack"}}}function Xy(n,t){let{reach:e,shy:i}=Ms[n];return t>=e||t<i?0:(1-t/e)**1.4}function cp(n,t,e,i){let r=[];function s(o,a,l){if(a.at<=n||a.at>t||a.at<0||!Vy(Ms[o].hours,ru(a.at).hour))return;let c=Math.hypot(a.x-e,a.z-i),h=Xy(o,c);h>.03&&r.push({...a,kind:o,d:c,loud:h,seed:l})}for(let o of su){let{slot:a,chance:l}=Ms[o];for(let c=Math.max(0,Math.floor(n/a)-1);c<=Math.floor(t/a);c++)if(o==="wolf")for(let h of Wy(c))s(h.kind||o,h,pn("wolf",c,1,9));else for(let h of Hy(o,e,i))pn(o,c,h.who,0)>l||s(o,{at:(c+.85*pn(o,c,h.who,1))*a,x:h.x,y:h.y,z:h.z,id:`${o}:${c}:${h.who}`},pn(o,c,h.who,2))}return r.sort((o,a)=>o.at-a.at)}function ou(n,t,e){let i=n.createBuffer(1,Math.floor(n.sampleRate*t),n.sampleRate);return e(i.getChannelData(0),n.sampleRate),i}function ws(n,t){let e=t.x-n.x,i=t.z-n.z,r=Math.cos(n.yaw),s=Math.sin(n.yaw);return{x:e*r-i*s,y:(t.y??0)-(n.y??0),z:e*s+i*r}}function lp(n){let t=n.createPanner(),e=n.createGain();t.panningModel="HRTF",t.distanceModel="inverse",t.refDistance=1.8,t.rolloffFactor=1.3,e.gain.value=0;let i=ou(n,11,(s,o)=>{for(let a=0;a<90;a++){let l=Math.floor(Math.random()*(s.length-o*.06)),c=.12+.75*Math.random()**4,h=o*(.0015+.009*Math.random());for(let u=0;u<h*6;u++)s[l+u]+=(Math.random()*2-1)*c*Math.exp(-u/h)}}),r=ou(n,7,s=>{let o=0;for(let a=0;a<s.length;a++)o+=(Math.random()*2-1-o)*.022,s[a]=o*(1.7+.5*Math.sin(a/s.length*Math.PI*6))});for(let[s,o]of[[i,.8],[r,.75]]){let a=n.createBufferSource(),l=n.createGain();a.buffer=s,a.loop=!0,l.gain.value=o,a.connect(l).connect(e),a.start()}return e.connect(t).connect(n.destination),{out:t,gain:e,audio:n}}function mc(n,t="sounds/squirrel.ogg",e=2.5){let i=n.createPanner(),r=n.createGain();return i.panningModel="HRTF",i.distanceModel="inverse",i.refDistance=e,i.rolloffFactor=1.2,r.gain.value=0,r.connect(i).connect(n.destination),fetch(t).then(s=>s.ok?s.arrayBuffer():Promise.reject(s.status)).then(s=>n.decodeAudioData(s)).then(s=>{let o=n.createBufferSource();o.buffer=ou(n,Yy(s.duration),a=>Zy(a,s)),o.loop=!0,o.connect(r),o.start()}).catch(()=>{}),{out:i,gain:r,audio:n}}var qy=[{rate:1,rest:1.1},{rate:1.05,rest:.6},{rate:.96,rest:2.2},{rate:1.02,rest:1.6}],hp=n=>n>8?[{rate:1,rest:.8}]:qy,Yy=n=>hp(n).reduce((t,{rate:e,rest:i})=>t+n/e+i,0);function Zy(n,t){let e=0,i=t.getChannelData(0),r=t.sampleRate;for(let{rate:s,rest:o}of hp(i.length/r)){let a=Math.floor((i.length-1)/s),l=r*.03;for(let c=0;c<a&&e+c<n.length;c++){let h=c*s,u=Math.floor(h),f=Math.min(1,c/l,(a-c)/l);n[e+c]=(i[u]+(i[u+1]-i[u])*(h-u))*f}e+=a+Math.floor(o*r)}}var Ei={count:12,long:1.4,reach:1.9,beat:.85};function up(n=Math.random){let t=null,e=0,i=-1/0,r=-1;return(s,o)=>{let a=t?Math.hypot(s.x-t.x,s.y-t.y,s.z-t.z):0;return s.under&&!t?.under&&(e=Ei.reach),t={x:s.x,y:s.y,z:s.z,under:s.under},!s.under||a>5||(e=Math.min(e+a,Ei.reach),!a||e<Ei.reach||o-i<Ei.beat)?null:(e=0,i=o,r=(r+1+Math.floor(n()*(Ei.count-1)))%Ei.count,r)}}function fp(n){if(!(n>0))return{shallow:0,deep:0};let t=ye(2.5,13,n);return{shallow:1-.65*t,deep:t}}var pc=new Map;async function dp(n,t,e,i,r,s=6){try{pc.has(t)||pc.set(t,fetch(t).then(h=>h.ok?h.arrayBuffer():Promise.reject(h.status)).then(h=>n.decodeAudioData(h)));let o=n.createBufferSource(),a=n.createGain(),l=n.createPanner(),c=ws(e,i);o.buffer=await pc.get(t),l.panningModel="HRTF",l.distanceModel="inverse",l.refDistance=s,l.rolloffFactor=1.2,l.positionX.value=c.x,l.positionY.value=c.y,l.positionZ.value=c.z,a.gain.value=r,o.connect(a).connect(l).connect(n.destination),o.onended=()=>l.disconnect(),o.start()}catch{pc.delete(t)}}function bs({out:n,gain:t,audio:e},i,r,s){let o=e.currentTime;if(t.gain.setTargetAtTime(r?s*(i.under?.12:.9):0,o,.25),!r)return;let a=ws(i,r);n.positionX.setTargetAtTime(a.x,o,.06),n.positionY.setTargetAtTime(a.y,o,.06),n.positionZ.setTargetAtTime(a.z,o,.06)}var pp=n=>ye(4.8,6,n)*(1-ye(18,19.4,n))*(1-.5*ye(8,11,n));var Co=30,zr=-1.31,fi=1.62;function au(n,t){Object.assign(n,{y:Math.max(t,zr),vy:0,air:Co,swimming:t<zr,under:!1,airborne:!1,crouch:0})}function mp(n,t,e,{jump:i=!1,up:r=!1,down:s=!1,crouch:o=!1}={}){let l=Math.max(0,-t)>-zr,c=Math.max(t,zr);if(Number.isFinite(n.y)||au(n,t),i&&!n.airborne&&!n.swimming&&!l&&t>-.65&&(n.vy=5.35,n.airborne=!0),n.airborne&&(n.y+=n.vy*e-5.6*e*e,n.vy-=11.2*e,n.y<=c&&n.vy<=0&&(n.y=c,l||(n.landed=-n.vy),n.vy=0,n.airborne=!1)),n.swimming=l&&!n.airborne,!n.airborne)if(n.swimming){let h=r?3.6:s?-2.65:0;n.y=zt(Math.min(n.y,zr)+h*e,t,zr),!r&&!s&&n.y>-fi&&(n.y=Math.min(zr,n.y+e*1.2))}else n.y=t;return n.crouch+=((o&&t>-.48&&!n.airborne?1:0)-n.crouch)*(1-Math.exp(-e*15)),n.under=n.swimming&&n.y+fi<0,n.air=zt(n.air+e*(n.under?-1:8),0,Co),n.air<=0}var gc=Math.PI*2,xp=n=>n*n*(3-2*n);function gp(n,t){if(t<=n[0][0])return n[0][1];for(let e=1;e<n.length;e++)if(t<n[e][0]){let[i,r]=n[e-1],[s,o]=n[e];return r+(o-r)*xp((t-i)/(s-i))}return n.at(-1)[1]}function Ro(n,t,e,{seconds:i,pitch:r,loud:s,tones:o,throat:a,waver:l=0,speed:c=5,breath:h=0,rough:u=0,wander:f=6e-4},d){let m=Math.floor(i*t),x=Math.floor(e*t),g=d()*gc,p=o.slice(),_=0,y=0,v=0,S=0,M=0;for(let E=0;E<m&&x+E<n.length;E++){let C=E/t;y+=(d()-.5)*f-y*4e-4,M+=(d()*2-1-M)*.004;let b=gp(r,C)*(1+l*Math.sin(gc*c*C+g)+y+M*u*.12);if(_+=gc*b/t,a&&E%64===0)for(let R=0;R<o.length;R++){p[R]=0;for(let[z,F,W]of a)p[R]+=o[R]*W*Math.exp(-(((b*(R+1)-z)/F)**2))}let w=0;for(let R=0;R<o.length;R++)b*(R+1)<t*.46&&(w+=p[R]*Math.sin(_*(R+1)+M*u*(R+1)*4));v+=(d()*2-1-v)*.25,S+=(v-S)*.2,n[x+E]+=(w*(1+M*u*5)+(v-S*.5)*h)*gp(s,C)}}var xc=(n,t)=>new Float32Array(Math.floor(n*t));function Ss(n,t=.9){let e=0;for(let i of n)e=Math.max(e,Math.abs(i));if(e)for(let i=0;i<n.length;i++)n[i]*=t/e;return n}function yp(n,t){let e=560*(.86+.28*t()),i=.4+.2*t(),r=2.7+1.5*t(),s=i+r,o=s+1.4+.5*t(),a=[[0,e*.5],[i,e]],l=xc(o+.1,n);for(let c=i+.5;c<s;c+=.35+.5*t())a.push([c,e*(1+(t()-.5)*.1-.05*(c-i)/r)]);return a.push([s,e*.93],[o,e*.45]),Ro(l,n,0,{seconds:o,pitch:a,loud:[[0,0],[i*.5,.4],[i+.3,.9],[i+r*.5,1],[s,.7],[o,0]],tones:[1,.55,.35,.16,.07],throat:[[430,300,1],[980,380,.6],[1900,600,.35]],waver:.003,speed:4.5,breath:.05,rough:.35,wander:.002},t),Ss(l)}function _p(n,t){let e=300+60*t(),i=xc(4,n);for(let[r,s,o,a]of[[0,.34,1,.75],[.62,.13,1.02,.6],[.82,.42,1.06,1],[1.85,.44,1,.9],[2.85,.5,.98,.85]])Ro(i,n,r,{seconds:s,pitch:[[0,e*o*.93],[s*.3,e*o],[s,e*o*.92]],loud:[[0,0],[s*.22,a],[s*.65,a*.8],[s,0]],tones:[1,.1,.03],breath:.1},t);return Ss(i)}function vp(n,t){let e=xc(10,n),i=0;for(let r=0;r<3;r++){let s=[1950,2650,2250,3e3][Math.floor(t()*4)]*(.96+.08*t()),o=.42+.2*t();Ro(e,n,i,{seconds:o,pitch:[[0,s*.99],[.06,s],[o,s*.995]],loud:[[0,0],[.09,.7],[o*.7,.8],[o,0]],tones:[1,.04],breath:.02},t);let a=i+o-.02,l=[1.5,1.26,1.68,1.34,1.89,1.41],c=5+Math.floor(t()*4);for(let h=0;h<c;h++){let u=s*l[Math.floor(t()*6)],f=u*(t()<.5?1.16:.84),d=.07+.13*t(),m=(.35+.5*t())*(1-h/(c+2));Ro(e,n,a,{seconds:d,pitch:[[0,u],[d*.45,f],[d,u*1.02]],loud:[[0,0],[d*.35,m],[d,0]],tones:[1,.05],waver:.012,speed:27+14*t(),breath:.02},t),t()<.6&&Ro(e,n,a+.015,{seconds:d,pitch:[[0,f*1.26],[d,u*1.31]],loud:[[0,0],[d*.5,m*.4],[d,0]],tones:[1]},t),a+=d*(.75+.5*t())}i+=2.7+.8*t()}return Ss(e)}function Mp(n,t,e){let i=Math.floor(t*.8),r=Math.floor(n*t),s=new Float32Array(r+i);e(s,t);for(let o=0;o<i;o++){let a=o/i;s[o]=s[o]*Math.sqrt(a)+s[r+o]*Math.sqrt(1-a)}return Ss(s.slice(0,r),.8)}var wp=(n,t)=>Mp(11,n,e=>{let i=0,r=0;for(let s=0;s<e.length;s++)i+=(t()*2-1-i)*.16,r+=(i-r)*.03,e[s]=(i-r)*(.34+.07*Math.sin(s/n*1.9)+.05*Math.sin(s/n*5.3));for(let s=0;s<e.length/n*46;s++){let o=Math.floor(t()*(e.length-n*.12)),a=320+1250*t()**1.8,l=n*(.006+.02*t()),c=.03+.2*t()**3,h=(.15+.5*t())/(l*5),u=0;for(let f=0;f<l*5;f++)u+=gc*a*(1+h*f)/n,e[o+f]+=Math.sin(u)*c*Math.min(1,f/(n*.0015))*Math.exp(-f/l)}}),bp=(n,t)=>Mp(17,n,e=>{let i=0;for(;i<e.length/n-1;){let r=.4+.6*t(),s=1.5+.9*t(),o=0,a=0;for(let l=0;l<s*n;l++){let c=Math.floor(i*n)+l;if(c>=e.length)break;let h=l/(s*n),u=h<.3?xp(h/.3):(1-(h-.3)/.7)**2;o+=(t()*2-1-o)*(.05+.16*u),a+=(o-a)*.02,e[c]+=(o-a)*u*r}i+=1.5+1.7*t()}});function cu(n,t,e=3.2){let i=xc(e,n),r=0;for(let o=0;o<i.length;o++){let a=o/n;r+=(t()*2-1-r)*(.5*Math.exp(-a*1.6)+.05)*(22050/n),i[o]=r*Math.exp(-a*2.1)*Math.min(1,a/.03)}for(let o=0;o<7;o++){let a=Math.floor((.22+1.9*t())*n),l=1.1*Math.exp(-a/n);for(let c=0;c<n*.03&&a+c<i.length;c++)i[a+c]+=(t()*2-1)*l*Math.exp(-c/(n*.008))}let s=0;for(let o of i)s+=o*o;for(let o=0;o<i.length;o++)i[o]/=Math.sqrt(s);return i}var yc=22050,Sp={wolf:yp,owl:_p,thrush:vp},Tp=[["wolf","wolf-denali.mp3",0,4.4],["wolf","wolf-denali.mp3",0,8.38],["pack","wolves-fws.ogg",0,28.3],["thrush","thrush-yosemite.ogg",0,99]],$y={wolf:{gain:.17,echo:.4,dulls:900},pack:{gain:.2,echo:.3,dulls:900},owl:{gain:.36,echo:.22,dulls:260},thrush:{gain:.26,echo:.3,dulls:240}};function Ep(n,t=()=>1){let e=n.createBiquadFilter(),i=n.createGain(),r=n.createConvolver(),s=Math.random;e.type="lowpass",e.frequency.value=2e4,i.connect(e).connect(n.destination);let o=(L,O=yc)=>{let G=n.createBuffer(L.length,L[0].length,O);return L.forEach((D,X)=>G.copyToChannel(D,X)),G},a=Object.fromEntries(["wind","streams","animals"].map(L=>[L,n.createGain()]));for(let L in a)a[L].connect(i);r.normalize=!1;let l=n.sampleRate;r.buffer=o([cu(l,s),cu(l,s)],l),r.connect(a.animals);let c=()=>{let L=n.createPanner();return L.panningModel="HRTF",L.rolloffFactor=0,L};function h(L,O,G,D=.06){let X=ws(O,G),$=Math.hypot(X.x,X.y,X.z)||1,nt=n.currentTime;L.positionX.setTargetAtTime(X.x/$,nt,D),L.positionY.setTargetAtTime(X.y/$,nt,D),L.positionZ.setTargetAtTime(X.z/$,nt,D)}function u(L,O){let G=n.createBufferSource(),D=n.createGain();return G.buffer=o([L]),G.loop=!0,D.gain.value=0,G.connect(D).connect(O),G.start(0,s()*G.buffer.duration),D}let f=new Float32Array(yc*9);for(let L=0;L<f.length;L++)f[L]=s()-.5;let d=[{type:"lowpass",hz:300,sway:.4,every:9.2},{type:"bandpass",hz:1150,sway:.35,every:6.1}].map(({type:L,hz:O,sway:G,every:D})=>{let X=n.createBiquadFilter(),$=n.createOscillator(),nt=n.createGain();return X.type=L,X.frequency.value=O,X.Q.value=.5,$.frequency.value=1/D,nt.gain.value=O*G,$.connect(nt).connect(X.frequency),$.start(),X.connect(a.wind),u(f,X)}),m=[{flowing:!0,make:wp,reach:38,gain:.5},{flowing:!1,make:bp,reach:16,gain:.3}].map(L=>{let O=c();return O.connect(a.streams),{...L,p:O,level:u(L.make(yc,s),O)}}),x=(L,O)=>fetch("sounds/"+L).then(G=>G.ok?G.arrayBuffer():Promise.reject(G.status)).then(G=>n.decodeAudioData(G)).then(G=>{let D=n.createBufferSource(),X=n.createGain();return X.gain.value=0,D.buffer=G,D.loop=!0,D.connect(X).connect(O),D.start(0,s()*G.duration),X}).catch(()=>null),g=null,p=null,_=null;x("forest-day.ogg",a.animals).then(L=>g=L),x("underwater.ogg",n.destination).then(L=>p=L),x("deep.ogg",n.destination).then(L=>_=L);let y={wolf:[],owl:[],thrush:[],pack:[]},v=[1,2,3].flatMap(()=>Object.keys(Sp));function S(){let L=v.shift();L&&(y[L].push(o([Sp[L](yc,s)])),setTimeout(S,120))}S();function M(L,O,G){let D=L.sampleRate,X=Math.floor(O*D),$=Math.min(L.length-X,Math.floor(G*D)),nt=new Float32Array($),pt=D*.12;for(let Pt=0;Pt<L.numberOfChannels;Pt++){let $t=L.getChannelData(Pt);for(let Dt=0;Dt<$;Dt++)nt[Dt]+=$t[X+Dt]}Ss(nt);for(let Pt=0;Pt<$;Pt++)nt[Pt]*=Math.min(1,Pt/pt,($-1-Pt)/(pt*3));return o([nt],D)}let E={wolf:[],thrush:[],pack:[]};for(let L of new Set(Tp.map(O=>O[1])))fetch("sounds/"+L).then(O=>O.ok?O.arrayBuffer():Promise.reject(O.status)).then(O=>n.decodeAudioData(O)).then(O=>{for(let[G,D,X,$]of Tp)D===L&&E[G].push(M(O,X,$))}).catch(()=>{});let C=new Set;function b(L,O){let G=E[L.kind]?.length?E[L.kind]:y[L.kind].length?y[L.kind]:L.kind==="pack"?y.wolf:[];if(!G.length)return;let{gain:D,echo:X,dulls:$}=$y[L.kind],nt=n.createBufferSource(),pt=n.createBiquadFilter(),Pt=n.createGain(),$t=n.createGain(),Dt=c();nt.buffer=G[Math.floor(L.at%1009/1009*G.length)],nt.playbackRate.value=.94+.12*((L.seed*7+L.at%977/977)%1),pt.type="lowpass",pt.frequency.value=Math.max(900,9e3/(1+L.d/$)),Pt.gain.value=D*L.loud,$t.gain.value=D*L.loud*X*(.5+Math.min(1,L.d/900)),nt.connect(pt),pt.connect(Pt).connect(Dt).connect(a.animals),pt.connect($t).connect(r);let Z={p:Dt,at:L};C.add(Z),h(Dt,O,L,.001),nt.onended=()=>{C.delete(Z),Dt.disconnect(),$t.disconnect()},nt.start()}let w=null,R=up(s);fetch("sounds/strokes.ogg").then(L=>L.ok?L.arrayBuffer():Promise.reject(L.status)).then(L=>n.decodeAudioData(L)).then(L=>w=L).catch(()=>{});function z(L){let O=n.createBufferSource(),G=n.createGain();O.buffer=w,O.playbackRate.value=.94+.12*s(),G.gain.value=1.5*t("streams")*(.7+.3*s()),O.connect(G).connect(n.destination),O.onended=()=>G.disconnect(),O.start(0,L*Ei.long,Ei.long-.02)}let F=null,W=0;return{calling:C,real:E,draw(L,O){for(let{p:Z,at:tt}of C)h(Z,L,tt);let G=n.currentTime,D=R(L,G);D!==null&&w&&n.state==="running"&&z(D);for(let Z in a)a[Z].gain.setTargetAtTime(t(Z),G,.08);if(G<W||n.state!=="running")return;W=G+.25,e.frequency.setTargetAtTime(L.under?420:2e4,G,.12),i.gain.setTargetAtTime(L.under?.5:1,G,.12);let X=fp(L.under?-(L.y+fi):0),$=L.under?.4:.12;p?.gain.setTargetAtTime(1.4*X.shallow*t("streams"),G,$),_?.gain.setTargetAtTime(1.6*X.deep*t("streams"),G,$);let nt=Q(L.x,L.z),pt=nt>1?ye(.42,.62,Mn(L.x,L.z)):0,Pt=ye(30,130,nt);d[0].gain.setTargetAtTime(.12+.2*Pt,G,1.5),d[1].gain.setTargetAtTime(.012+.075*pt+.06*Pt,G,1.5),g?.gain.setTargetAtTime(.75*pp(O.hour)*(.12+.88*pt)*(1-Pt),G,2);let $t=ep(L.x,L.z);for(let Z of m){let tt=$t&&$t.flowing===Z.flowing?Math.max(0,1-$t.distance/Z.reach):0;if(Z.level.gain.setTargetAtTime(Z.gain*tt**1.7,G,.4),tt){let gt=($t.bearing??0)*Math.PI/180,Nt=Math.max($t.distance,.01);h(Z.p,L,{x:L.x+Math.sin(gt)*Nt,y:(L.y??0)-1,z:L.z-Math.cos(gt)*Nt},.3)}}let Dt=np(O);if((F===null||Dt<F-1e3||Dt-F>4e3)&&(F=Dt-250),Dt>F){for(let Z of cp(F,Dt,L.x,L.z))b(Z,L);F=Dt}}}}var Jy=60,Ky=n=>Math.max(0,Math.min(1,3.2/Math.max(n,3.2)))*Math.max(0,Math.min(1,(Jy-n)/15)),Io=16e3;function jy(n,t=Io){let e=new DataView(new ArrayBuffer(44+n.length*2)),i=(r,s)=>[...s].forEach((o,a)=>e.setUint8(r+a,o.charCodeAt(0)));return i(0,"RIFF"),e.setUint32(4,36+n.length*2,!0),i(8,"WAVEfmt "),e.setUint32(16,16,!0),e.setUint16(20,1,!0),e.setUint16(22,1,!0),e.setUint32(24,t,!0),e.setUint32(28,t*2,!0),e.setUint16(32,2,!0),e.setUint16(34,16,!0),i(36,"data"),e.setUint32(40,n.length*2,!0),n.forEach((r,s)=>e.setInt16(44+s*2,Math.max(-1,Math.min(1,r))*32767,!0)),e.buffer}function Qy(n,t=Io){if(n.length<t*.3)return!1;let e=Math.floor(t/20),i=0;for(let r=0;r+e<=n.length;r+=e){let s=0;for(let o=r;o<r+e;o++)s+=n[o]**2;Math.sqrt(s/e)>.008&&i++}return i>=4}function Ap(n,t=Io){let e=0,i=0;for(let r of n)e=Math.max(e,Math.abs(r)),i+=r*r;return{seconds:n.length/t,loud:Math.sqrt(i/(n.length||1)),peak:e}}function t_(n){let{peak:t}=Ap(n),e=t>.001?Math.min(20,.85/t):1;return e>1.05?n.map(i=>i*e):n}async function e_(n,{limit:t=4e3,every:e=40,enough:i=3,sleep:r=s=>new Promise(o=>setTimeout(o,s))}={}){let s=0;for(let o=0;o<t;o+=e){if(s=n().some(a=>a!==0)?s+1:0,s>=i)return!0;await r(e)}return!1}function Cp({say:n,toast:t,mark:e,loud:i=()=>1}){let r=new Map,s=new Map,o,a;function l(v,S){if(!o)return;let M=(s.get(v.id)||Promise.resolve()).then(()=>c(v,S)).catch(()=>{});s.set(v.id,M)}async function c(v,S){let M=await fetch("/trail/voice/"+encodeURIComponent(S));if(!M.ok)return;let E=await o.decodeAudioData(await M.arrayBuffer());if(o.state!=="running")return;let C=o.createBufferSource(),b=o.createGain(),w=o.createPanner();w.panningModel="HRTF",w.rolloffFactor=0,b.gain.value=0,C.buffer=E,C.connect(b).connect(w).connect(o.destination);let R={speaker:v,gain:b,side:w};r.set(S,R),h(R,.001),await new Promise(z=>{C.onended=z,C.start()}),r.delete(S),w.disconnect()}function h({speaker:v,gain:S,side:M},E=.08){if(!a)return;let C=v.at(),b=ws(a,C),w=Math.hypot(b.x,b.y,b.z)||1,R=o.currentTime;S.gain.setTargetAtTime(1.1*i()*Ky(w)*(a.under?.25:1),R,E),M.positionX.setTargetAtTime(b.x/w,R,E),M.positionY.setTargetAtTime(b.y/w,R,E),M.positionZ.setTargetAtTime(b.z/w,R,E)}let u;function f(v,S){let M=o?.state==="running"?o:u||=new AudioContext,E=M.createOscillator(),C=M.createGain(),b=M.currentTime;E.frequency.setValueAtTime(v,b),E.frequency.linearRampToValueAtTime(S,b+.07),C.gain.setValueAtTime(0,b),C.gain.linearRampToValueAtTime(.09,b+.008),C.gain.linearRampToValueAtTime(0,b+.08),E.connect(C).connect(M.destination),E.start(b),E.stop(b+.09)}let d=!1,m=!1,x="",g=null;async function p(){if(d||m)return;d=!0;let v;try{v=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:!0,noiseSuppression:!0,autoGainControl:!0}})}catch{return d=!1,t("The browser needs your OK to use the microphone")}let S=()=>v.getTracks().forEach(F=>F.stop());if(x=v.getAudioTracks()[0]?.label||"unnamed",!d)return S();e("One moment\u2026");let M=o||(u||=new AudioContext),E=M.createAnalyser(),C=M.createMediaStreamSource(v),b=new Float32Array(E.fftSize);await M.resume(),C.connect(E);let w=await e_(()=>d?(E.getFloatTimeDomainData(b),b):[1]);if(C.disconnect(),!d||!w){S(),e(""),d=!1,w||t("No sound from the microphone. Is it muted?");return}let R=new MediaRecorder(v),z=[];R.ondataavailable=F=>z.push(F.data),R.onstop=async()=>{S(),f(660,440),e(""),m=!0;try{await y(new Blob(z,{type:R.mimeType}))}catch{t("I couldn\u2019t catch that. Try once more, or press T to type")}m=!1,e("")},R.onstart=()=>{f(620,930),e("Listening \xB7 let go of V when you\u2019re done")},R.start(),g=R,setTimeout(()=>g===R&&_(),28e3)}function _(){d=!1;let v=g;g=null,v?.state==="recording"&&setTimeout(()=>v.state==="recording"&&v.stop(),400)}async function y(v){let S=o||new AudioContext,M=await S.decodeAudioData(await v.arrayBuffer());o||S.close();let E=new OfflineAudioContext(1,Math.max(1,Math.ceil(M.duration*Io)),Io),C=E.createBufferSource();C.buffer=M,C.connect(E.destination),C.start();let b=(await E.startRendering()).getChannelData(0),w=Ap(b);if(console.info("Microphone:",x,w.seconds.toFixed(1)+" s, loudness "+w.loud.toFixed(3)+", peak "+w.peak.toFixed(2)),!Qy(b))return t("I didn\u2019t hear anything. Hold V while you talk");e("\u2026");let R=await fetch("/trail/hear",{method:"POST",headers:{"Content-Type":"audio/wav"},body:jy(t_(b))});if(R.status===404)return t("This shore has no ears yet. Press T to type");if(!R.ok)throw Error();let{text:z}=await R.json();for(;z;){let F=z.length<=200?z:z.slice(0,z.lastIndexOf(" ",200)+1||200);n(F.trim()),z=z.slice(F.length),z&&await new Promise(W=>setTimeout(W,700))}}return{press:p,release:_,heard:l,listen:v=>o=v,draw(v){a=v;for(let S of r.values())h(S)}}}var e0=0,Wu=1,n0=2;var Xu=1,i0=2,yi=3,zi=0,un=1,Ie=2,Oi=0,Br=1,fr=2,qu=3,Yu=4,r0=5,ar=100,s0=101,o0=102,a0=103,c0=104,l0=200,h0=201,u0=202,f0=203,Wc=204,Xc=205,d0=206,p0=207,m0=208,g0=209,x0=210,y0=211,_0=212,v0=213,M0=214,dl=0,pl=1,ml=2,Vr=3,gl=4,xl=5,yl=6,_l=7,Zu=0,w0=1,b0=2,Bi=0,S0=1,T0=2,E0=3,A0=4,C0=5,R0=6,I0=7;var $u=300,qr=301,Yr=302,vl=303,Ml=304,da=306,Hs=1e3,sr=1001,qc=1002,mn=1003,P0=1004;var pa=1005;var $e=1006,wl=1007;var dr=1008,ma=1008,Kn=1009,Ju=1010,Ku=1011,js=1012,bl=1013,pr=1014,jn=1015,Qs=1016,Sl=1017,Tl=1018,to=1020,ju=35902,Qu=35899,tf=1021,ef=1022,kn=1023,Ws=1026,eo=1027,El=1028,Al=1029,nf=1030,Cl=1031;var Rl=1033,ga=33776,xa=33777,ya=33778,_a=33779,Il=35840,Pl=35841,Dl=35842,Ll=35843,zl=36196,Ul=37492,Nl=37496,Fl=37808,kl=37809,Ol=37810,Bl=37811,Vl=37812,Gl=37813,Hl=37814,Wl=37815,Xl=37816,ql=37817,Yl=37818,Zl=37819,$l=37820,Jl=37821,Kl=36492,jl=36494,Ql=36495,th=36283,eh=36284,nh=36285,ih=36286;var Vo=2300,Yc=2301,Hc=2302,Uu=2400,Nu=2401,Fu=2402;var D0=3200,L0=3201;var rf=0,z0=1,Qn="",ln="srgb",Gr="srgb-linear",Go="linear",pe="srgb";var Or=7680;var ku=519,U0=512,N0=513,F0=514,sf=515,k0=516,O0=517,B0=518,V0=519,Zc=35044,rh=35048;var of="300 es",$n=2e3,Ho=2001;var Ui=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let r=i[t];if(r!==void 0){let s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,t);t.target=null}}},en=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var lu=Math.PI/180,Wo=180/Math.PI;function or(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(en[n&255]+en[n>>8&255]+en[n>>16&255]+en[n>>24&255]+"-"+en[t&255]+en[t>>8&255]+"-"+en[t>>16&15|64]+en[t>>24&255]+"-"+en[e&63|128]+en[e>>8&255]+"-"+en[e>>16&255]+en[e>>24&255]+en[i&255]+en[i>>8&255]+en[i>>16&255]+en[i>>24&255]).toLowerCase()}function ee(n,t,e){return Math.max(t,Math.min(e,n))}function n_(n,t){return(n%t+t)%t}function hu(n,t,e){return(1-e)*n+e*t}function pi(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function _e(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var kt=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6],this.y=r[1]*e+r[4]*i+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ee(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ee(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),r=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*i-o*r+t.x,this.y=s*r+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Sn=class{constructor(t=0,e=0,i=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=r}static slerpFlat(t,e,i,r,s,o,a){let l=i[r+0],c=i[r+1],h=i[r+2],u=i[r+3],f=s[o+0],d=s[o+1],m=s[o+2],x=s[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=m,t[e+3]=x;return}if(u!==x||l!==f||c!==d||h!==m){let g=1-a,p=l*f+c*d+h*m+u*x,_=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){let S=Math.sqrt(y),M=Math.atan2(S,p*_);g=Math.sin(g*M)/S,a=Math.sin(a*M)/S}let v=a*_;if(l=l*g+f*v,c=c*g+d*v,h=h*g+m*v,u=u*g+x*v,g===1-a){let S=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=S,c*=S,h*=S,u*=S}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,r,s,o){let a=i[r],l=i[r+1],c=i[r+2],h=i[r+3],u=s[o],f=s[o+1],d=s[o+2],m=s[o+3];return t[e]=a*m+h*u+l*d-c*f,t[e+1]=l*m+h*f+c*u-a*d,t[e+2]=c*m+h*d+a*f-l*u,t[e+3]=h*m-a*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,r){return this._x=t,this._y=e,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,r=t._y,s=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(r/2),u=a(s/2),f=l(i/2),d=l(r/2),m=l(s/2);switch(o){case"XYZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"YXZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"ZXY":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"ZYX":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"YZX":this._x=f*h*u+c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u-f*d*m;break;case"XZY":this._x=f*h*u-c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u+f*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,r=Math.sin(i);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],r=e[4],s=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=i+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(s-c)*d,this._z=(o-r)*d}else if(i>a&&i>u){let d=2*Math.sqrt(1+i-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(r+o)/d,this._z=(s+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-i-u);this._w=(s-c)/d,this._x=(r+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-i-a);this._w=(o-r)/d,this._x=(s+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ee(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let r=Math.min(1,e/i);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,r=t._y,s=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+r*c-s*l,this._y=r*h+o*l+s*a-i*c,this._z=s*h+o*c+i*l-r*a,this._w=o*h-i*a-r*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,r=this._y,s=this._z,o=this._w,a=o*t._w+i*t._x+r*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*i+e*this._x,this._y=d*r+e*this._y,this._z=d*s+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=o*u+this._w*f,this._x=i*u+this._x*f,this._y=r*u+this._y*f,this._z=s*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Rp.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Rp.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6]*r,this.y=s[1]*e+s[4]*i+s[7]*r,this.z=s[2]*e+s[5]*i+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,r=this.z,s=t.elements,o=1/(s[3]*e+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*e+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*e+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,r=this.z,s=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*r-a*i),h=2*(a*e-s*r),u=2*(s*i-o*e);return this.x=e+l*c+o*u-a*h,this.y=i+l*h+a*c-s*u,this.z=r+l*u+s*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*i+s[8]*r,this.y=s[1]*e+s[5]*i+s[9]*r,this.z=s[2]*e+s[6]*i+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this.z=ee(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this.z=ee(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ee(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,r=t.y,s=t.z,o=e.x,a=e.y,l=e.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return uu.copy(this).projectOnVector(t),this.sub(uu)}reflect(t){return this.sub(uu.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ee(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,r=this.z-t.z;return e*e+i*i+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let r=Math.sin(e)*t;return this.x=r*Math.sin(i),this.y=Math.cos(e)*t,this.z=r*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},uu=new N,Rp=new Sn,Xt=class n{constructor(t,e,i,r,s,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,r,s,o,a,l,c)}set(t,e,i,r,s,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=r,h[2]=a,h[3]=e,h[4]=s,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,r=e.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],f=i[2],d=i[5],m=i[8],x=r[0],g=r[3],p=r[6],_=r[1],y=r[4],v=r[7],S=r[2],M=r[5],E=r[8];return s[0]=o*x+a*_+l*S,s[3]=o*g+a*y+l*M,s[6]=o*p+a*v+l*E,s[1]=c*x+h*_+u*S,s[4]=c*g+h*y+u*M,s[7]=c*p+h*v+u*E,s[2]=f*x+d*_+m*S,s[5]=f*g+d*y+m*M,s[8]=f*p+d*v+m*E,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*s*h+i*a*l+r*s*c-r*o*l}invert(){let t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,f=a*l-h*s,d=c*s-o*l,m=e*u+i*f+r*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return t[0]=u*x,t[1]=(r*c-h*i)*x,t[2]=(a*i-r*o)*x,t[3]=f*x,t[4]=(h*e-r*l)*x,t[5]=(r*s-a*e)*x,t[6]=d*x,t[7]=(i*l-c*e)*x,t[8]=(o*e-i*s)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,r,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-r*c,r*l,-r*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(fu.makeScale(t,e)),this}rotate(t){return this.premultiply(fu.makeRotation(-t)),this}translate(t,e){return this.premultiply(fu.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let r=0;r<9;r++)if(e[r]!==i[r])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},fu=new Xt;function af(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Xo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function G0(){let n=Xo("canvas");return n.style.display="block",n}var Ip={};function Xs(n){n in Ip||(Ip[n]=!0,console.warn(n))}function H0(n,t,e){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:i()}}setTimeout(s,e)})}var Pp=new Xt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Dp=new Xt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function i_(){let n={enabled:!0,workingColorSpace:Gr,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===pe&&(r.r=Li(r.r),r.g=Li(r.g),r.b=Li(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===pe&&(r.r=Gs(r.r),r.g=Gs(r.g),r.b=Gs(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Qn?Go:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Xs("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Xs("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(r,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Gr]:{primaries:t,whitePoint:i,transfer:Go,toXYZ:Pp,fromXYZ:Dp,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ln},outputColorSpaceConfig:{drawingBufferColorSpace:ln}},[ln]:{primaries:t,whitePoint:i,transfer:pe,toXYZ:Pp,fromXYZ:Dp,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ln}}}),n}var re=i_();function Li(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Gs(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Ts,$c=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Ts===void 0&&(Ts=Xo("canvas")),Ts.width=t.width,Ts.height=t.height;let r=Ts.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),i=Ts}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Xo("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let r=i.getImageData(0,0,t.width,t.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Li(s[o]/255)*255;return i.putImageData(r,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Li(e[i]/255)*255):e[i]=Li(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},r_=0,qs=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:r_++}),this.uuid=or(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(du(r[o].image)):s.push(du(r[o]))}else s=du(r);i.url=s}return e||(t.images[this.uuid]=i),i}};function du(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?$c.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var s_=0,pu=new N,hn=class n extends Ui{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=sr,r=sr,s=$e,o=dr,a=kn,l=Kn,c=n.DEFAULT_ANISOTROPY,h=Qn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:s_++}),this.uuid=or(),this.name="",this.source=new qs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new kt(0,0),this.repeat=new kt(1,1),this.center=new kt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(pu).x}get height(){return this.source.getSize(pu).y}get depth(){return this.source.getSize(pu).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==$u)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Hs:t.x=t.x-Math.floor(t.x);break;case sr:t.x=t.x<0?0:1;break;case qc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Hs:t.y=t.y-Math.floor(t.y);break;case sr:t.y=t.y<0?0:1;break;case qc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};hn.DEFAULT_IMAGE=null;hn.DEFAULT_MAPPING=$u;hn.DEFAULT_ANISOTROPY=1;var oe=class n{constructor(t=0,e=0,i=0,r=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,r){return this.x=t,this.y=e,this.z=i,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,r=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*e+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*e+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*e+o[7]*i+o[11]*r+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,r,s,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],m=l[9],x=l[2],g=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(m+g)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(c+1)/2,v=(d+1)/2,S=(p+1)/2,M=(h+f)/4,E=(u+x)/4,C=(m+g)/4;return y>v&&y>S?y<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(y),r=M/i,s=E/i):v>S?v<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(v),i=M/r,s=C/r):S<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(S),i=E/s,r=C/s),this.set(i,r,s,e),this}let _=Math.sqrt((g-m)*(g-m)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(g-m)/_,this.y=(u-x)/_,this.z=(f-h)/_,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this.z=ee(this.z,t.z,e.z),this.w=ee(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this.z=ee(this.z,t,e),this.w=ee(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ee(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Jc=class extends Ui{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:$e,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new oe(0,0,t,e),this.scissorTest=!1,this.viewport=new oe(0,0,t,e);let r={width:t,height:e,depth:i.depth},s=new hn(r);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){let e={minFilter:$e,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=t,this.textures[r].image.height=e,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let r=Object.assign({},t.textures[e].image);this.textures[e].source=new qs(r)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Un=class extends Jc{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},qo=class extends hn{constructor(t=null,e=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:r},this.magFilter=mn,this.minFilter=mn,this.wrapR=sr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Kc=class extends hn{constructor(t=null,e=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:r},this.magFilter=mn,this.minFilter=mn,this.wrapR=sr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var mi=class{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(qn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(qn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=qn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let s=i.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,qn):qn.fromBufferAttribute(s,o),qn.applyMatrix4(t.matrixWorld),this.expandByPoint(qn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),_c.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),_c.copy(i.boundingBox)),_c.applyMatrix4(t.matrixWorld),this.union(_c)}let r=t.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,qn),qn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Po),vc.subVectors(this.max,Po),Es.subVectors(t.a,Po),As.subVectors(t.b,Po),Cs.subVectors(t.c,Po),Qi.subVectors(As,Es),tr.subVectors(Cs,As),Ur.subVectors(Es,Cs);let e=[0,-Qi.z,Qi.y,0,-tr.z,tr.y,0,-Ur.z,Ur.y,Qi.z,0,-Qi.x,tr.z,0,-tr.x,Ur.z,0,-Ur.x,-Qi.y,Qi.x,0,-tr.y,tr.x,0,-Ur.y,Ur.x,0];return!mu(e,Es,As,Cs,vc)||(e=[1,0,0,0,1,0,0,0,1],!mu(e,Es,As,Cs,vc))?!1:(Mc.crossVectors(Qi,tr),e=[Mc.x,Mc.y,Mc.z],mu(e,Es,As,Cs,vc))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,qn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(qn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ai[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ai[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ai[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ai[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ai[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ai[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ai[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ai[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ai),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ai=[new N,new N,new N,new N,new N,new N,new N,new N],qn=new N,_c=new mi,Es=new N,As=new N,Cs=new N,Qi=new N,tr=new N,Ur=new N,Po=new N,vc=new N,Mc=new N,Nr=new N;function mu(n,t,e,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){Nr.fromArray(n,s);let a=r.x*Math.abs(Nr.x)+r.y*Math.abs(Nr.y)+r.z*Math.abs(Nr.z),l=t.dot(Nr),c=e.dot(Nr),h=i.dot(Nr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var o_=new mi,Do=new N,gu=new N,Ni=class{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):o_.setFromPoints(t).getCenter(i);let r=0;for(let s=0,o=t.length;s<o;s++)r=Math.max(r,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Do.subVectors(t,this.center);let e=Do.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),r=(i-this.radius)*.5;this.center.addScaledVector(Do,r/i),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(gu.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Do.copy(t.center).add(gu)),this.expandByPoint(Do.copy(t.center).sub(gu))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Ci=new N,xu=new N,wc=new N,er=new N,yu=new N,bc=new N,_u=new N,Yo=class{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ci)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ci.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ci.copy(this.origin).addScaledVector(this.direction,e),Ci.distanceToSquared(t))}distanceSqToSegment(t,e,i,r){xu.copy(t).add(e).multiplyScalar(.5),wc.copy(e).sub(t).normalize(),er.copy(this.origin).sub(xu);let s=t.distanceTo(e)*.5,o=-this.direction.dot(wc),a=er.dot(this.direction),l=-er.dot(wc),c=er.lengthSq(),h=Math.abs(1-o*o),u,f,d,m;if(h>0)if(u=o*l-a,f=o*a-l,m=s*h,u>=0)if(f>=-m)if(f<=m){let x=1/h;u*=x,f*=x,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-m?(u=Math.max(0,-(-o*s+a)),f=u>0?-s:Math.min(Math.max(-s,-l),s),d=-u*u+f*(f+2*l)+c):f<=m?(u=0,f=Math.min(Math.max(-s,-l),s),d=f*(f+2*l)+c):(u=Math.max(0,-(o*s+a)),f=u>0?s:Math.min(Math.max(-s,-l),s),d=-u*u+f*(f+2*l)+c);else f=o>0?-s:s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(xu).addScaledVector(wc,f),d}intersectSphere(t,e){Ci.subVectors(t.center,this.origin);let i=Ci.dot(this.direction),r=Ci.dot(Ci)-i*i,s=t.radius*t.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,r,s,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,r=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,r=(t.min.x-f.x)*c),h>=0?(s=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(s=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,e)}intersectsBox(t){return this.intersectBox(t,Ci)!==null}intersectTriangle(t,e,i,r,s){yu.subVectors(e,t),bc.subVectors(i,t),_u.crossVectors(yu,bc);let o=this.direction.dot(_u),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;er.subVectors(this.origin,t);let l=a*this.direction.dot(bc.crossVectors(er,bc));if(l<0)return null;let c=a*this.direction.dot(yu.cross(er));if(c<0||l+c>o)return null;let h=-a*er.dot(_u);return h<0?null:this.at(h/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Me=class n{constructor(t,e,i,r,s,o,a,l,c,h,u,f,d,m,x,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,r,s,o,a,l,c,h,u,f,d,m,x,g)}set(t,e,i,r,s,o,a,l,c,h,u,f,d,m,x,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=r,p[1]=s,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,r=1/Rs.setFromMatrixColumn(t,0).length(),s=1/Rs.setFromMatrixColumn(t,1).length(),o=1/Rs.setFromMatrixColumn(t,2).length();return e[0]=i[0]*r,e[1]=i[1]*r,e[2]=i[2]*r,e[3]=0,e[4]=i[4]*s,e[5]=i[5]*s,e[6]=i[6]*s,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,r=t.y,s=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){let f=o*h,d=o*u,m=a*h,x=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+m*c,e[5]=f-x*c,e[9]=-a*l,e[2]=x-f*c,e[6]=m+d*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*h,d=l*u,m=c*h,x=c*u;e[0]=f+x*a,e[4]=m*a-d,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-m,e[6]=x+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*h,d=l*u,m=c*h,x=c*u;e[0]=f-x*a,e[4]=-o*u,e[8]=m+d*a,e[1]=d+m*a,e[5]=o*h,e[9]=x-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*h,d=o*u,m=a*h,x=a*u;e[0]=l*h,e[4]=m*c-d,e[8]=f*c+x,e[1]=l*u,e[5]=x*c+f,e[9]=d*c-m,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,d=o*c,m=a*l,x=a*c;e[0]=l*h,e[4]=x-f*u,e[8]=m*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*u+m,e[10]=f-x*u}else if(t.order==="XZY"){let f=o*l,d=o*c,m=a*l,x=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+x,e[5]=o*h,e[9]=d*u-m,e[2]=m*u-d,e[6]=a*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(a_,t,c_)}lookAt(t,e,i){let r=this.elements;return wn.subVectors(t,e),wn.lengthSq()===0&&(wn.z=1),wn.normalize(),nr.crossVectors(i,wn),nr.lengthSq()===0&&(Math.abs(i.z)===1?wn.x+=1e-4:wn.z+=1e-4,wn.normalize(),nr.crossVectors(i,wn)),nr.normalize(),Sc.crossVectors(wn,nr),r[0]=nr.x,r[4]=Sc.x,r[8]=wn.x,r[1]=nr.y,r[5]=Sc.y,r[9]=wn.y,r[2]=nr.z,r[6]=Sc.z,r[10]=wn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,r=e.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],f=i[9],d=i[13],m=i[2],x=i[6],g=i[10],p=i[14],_=i[3],y=i[7],v=i[11],S=i[15],M=r[0],E=r[4],C=r[8],b=r[12],w=r[1],R=r[5],z=r[9],F=r[13],W=r[2],L=r[6],O=r[10],G=r[14],D=r[3],X=r[7],$=r[11],nt=r[15];return s[0]=o*M+a*w+l*W+c*D,s[4]=o*E+a*R+l*L+c*X,s[8]=o*C+a*z+l*O+c*$,s[12]=o*b+a*F+l*G+c*nt,s[1]=h*M+u*w+f*W+d*D,s[5]=h*E+u*R+f*L+d*X,s[9]=h*C+u*z+f*O+d*$,s[13]=h*b+u*F+f*G+d*nt,s[2]=m*M+x*w+g*W+p*D,s[6]=m*E+x*R+g*L+p*X,s[10]=m*C+x*z+g*O+p*$,s[14]=m*b+x*F+g*G+p*nt,s[3]=_*M+y*w+v*W+S*D,s[7]=_*E+y*R+v*L+S*X,s[11]=_*C+y*z+v*O+S*$,s[15]=_*b+y*F+v*G+S*nt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],r=t[8],s=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],m=t[3],x=t[7],g=t[11],p=t[15];return m*(+s*l*u-r*c*u-s*a*f+i*c*f+r*a*d-i*l*d)+x*(+e*l*d-e*c*f+s*o*f-r*o*d+r*c*h-s*l*h)+g*(+e*c*u-e*a*d-s*o*u+i*o*d+s*a*h-i*c*h)+p*(-r*a*h-e*l*u+e*a*f+r*o*u-i*o*f+i*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],m=t[12],x=t[13],g=t[14],p=t[15],_=u*g*c-x*f*c+x*l*d-a*g*d-u*l*p+a*f*p,y=m*f*c-h*g*c-m*l*d+o*g*d+h*l*p-o*f*p,v=h*x*c-m*u*c+m*a*d-o*x*d-h*a*p+o*u*p,S=m*u*l-h*x*l-m*a*f+o*x*f+h*a*g-o*u*g,M=e*_+i*y+r*v+s*S;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/M;return t[0]=_*E,t[1]=(x*f*s-u*g*s-x*r*d+i*g*d+u*r*p-i*f*p)*E,t[2]=(a*g*s-x*l*s+x*r*c-i*g*c-a*r*p+i*l*p)*E,t[3]=(u*l*s-a*f*s-u*r*c+i*f*c+a*r*d-i*l*d)*E,t[4]=y*E,t[5]=(h*g*s-m*f*s+m*r*d-e*g*d-h*r*p+e*f*p)*E,t[6]=(m*l*s-o*g*s-m*r*c+e*g*c+o*r*p-e*l*p)*E,t[7]=(o*f*s-h*l*s+h*r*c-e*f*c-o*r*d+e*l*d)*E,t[8]=v*E,t[9]=(m*u*s-h*x*s-m*i*d+e*x*d+h*i*p-e*u*p)*E,t[10]=(o*x*s-m*a*s+m*i*c-e*x*c-o*i*p+e*a*p)*E,t[11]=(h*a*s-o*u*s-h*i*c+e*u*c+o*i*d-e*a*d)*E,t[12]=S*E,t[13]=(h*x*r-m*u*r+m*i*f-e*x*f-h*i*g+e*u*g)*E,t[14]=(m*a*r-o*x*r-m*i*l+e*x*l+o*i*g-e*a*g)*E,t[15]=(o*u*r-h*a*r+h*i*l-e*u*l-o*i*f+e*a*f)*E,this}scale(t){let e=this.elements,i=t.x,r=t.y,s=t.z;return e[0]*=i,e[4]*=r,e[8]*=s,e[1]*=i,e[5]*=r,e[9]*=s,e[2]*=i,e[6]*=r,e[10]*=s,e[3]*=i,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,r))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),r=Math.sin(e),s=1-i,o=t.x,a=t.y,l=t.z,c=s*o,h=s*a;return this.set(c*o+i,c*a-r*l,c*l+r*a,0,c*a+r*l,h*a+i,h*l-r*o,0,c*l-r*a,h*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,r,s,o){return this.set(1,i,s,0,t,1,o,0,e,r,1,0,0,0,0,1),this}compose(t,e,i){let r=this.elements,s=e._x,o=e._y,a=e._z,l=e._w,c=s+s,h=o+o,u=a+a,f=s*c,d=s*h,m=s*u,x=o*h,g=o*u,p=a*u,_=l*c,y=l*h,v=l*u,S=i.x,M=i.y,E=i.z;return r[0]=(1-(x+p))*S,r[1]=(d+v)*S,r[2]=(m-y)*S,r[3]=0,r[4]=(d-v)*M,r[5]=(1-(f+p))*M,r[6]=(g+_)*M,r[7]=0,r[8]=(m+y)*E,r[9]=(g-_)*E,r[10]=(1-(f+x))*E,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,i){let r=this.elements,s=Rs.set(r[0],r[1],r[2]).length(),o=Rs.set(r[4],r[5],r[6]).length(),a=Rs.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),t.x=r[12],t.y=r[13],t.z=r[14],Yn.copy(this);let c=1/s,h=1/o,u=1/a;return Yn.elements[0]*=c,Yn.elements[1]*=c,Yn.elements[2]*=c,Yn.elements[4]*=h,Yn.elements[5]*=h,Yn.elements[6]*=h,Yn.elements[8]*=u,Yn.elements[9]*=u,Yn.elements[10]*=u,e.setFromRotationMatrix(Yn),i.x=s,i.y=o,i.z=a,this}makePerspective(t,e,i,r,s,o,a=$n,l=!1){let c=this.elements,h=2*s/(e-t),u=2*s/(i-r),f=(e+t)/(e-t),d=(i+r)/(i-r),m,x;if(l)m=s/(o-s),x=o*s/(o-s);else if(a===$n)m=-(o+s)/(o-s),x=-2*o*s/(o-s);else if(a===Ho)m=-o/(o-s),x=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,r,s,o,a=$n,l=!1){let c=this.elements,h=2/(e-t),u=2/(i-r),f=-(e+t)/(e-t),d=-(i+r)/(i-r),m,x;if(l)m=1/(o-s),x=o/(o-s);else if(a===$n)m=-2/(o-s),x=-(o+s)/(o-s);else if(a===Ho)m=-1/(o-s),x=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let r=0;r<16;r++)if(e[r]!==i[r])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Rs=new N,Yn=new Me,a_=new N(0,0,0),c_=new N(1,1,1),nr=new N,Sc=new N,wn=new N,Lp=new Me,zp=new Sn,Jn=class n{constructor(t=0,e=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,r=this._order){return this._x=t,this._y=e,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let r=t.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],h=r[9],u=r[2],f=r[6],d=r[10];switch(e){case"XYZ":this._y=Math.asin(ee(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ee(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(ee(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-ee(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ee(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-ee(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Lp.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Lp,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return zp.setFromEuler(this),this.setFromQuaternion(zp,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Jn.DEFAULT_ORDER="XYZ";var Zo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},l_=0,Up=new N,Is=new Sn,Ri=new Me,Tc=new N,Lo=new N,h_=new N,u_=new Sn,Np=new N(1,0,0),Fp=new N(0,1,0),kp=new N(0,0,1),Op={type:"added"},f_={type:"removed"},Ps={type:"childadded",child:null},vu={type:"childremoved",child:null},ae=class n extends Ui{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:l_++}),this.uuid=or(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new N,e=new Jn,i=new Sn,r=new N(1,1,1);function s(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Me},normalMatrix:{value:new Xt}}),this.matrix=new Me,this.matrixWorld=new Me,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Zo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Is.setFromAxisAngle(t,e),this.quaternion.multiply(Is),this}rotateOnWorldAxis(t,e){return Is.setFromAxisAngle(t,e),this.quaternion.premultiply(Is),this}rotateX(t){return this.rotateOnAxis(Np,t)}rotateY(t){return this.rotateOnAxis(Fp,t)}rotateZ(t){return this.rotateOnAxis(kp,t)}translateOnAxis(t,e){return Up.copy(t).applyQuaternion(this.quaternion),this.position.add(Up.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Np,t)}translateY(t){return this.translateOnAxis(Fp,t)}translateZ(t){return this.translateOnAxis(kp,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ri.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Tc.copy(t):Tc.set(t,e,i);let r=this.parent;this.updateWorldMatrix(!0,!1),Lo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ri.lookAt(Lo,Tc,this.up):Ri.lookAt(Tc,Lo,this.up),this.quaternion.setFromRotationMatrix(Ri),r&&(Ri.extractRotation(r.matrixWorld),Is.setFromRotationMatrix(Ri),this.quaternion.premultiply(Is.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Op),Ps.child=t,this.dispatchEvent(Ps),Ps.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(f_),vu.child=t,this.dispatchEvent(vu),vu.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ri.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ri.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ri),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Op),Ps.child=t,this.dispatchEvent(Ps),Ps.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,r=this.children.length;i<r;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Lo,t,h_),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Lo,u_,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(t),r.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];s(t.shapes,u)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(t.materials,this.material[l]));r.material=a}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];r.animations.push(s(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),m=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),m.length>0&&(i.nodes=m)}return i.object=r,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let r=t.children[i];this.add(r.clone())}return this}};ae.DEFAULT_UP=new N(0,1,0);ae.DEFAULT_MATRIX_AUTO_UPDATE=!0;ae.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Zn=new N,Ii=new N,Mu=new N,Pi=new N,Ds=new N,Ls=new N,Bp=new N,wu=new N,bu=new N,Su=new N,Tu=new oe,Eu=new oe,Au=new oe,Di=class n{constructor(t=new N,e=new N,i=new N){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,r){r.subVectors(i,e),Zn.subVectors(t,e),r.cross(Zn);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,i,r,s){Zn.subVectors(r,e),Ii.subVectors(i,e),Mu.subVectors(t,e);let o=Zn.dot(Zn),a=Zn.dot(Ii),l=Zn.dot(Mu),c=Ii.dot(Ii),h=Ii.dot(Mu),u=o*c-a*a;if(u===0)return s.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,m=(o*h-a*l)*f;return s.set(1-d-m,m,d)}static containsPoint(t,e,i,r){return this.getBarycoord(t,e,i,r,Pi)===null?!1:Pi.x>=0&&Pi.y>=0&&Pi.x+Pi.y<=1}static getInterpolation(t,e,i,r,s,o,a,l){return this.getBarycoord(t,e,i,r,Pi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Pi.x),l.addScaledVector(o,Pi.y),l.addScaledVector(a,Pi.z),l)}static getInterpolatedAttribute(t,e,i,r,s,o){return Tu.setScalar(0),Eu.setScalar(0),Au.setScalar(0),Tu.fromBufferAttribute(t,e),Eu.fromBufferAttribute(t,i),Au.fromBufferAttribute(t,r),o.setScalar(0),o.addScaledVector(Tu,s.x),o.addScaledVector(Eu,s.y),o.addScaledVector(Au,s.z),o}static isFrontFacing(t,e,i,r){return Zn.subVectors(i,e),Ii.subVectors(t,e),Zn.cross(Ii).dot(r)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,r){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,i,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Zn.subVectors(this.c,this.b),Ii.subVectors(this.a,this.b),Zn.cross(Ii).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,r,s){return n.getInterpolation(t,this.a,this.b,this.c,e,i,r,s)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,r=this.b,s=this.c,o,a;Ds.subVectors(r,i),Ls.subVectors(s,i),wu.subVectors(t,i);let l=Ds.dot(wu),c=Ls.dot(wu);if(l<=0&&c<=0)return e.copy(i);bu.subVectors(t,r);let h=Ds.dot(bu),u=Ls.dot(bu);if(h>=0&&u<=h)return e.copy(r);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(i).addScaledVector(Ds,o);Su.subVectors(t,s);let d=Ds.dot(Su),m=Ls.dot(Su);if(m>=0&&d<=m)return e.copy(s);let x=d*c-l*m;if(x<=0&&c>=0&&m<=0)return a=c/(c-m),e.copy(i).addScaledVector(Ls,a);let g=h*m-d*u;if(g<=0&&u-h>=0&&d-m>=0)return Bp.subVectors(s,r),a=(u-h)/(u-h+(d-m)),e.copy(r).addScaledVector(Bp,a);let p=1/(g+x+f);return o=x*p,a=f*p,e.copy(i).addScaledVector(Ds,o).addScaledVector(Ls,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},W0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ir={h:0,s:0,l:0},Ec={h:0,s:0,l:0};function Cu(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var bt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ln){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,re.colorSpaceToWorking(this,e),this}setRGB(t,e,i,r=re.workingColorSpace){return this.r=t,this.g=e,this.b=i,re.colorSpaceToWorking(this,r),this}setHSL(t,e,i,r=re.workingColorSpace){if(t=n_(t,1),e=ee(e,0,1),i=ee(i,0,1),e===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+e):i+e-i*e,o=2*i-s;this.r=Cu(o,s,t+1/3),this.g=Cu(o,s,t),this.b=Cu(o,s,t-1/3)}return re.colorSpaceToWorking(this,r),this}setStyle(t,e=ln){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ln){let i=W0[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Li(t.r),this.g=Li(t.g),this.b=Li(t.b),this}copyLinearToSRGB(t){return this.r=Gs(t.r),this.g=Gs(t.g),this.b=Gs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ln){return re.workingToColorSpace(nn.copy(this),t),Math.round(ee(nn.r*255,0,255))*65536+Math.round(ee(nn.g*255,0,255))*256+Math.round(ee(nn.b*255,0,255))}getHexString(t=ln){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=re.workingColorSpace){re.workingToColorSpace(nn.copy(this),e);let i=nn.r,r=nn.g,s=nn.b,o=Math.max(i,r,s),a=Math.min(i,r,s),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(r-s)/u+(r<s?6:0);break;case r:l=(s-i)/u+2;break;case s:l=(i-r)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=re.workingColorSpace){return re.workingToColorSpace(nn.copy(this),e),t.r=nn.r,t.g=nn.g,t.b=nn.b,t}getStyle(t=ln){re.workingToColorSpace(nn.copy(this),t);let e=nn.r,i=nn.g,r=nn.b;return t!==ln?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(t,e,i){return this.getHSL(ir),this.setHSL(ir.h+t,ir.s+e,ir.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(ir),t.getHSL(Ec);let i=hu(ir.h,Ec.h,e),r=hu(ir.s,Ec.s,e),s=hu(ir.l,Ec.l,e);return this.setHSL(i,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*i+s[6]*r,this.g=s[1]*e+s[4]*i+s[7]*r,this.b=s[2]*e+s[5]*i+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},nn=new bt;bt.NAMES=W0;var d_=0,gi=class extends Ui{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:d_++}),this.uuid=or(),this.name="",this.type="Material",this.blending=Br,this.side=zi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Wc,this.blendDst=Xc,this.blendEquation=ar,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new bt(0,0,0),this.blendAlpha=0,this.depthFunc=Vr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ku,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Or,this.stencilZFail=Or,this.stencilZPass=Or,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Br&&(i.blending=this.blending),this.side!==zi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Wc&&(i.blendSrc=this.blendSrc),this.blendDst!==Xc&&(i.blendDst=this.blendDst),this.blendEquation!==ar&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Vr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ku&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Or&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Or&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Or&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(e){let s=r(t.textures),o=r(t.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let r=e.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=e[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Le=class extends gi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Jn,this.combine=Zu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ne=new N,Ac=new kt,p_=0,me=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:p_++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Zc,this.updateRanges=[],this.gpuType=jn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[i+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Ac.fromBufferAttribute(this,e),Ac.applyMatrix3(t),this.setXY(e,Ac.x,Ac.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ne.fromBufferAttribute(this,e),Ne.applyMatrix3(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ne.fromBufferAttribute(this,e),Ne.applyMatrix4(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ne.fromBufferAttribute(this,e),Ne.applyNormalMatrix(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ne.fromBufferAttribute(this,e),Ne.transformDirection(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=pi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=_e(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=pi(e,this.array)),e}setX(t,e){return this.normalized&&(e=_e(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=pi(e,this.array)),e}setY(t,e){return this.normalized&&(e=_e(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=pi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=_e(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=pi(e,this.array)),e}setW(t,e){return this.normalized&&(e=_e(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=_e(e,this.array),i=_e(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,r){return t*=this.itemSize,this.normalized&&(e=_e(e,this.array),i=_e(i,this.array),r=_e(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this}setXYZW(t,e,i,r,s){return t*=this.itemSize,this.normalized&&(e=_e(e,this.array),i=_e(i,this.array),r=_e(r,this.array),s=_e(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Zc&&(t.usage=this.usage),t}};var $o=class extends me{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Jo=class extends me{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Vt=class extends me{constructor(t,e,i){super(new Float32Array(t),e,i)}},m_=0,zn=new Me,Ru=new ae,zs=new N,bn=new mi,zo=new mi,We=new N,ce=class n extends Ui{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:m_++}),this.uuid=or(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(af(t)?Jo:$o)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new Xt().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return zn.makeRotationFromQuaternion(t),this.applyMatrix4(zn),this}rotateX(t){return zn.makeRotationX(t),this.applyMatrix4(zn),this}rotateY(t){return zn.makeRotationY(t),this.applyMatrix4(zn),this}rotateZ(t){return zn.makeRotationZ(t),this.applyMatrix4(zn),this}translate(t,e,i){return zn.makeTranslation(t,e,i),this.applyMatrix4(zn),this}scale(t,e,i){return zn.makeScale(t,e,i),this.applyMatrix4(zn),this}lookAt(t){return Ru.lookAt(t),Ru.updateMatrix(),this.applyMatrix4(Ru.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(zs).negate(),this.translate(zs.x,zs.y,zs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let r=0,s=t.length;r<s;r++){let o=t[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Vt(i,3))}else{let i=Math.min(t.length,e.count);for(let r=0;r<i;r++){let s=t[r];e.setXYZ(r,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new mi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,r=e.length;i<r;i++){let s=e[i];bn.setFromBufferAttribute(s),this.morphTargetsRelative?(We.addVectors(this.boundingBox.min,bn.min),this.boundingBox.expandByPoint(We),We.addVectors(this.boundingBox.max,bn.max),this.boundingBox.expandByPoint(We)):(this.boundingBox.expandByPoint(bn.min),this.boundingBox.expandByPoint(bn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ni);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){let i=this.boundingSphere.center;if(bn.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){let a=e[s];zo.setFromBufferAttribute(a),this.morphTargetsRelative?(We.addVectors(bn.min,zo.min),bn.expandByPoint(We),We.addVectors(bn.max,zo.max),bn.expandByPoint(We)):(bn.expandByPoint(zo.min),bn.expandByPoint(zo.max))}bn.getCenter(i);let r=0;for(let s=0,o=t.count;s<o;s++)We.fromBufferAttribute(t,s),r=Math.max(r,i.distanceToSquared(We));if(e)for(let s=0,o=e.length;s<o;s++){let a=e[s],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)We.fromBufferAttribute(a,c),l&&(zs.fromBufferAttribute(t,c),We.add(zs)),r=Math.max(r,i.distanceToSquared(We))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,r=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new me(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let C=0;C<i.count;C++)a[C]=new N,l[C]=new N;let c=new N,h=new N,u=new N,f=new kt,d=new kt,m=new kt,x=new N,g=new N;function p(C,b,w){c.fromBufferAttribute(i,C),h.fromBufferAttribute(i,b),u.fromBufferAttribute(i,w),f.fromBufferAttribute(s,C),d.fromBufferAttribute(s,b),m.fromBufferAttribute(s,w),h.sub(c),u.sub(c),d.sub(f),m.sub(f);let R=1/(d.x*m.y-m.x*d.y);isFinite(R)&&(x.copy(h).multiplyScalar(m.y).addScaledVector(u,-d.y).multiplyScalar(R),g.copy(u).multiplyScalar(d.x).addScaledVector(h,-m.x).multiplyScalar(R),a[C].add(x),a[b].add(x),a[w].add(x),l[C].add(g),l[b].add(g),l[w].add(g))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let C=0,b=_.length;C<b;++C){let w=_[C],R=w.start,z=w.count;for(let F=R,W=R+z;F<W;F+=3)p(t.getX(F+0),t.getX(F+1),t.getX(F+2))}let y=new N,v=new N,S=new N,M=new N;function E(C){S.fromBufferAttribute(r,C),M.copy(S);let b=a[C];y.copy(b),y.sub(S.multiplyScalar(S.dot(b))).normalize(),v.crossVectors(M,b);let R=v.dot(l[C])<0?-1:1;o.setXYZW(C,y.x,y.y,y.z,R)}for(let C=0,b=_.length;C<b;++C){let w=_[C],R=w.start,z=w.count;for(let F=R,W=R+z;F<W;F+=3)E(t.getX(F+0)),E(t.getX(F+1)),E(t.getX(F+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new me(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let r=new N,s=new N,o=new N,a=new N,l=new N,c=new N,h=new N,u=new N;if(t)for(let f=0,d=t.count;f<d;f+=3){let m=t.getX(f+0),x=t.getX(f+1),g=t.getX(f+2);r.fromBufferAttribute(e,m),s.fromBufferAttribute(e,x),o.fromBufferAttribute(e,g),h.subVectors(o,s),u.subVectors(r,s),h.cross(u),a.fromBufferAttribute(i,m),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,g),a.add(h),l.add(h),c.add(h),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)r.fromBufferAttribute(e,f+0),s.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,s),u.subVectors(r,s),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)We.fromBufferAttribute(t,e),We.normalize(),t.setXYZ(e,We.x,We.y,We.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,m=0;for(let x=0,g=l.length;x<g;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*h;for(let p=0;p<h;p++)f[m++]=c[d++]}return new me(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,r=this.attributes;for(let a in r){let l=r[a],c=t(l,i);e.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,i);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(r[l]=h,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let r=t.attributes;for(let c in r){let h=r[c];this.setAttribute(c,h.clone(e))}let s=t.morphAttributes;for(let c in s){let h=[],u=s[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Vp=new Me,Fr=new Yo,Cc=new Ni,Gp=new N,Rc=new N,Ic=new N,Pc=new N,Iu=new N,Dc=new N,Hp=new N,Lc=new N,St=class extends ae{constructor(t=new ce,e=new Le){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let r=e[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(r,t);let a=this.morphTargetInfluences;if(s&&a){Dc.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=a[l],u=s[l];h!==0&&(Iu.fromBufferAttribute(u,t),o?Dc.addScaledVector(Iu,h):Dc.addScaledVector(Iu.sub(e),h))}e.add(Dc)}return e}raycast(t,e){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Cc.copy(i.boundingSphere),Cc.applyMatrix4(s),Fr.copy(t.ray).recast(t.near),!(Cc.containsPoint(Fr.origin)===!1&&(Fr.intersectSphere(Cc,Gp)===null||Fr.origin.distanceToSquared(Gp)>(t.far-t.near)**2))&&(Vp.copy(s).invert(),Fr.copy(t.ray).applyMatrix4(Vp),!(i.boundingBox!==null&&Fr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Fr)))}_computeIntersections(t,e,i){let r,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,f=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=f.length;m<x;m++){let g=f[m],p=o[g.materialIndex],_=Math.max(g.start,d.start),y=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let v=_,S=y;v<S;v+=3){let M=a.getX(v),E=a.getX(v+1),C=a.getX(v+2);r=zc(this,p,t,i,c,h,u,M,E,C),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=g.materialIndex,e.push(r))}}else{let m=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){let _=a.getX(g),y=a.getX(g+1),v=a.getX(g+2);r=zc(this,o,t,i,c,h,u,_,y,v),r&&(r.faceIndex=Math.floor(g/3),e.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,x=f.length;m<x;m++){let g=f[m],p=o[g.materialIndex],_=Math.max(g.start,d.start),y=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let v=_,S=y;v<S;v+=3){let M=v,E=v+1,C=v+2;r=zc(this,p,t,i,c,h,u,M,E,C),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=g.materialIndex,e.push(r))}}else{let m=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){let _=g,y=g+1,v=g+2;r=zc(this,o,t,i,c,h,u,_,y,v),r&&(r.faceIndex=Math.floor(g/3),e.push(r))}}}};function g_(n,t,e,i,r,s,o,a){let l;if(t.side===un?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,t.side===zi,a),l===null)return null;Lc.copy(a),Lc.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Lc);return c<e.near||c>e.far?null:{distance:c,point:Lc.clone(),object:n}}function zc(n,t,e,i,r,s,o,a,l,c){n.getVertexPosition(a,Rc),n.getVertexPosition(l,Ic),n.getVertexPosition(c,Pc);let h=g_(n,t,e,i,Rc,Ic,Pc,Hp);if(h){let u=new N;Di.getBarycoord(Hp,Rc,Ic,Pc,u),r&&(h.uv=Di.getInterpolatedAttribute(r,a,l,c,u,new kt)),s&&(h.uv1=Di.getInterpolatedAttribute(s,a,l,c,u,new kt)),o&&(h.normal=Di.getInterpolatedAttribute(o,a,l,c,u,new N),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new N,materialIndex:0};Di.getNormal(Rc,Ic,Pc,f.normal),h.face=f,h.barycoord=u}return h}var Je=class n extends ce{constructor(t=1,e=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;m("z","y","x",-1,-1,i,e,t,o,s,0),m("z","y","x",1,-1,i,e,-t,o,s,1),m("x","z","y",1,1,t,i,e,r,o,2),m("x","z","y",1,-1,t,i,-e,r,o,3),m("x","y","z",1,-1,t,e,i,r,s,4),m("x","y","z",-1,-1,t,e,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new Vt(c,3)),this.setAttribute("normal",new Vt(h,3)),this.setAttribute("uv",new Vt(u,2));function m(x,g,p,_,y,v,S,M,E,C,b){let w=v/E,R=S/C,z=v/2,F=S/2,W=M/2,L=E+1,O=C+1,G=0,D=0,X=new N;for(let $=0;$<O;$++){let nt=$*R-F;for(let pt=0;pt<L;pt++){let Pt=pt*w-z;X[x]=Pt*_,X[g]=nt*y,X[p]=W,c.push(X.x,X.y,X.z),X[x]=0,X[g]=0,X[p]=M>0?1:-1,h.push(X.x,X.y,X.z),u.push(pt/E),u.push(1-$/C),G+=1}}for(let $=0;$<C;$++)for(let nt=0;nt<E;nt++){let pt=f+nt+L*$,Pt=f+nt+L*($+1),$t=f+(nt+1)+L*($+1),Dt=f+(nt+1)+L*$;l.push(pt,Pt,Dt),l.push(Pt,$t,Dt),D+=6}a.addGroup(d,D,b),d+=D,f+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Zr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let r=n[e][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=r.clone():Array.isArray(r)?t[e][i]=r.slice():t[e][i]=r}}return t}function rn(n){let t={};for(let e=0;e<n.length;e++){let i=Zr(n[e]);for(let r in i)t[r]=i[r]}return t}function x_(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function cf(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:re.workingColorSpace}var X0={clone:Zr,merge:rn},y_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,__=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Fe=class extends gi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=y_,this.fragmentShader=__,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Zr(t.uniforms),this.uniformsGroups=x_(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?e.uniforms[r]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[r]={type:"m4",value:o.toArray()}:e.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},Ko=class extends ae{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Me,this.projectionMatrix=new Me,this.projectionMatrixInverse=new Me,this.coordinateSystem=$n,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},rr=new N,Wp=new kt,Xp=new kt,Xe=class extends Ko{constructor(t=50,e=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Wo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(lu*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Wo*2*Math.atan(Math.tan(lu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){rr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(rr.x,rr.y).multiplyScalar(-t/rr.z),rr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(rr.x,rr.y).multiplyScalar(-t/rr.z)}getViewSize(t,e){return this.getViewBounds(t,Wp,Xp),e.subVectors(Xp,Wp)}setViewOffset(t,e,i,r,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(lu*.5*this.fov)/this.zoom,i=2*e,r=this.aspect*i,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,e-=o.offsetY*i/c,r*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Us=-90,Ns=1,jc=class extends ae{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Xe(Us,Ns,t,e);r.layers=this.layers,this.add(r);let s=new Xe(Us,Ns,t,e);s.layers=this.layers,this.add(s);let o=new Xe(Us,Ns,t,e);o.layers=this.layers,this.add(o);let a=new Xe(Us,Ns,t,e);a.layers=this.layers,this.add(a);let l=new Xe(Us,Ns,t,e);l.layers=this.layers,this.add(l);let c=new Xe(Us,Ns,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,r,s,o,a,l]=e;for(let c of e)this.remove(c);if(t===$n)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ho)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,r),t.render(e,s),t.setRenderTarget(i,1,r),t.render(e,o),t.setRenderTarget(i,2,r),t.render(e,a),t.setRenderTarget(i,3,r),t.render(e,l),t.setRenderTarget(i,4,r),t.render(e,c),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,r),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},jo=class extends hn{constructor(t=[],e=qr,i,r,s,o,a,l,c,h){super(t,e,i,r,s,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Qc=class extends Un{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},r=[i,i,i,i,i,i];this.texture=new jo(r),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Je(5,5,5),s=new Fe({name:"CubemapFromEquirect",uniforms:Zr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:un,blending:Oi});s.uniforms.tEquirect.value=e;let o=new St(r,s),a=e.minFilter;return e.minFilter===dr&&(e.minFilter=$e),new jc(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,r=!0){let s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,r);t.setRenderTarget(s)}},Rt=class extends ae{constructor(){super(),this.isGroup=!0,this.type="Group"}},v_={type:"move"},Ys=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Rt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Rt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Rt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let r=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,i),p=this._getHandJoint(c,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,m=.005;c.inputState.pinching&&f>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=e.getPose(t.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(v_)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Rt;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}};var Qo=class extends ae{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Jn,this.environmentIntensity=1,this.environmentRotation=new Jn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},ta=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Zc,this.updateRanges=[],this.version=0,this.uuid=or()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let r=0,s=this.stride;r<s;r++)this.array[t+r]=e.array[i+r];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=or()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=or()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},cn=new N,Zs=class n{constructor(t,e,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)cn.fromBufferAttribute(this,e),cn.applyMatrix4(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)cn.fromBufferAttribute(this,e),cn.applyNormalMatrix(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)cn.fromBufferAttribute(this,e),cn.transformDirection(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=pi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=_e(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=_e(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=_e(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=_e(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=_e(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=pi(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=pi(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=pi(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=pi(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=_e(e,this.array),i=_e(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=_e(e,this.array),i=_e(i,this.array),r=_e(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=r,this}setXYZW(t,e,i,r,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=_e(e,this.array),i=_e(i,this.array),r=_e(r,this.array),s=_e(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=r,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[r+s])}return new me(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},cr=class extends gi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new bt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Fs,Uo=new N,ks=new N,Os=new N,Bs=new kt,No=new kt,q0=new Me,Uc=new N,Fo=new N,Nc=new N,qp=new kt,Pu=new kt,Yp=new kt,Nn=class extends ae{constructor(t=new cr){if(super(),this.isSprite=!0,this.type="Sprite",Fs===void 0){Fs=new ce;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new ta(e,5);Fs.setIndex([0,1,2,0,2,3]),Fs.setAttribute("position",new Zs(i,3,0,!1)),Fs.setAttribute("uv",new Zs(i,2,3,!1))}this.geometry=Fs,this.material=t,this.center=new kt(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ks.setFromMatrixScale(this.matrixWorld),q0.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Os.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ks.multiplyScalar(-Os.z);let i=this.material.rotation,r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));let o=this.center;Fc(Uc.set(-.5,-.5,0),Os,o,ks,r,s),Fc(Fo.set(.5,-.5,0),Os,o,ks,r,s),Fc(Nc.set(.5,.5,0),Os,o,ks,r,s),qp.set(0,0),Pu.set(1,0),Yp.set(1,1);let a=t.ray.intersectTriangle(Uc,Fo,Nc,!1,Uo);if(a===null&&(Fc(Fo.set(-.5,.5,0),Os,o,ks,r,s),Pu.set(0,1),a=t.ray.intersectTriangle(Uc,Nc,Fo,!1,Uo),a===null))return;let l=t.ray.origin.distanceTo(Uo);l<t.near||l>t.far||e.push({distance:l,point:Uo.clone(),uv:Di.getInterpolation(Uo,Uc,Fo,Nc,qp,Pu,Yp,new kt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Fc(n,t,e,i,r,s){Bs.subVectors(n,e).addScalar(.5).multiply(i),r!==void 0?(No.x=s*Bs.x-r*Bs.y,No.y=r*Bs.x+s*Bs.y):No.copy(Bs),n.copy(t),n.x+=No.x,n.y+=No.y,n.applyMatrix4(q0)}var xi=class extends hn{constructor(t=null,e=1,i=1,r,s,o,a,l,c=mn,h=mn,u,f){super(null,o,a,l,c,h,r,s,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var lr=class extends me{constructor(t,e,i,r=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Vs=new Me,Zp=new Me,kc=[],$p=new mi,M_=new Me,ko=new St,Oo=new Ni,Fn=class extends St{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new lr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,M_)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new mi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Vs),$p.copy(t.boundingBox).applyMatrix4(Vs),this.boundingBox.union($p)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ni),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Vs),Oo.copy(t.boundingSphere).applyMatrix4(Vs),this.boundingSphere.union(Oo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=t*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(t,e){let i=this.matrixWorld,r=this.count;if(ko.geometry=this.geometry,ko.material=this.material,ko.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Oo.copy(this.boundingSphere),Oo.applyMatrix4(i),t.ray.intersectsSphere(Oo)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Vs),Zp.multiplyMatrices(i,Vs),ko.matrixWorld=Zp,ko.raycast(t,kc);for(let o=0,a=kc.length;o<a;o++){let l=kc[o];l.instanceId=s,l.object=this,e.push(l)}kc.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new lr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new xi(new Float32Array(r*this.count),r,this.count,El,jn));let s=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=r*t;s[l]=a,s.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Du=new N,w_=new N,b_=new Xt,di=class{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,r){return this.normal.set(t,e,i),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let r=Du.subVectors(i,e).cross(w_.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(Du),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let s=-(t.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:e.copy(t.start).addScaledVector(i,s)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||b_.getNormalMatrix(t),r=this.coplanarPoint(Du).applyMatrix4(t),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},kr=new Ni,S_=new kt(.5,.5),Oc=new N,$s=class{constructor(t=new di,e=new di,i=new di,r=new di,s=new di,o=new di){this.planes=[t,e,i,r,s,o]}set(t,e,i,r,s,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=$n,i=!1){let r=this.planes,s=t.elements,o=s[0],a=s[1],l=s[2],c=s[3],h=s[4],u=s[5],f=s[6],d=s[7],m=s[8],x=s[9],g=s[10],p=s[11],_=s[12],y=s[13],v=s[14],S=s[15];if(r[0].setComponents(c-o,d-h,p-m,S-_).normalize(),r[1].setComponents(c+o,d+h,p+m,S+_).normalize(),r[2].setComponents(c+a,d+u,p+x,S+y).normalize(),r[3].setComponents(c-a,d-u,p-x,S-y).normalize(),i)r[4].setComponents(l,f,g,v).normalize(),r[5].setComponents(c-l,d-f,p-g,S-v).normalize();else if(r[4].setComponents(c-l,d-f,p-g,S-v).normalize(),e===$n)r[5].setComponents(c+l,d+f,p+g,S+v).normalize();else if(e===Ho)r[5].setComponents(l,f,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),kr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),kr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(kr)}intersectsSprite(t){kr.center.set(0,0,0);let e=S_.distanceTo(t.center);return kr.radius=.7071067811865476+e,kr.applyMatrix4(t.matrixWorld),this.intersectsSphere(kr)}intersectsSphere(t){let e=this.planes,i=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let r=e[i];if(Oc.x=r.normal.x>0?t.max.x:t.min.x,Oc.y=r.normal.y>0?t.max.y:t.min.y,Oc.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(Oc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var tl=class extends gi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new bt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Jp=new Me,Ou=new Yo,Bc=new Ni,Vc=new N,ea=class extends ae{constructor(t=new ce,e=new tl){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let i=this.geometry,r=this.matrixWorld,s=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Bc.copy(i.boundingSphere),Bc.applyMatrix4(r),Bc.radius+=s,t.ray.intersectsSphere(Bc)===!1)return;Jp.copy(r).invert(),Ou.copy(t.ray).applyMatrix4(Jp);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,u=i.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let m=f,x=d;m<x;m++){let g=c.getX(m);Vc.fromBufferAttribute(u,g),Kp(Vc,g,l,r,t,e,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let m=f,x=d;m<x;m++)Vc.fromBufferAttribute(u,m),Kp(Vc,m,l,r,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let r=e[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Kp(n,t,e,i,r,s,o){let a=Ou.distanceSqToPoint(n);if(a<e){let l=new N;Ou.closestPointToPoint(n,l),l.applyMatrix4(i);let c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Fi=class extends hn{constructor(t,e,i,r,s,o,a,l,c){super(t,e,i,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},na=class extends hn{constructor(t,e,i=pr,r,s,o,a=mn,l=mn,c,h=Ws,u=1){if(h!==Ws&&h!==eo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,r,s,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new qs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},ia=class extends hn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var ki=class n extends ce{constructor(t=1,e=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:r},e=Math.max(3,e);let s=[],o=[],a=[],l=[],c=new N,h=new kt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=i+u/e*r;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new Vt(o,3)),this.setAttribute("normal",new Vt(a,3)),this.setAttribute("uv",new Vt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ue=class n extends ce{constructor(t=1,e=1,i=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let h=[],u=[],f=[],d=[],m=0,x=[],g=i/2,p=0;_(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new Vt(u,3)),this.setAttribute("normal",new Vt(f,3)),this.setAttribute("uv",new Vt(d,2));function _(){let v=new N,S=new N,M=0,E=(e-t)/i;for(let C=0;C<=s;C++){let b=[],w=C/s,R=w*(e-t)+t;for(let z=0;z<=r;z++){let F=z/r,W=F*l+a,L=Math.sin(W),O=Math.cos(W);S.x=R*L,S.y=-w*i+g,S.z=R*O,u.push(S.x,S.y,S.z),v.set(L,E,O).normalize(),f.push(v.x,v.y,v.z),d.push(F,1-w),b.push(m++)}x.push(b)}for(let C=0;C<r;C++)for(let b=0;b<s;b++){let w=x[b][C],R=x[b+1][C],z=x[b+1][C+1],F=x[b][C+1];(t>0||b!==0)&&(h.push(w,R,F),M+=3),(e>0||b!==s-1)&&(h.push(R,z,F),M+=3)}c.addGroup(p,M,0),p+=M}function y(v){let S=m,M=new kt,E=new N,C=0,b=v===!0?t:e,w=v===!0?1:-1;for(let z=1;z<=r;z++)u.push(0,g*w,0),f.push(0,w,0),d.push(.5,.5),m++;let R=m;for(let z=0;z<=r;z++){let W=z/r*l+a,L=Math.cos(W),O=Math.sin(W);E.x=b*O,E.y=g*w,E.z=b*L,u.push(E.x,E.y,E.z),f.push(0,w,0),M.x=L*.5+.5,M.y=O*.5*w+.5,d.push(M.x,M.y),m++}for(let z=0;z<r;z++){let F=S+z,W=R+z;v===!0?h.push(W,W+1,F):h.push(W+1,W,F),C+=3}c.addGroup(p,C,v===!0?1:2),p+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Js=class n extends ue{constructor(t=1,e=1,i=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,t,e,i,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ra=class n extends ce{constructor(t=[],e=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:r};let s=[],o=[];a(r),c(i),h(),this.setAttribute("position",new Vt(s,3)),this.setAttribute("normal",new Vt(s.slice(),3)),this.setAttribute("uv",new Vt(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let y=new N,v=new N,S=new N;for(let M=0;M<e.length;M+=3)d(e[M+0],y),d(e[M+1],v),d(e[M+2],S),l(y,v,S,_)}function l(_,y,v,S){let M=S+1,E=[];for(let C=0;C<=M;C++){E[C]=[];let b=_.clone().lerp(v,C/M),w=y.clone().lerp(v,C/M),R=M-C;for(let z=0;z<=R;z++)z===0&&C===M?E[C][z]=b:E[C][z]=b.clone().lerp(w,z/R)}for(let C=0;C<M;C++)for(let b=0;b<2*(M-C)-1;b++){let w=Math.floor(b/2);b%2===0?(f(E[C][w+1]),f(E[C+1][w]),f(E[C][w])):(f(E[C][w+1]),f(E[C+1][w+1]),f(E[C+1][w]))}}function c(_){let y=new N;for(let v=0;v<s.length;v+=3)y.x=s[v+0],y.y=s[v+1],y.z=s[v+2],y.normalize().multiplyScalar(_),s[v+0]=y.x,s[v+1]=y.y,s[v+2]=y.z}function h(){let _=new N;for(let y=0;y<s.length;y+=3){_.x=s[y+0],_.y=s[y+1],_.z=s[y+2];let v=g(_)/2/Math.PI+.5,S=p(_)/Math.PI+.5;o.push(v,1-S)}m(),u()}function u(){for(let _=0;_<o.length;_+=6){let y=o[_+0],v=o[_+2],S=o[_+4],M=Math.max(y,v,S),E=Math.min(y,v,S);M>.9&&E<.1&&(y<.2&&(o[_+0]+=1),v<.2&&(o[_+2]+=1),S<.2&&(o[_+4]+=1))}}function f(_){s.push(_.x,_.y,_.z)}function d(_,y){let v=_*3;y.x=t[v+0],y.y=t[v+1],y.z=t[v+2]}function m(){let _=new N,y=new N,v=new N,S=new N,M=new kt,E=new kt,C=new kt;for(let b=0,w=0;b<s.length;b+=9,w+=6){_.set(s[b+0],s[b+1],s[b+2]),y.set(s[b+3],s[b+4],s[b+5]),v.set(s[b+6],s[b+7],s[b+8]),M.set(o[w+0],o[w+1]),E.set(o[w+2],o[w+3]),C.set(o[w+4],o[w+5]),S.copy(_).add(y).add(v).divideScalar(3);let R=g(S);x(M,w+0,_,R),x(E,w+2,y,R),x(C,w+4,v,R)}}function x(_,y,v,S){S<0&&_.x===1&&(o[y]=_.x-1),v.x===0&&v.z===0&&(o[y]=S/2/Math.PI+.5)}function g(_){return Math.atan2(_.z,-_.x)}function p(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.details)}},sa=class n extends ra{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,r=1/i,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-i,0,-r,i,0,r,-i,0,r,i,-r,-i,0,-r,i,0,r,-i,0,r,i,0,-i,0,-r,i,0,-r,-i,0,r,i,0,r],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var oa=class n extends ra{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var Tn=class n extends ce{constructor(t=1,e=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:r};let s=t/2,o=e/2,a=Math.floor(i),l=Math.floor(r),c=a+1,h=l+1,u=t/a,f=e/l,d=[],m=[],x=[],g=[];for(let p=0;p<h;p++){let _=p*f-o;for(let y=0;y<c;y++){let v=y*u-s;m.push(v,-_,0),x.push(0,0,1),g.push(y/a),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let _=0;_<a;_++){let y=_+c*p,v=_+c*(p+1),S=_+1+c*(p+1),M=_+1+c*p;d.push(y,v,M),d.push(v,S,M)}this.setIndex(d),this.setAttribute("position",new Vt(m,3)),this.setAttribute("normal",new Vt(x,3)),this.setAttribute("uv",new Vt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},aa=class n extends ce{constructor(t=.5,e=1,i=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:o},i=Math.max(3,i),r=Math.max(1,r);let a=[],l=[],c=[],h=[],u=t,f=(e-t)/r,d=new N,m=new kt;for(let x=0;x<=r;x++){for(let g=0;g<=i;g++){let p=s+g/i*o;d.x=u*Math.cos(p),d.y=u*Math.sin(p),l.push(d.x,d.y,d.z),c.push(0,0,1),m.x=(d.x/e+1)/2,m.y=(d.y/e+1)/2,h.push(m.x,m.y)}u+=f}for(let x=0;x<r;x++){let g=x*(i+1);for(let p=0;p<i;p++){let _=p+g,y=_,v=_+i+1,S=_+i+2,M=_+1;a.push(y,v,M),a.push(v,S,M)}}this.setIndex(a),this.setAttribute("position",new Vt(l,3)),this.setAttribute("normal",new Vt(c,3)),this.setAttribute("uv",new Vt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var ke=class n extends ce{constructor(t=1,e=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new N,f=new N,d=[],m=[],x=[],g=[];for(let p=0;p<=i;p++){let _=[],y=p/i,v=0;p===0&&o===0?v=.5/e:p===i&&l===Math.PI&&(v=-.5/e);for(let S=0;S<=e;S++){let M=S/e;u.x=-t*Math.cos(r+M*s)*Math.sin(o+y*a),u.y=t*Math.cos(o+y*a),u.z=t*Math.sin(r+M*s)*Math.sin(o+y*a),m.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),g.push(M+v,1-y),_.push(c++)}h.push(_)}for(let p=0;p<i;p++)for(let _=0;_<e;_++){let y=h[p][_+1],v=h[p][_],S=h[p+1][_],M=h[p+1][_+1];(p!==0||o>0)&&d.push(y,v,M),(p!==i-1||l<Math.PI)&&d.push(v,S,M)}this.setIndex(d),this.setAttribute("position",new Vt(m,3)),this.setAttribute("normal",new Vt(x,3)),this.setAttribute("uv",new Vt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ie=class extends gi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new bt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=rf,this.normalScale=new kt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Jn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var el=class extends gi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=D0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},nl=class extends gi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Gc(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function T_(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Hr=class{constructor(t,e,i,r){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,r=e[i],s=e[i-1];n:{t:{let o;e:{i:if(!(t<r)){for(let a=i+2;;){if(r===void 0){if(t<s)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=r,r=e[++i],t<r)break t}o=e.length;break e}if(!(t>=s)){let a=e[1];t<a&&(i=2,s=a);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=s,s=e[--i-1],t>=s)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(r=e[i],s=e[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,t,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=t*r;for(let o=0;o!==r;++o)e[o]=i[s+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},il=class extends Hr{constructor(t,e,i,r){super(t,e,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Uu,endingEnd:Uu}}intervalChanged_(t,e,i){let r=this.parameterPositions,s=t-2,o=t+1,a=r[s],l=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case Nu:s=t,a=2*e-i;break;case Fu:s=r.length-2,a=e+r[s]-r[s+1];break;default:s=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Nu:o=t,l=2*i-e;break;case Fu:o=1,l=i+r[1]-r[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(t,e,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(i-e)/(r-e),x=m*m,g=x*m,p=-f*g+2*f*x-f*m,_=(1+f)*g+(-1.5-2*f)*x+(-.5+f)*m+1,y=(-1-d)*g+(1.5+d)*x+.5*m,v=d*g-d*x;for(let S=0;S!==a;++S)s[S]=p*o[h+S]+_*o[c+S]+y*o[l+S]+v*o[u+S];return s}},rl=class extends Hr{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t,e,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(r-e),u=1-h;for(let f=0;f!==a;++f)s[f]=o[c+f]*u+o[l+f]*h;return s}},sl=class extends Hr{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t){return this.copySampleValue_(t-1)}},En=class{constructor(t,e,i,r){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Gc(e,this.TimeBufferType),this.values=Gc(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Gc(t.times,Array),values:Gc(t.values,Array)};let r=t.getInterpolation();r!==t.DefaultInterpolation&&(i.interpolation=r)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new sl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new rl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new il(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Vo:e=this.InterpolantFactoryMethodDiscrete;break;case Yc:e=this.InterpolantFactoryMethodLinear;break;case Hc:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Vo;case this.InterpolantFactoryMethodLinear:return Yc;case this.InterpolantFactoryMethodSmooth:return Hc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,r=e.length;i!==r;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,r=e.length;i!==r;++i)e[i]*=t}return this}trim(t,e){let i=this.times,r=i.length,s=0,o=r-1;for(;s!==r&&i[s]<t;)++s;for(;o!==-1&&i[o]>e;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,r=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==s;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(r!==void 0&&T_(r))for(let a=0,l=r.length;a!==l;++a){let c=r[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Hc,s=t.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(r)l=!0;else{let u=a*i,f=u-i,d=u+i;for(let m=0;m!==i;++m){let x=e[u+m];if(x!==e[f+m]||x!==e[d+m]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*i,f=o*i;for(let d=0;d!==i;++d)e[f+d]=e[u+d]}++o}}if(s>0){t[o]=t[s];for(let a=s*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,r=new i(this.name,t,e);return r.createInterpolant=this.createInterpolant,r}};En.prototype.ValueTypeName="";En.prototype.TimeBufferType=Float32Array;En.prototype.ValueBufferType=Float32Array;En.prototype.DefaultInterpolation=Yc;var hr=class extends En{constructor(t,e,i){super(t,e,i)}};hr.prototype.ValueTypeName="bool";hr.prototype.ValueBufferType=Array;hr.prototype.DefaultInterpolation=Vo;hr.prototype.InterpolantFactoryMethodLinear=void 0;hr.prototype.InterpolantFactoryMethodSmooth=void 0;var ol=class extends En{constructor(t,e,i,r){super(t,e,i,r)}};ol.prototype.ValueTypeName="color";var al=class extends En{constructor(t,e,i,r){super(t,e,i,r)}};al.prototype.ValueTypeName="number";var cl=class extends Hr{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t,e,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(r-e),c=t*a;for(let h=c+a;c!==h;c+=4)Sn.slerpFlat(s,0,o,c-a,o,c,l);return s}},ca=class extends En{constructor(t,e,i,r){super(t,e,i,r)}InterpolantFactoryMethodLinear(t){return new cl(this.times,this.values,this.getValueSize(),t)}};ca.prototype.ValueTypeName="quaternion";ca.prototype.InterpolantFactoryMethodSmooth=void 0;var ur=class extends En{constructor(t,e,i){super(t,e,i)}};ur.prototype.ValueTypeName="string";ur.prototype.ValueBufferType=Array;ur.prototype.DefaultInterpolation=Vo;ur.prototype.InterpolantFactoryMethodLinear=void 0;ur.prototype.InterpolantFactoryMethodSmooth=void 0;var ll=class extends En{constructor(t,e,i,r){super(t,e,i,r)}};ll.prototype.ValueTypeName="vector";var hl=class{constructor(t,e,i){let r=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){a++,s===!1&&r.onStart!==void 0&&r.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],m=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Y0=new hl,ul=class{constructor(t){this.manager=t!==void 0?t:Y0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(r,s){i.load(t,r,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};ul.DEFAULT_MATERIAL_NAME="__DEFAULT";var Wr=class extends ae{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new bt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},la=class extends Wr{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ae.DEFAULT_UP),this.updateMatrix(),this.groundColor=new bt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Lu=new Me,jp=new N,Qp=new N,ha=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new kt(512,512),this.mapType=Kn,this.map=null,this.mapPass=null,this.matrix=new Me,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new $s,this._frameExtents=new kt(1,1),this._viewportCount=1,this._viewports=[new oe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;jp.setFromMatrixPosition(t.matrixWorld),e.position.copy(jp),Qp.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Qp),e.updateMatrixWorld(),Lu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Lu,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Lu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Bu=class extends ha{constructor(){super(new Xe(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,i=Wo*2*t.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,s=t.distance||e.far;(i!==e.fov||r!==e.aspect||s!==e.far)&&(e.fov=i,e.aspect=r,e.far=s,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}},ua=class extends Wr{constructor(t,e,i=0,r=Math.PI/3,s=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ae.DEFAULT_UP),this.updateMatrix(),this.target=new ae,this.distance=i,this.angle=r,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new Bu}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},t0=new Me,Bo=new N,zu=new N,Vu=class extends ha{constructor(){super(new Xe(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new kt(4,2),this._viewportCount=6,this._viewports=[new oe(2,1,1,1),new oe(0,1,1,1),new oe(3,1,1,1),new oe(1,1,1,1),new oe(3,0,1,1),new oe(1,0,1,1)],this._cubeDirections=[new N(1,0,0),new N(-1,0,0),new N(0,0,1),new N(0,0,-1),new N(0,1,0),new N(0,-1,0)],this._cubeUps=[new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,0,1),new N(0,0,-1)]}updateMatrices(t,e=0){let i=this.camera,r=this.matrix,s=t.distance||i.far;s!==i.far&&(i.far=s,i.updateProjectionMatrix()),Bo.setFromMatrixPosition(t.matrixWorld),i.position.copy(Bo),zu.copy(i.position),zu.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(zu),i.updateMatrixWorld(),r.makeTranslation(-Bo.x,-Bo.y,-Bo.z),t0.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(t0,i.coordinateSystem,i.reversedDepth)}},Xr=class extends Wr{constructor(t,e,i=0,r=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new Vu}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},fa=class extends Ko{constructor(t=-1,e=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-t,o=i+t,a=r+e,l=r-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Gu=class extends ha{constructor(){super(new fa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ks=class extends Wr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ae.DEFAULT_UP),this.updateMatrix(),this.target=new ae,this.shadow=new Gu}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var fl=class extends Xe{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var lf="\\[\\]\\.:\\/",E_=new RegExp("["+lf+"]","g"),hf="[^"+lf+"]",A_="[^"+lf.replace("\\.","")+"]",C_=/((?:WC+[\/:])*)/.source.replace("WC",hf),R_=/(WCOD+)?/.source.replace("WCOD",A_),I_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",hf),P_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",hf),D_=new RegExp("^"+C_+R_+I_+P_+"$"),L_=["material","materials","bones","map"],Hu=class{constructor(t,e,i){let r=i||Se.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,r)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Se=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(E_,"")}static parseTrackName(t){let e=D_.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);L_.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},r=i(t.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)t[e++]=i[r]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,r=e.propertyName,s=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[r];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Se.Composite=Hu;Se.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Se.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Se.prototype.GetterByBindingType=[Se.prototype._getValue_direct,Se.prototype._getValue_array,Se.prototype._getValue_arrayElement,Se.prototype._getValue_toArray];Se.prototype.SetterByBindingTypeAndVersioning=[[Se.prototype._setValue_direct,Se.prototype._setValue_direct_setNeedsUpdate,Se.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_array,Se.prototype._setValue_array_setNeedsUpdate,Se.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_arrayElement,Se.prototype._setValue_arrayElement_setNeedsUpdate,Se.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_fromArray,Se.prototype._setValue_fromArray_setNeedsUpdate,Se.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var cT=new Float32Array(1);function uf(n,t,e,i){let r=z_(i);switch(e){case tf:return n*t;case El:return n*t/r.components*r.byteLength;case Al:return n*t/r.components*r.byteLength;case nf:return n*t*2/r.components*r.byteLength;case Cl:return n*t*2/r.components*r.byteLength;case ef:return n*t*3/r.components*r.byteLength;case kn:return n*t*4/r.components*r.byteLength;case Rl:return n*t*4/r.components*r.byteLength;case ga:case xa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case ya:case _a:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Pl:case Ll:return Math.max(n,16)*Math.max(t,8)/4;case Il:case Dl:return Math.max(n,8)*Math.max(t,8)/2;case zl:case Ul:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Nl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Fl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case kl:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Ol:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Bl:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Vl:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Gl:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Hl:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Wl:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Xl:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case ql:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Yl:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Zl:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case $l:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Jl:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Kl:case jl:case Ql:return Math.ceil(n/4)*Math.ceil(t/4)*16;case th:case eh:return Math.ceil(n/4)*Math.ceil(t/4)*8;case nh:case ih:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function z_(n){switch(n){case Kn:case Ju:return{byteLength:1,components:1};case js:case Ku:case Qs:return{byteLength:2,components:1};case Sl:case Tl:return{byteLength:2,components:4};case pr:case bl:case jn:return{byteLength:4,components:1};case ju:case Qu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function xm(){let n=null,t=!1,e=null,i=null;function r(s,o){e(s,o),i=n.requestAnimationFrame(r)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(r),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){n=s}}}function O_(n){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){let h=l.array,u=l.updateRanges;if(n.bindBuffer(c,a),u.length===0)n.bufferSubData(c,0,h);else{u.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<u.length;d++){let m=u[f],x=u[d];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,m=u.length;d<m;d++){let x=u[d];n.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var B_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,V_=`#ifdef USE_ALPHAHASH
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
#endif`,G_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,H_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,W_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,X_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,q_=`#ifdef USE_AOMAP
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
#endif`,Y_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Z_=`#ifdef USE_BATCHING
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
#endif`,$_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,J_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,K_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,j_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Q_=`#ifdef USE_IRIDESCENCE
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
#endif`,tv=`#ifdef USE_BUMPMAP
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
#endif`,ev=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,nv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,iv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,rv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,sv=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ov=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,av=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,cv=`#if defined( USE_COLOR_ALPHA )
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
#endif`,lv=`#define PI 3.141592653589793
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
} // validated`,hv=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,uv=`vec3 transformedNormal = objectNormal;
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
#endif`,fv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,dv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,pv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,mv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,gv="gl_FragColor = linearToOutputTexel( gl_FragColor );",xv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,yv=`#ifdef USE_ENVMAP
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
#endif`,_v=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,vv=`#ifdef USE_ENVMAP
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
#endif`,Mv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,wv=`#ifdef USE_ENVMAP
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
#endif`,bv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Sv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Tv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ev=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Av=`#ifdef USE_GRADIENTMAP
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
}`,Cv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Rv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Iv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Pv=`uniform bool receiveShadow;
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
#endif`,Dv=`#ifdef USE_ENVMAP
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
#endif`,Lv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,zv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Uv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Nv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Fv=`PhysicalMaterial material;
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
#endif`,kv=`struct PhysicalMaterial {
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
}`,Ov=`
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
#endif`,Bv=`#if defined( RE_IndirectDiffuse )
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
#endif`,Vv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Gv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Hv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,qv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Yv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Zv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,$v=`#if defined( USE_POINTS_UV )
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
#endif`,Jv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Kv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,jv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Qv=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,t1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,e1=`#ifdef USE_MORPHTARGETS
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
#endif`,n1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,i1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,r1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,s1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,o1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,a1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,c1=`#ifdef USE_NORMALMAP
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
#endif`,l1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,h1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,u1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,f1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,d1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,p1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,m1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,g1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,x1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,y1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,_1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,v1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,M1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,w1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,b1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,S1=`float getShadowMask() {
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
}`,T1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,E1=`#ifdef USE_SKINNING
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
#endif`,A1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,C1=`#ifdef USE_SKINNING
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
#endif`,R1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,I1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,P1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,D1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,L1=`#ifdef USE_TRANSMISSION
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
#endif`,z1=`#ifdef USE_TRANSMISSION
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
#endif`,U1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,N1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,F1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,k1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,O1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,B1=`uniform sampler2D t2D;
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
}`,V1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,G1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,H1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,W1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,X1=`#include <common>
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
}`,q1=`#if DEPTH_PACKING == 3200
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
}`,Y1=`#define DISTANCE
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
}`,Z1=`#define DISTANCE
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
}`,$1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,J1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,K1=`uniform float scale;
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
}`,j1=`uniform vec3 diffuse;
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
}`,Q1=`#include <common>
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
}`,tM=`uniform vec3 diffuse;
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
}`,eM=`#define LAMBERT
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
}`,nM=`#define LAMBERT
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
}`,iM=`#define MATCAP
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
}`,rM=`#define MATCAP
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
}`,sM=`#define NORMAL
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
}`,oM=`#define NORMAL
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
}`,aM=`#define PHONG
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
}`,cM=`#define PHONG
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
}`,lM=`#define STANDARD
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
}`,hM=`#define STANDARD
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
}`,uM=`#define TOON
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
}`,fM=`#define TOON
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
}`,dM=`uniform float size;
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
}`,pM=`uniform vec3 diffuse;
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
}`,mM=`#include <common>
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
}`,gM=`uniform vec3 color;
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
}`,xM=`uniform float rotation;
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
}`,yM=`uniform vec3 diffuse;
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
}`,Kt={alphahash_fragment:B_,alphahash_pars_fragment:V_,alphamap_fragment:G_,alphamap_pars_fragment:H_,alphatest_fragment:W_,alphatest_pars_fragment:X_,aomap_fragment:q_,aomap_pars_fragment:Y_,batching_pars_vertex:Z_,batching_vertex:$_,begin_vertex:J_,beginnormal_vertex:K_,bsdfs:j_,iridescence_fragment:Q_,bumpmap_pars_fragment:tv,clipping_planes_fragment:ev,clipping_planes_pars_fragment:nv,clipping_planes_pars_vertex:iv,clipping_planes_vertex:rv,color_fragment:sv,color_pars_fragment:ov,color_pars_vertex:av,color_vertex:cv,common:lv,cube_uv_reflection_fragment:hv,defaultnormal_vertex:uv,displacementmap_pars_vertex:fv,displacementmap_vertex:dv,emissivemap_fragment:pv,emissivemap_pars_fragment:mv,colorspace_fragment:gv,colorspace_pars_fragment:xv,envmap_fragment:yv,envmap_common_pars_fragment:_v,envmap_pars_fragment:vv,envmap_pars_vertex:Mv,envmap_physical_pars_fragment:Dv,envmap_vertex:wv,fog_vertex:bv,fog_pars_vertex:Sv,fog_fragment:Tv,fog_pars_fragment:Ev,gradientmap_pars_fragment:Av,lightmap_pars_fragment:Cv,lights_lambert_fragment:Rv,lights_lambert_pars_fragment:Iv,lights_pars_begin:Pv,lights_toon_fragment:Lv,lights_toon_pars_fragment:zv,lights_phong_fragment:Uv,lights_phong_pars_fragment:Nv,lights_physical_fragment:Fv,lights_physical_pars_fragment:kv,lights_fragment_begin:Ov,lights_fragment_maps:Bv,lights_fragment_end:Vv,logdepthbuf_fragment:Gv,logdepthbuf_pars_fragment:Hv,logdepthbuf_pars_vertex:Wv,logdepthbuf_vertex:Xv,map_fragment:qv,map_pars_fragment:Yv,map_particle_fragment:Zv,map_particle_pars_fragment:$v,metalnessmap_fragment:Jv,metalnessmap_pars_fragment:Kv,morphinstance_vertex:jv,morphcolor_vertex:Qv,morphnormal_vertex:t1,morphtarget_pars_vertex:e1,morphtarget_vertex:n1,normal_fragment_begin:i1,normal_fragment_maps:r1,normal_pars_fragment:s1,normal_pars_vertex:o1,normal_vertex:a1,normalmap_pars_fragment:c1,clearcoat_normal_fragment_begin:l1,clearcoat_normal_fragment_maps:h1,clearcoat_pars_fragment:u1,iridescence_pars_fragment:f1,opaque_fragment:d1,packing:p1,premultiplied_alpha_fragment:m1,project_vertex:g1,dithering_fragment:x1,dithering_pars_fragment:y1,roughnessmap_fragment:_1,roughnessmap_pars_fragment:v1,shadowmap_pars_fragment:M1,shadowmap_pars_vertex:w1,shadowmap_vertex:b1,shadowmask_pars_fragment:S1,skinbase_vertex:T1,skinning_pars_vertex:E1,skinning_vertex:A1,skinnormal_vertex:C1,specularmap_fragment:R1,specularmap_pars_fragment:I1,tonemapping_fragment:P1,tonemapping_pars_fragment:D1,transmission_fragment:L1,transmission_pars_fragment:z1,uv_pars_fragment:U1,uv_pars_vertex:N1,uv_vertex:F1,worldpos_vertex:k1,background_vert:O1,background_frag:B1,backgroundCube_vert:V1,backgroundCube_frag:G1,cube_vert:H1,cube_frag:W1,depth_vert:X1,depth_frag:q1,distanceRGBA_vert:Y1,distanceRGBA_frag:Z1,equirect_vert:$1,equirect_frag:J1,linedashed_vert:K1,linedashed_frag:j1,meshbasic_vert:Q1,meshbasic_frag:tM,meshlambert_vert:eM,meshlambert_frag:nM,meshmatcap_vert:iM,meshmatcap_frag:rM,meshnormal_vert:sM,meshnormal_frag:oM,meshphong_vert:aM,meshphong_frag:cM,meshphysical_vert:lM,meshphysical_frag:hM,meshtoon_vert:uM,meshtoon_frag:fM,points_vert:dM,points_frag:pM,shadow_vert:mM,shadow_frag:gM,sprite_vert:xM,sprite_frag:yM},ht={common:{diffuse:{value:new bt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xt}},envmap:{envMap:{value:null},envMapRotation:{value:new Xt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xt},normalScale:{value:new kt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new bt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new bt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0},uvTransform:{value:new Xt}},sprite:{diffuse:{value:new bt(16777215)},opacity:{value:1},center:{value:new kt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}}},_i={basic:{uniforms:rn([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.fog]),vertexShader:Kt.meshbasic_vert,fragmentShader:Kt.meshbasic_frag},lambert:{uniforms:rn([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,ht.lights,{emissive:{value:new bt(0)}}]),vertexShader:Kt.meshlambert_vert,fragmentShader:Kt.meshlambert_frag},phong:{uniforms:rn([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,ht.lights,{emissive:{value:new bt(0)},specular:{value:new bt(1118481)},shininess:{value:30}}]),vertexShader:Kt.meshphong_vert,fragmentShader:Kt.meshphong_frag},standard:{uniforms:rn([ht.common,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.roughnessmap,ht.metalnessmap,ht.fog,ht.lights,{emissive:{value:new bt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag},toon:{uniforms:rn([ht.common,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.gradientmap,ht.fog,ht.lights,{emissive:{value:new bt(0)}}]),vertexShader:Kt.meshtoon_vert,fragmentShader:Kt.meshtoon_frag},matcap:{uniforms:rn([ht.common,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,{matcap:{value:null}}]),vertexShader:Kt.meshmatcap_vert,fragmentShader:Kt.meshmatcap_frag},points:{uniforms:rn([ht.points,ht.fog]),vertexShader:Kt.points_vert,fragmentShader:Kt.points_frag},dashed:{uniforms:rn([ht.common,ht.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Kt.linedashed_vert,fragmentShader:Kt.linedashed_frag},depth:{uniforms:rn([ht.common,ht.displacementmap]),vertexShader:Kt.depth_vert,fragmentShader:Kt.depth_frag},normal:{uniforms:rn([ht.common,ht.bumpmap,ht.normalmap,ht.displacementmap,{opacity:{value:1}}]),vertexShader:Kt.meshnormal_vert,fragmentShader:Kt.meshnormal_frag},sprite:{uniforms:rn([ht.sprite,ht.fog]),vertexShader:Kt.sprite_vert,fragmentShader:Kt.sprite_frag},background:{uniforms:{uvTransform:{value:new Xt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Kt.background_vert,fragmentShader:Kt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xt}},vertexShader:Kt.backgroundCube_vert,fragmentShader:Kt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Kt.cube_vert,fragmentShader:Kt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Kt.equirect_vert,fragmentShader:Kt.equirect_frag},distanceRGBA:{uniforms:rn([ht.common,ht.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Kt.distanceRGBA_vert,fragmentShader:Kt.distanceRGBA_frag},shadow:{uniforms:rn([ht.lights,ht.fog,{color:{value:new bt(0)},opacity:{value:1}}]),vertexShader:Kt.shadow_vert,fragmentShader:Kt.shadow_frag}};_i.physical={uniforms:rn([_i.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xt},clearcoatNormalScale:{value:new kt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xt},sheen:{value:0},sheenColor:{value:new bt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xt},transmissionSamplerSize:{value:new kt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xt},attenuationDistance:{value:0},attenuationColor:{value:new bt(0)},specularColor:{value:new bt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xt},anisotropyVector:{value:new kt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xt}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag};var sh={r:0,b:0,g:0},$r=new Jn,_M=new Me;function vM(n,t,e,i,r,s,o){let a=new bt(0),l=s===!0?0:1,c,h,u=null,f=0,d=null;function m(y){let v=y.isScene===!0?y.background:null;return v&&v.isTexture&&(v=(y.backgroundBlurriness>0?e:t).get(v)),v}function x(y){let v=!1,S=m(y);S===null?p(a,l):S&&S.isColor&&(p(S,1),v=!0);let M=n.xr.getEnvironmentBlendMode();M==="additive"?i.buffers.color.setClear(0,0,0,1,o):M==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(y,v){let S=m(v);S&&(S.isCubeTexture||S.mapping===da)?(h===void 0&&(h=new St(new Je(1,1,1),new Fe({name:"BackgroundCubeMaterial",uniforms:Zr(_i.backgroundCube.uniforms),vertexShader:_i.backgroundCube.vertexShader,fragmentShader:_i.backgroundCube.fragmentShader,side:un,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(M,E,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),$r.copy(v.backgroundRotation),$r.x*=-1,$r.y*=-1,$r.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&($r.y*=-1,$r.z*=-1),h.material.uniforms.envMap.value=S,h.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(_M.makeRotationFromEuler($r)),h.material.toneMapped=re.getTransfer(S.colorSpace)!==pe,(u!==S||f!==S.version||d!==n.toneMapping)&&(h.material.needsUpdate=!0,u=S,f=S.version,d=n.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):S&&S.isTexture&&(c===void 0&&(c=new St(new Tn(2,2),new Fe({name:"BackgroundMaterial",uniforms:Zr(_i.background.uniforms),vertexShader:_i.background.vertexShader,fragmentShader:_i.background.fragmentShader,side:zi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=S,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=re.getTransfer(S.colorSpace)!==pe,S.matrixAutoUpdate===!0&&S.updateMatrix(),c.material.uniforms.uvTransform.value.copy(S.matrix),(u!==S||f!==S.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,u=S,f=S.version,d=n.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function p(y,v){y.getRGB(sh,cf(n)),i.buffers.color.setClear(sh.r,sh.g,sh.b,v,o)}function _(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,v=1){a.set(y),l=v,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,p(a,l)},render:x,addToRenderList:g,dispose:_}}function MM(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=f(null),s=r,o=!1;function a(w,R,z,F,W){let L=!1,O=u(F,z,R);s!==O&&(s=O,c(s.object)),L=d(w,F,z,W),L&&m(w,F,z,W),W!==null&&t.update(W,n.ELEMENT_ARRAY_BUFFER),(L||o)&&(o=!1,v(w,R,z,F),W!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(W).buffer))}function l(){return n.createVertexArray()}function c(w){return n.bindVertexArray(w)}function h(w){return n.deleteVertexArray(w)}function u(w,R,z){let F=z.wireframe===!0,W=i[w.id];W===void 0&&(W={},i[w.id]=W);let L=W[R.id];L===void 0&&(L={},W[R.id]=L);let O=L[F];return O===void 0&&(O=f(l()),L[F]=O),O}function f(w){let R=[],z=[],F=[];for(let W=0;W<e;W++)R[W]=0,z[W]=0,F[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:z,attributeDivisors:F,object:w,attributes:{},index:null}}function d(w,R,z,F){let W=s.attributes,L=R.attributes,O=0,G=z.getAttributes();for(let D in G)if(G[D].location>=0){let $=W[D],nt=L[D];if(nt===void 0&&(D==="instanceMatrix"&&w.instanceMatrix&&(nt=w.instanceMatrix),D==="instanceColor"&&w.instanceColor&&(nt=w.instanceColor)),$===void 0||$.attribute!==nt||nt&&$.data!==nt.data)return!0;O++}return s.attributesNum!==O||s.index!==F}function m(w,R,z,F){let W={},L=R.attributes,O=0,G=z.getAttributes();for(let D in G)if(G[D].location>=0){let $=L[D];$===void 0&&(D==="instanceMatrix"&&w.instanceMatrix&&($=w.instanceMatrix),D==="instanceColor"&&w.instanceColor&&($=w.instanceColor));let nt={};nt.attribute=$,$&&$.data&&(nt.data=$.data),W[D]=nt,O++}s.attributes=W,s.attributesNum=O,s.index=F}function x(){let w=s.newAttributes;for(let R=0,z=w.length;R<z;R++)w[R]=0}function g(w){p(w,0)}function p(w,R){let z=s.newAttributes,F=s.enabledAttributes,W=s.attributeDivisors;z[w]=1,F[w]===0&&(n.enableVertexAttribArray(w),F[w]=1),W[w]!==R&&(n.vertexAttribDivisor(w,R),W[w]=R)}function _(){let w=s.newAttributes,R=s.enabledAttributes;for(let z=0,F=R.length;z<F;z++)R[z]!==w[z]&&(n.disableVertexAttribArray(z),R[z]=0)}function y(w,R,z,F,W,L,O){O===!0?n.vertexAttribIPointer(w,R,z,W,L):n.vertexAttribPointer(w,R,z,F,W,L)}function v(w,R,z,F){x();let W=F.attributes,L=z.getAttributes(),O=R.defaultAttributeValues;for(let G in L){let D=L[G];if(D.location>=0){let X=W[G];if(X===void 0&&(G==="instanceMatrix"&&w.instanceMatrix&&(X=w.instanceMatrix),G==="instanceColor"&&w.instanceColor&&(X=w.instanceColor)),X!==void 0){let $=X.normalized,nt=X.itemSize,pt=t.get(X);if(pt===void 0)continue;let Pt=pt.buffer,$t=pt.type,Dt=pt.bytesPerElement,Z=$t===n.INT||$t===n.UNSIGNED_INT||X.gpuType===bl;if(X.isInterleavedBufferAttribute){let tt=X.data,gt=tt.stride,Nt=X.offset;if(tt.isInstancedInterleavedBuffer){for(let Ct=0;Ct<D.locationSize;Ct++)p(D.location+Ct,tt.meshPerAttribute);w.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let Ct=0;Ct<D.locationSize;Ct++)g(D.location+Ct);n.bindBuffer(n.ARRAY_BUFFER,Pt);for(let Ct=0;Ct<D.locationSize;Ct++)y(D.location+Ct,nt/D.locationSize,$t,$,gt*Dt,(Nt+nt/D.locationSize*Ct)*Dt,Z)}else{if(X.isInstancedBufferAttribute){for(let tt=0;tt<D.locationSize;tt++)p(D.location+tt,X.meshPerAttribute);w.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let tt=0;tt<D.locationSize;tt++)g(D.location+tt);n.bindBuffer(n.ARRAY_BUFFER,Pt);for(let tt=0;tt<D.locationSize;tt++)y(D.location+tt,nt/D.locationSize,$t,$,nt*Dt,nt/D.locationSize*tt*Dt,Z)}}else if(O!==void 0){let $=O[G];if($!==void 0)switch($.length){case 2:n.vertexAttrib2fv(D.location,$);break;case 3:n.vertexAttrib3fv(D.location,$);break;case 4:n.vertexAttrib4fv(D.location,$);break;default:n.vertexAttrib1fv(D.location,$)}}}}_()}function S(){C();for(let w in i){let R=i[w];for(let z in R){let F=R[z];for(let W in F)h(F[W].object),delete F[W];delete R[z]}delete i[w]}}function M(w){if(i[w.id]===void 0)return;let R=i[w.id];for(let z in R){let F=R[z];for(let W in F)h(F[W].object),delete F[W];delete R[z]}delete i[w.id]}function E(w){for(let R in i){let z=i[R];if(z[w.id]===void 0)continue;let F=z[w.id];for(let W in F)h(F[W].object),delete F[W];delete z[w.id]}}function C(){b(),o=!0,s!==r&&(s=r,c(s.object))}function b(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:C,resetDefaultState:b,dispose:S,releaseStatesOfGeometry:M,releaseStatesOfProgram:E,initAttributes:x,enableAttribute:g,disableUnusedAttributes:_}}function wM(n,t,e){let i;function r(c){i=c}function s(c,h){n.drawArrays(i,c,h),e.update(h,i,1)}function o(c,h,u){u!==0&&(n.drawArraysInstanced(i,c,h,u),e.update(h,i,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let d=0;for(let m=0;m<u;m++)d+=h[m];e.update(d,i,1)}function l(c,h,u,f){if(u===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<c.length;m++)o(c[m],h[m],f[m]);else{d.multiDrawArraysInstancedWEBGL(i,c,0,h,0,f,0,u);let m=0;for(let x=0;x<u;x++)m+=h[x]*f[x];e.update(m,i,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function bM(n,t,e,i){let r;function s(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){let E=t.get("EXT_texture_filter_anisotropic");r=n.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(E){return!(E!==kn&&i.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){let C=E===Qs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==Kn&&i.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==jn&&!C)}function l(E){if(E==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),S=m>0,M=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:_,maxVaryings:y,maxFragmentUniforms:v,vertexTextures:S,maxSamples:M}}function SM(n){let t=this,e=null,i=0,r=!1,s=!1,o=new di,a=new Xt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||i!==0||r;return r=f,i=u.length,d},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let m=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,p=n.get(u);if(!r||m===null||m.length===0||s&&!g)s?h(null):c();else{let _=s?0:i,y=_*4,v=p.clippingState||null;l.value=v,v=h(m,f,y,d);for(let S=0;S!==y;++S)v[S]=e[S];p.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,f,d,m){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=l.value,m!==!0||g===null){let p=d+x*4,_=f.matrixWorldInverse;a.getNormalMatrix(_),(g===null||g.length<p)&&(g=new Float32Array(p));for(let y=0,v=d;y!==x;++y,v+=4)o.copy(u[y]).applyMatrix4(_,a),o.normal.toArray(g,v),g[v+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function TM(n){let t=new WeakMap;function e(o,a){return a===vl?o.mapping=qr:a===Ml&&(o.mapping=Yr),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===vl||a===Ml)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Qc(l.height);return c.fromEquirectangularTexture(n,o),t.set(o,c),o.addEventListener("dispose",r),e(c.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function s(){t=new WeakMap}return{get:i,dispose:s}}var io=4,Z0=[.125,.215,.35,.446,.526,.582],jr=20,ff=new fa,$0=new bt,df=null,pf=0,mf=0,gf=!1,Kr=(1+Math.sqrt(5))/2,no=1/Kr,J0=[new N(-Kr,no,0),new N(Kr,no,0),new N(-no,0,Kr),new N(no,0,Kr),new N(0,Kr,-no),new N(0,Kr,no),new N(-1,1,-1),new N(1,1,-1),new N(-1,1,1),new N(1,1,1)],EM=new N,ch=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,r=100,s={}){let{size:o=256,position:a=EM}=s;df=this._renderer.getRenderTarget(),pf=this._renderer.getActiveCubeFace(),mf=this._renderer.getActiveMipmapLevel(),gf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,r,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Q0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=j0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(df,pf,mf),this._renderer.xr.enabled=gf,t.scissorTest=!1,oh(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===qr||t.mapping===Yr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),df=this._renderer.getRenderTarget(),pf=this._renderer.getActiveCubeFace(),mf=this._renderer.getActiveMipmapLevel(),gf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:$e,minFilter:$e,generateMipmaps:!1,type:Qs,format:kn,colorSpace:Gr,depthBuffer:!1},r=K0(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=K0(t,e,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=AM(s)),this._blurMaterial=CM(s,t,e)}return r}_compileMaterial(t){let e=new St(this._lodPlanes[0],t);this._renderer.compile(e,ff)}_sceneToCubeUV(t,e,i,r,s){let l=new Xe(90,1,e,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor($0),u.toneMapping=Bi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(r),u.clearDepth(),u.setRenderTarget(null));let x=new Le({name:"PMREM.Background",side:un,depthWrite:!1,depthTest:!1}),g=new St(new Je,x),p=!1,_=t.background;_?_.isColor&&(x.color.copy(_),t.background=null,p=!0):(x.color.copy($0),p=!0);for(let y=0;y<6;y++){let v=y%3;v===0?(l.up.set(0,c[y],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+h[y],s.y,s.z)):v===1?(l.up.set(0,0,c[y]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+h[y],s.z)):(l.up.set(0,c[y],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+h[y]));let S=this._cubeSize;oh(r,v*S,y>2?S:0,S,S),u.setRenderTarget(r),p&&u.render(g,l),u.render(t,l)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=d,u.autoClear=f,t.background=_}_textureToCubeUV(t,e){let i=this._renderer,r=t.mapping===qr||t.mapping===Yr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Q0()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=j0());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new St(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;let l=this._cubeSize;oh(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,ff)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=J0[(r-s-1)%J0.length];this._blur(t,s-1,s,o,a)}e.autoClear=i}_blur(t,e,i,r,s){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,r,"latitudinal",s),this._halfBlur(o,t,i,i,r,"longitudinal",s)}_halfBlur(t,e,i,r,s,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new St(this._lodPlanes[r],c),f=c.uniforms,d=this._sizeLods[i]-1,m=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*jr-1),x=s/m,g=isFinite(s)?1+Math.floor(h*x):jr;g>jr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${jr}`);let p=[],_=0;for(let E=0;E<jr;++E){let C=E/x,b=Math.exp(-C*C/2);p.push(b),E===0?_+=b:E<g&&(_+=2*b)}for(let E=0;E<p.length;E++)p[E]=p[E]/_;f.envMap.value=t.texture,f.samples.value=g,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:y}=this;f.dTheta.value=m,f.mipInt.value=y-i;let v=this._sizeLods[r],S=3*v*(r>y-io?r-y+io:0),M=4*(this._cubeSize-v);oh(e,S,M,3*v,2*v),l.setRenderTarget(e),l.render(u,ff)}};function AM(n){let t=[],e=[],i=[],r=n,s=n-io+1+Z0.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);e.push(a);let l=1/a;o>n-io?l=Z0[o-n+io-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,m=6,x=3,g=2,p=1,_=new Float32Array(x*m*d),y=new Float32Array(g*m*d),v=new Float32Array(p*m*d);for(let M=0;M<d;M++){let E=M%3*2/3-1,C=M>2?0:-1,b=[E,C,0,E+2/3,C,0,E+2/3,C+1,0,E,C,0,E+2/3,C+1,0,E,C+1,0];_.set(b,x*m*M),y.set(f,g*m*M);let w=[M,M,M,M,M,M];v.set(w,p*m*M)}let S=new ce;S.setAttribute("position",new me(_,x)),S.setAttribute("uv",new me(y,g)),S.setAttribute("faceIndex",new me(v,p)),t.push(S),r>io&&r--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function K0(n,t,e){let i=new Un(n,t,e);return i.texture.mapping=da,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function oh(n,t,e,i,r){n.viewport.set(t,e,i,r),n.scissor.set(t,e,i,r)}function CM(n,t,e){let i=new Float32Array(jr),r=new N(0,1,0);return new Fe({name:"SphericalGaussianBlur",defines:{n:jr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Ef(),fragmentShader:`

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
		`,blending:Oi,depthTest:!1,depthWrite:!1})}function j0(){return new Fe({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ef(),fragmentShader:`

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
		`,blending:Oi,depthTest:!1,depthWrite:!1})}function Q0(){return new Fe({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ef(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Oi,depthTest:!1,depthWrite:!1})}function Ef(){return`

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
	`}function RM(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===vl||l===Ml,h=l===qr||l===Yr;if(c||h){let u=t.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new ch(n)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return c&&d&&d.height>0||h&&d&&r(d)?(e===null&&(e=new ch(n)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function r(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function s(a){let l=a.target;l.removeEventListener("dispose",s);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function IM(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return t[i]=r,r}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let r=e(i);return r===null&&Xs("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function PM(n,t,e,i){let r={},s=new WeakMap;function o(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let m in f.attributes)t.remove(f.attributes[m]);f.removeEventListener("dispose",o),delete r[f.id];let d=s.get(f);d&&(t.remove(d),s.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return r[f.id]===!0||(f.addEventListener("dispose",o),r[f.id]=!0,e.memory.geometries++),f}function l(u){let f=u.attributes;for(let d in f)t.update(f[d],n.ARRAY_BUFFER)}function c(u){let f=[],d=u.index,m=u.attributes.position,x=0;if(d!==null){let _=d.array;x=d.version;for(let y=0,v=_.length;y<v;y+=3){let S=_[y+0],M=_[y+1],E=_[y+2];f.push(S,M,M,E,E,S)}}else if(m!==void 0){let _=m.array;x=m.version;for(let y=0,v=_.length/3-1;y<v;y+=3){let S=y+0,M=y+1,E=y+2;f.push(S,M,M,E,E,S)}}else return;let g=new(af(f)?Jo:$o)(f,1);g.version=x;let p=s.get(u);p&&t.remove(p),s.set(u,g)}function h(u){let f=s.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return s.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function DM(n,t,e){let i;function r(f){i=f}let s,o;function a(f){s=f.type,o=f.bytesPerElement}function l(f,d){n.drawElements(i,d,s,f*o),e.update(d,i,1)}function c(f,d,m){m!==0&&(n.drawElementsInstanced(i,d,s,f*o,m),e.update(d,i,m))}function h(f,d,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,s,f,0,m);let g=0;for(let p=0;p<m;p++)g+=d[p];e.update(g,i,1)}function u(f,d,m,x){if(m===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<f.length;p++)c(f[p]/o,d[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(i,d,0,s,f,0,x,0,m);let p=0;for(let _=0;_<m;_++)p+=d[_]*x[_];e.update(p,i,1)}}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function LM(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(s/3);break;case n.LINES:e.lines+=a*(s/2);break;case n.LINE_STRIP:e.lines+=a*(s-1);break;case n.LINE_LOOP:e.lines+=a*s;break;case n.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:i}}function zM(n,t,e){let i=new WeakMap,r=new oe;function s(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(a);if(f===void 0||f.count!==u){let b=function(){E.dispose(),i.delete(a),a.removeEventListener("dispose",b)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],y=0;d===!0&&(y=1),m===!0&&(y=2),x===!0&&(y=3);let v=a.attributes.position.count*y,S=1;v>t.maxTextureSize&&(S=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let M=new Float32Array(v*S*4*u),E=new qo(M,v,S,u);E.type=jn,E.needsUpdate=!0;let C=y*4;for(let w=0;w<u;w++){let R=g[w],z=p[w],F=_[w],W=v*S*4*w;for(let L=0;L<R.count;L++){let O=L*C;d===!0&&(r.fromBufferAttribute(R,L),M[W+O+0]=r.x,M[W+O+1]=r.y,M[W+O+2]=r.z,M[W+O+3]=0),m===!0&&(r.fromBufferAttribute(z,L),M[W+O+4]=r.x,M[W+O+5]=r.y,M[W+O+6]=r.z,M[W+O+7]=0),x===!0&&(r.fromBufferAttribute(F,L),M[W+O+8]=r.x,M[W+O+9]=r.y,M[W+O+10]=r.z,M[W+O+11]=F.itemSize===4?r.w:1)}}f={count:u,texture:E,size:new kt(v,S)},i.set(a,f),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let m=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:s}}function UM(n,t,e,i){let r=new WeakMap;function s(l){let c=i.render.frame,h=l.geometry,u=t.get(l,h);if(r.get(u)!==c&&(t.update(u),r.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==c&&(f.update(),r.set(f,c))}return u}function o(){r=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:o}}var ym=new hn,tm=new na(1,1),_m=new qo,vm=new Kc,Mm=new jo,em=[],nm=[],im=new Float32Array(16),rm=new Float32Array(9),sm=new Float32Array(4);function so(n,t,e){let i=n[0];if(i<=0||i>0)return n;let r=t*e,s=em[r];if(s===void 0&&(s=new Float32Array(r),em[r]=s),t!==0){i.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(s,a)}return s}function Oe(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Be(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function hh(n,t){let e=nm[t];e===void 0&&(e=new Int32Array(t),nm[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function NM(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function FM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;n.uniform2fv(this.addr,t),Be(e,t)}}function kM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Oe(e,t))return;n.uniform3fv(this.addr,t),Be(e,t)}}function OM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;n.uniform4fv(this.addr,t),Be(e,t)}}function BM(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Oe(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Be(e,t)}else{if(Oe(e,i))return;sm.set(i),n.uniformMatrix2fv(this.addr,!1,sm),Be(e,i)}}function VM(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Oe(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Be(e,t)}else{if(Oe(e,i))return;rm.set(i),n.uniformMatrix3fv(this.addr,!1,rm),Be(e,i)}}function GM(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Oe(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Be(e,t)}else{if(Oe(e,i))return;im.set(i),n.uniformMatrix4fv(this.addr,!1,im),Be(e,i)}}function HM(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function WM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;n.uniform2iv(this.addr,t),Be(e,t)}}function XM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Oe(e,t))return;n.uniform3iv(this.addr,t),Be(e,t)}}function qM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;n.uniform4iv(this.addr,t),Be(e,t)}}function YM(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function ZM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;n.uniform2uiv(this.addr,t),Be(e,t)}}function $M(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Oe(e,t))return;n.uniform3uiv(this.addr,t),Be(e,t)}}function JM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;n.uniform4uiv(this.addr,t),Be(e,t)}}function KM(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(tm.compareFunction=sf,s=tm):s=ym,e.setTexture2D(t||s,r)}function jM(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTexture3D(t||vm,r)}function QM(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTextureCube(t||Mm,r)}function tw(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTexture2DArray(t||_m,r)}function ew(n){switch(n){case 5126:return NM;case 35664:return FM;case 35665:return kM;case 35666:return OM;case 35674:return BM;case 35675:return VM;case 35676:return GM;case 5124:case 35670:return HM;case 35667:case 35671:return WM;case 35668:case 35672:return XM;case 35669:case 35673:return qM;case 5125:return YM;case 36294:return ZM;case 36295:return $M;case 36296:return JM;case 35678:case 36198:case 36298:case 36306:case 35682:return KM;case 35679:case 36299:case 36307:return jM;case 35680:case 36300:case 36308:case 36293:return QM;case 36289:case 36303:case 36311:case 36292:return tw}}function nw(n,t){n.uniform1fv(this.addr,t)}function iw(n,t){let e=so(t,this.size,2);n.uniform2fv(this.addr,e)}function rw(n,t){let e=so(t,this.size,3);n.uniform3fv(this.addr,e)}function sw(n,t){let e=so(t,this.size,4);n.uniform4fv(this.addr,e)}function ow(n,t){let e=so(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function aw(n,t){let e=so(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function cw(n,t){let e=so(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function lw(n,t){n.uniform1iv(this.addr,t)}function hw(n,t){n.uniform2iv(this.addr,t)}function uw(n,t){n.uniform3iv(this.addr,t)}function fw(n,t){n.uniform4iv(this.addr,t)}function dw(n,t){n.uniform1uiv(this.addr,t)}function pw(n,t){n.uniform2uiv(this.addr,t)}function mw(n,t){n.uniform3uiv(this.addr,t)}function gw(n,t){n.uniform4uiv(this.addr,t)}function xw(n,t,e){let i=this.cache,r=t.length,s=hh(e,r);Oe(i,s)||(n.uniform1iv(this.addr,s),Be(i,s));for(let o=0;o!==r;++o)e.setTexture2D(t[o]||ym,s[o])}function yw(n,t,e){let i=this.cache,r=t.length,s=hh(e,r);Oe(i,s)||(n.uniform1iv(this.addr,s),Be(i,s));for(let o=0;o!==r;++o)e.setTexture3D(t[o]||vm,s[o])}function _w(n,t,e){let i=this.cache,r=t.length,s=hh(e,r);Oe(i,s)||(n.uniform1iv(this.addr,s),Be(i,s));for(let o=0;o!==r;++o)e.setTextureCube(t[o]||Mm,s[o])}function vw(n,t,e){let i=this.cache,r=t.length,s=hh(e,r);Oe(i,s)||(n.uniform1iv(this.addr,s),Be(i,s));for(let o=0;o!==r;++o)e.setTexture2DArray(t[o]||_m,s[o])}function Mw(n){switch(n){case 5126:return nw;case 35664:return iw;case 35665:return rw;case 35666:return sw;case 35674:return ow;case 35675:return aw;case 35676:return cw;case 5124:case 35670:return lw;case 35667:case 35671:return hw;case 35668:case 35672:return uw;case 35669:case 35673:return fw;case 5125:return dw;case 36294:return pw;case 36295:return mw;case 36296:return gw;case 35678:case 36198:case 36298:case 36306:case 35682:return xw;case 35679:case 36299:case 36307:return yw;case 35680:case 36300:case 36308:case 36293:return _w;case 36289:case 36303:case 36311:case 36292:return vw}}var yf=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=ew(e.type)}},_f=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Mw(e.type)}},vf=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(t,e[a.id],i)}}},xf=/(\w+)(\])?(\[|\.)?/g;function om(n,t){n.seq.push(t),n.map[t.id]=t}function ww(n,t,e){let i=n.name,r=i.length;for(xf.lastIndex=0;;){let s=xf.exec(i),o=xf.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){om(e,c===void 0?new yf(a,n,t):new _f(a,n,t));break}else{let u=e.map[a];u===void 0&&(u=new vf(a),om(e,u)),e=u}}}var ro=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let s=t.getActiveUniform(e,r),o=t.getUniformLocation(e,s.name);ww(s,o,this)}}setValue(t,e,i,r){let s=this.map[e];s!==void 0&&s.setValue(t,i,r)}setOptional(t,e,i){let r=e[i];r!==void 0&&this.setValue(t,i,r)}static upload(t,e,i,r){for(let s=0,o=e.length;s!==o;++s){let a=e[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,r)}}static seqWithValue(t,e){let i=[];for(let r=0,s=t.length;r!==s;++r){let o=t[r];o.id in e&&i.push(o)}return i}};function am(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var bw=37297,Sw=0;function Tw(n,t){let e=n.split(`
`),i=[],r=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=r;o<s;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var cm=new Xt;function Ew(n){re._getMatrix(cm,re.workingColorSpace,n);let t=`mat3( ${cm.elements.map(e=>e.toFixed(4))} )`;switch(re.getTransfer(n)){case Go:return[t,"LinearTransferOETF"];case pe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function lm(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=(n.getShaderInfoLog(t)||"").trim();if(i&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+Tw(n.getShaderSource(t),a)}else return s}function Aw(n,t){let e=Ew(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Cw(n,t){let e;switch(t){case S0:e="Linear";break;case T0:e="Reinhard";break;case E0:e="Cineon";break;case A0:e="ACESFilmic";break;case R0:e="AgX";break;case I0:e="Neutral";break;case C0:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ah=new N;function Rw(){re.getLuminanceCoefficients(ah);let n=ah.x.toFixed(4),t=ah.y.toFixed(4),e=ah.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Iw(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(va).join(`
`)}function Pw(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Dw(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(t,r),o=s.name,a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function va(n){return n!==""}function hm(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function um(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Lw=/^[ \t]*#include +<([\w\d./]+)>/gm;function Mf(n){return n.replace(Lw,Uw)}var zw=new Map;function Uw(n,t){let e=Kt[t];if(e===void 0){let i=zw.get(t);if(i!==void 0)e=Kt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Mf(e)}var Nw=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function fm(n){return n.replace(Nw,Fw)}function Fw(n,t,e,i){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function dm(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function kw(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Xu?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===i0?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===yi&&(t="SHADOWMAP_TYPE_VSM"),t}function Ow(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case qr:case Yr:t="ENVMAP_TYPE_CUBE";break;case da:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Bw(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Yr&&(t="ENVMAP_MODE_REFRACTION"),t}function Vw(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Zu:t="ENVMAP_BLENDING_MULTIPLY";break;case w0:t="ENVMAP_BLENDING_MIX";break;case b0:t="ENVMAP_BLENDING_ADD";break}return t}function Gw(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function Hw(n,t,e,i){let r=n.getContext(),s=e.defines,o=e.vertexShader,a=e.fragmentShader,l=kw(e),c=Ow(e),h=Bw(e),u=Vw(e),f=Gw(e),d=Iw(e),m=Pw(s),x=r.createProgram(),g,p,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(va).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(va).join(`
`),p.length>0&&(p+=`
`)):(g=[dm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(va).join(`
`),p=[dm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Bi?"#define TONE_MAPPING":"",e.toneMapping!==Bi?Kt.tonemapping_pars_fragment:"",e.toneMapping!==Bi?Cw("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Kt.colorspace_pars_fragment,Aw("linearToOutputTexel",e.outputColorSpace),Rw(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(va).join(`
`)),o=Mf(o),o=hm(o,e),o=um(o,e),a=Mf(a),a=hm(a,e),a=um(a,e),o=fm(o),a=fm(a),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===of?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===of?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=_+g+o,v=_+p+a,S=am(r,r.VERTEX_SHADER,y),M=am(r,r.FRAGMENT_SHADER,v);r.attachShader(x,S),r.attachShader(x,M),e.index0AttributeName!==void 0?r.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function E(R){if(n.debug.checkShaderErrors){let z=r.getProgramInfoLog(x)||"",F=r.getShaderInfoLog(S)||"",W=r.getShaderInfoLog(M)||"",L=z.trim(),O=F.trim(),G=W.trim(),D=!0,X=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(D=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,x,S,M);else{let $=lm(r,S,"vertex"),nt=lm(r,M,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+L+`
`+$+`
`+nt)}else L!==""?console.warn("THREE.WebGLProgram: Program Info Log:",L):(O===""||G==="")&&(X=!1);X&&(R.diagnostics={runnable:D,programLog:L,vertexShader:{log:O,prefix:g},fragmentShader:{log:G,prefix:p}})}r.deleteShader(S),r.deleteShader(M),C=new ro(r,x),b=Dw(r,x)}let C;this.getUniforms=function(){return C===void 0&&E(this),C};let b;this.getAttributes=function(){return b===void 0&&E(this),b};let w=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=r.getProgramParameter(x,bw)),w},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Sw++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=S,this.fragmentShader=M,this}var Ww=0,wf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,r=this._getShaderStage(e),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new bf(t),e.set(t,i)),i}},bf=class{constructor(t){this.id=Ww++,this.code=t,this.usedTimes=0}};function Xw(n,t,e,i,r,s,o){let a=new Zo,l=new wf,c=new Set,h=[],u=r.logarithmicDepthBuffer,f=r.vertexTextures,d=r.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return c.add(b),b===0?"uv":`uv${b}`}function g(b,w,R,z,F){let W=z.fog,L=F.geometry,O=b.isMeshStandardMaterial?z.environment:null,G=(b.isMeshStandardMaterial?e:t).get(b.envMap||O),D=G&&G.mapping===da?G.image.height:null,X=m[b.type];b.precision!==null&&(d=r.getMaxPrecision(b.precision),d!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",d,"instead."));let $=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,nt=$!==void 0?$.length:0,pt=0;L.morphAttributes.position!==void 0&&(pt=1),L.morphAttributes.normal!==void 0&&(pt=2),L.morphAttributes.color!==void 0&&(pt=3);let Pt,$t,Dt,Z;if(X){let he=_i[X];Pt=he.vertexShader,$t=he.fragmentShader}else Pt=b.vertexShader,$t=b.fragmentShader,l.update(b),Dt=l.getVertexShaderID(b),Z=l.getFragmentShaderID(b);let tt=n.getRenderTarget(),gt=n.state.buffers.depth.getReversed(),Nt=F.isInstancedMesh===!0,Ct=F.isBatchedMesh===!0,ne=!!b.map,tn=!!b.matcap,U=!!G,Te=!!b.aoMap,Wt=!!b.lightMap,Ot=!!b.bumpMap,vt=!!b.normalMap,Ee=!!b.displacementMap,Mt=!!b.emissiveMap,Jt=!!b.metalnessMap,He=!!b.roughnessMap,ze=b.anisotropy>0,I=b.clearcoat>0,T=b.dispersion>0,H=b.iridescence>0,K=b.sheen>0,it=b.transmission>0,J=ze&&!!b.anisotropyMap,At=I&&!!b.clearcoatMap,ct=I&&!!b.clearcoatNormalMap,wt=I&&!!b.clearcoatRoughnessMap,Tt=H&&!!b.iridescenceMap,ot=H&&!!b.iridescenceThicknessMap,dt=K&&!!b.sheenColorMap,Ft=K&&!!b.sheenRoughnessMap,Et=!!b.specularMap,ut=!!b.specularColorMap,qt=!!b.specularIntensityMap,k=it&&!!b.transmissionMap,at=it&&!!b.thicknessMap,lt=!!b.gradientMap,xt=!!b.alphaMap,rt=b.alphaTest>0,j=!!b.alphaHash,_t=!!b.extensions,Gt=Bi;b.toneMapped&&(tt===null||tt.isXRRenderTarget===!0)&&(Gt=n.toneMapping);let we={shaderID:X,shaderType:b.type,shaderName:b.name,vertexShader:Pt,fragmentShader:$t,defines:b.defines,customVertexShaderID:Dt,customFragmentShaderID:Z,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:d,batching:Ct,batchingColor:Ct&&F._colorsTexture!==null,instancing:Nt,instancingColor:Nt&&F.instanceColor!==null,instancingMorph:Nt&&F.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:tt===null?n.outputColorSpace:tt.isXRRenderTarget===!0?tt.texture.colorSpace:Gr,alphaToCoverage:!!b.alphaToCoverage,map:ne,matcap:tn,envMap:U,envMapMode:U&&G.mapping,envMapCubeUVHeight:D,aoMap:Te,lightMap:Wt,bumpMap:Ot,normalMap:vt,displacementMap:f&&Ee,emissiveMap:Mt,normalMapObjectSpace:vt&&b.normalMapType===z0,normalMapTangentSpace:vt&&b.normalMapType===rf,metalnessMap:Jt,roughnessMap:He,anisotropy:ze,anisotropyMap:J,clearcoat:I,clearcoatMap:At,clearcoatNormalMap:ct,clearcoatRoughnessMap:wt,dispersion:T,iridescence:H,iridescenceMap:Tt,iridescenceThicknessMap:ot,sheen:K,sheenColorMap:dt,sheenRoughnessMap:Ft,specularMap:Et,specularColorMap:ut,specularIntensityMap:qt,transmission:it,transmissionMap:k,thicknessMap:at,gradientMap:lt,opaque:b.transparent===!1&&b.blending===Br&&b.alphaToCoverage===!1,alphaMap:xt,alphaTest:rt,alphaHash:j,combine:b.combine,mapUv:ne&&x(b.map.channel),aoMapUv:Te&&x(b.aoMap.channel),lightMapUv:Wt&&x(b.lightMap.channel),bumpMapUv:Ot&&x(b.bumpMap.channel),normalMapUv:vt&&x(b.normalMap.channel),displacementMapUv:Ee&&x(b.displacementMap.channel),emissiveMapUv:Mt&&x(b.emissiveMap.channel),metalnessMapUv:Jt&&x(b.metalnessMap.channel),roughnessMapUv:He&&x(b.roughnessMap.channel),anisotropyMapUv:J&&x(b.anisotropyMap.channel),clearcoatMapUv:At&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:ct&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:wt&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Tt&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:ot&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:dt&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:Ft&&x(b.sheenRoughnessMap.channel),specularMapUv:Et&&x(b.specularMap.channel),specularColorMapUv:ut&&x(b.specularColorMap.channel),specularIntensityMapUv:qt&&x(b.specularIntensityMap.channel),transmissionMapUv:k&&x(b.transmissionMap.channel),thicknessMapUv:at&&x(b.thicknessMap.channel),alphaMapUv:xt&&x(b.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(vt||ze),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!L.attributes.uv&&(ne||xt),fog:!!W,useFog:b.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:gt,skinning:F.isSkinnedMesh===!0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:nt,morphTextureStride:pt,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:Gt,decodeVideoTexture:ne&&b.map.isVideoTexture===!0&&re.getTransfer(b.map.colorSpace)===pe,decodeVideoTextureEmissive:Mt&&b.emissiveMap.isVideoTexture===!0&&re.getTransfer(b.emissiveMap.colorSpace)===pe,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Ie,flipSided:b.side===un,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:_t&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(_t&&b.extensions.multiDraw===!0||Ct)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return we.vertexUv1s=c.has(1),we.vertexUv2s=c.has(2),we.vertexUv3s=c.has(3),c.clear(),we}function p(b){let w=[];if(b.shaderID?w.push(b.shaderID):(w.push(b.customVertexShaderID),w.push(b.customFragmentShaderID)),b.defines!==void 0)for(let R in b.defines)w.push(R),w.push(b.defines[R]);return b.isRawShaderMaterial===!1&&(_(w,b),y(w,b),w.push(n.outputColorSpace)),w.push(b.customProgramCacheKey),w.join()}function _(b,w){b.push(w.precision),b.push(w.outputColorSpace),b.push(w.envMapMode),b.push(w.envMapCubeUVHeight),b.push(w.mapUv),b.push(w.alphaMapUv),b.push(w.lightMapUv),b.push(w.aoMapUv),b.push(w.bumpMapUv),b.push(w.normalMapUv),b.push(w.displacementMapUv),b.push(w.emissiveMapUv),b.push(w.metalnessMapUv),b.push(w.roughnessMapUv),b.push(w.anisotropyMapUv),b.push(w.clearcoatMapUv),b.push(w.clearcoatNormalMapUv),b.push(w.clearcoatRoughnessMapUv),b.push(w.iridescenceMapUv),b.push(w.iridescenceThicknessMapUv),b.push(w.sheenColorMapUv),b.push(w.sheenRoughnessMapUv),b.push(w.specularMapUv),b.push(w.specularColorMapUv),b.push(w.specularIntensityMapUv),b.push(w.transmissionMapUv),b.push(w.thicknessMapUv),b.push(w.combine),b.push(w.fogExp2),b.push(w.sizeAttenuation),b.push(w.morphTargetsCount),b.push(w.morphAttributeCount),b.push(w.numDirLights),b.push(w.numPointLights),b.push(w.numSpotLights),b.push(w.numSpotLightMaps),b.push(w.numHemiLights),b.push(w.numRectAreaLights),b.push(w.numDirLightShadows),b.push(w.numPointLightShadows),b.push(w.numSpotLightShadows),b.push(w.numSpotLightShadowsWithMaps),b.push(w.numLightProbes),b.push(w.shadowMapType),b.push(w.toneMapping),b.push(w.numClippingPlanes),b.push(w.numClipIntersection),b.push(w.depthPacking)}function y(b,w){a.disableAll(),w.supportsVertexTextures&&a.enable(0),w.instancing&&a.enable(1),w.instancingColor&&a.enable(2),w.instancingMorph&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),w.dispersion&&a.enable(20),w.batchingColor&&a.enable(21),w.gradientMap&&a.enable(22),b.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),b.push(a.mask)}function v(b){let w=m[b.type],R;if(w){let z=_i[w];R=X0.clone(z.uniforms)}else R=b.uniforms;return R}function S(b,w){let R;for(let z=0,F=h.length;z<F;z++){let W=h[z];if(W.cacheKey===w){R=W,++R.usedTimes;break}}return R===void 0&&(R=new Hw(n,w,b,s),h.push(R)),R}function M(b){if(--b.usedTimes===0){let w=h.indexOf(b);h[w]=h[h.length-1],h.pop(),b.destroy()}}function E(b){l.remove(b)}function C(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:v,acquireProgram:S,releaseProgram:M,releaseShaderCache:E,programs:h,dispose:C}}function qw(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,l){n.get(o)[a]=l}function s(){n=new WeakMap}return{has:t,get:e,remove:i,update:r,dispose:s}}function Yw(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function pm(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function mm(){let n=[],t=0,e=[],i=[],r=[];function s(){t=0,e.length=0,i.length=0,r.length=0}function o(u,f,d,m,x,g){let p=n[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:m,renderOrder:u.renderOrder,z:x,group:g},n[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=x,p.group=g),t++,p}function a(u,f,d,m,x,g){let p=o(u,f,d,m,x,g);d.transmission>0?i.push(p):d.transparent===!0?r.push(p):e.push(p)}function l(u,f,d,m,x,g){let p=o(u,f,d,m,x,g);d.transmission>0?i.unshift(p):d.transparent===!0?r.unshift(p):e.unshift(p)}function c(u,f){e.length>1&&e.sort(u||Yw),i.length>1&&i.sort(f||pm),r.length>1&&r.sort(f||pm)}function h(){for(let u=t,f=n.length;u<f;u++){let d=n[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:r,init:s,push:a,unshift:l,finish:h,sort:c}}function Zw(){let n=new WeakMap;function t(i,r){let s=n.get(i),o;return s===void 0?(o=new mm,n.set(i,[o])):r>=s.length?(o=new mm,s.push(o)):o=s[r],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function $w(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new N,color:new bt};break;case"SpotLight":e={position:new N,direction:new N,color:new bt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new bt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new bt,groundColor:new bt};break;case"RectAreaLight":e={color:new bt,position:new N,halfWidth:new N,halfHeight:new N};break}return n[t.id]=e,e}}}function Jw(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var Kw=0;function jw(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Qw(n){let t=new $w,e=Jw(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new N);let r=new N,s=new Me,o=new Me;function a(c){let h=0,u=0,f=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let d=0,m=0,x=0,g=0,p=0,_=0,y=0,v=0,S=0,M=0,E=0;c.sort(jw);for(let b=0,w=c.length;b<w;b++){let R=c[b],z=R.color,F=R.intensity,W=R.distance,L=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=z.r*F,u+=z.g*F,f+=z.b*F;else if(R.isLightProbe){for(let O=0;O<9;O++)i.probe[O].addScaledVector(R.sh.coefficients[O],F);E++}else if(R.isDirectionalLight){let O=t.get(R);if(O.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let G=R.shadow,D=e.get(R);D.shadowIntensity=G.intensity,D.shadowBias=G.bias,D.shadowNormalBias=G.normalBias,D.shadowRadius=G.radius,D.shadowMapSize=G.mapSize,i.directionalShadow[d]=D,i.directionalShadowMap[d]=L,i.directionalShadowMatrix[d]=R.shadow.matrix,_++}i.directional[d]=O,d++}else if(R.isSpotLight){let O=t.get(R);O.position.setFromMatrixPosition(R.matrixWorld),O.color.copy(z).multiplyScalar(F),O.distance=W,O.coneCos=Math.cos(R.angle),O.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),O.decay=R.decay,i.spot[x]=O;let G=R.shadow;if(R.map&&(i.spotLightMap[S]=R.map,S++,G.updateMatrices(R),R.castShadow&&M++),i.spotLightMatrix[x]=G.matrix,R.castShadow){let D=e.get(R);D.shadowIntensity=G.intensity,D.shadowBias=G.bias,D.shadowNormalBias=G.normalBias,D.shadowRadius=G.radius,D.shadowMapSize=G.mapSize,i.spotShadow[x]=D,i.spotShadowMap[x]=L,v++}x++}else if(R.isRectAreaLight){let O=t.get(R);O.color.copy(z).multiplyScalar(F),O.halfWidth.set(R.width*.5,0,0),O.halfHeight.set(0,R.height*.5,0),i.rectArea[g]=O,g++}else if(R.isPointLight){let O=t.get(R);if(O.color.copy(R.color).multiplyScalar(R.intensity),O.distance=R.distance,O.decay=R.decay,R.castShadow){let G=R.shadow,D=e.get(R);D.shadowIntensity=G.intensity,D.shadowBias=G.bias,D.shadowNormalBias=G.normalBias,D.shadowRadius=G.radius,D.shadowMapSize=G.mapSize,D.shadowCameraNear=G.camera.near,D.shadowCameraFar=G.camera.far,i.pointShadow[m]=D,i.pointShadowMap[m]=L,i.pointShadowMatrix[m]=R.shadow.matrix,y++}i.point[m]=O,m++}else if(R.isHemisphereLight){let O=t.get(R);O.skyColor.copy(R.color).multiplyScalar(F),O.groundColor.copy(R.groundColor).multiplyScalar(F),i.hemi[p]=O,p++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ht.LTC_FLOAT_1,i.rectAreaLTC2=ht.LTC_FLOAT_2):(i.rectAreaLTC1=ht.LTC_HALF_1,i.rectAreaLTC2=ht.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let C=i.hash;(C.directionalLength!==d||C.pointLength!==m||C.spotLength!==x||C.rectAreaLength!==g||C.hemiLength!==p||C.numDirectionalShadows!==_||C.numPointShadows!==y||C.numSpotShadows!==v||C.numSpotMaps!==S||C.numLightProbes!==E)&&(i.directional.length=d,i.spot.length=x,i.rectArea.length=g,i.point.length=m,i.hemi.length=p,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=_,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=v+S-M,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=M,i.numLightProbes=E,C.directionalLength=d,C.pointLength=m,C.spotLength=x,C.rectAreaLength=g,C.hemiLength=p,C.numDirectionalShadows=_,C.numPointShadows=y,C.numSpotShadows=v,C.numSpotMaps=S,C.numLightProbes=E,i.version=Kw++)}function l(c,h){let u=0,f=0,d=0,m=0,x=0,g=h.matrixWorldInverse;for(let p=0,_=c.length;p<_;p++){let y=c[p];if(y.isDirectionalLight){let v=i.directional[u];v.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(g),u++}else if(y.isSpotLight){let v=i.spot[d];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(g),d++}else if(y.isRectAreaLight){let v=i.rectArea[m];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(g),o.identity(),s.copy(y.matrixWorld),s.premultiply(g),o.extractRotation(s),v.halfWidth.set(y.width*.5,0,0),v.halfHeight.set(0,y.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),m++}else if(y.isPointLight){let v=i.point[f];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(g),f++}else if(y.isHemisphereLight){let v=i.hemi[x];v.direction.setFromMatrixPosition(y.matrixWorld),v.direction.transformDirection(g),x++}}}return{setup:a,setupView:l,state:i}}function gm(n){let t=new Qw(n),e=[],i=[];function r(h){c.camera=h,e.length=0,i.length=0}function s(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function tb(n){let t=new WeakMap;function e(r,s=0){let o=t.get(r),a;return o===void 0?(a=new gm(n),t.set(r,[a])):s>=o.length?(a=new gm(n),o.push(a)):a=o[s],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var eb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,nb=`uniform sampler2D shadow_pass;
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
}`;function ib(n,t,e){let i=new $s,r=new kt,s=new kt,o=new oe,a=new el({depthPacking:L0}),l=new nl,c={},h=e.maxTextureSize,u={[zi]:un,[un]:zi,[Ie]:Ie},f=new Fe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new kt},radius:{value:4}},vertexShader:eb,fragmentShader:nb}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let m=new ce;m.setAttribute("position",new me(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new St(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Xu;let p=this.type;this.render=function(M,E,C){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||M.length===0)return;let b=n.getRenderTarget(),w=n.getActiveCubeFace(),R=n.getActiveMipmapLevel(),z=n.state;z.setBlending(Oi),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let F=p!==yi&&this.type===yi,W=p===yi&&this.type!==yi;for(let L=0,O=M.length;L<O;L++){let G=M[L],D=G.shadow;if(D===void 0){console.warn("THREE.WebGLShadowMap:",G,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;r.copy(D.mapSize);let X=D.getFrameExtents();if(r.multiply(X),s.copy(D.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/X.x),r.x=s.x*X.x,D.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/X.y),r.y=s.y*X.y,D.mapSize.y=s.y)),D.map===null||F===!0||W===!0){let nt=this.type!==yi?{minFilter:mn,magFilter:mn}:{};D.map!==null&&D.map.dispose(),D.map=new Un(r.x,r.y,nt),D.map.texture.name=G.name+".shadowMap",D.camera.updateProjectionMatrix()}n.setRenderTarget(D.map),n.clear();let $=D.getViewportCount();for(let nt=0;nt<$;nt++){let pt=D.getViewport(nt);o.set(s.x*pt.x,s.y*pt.y,s.x*pt.z,s.y*pt.w),z.viewport(o),D.updateMatrices(G,nt),i=D.getFrustum(),v(E,C,D.camera,G,this.type)}D.isPointLightShadow!==!0&&this.type===yi&&_(D,C),D.needsUpdate=!1}p=this.type,g.needsUpdate=!1,n.setRenderTarget(b,w,R)};function _(M,E){let C=t.update(x);f.defines.VSM_SAMPLES!==M.blurSamples&&(f.defines.VSM_SAMPLES=M.blurSamples,d.defines.VSM_SAMPLES=M.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new Un(r.x,r.y)),f.uniforms.shadow_pass.value=M.map.texture,f.uniforms.resolution.value=M.mapSize,f.uniforms.radius.value=M.radius,n.setRenderTarget(M.mapPass),n.clear(),n.renderBufferDirect(E,null,C,f,x,null),d.uniforms.shadow_pass.value=M.mapPass.texture,d.uniforms.resolution.value=M.mapSize,d.uniforms.radius.value=M.radius,n.setRenderTarget(M.map),n.clear(),n.renderBufferDirect(E,null,C,d,x,null)}function y(M,E,C,b){let w=null,R=C.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(R!==void 0)w=R;else if(w=C.isPointLight===!0?l:a,n.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){let z=w.uuid,F=E.uuid,W=c[z];W===void 0&&(W={},c[z]=W);let L=W[F];L===void 0&&(L=w.clone(),W[F]=L,E.addEventListener("dispose",S)),w=L}if(w.visible=E.visible,w.wireframe=E.wireframe,b===yi?w.side=E.shadowSide!==null?E.shadowSide:E.side:w.side=E.shadowSide!==null?E.shadowSide:u[E.side],w.alphaMap=E.alphaMap,w.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,w.map=E.map,w.clipShadows=E.clipShadows,w.clippingPlanes=E.clippingPlanes,w.clipIntersection=E.clipIntersection,w.displacementMap=E.displacementMap,w.displacementScale=E.displacementScale,w.displacementBias=E.displacementBias,w.wireframeLinewidth=E.wireframeLinewidth,w.linewidth=E.linewidth,C.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let z=n.properties.get(w);z.light=C}return w}function v(M,E,C,b,w){if(M.visible===!1)return;if(M.layers.test(E.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&w===yi)&&(!M.frustumCulled||i.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,M.matrixWorld);let F=t.update(M),W=M.material;if(Array.isArray(W)){let L=F.groups;for(let O=0,G=L.length;O<G;O++){let D=L[O],X=W[D.materialIndex];if(X&&X.visible){let $=y(M,X,b,w);M.onBeforeShadow(n,M,E,C,F,$,D),n.renderBufferDirect(C,null,F,$,M,D),M.onAfterShadow(n,M,E,C,F,$,D)}}}else if(W.visible){let L=y(M,W,b,w);M.onBeforeShadow(n,M,E,C,F,L,null),n.renderBufferDirect(C,null,F,L,M,null),M.onAfterShadow(n,M,E,C,F,L,null)}}let z=M.children;for(let F=0,W=z.length;F<W;F++)v(z[F],E,C,b,w)}function S(M){M.target.removeEventListener("dispose",S);for(let C in c){let b=c[C],w=M.target.uuid;w in b&&(b[w].dispose(),delete b[w])}}}var rb={[dl]:pl,[ml]:yl,[gl]:_l,[Vr]:xl,[pl]:dl,[yl]:ml,[_l]:gl,[xl]:Vr};function sb(n,t){function e(){let k=!1,at=new oe,lt=null,xt=new oe(0,0,0,0);return{setMask:function(rt){lt!==rt&&!k&&(n.colorMask(rt,rt,rt,rt),lt=rt)},setLocked:function(rt){k=rt},setClear:function(rt,j,_t,Gt,we){we===!0&&(rt*=Gt,j*=Gt,_t*=Gt),at.set(rt,j,_t,Gt),xt.equals(at)===!1&&(n.clearColor(rt,j,_t,Gt),xt.copy(at))},reset:function(){k=!1,lt=null,xt.set(-1,0,0,0)}}}function i(){let k=!1,at=!1,lt=null,xt=null,rt=null;return{setReversed:function(j){if(at!==j){let _t=t.get("EXT_clip_control");j?_t.clipControlEXT(_t.LOWER_LEFT_EXT,_t.ZERO_TO_ONE_EXT):_t.clipControlEXT(_t.LOWER_LEFT_EXT,_t.NEGATIVE_ONE_TO_ONE_EXT),at=j;let Gt=rt;rt=null,this.setClear(Gt)}},getReversed:function(){return at},setTest:function(j){j?tt(n.DEPTH_TEST):gt(n.DEPTH_TEST)},setMask:function(j){lt!==j&&!k&&(n.depthMask(j),lt=j)},setFunc:function(j){if(at&&(j=rb[j]),xt!==j){switch(j){case dl:n.depthFunc(n.NEVER);break;case pl:n.depthFunc(n.ALWAYS);break;case ml:n.depthFunc(n.LESS);break;case Vr:n.depthFunc(n.LEQUAL);break;case gl:n.depthFunc(n.EQUAL);break;case xl:n.depthFunc(n.GEQUAL);break;case yl:n.depthFunc(n.GREATER);break;case _l:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}xt=j}},setLocked:function(j){k=j},setClear:function(j){rt!==j&&(at&&(j=1-j),n.clearDepth(j),rt=j)},reset:function(){k=!1,lt=null,xt=null,rt=null,at=!1}}}function r(){let k=!1,at=null,lt=null,xt=null,rt=null,j=null,_t=null,Gt=null,we=null;return{setTest:function(he){k||(he?tt(n.STENCIL_TEST):gt(n.STENCIL_TEST))},setMask:function(he){at!==he&&!k&&(n.stencilMask(he),at=he)},setFunc:function(he,Ti,hi){(lt!==he||xt!==Ti||rt!==hi)&&(n.stencilFunc(he,Ti,hi),lt=he,xt=Ti,rt=hi)},setOp:function(he,Ti,hi){(j!==he||_t!==Ti||Gt!==hi)&&(n.stencilOp(he,Ti,hi),j=he,_t=Ti,Gt=hi)},setLocked:function(he){k=he},setClear:function(he){we!==he&&(n.clearStencil(he),we=he)},reset:function(){k=!1,at=null,lt=null,xt=null,rt=null,j=null,_t=null,Gt=null,we=null}}}let s=new e,o=new i,a=new r,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,d=[],m=null,x=!1,g=null,p=null,_=null,y=null,v=null,S=null,M=null,E=new bt(0,0,0),C=0,b=!1,w=null,R=null,z=null,F=null,W=null,L=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,G=0,D=n.getParameter(n.VERSION);D.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(D)[1]),O=G>=1):D.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(D)[1]),O=G>=2);let X=null,$={},nt=n.getParameter(n.SCISSOR_BOX),pt=n.getParameter(n.VIEWPORT),Pt=new oe().fromArray(nt),$t=new oe().fromArray(pt);function Dt(k,at,lt,xt){let rt=new Uint8Array(4),j=n.createTexture();n.bindTexture(k,j),n.texParameteri(k,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(k,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let _t=0;_t<lt;_t++)k===n.TEXTURE_3D||k===n.TEXTURE_2D_ARRAY?n.texImage3D(at,0,n.RGBA,1,1,xt,0,n.RGBA,n.UNSIGNED_BYTE,rt):n.texImage2D(at+_t,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,rt);return j}let Z={};Z[n.TEXTURE_2D]=Dt(n.TEXTURE_2D,n.TEXTURE_2D,1),Z[n.TEXTURE_CUBE_MAP]=Dt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z[n.TEXTURE_2D_ARRAY]=Dt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Z[n.TEXTURE_3D]=Dt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),tt(n.DEPTH_TEST),o.setFunc(Vr),Ot(!1),vt(Wu),tt(n.CULL_FACE),Te(Oi);function tt(k){h[k]!==!0&&(n.enable(k),h[k]=!0)}function gt(k){h[k]!==!1&&(n.disable(k),h[k]=!1)}function Nt(k,at){return u[k]!==at?(n.bindFramebuffer(k,at),u[k]=at,k===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=at),k===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=at),!0):!1}function Ct(k,at){let lt=d,xt=!1;if(k){lt=f.get(at),lt===void 0&&(lt=[],f.set(at,lt));let rt=k.textures;if(lt.length!==rt.length||lt[0]!==n.COLOR_ATTACHMENT0){for(let j=0,_t=rt.length;j<_t;j++)lt[j]=n.COLOR_ATTACHMENT0+j;lt.length=rt.length,xt=!0}}else lt[0]!==n.BACK&&(lt[0]=n.BACK,xt=!0);xt&&n.drawBuffers(lt)}function ne(k){return m!==k?(n.useProgram(k),m=k,!0):!1}let tn={[ar]:n.FUNC_ADD,[s0]:n.FUNC_SUBTRACT,[o0]:n.FUNC_REVERSE_SUBTRACT};tn[a0]=n.MIN,tn[c0]=n.MAX;let U={[l0]:n.ZERO,[h0]:n.ONE,[u0]:n.SRC_COLOR,[Wc]:n.SRC_ALPHA,[x0]:n.SRC_ALPHA_SATURATE,[m0]:n.DST_COLOR,[d0]:n.DST_ALPHA,[f0]:n.ONE_MINUS_SRC_COLOR,[Xc]:n.ONE_MINUS_SRC_ALPHA,[g0]:n.ONE_MINUS_DST_COLOR,[p0]:n.ONE_MINUS_DST_ALPHA,[y0]:n.CONSTANT_COLOR,[_0]:n.ONE_MINUS_CONSTANT_COLOR,[v0]:n.CONSTANT_ALPHA,[M0]:n.ONE_MINUS_CONSTANT_ALPHA};function Te(k,at,lt,xt,rt,j,_t,Gt,we,he){if(k===Oi){x===!0&&(gt(n.BLEND),x=!1);return}if(x===!1&&(tt(n.BLEND),x=!0),k!==r0){if(k!==g||he!==b){if((p!==ar||v!==ar)&&(n.blendEquation(n.FUNC_ADD),p=ar,v=ar),he)switch(k){case Br:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case fr:n.blendFunc(n.ONE,n.ONE);break;case qu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Yu:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case Br:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case fr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case qu:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Yu:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}_=null,y=null,S=null,M=null,E.set(0,0,0),C=0,g=k,b=he}return}rt=rt||at,j=j||lt,_t=_t||xt,(at!==p||rt!==v)&&(n.blendEquationSeparate(tn[at],tn[rt]),p=at,v=rt),(lt!==_||xt!==y||j!==S||_t!==M)&&(n.blendFuncSeparate(U[lt],U[xt],U[j],U[_t]),_=lt,y=xt,S=j,M=_t),(Gt.equals(E)===!1||we!==C)&&(n.blendColor(Gt.r,Gt.g,Gt.b,we),E.copy(Gt),C=we),g=k,b=!1}function Wt(k,at){k.side===Ie?gt(n.CULL_FACE):tt(n.CULL_FACE);let lt=k.side===un;at&&(lt=!lt),Ot(lt),k.blending===Br&&k.transparent===!1?Te(Oi):Te(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),s.setMask(k.colorWrite);let xt=k.stencilWrite;a.setTest(xt),xt&&(a.setMask(k.stencilWriteMask),a.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),a.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),Mt(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?tt(n.SAMPLE_ALPHA_TO_COVERAGE):gt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ot(k){w!==k&&(k?n.frontFace(n.CW):n.frontFace(n.CCW),w=k)}function vt(k){k!==e0?(tt(n.CULL_FACE),k!==R&&(k===Wu?n.cullFace(n.BACK):k===n0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):gt(n.CULL_FACE),R=k}function Ee(k){k!==z&&(O&&n.lineWidth(k),z=k)}function Mt(k,at,lt){k?(tt(n.POLYGON_OFFSET_FILL),(F!==at||W!==lt)&&(n.polygonOffset(at,lt),F=at,W=lt)):gt(n.POLYGON_OFFSET_FILL)}function Jt(k){k?tt(n.SCISSOR_TEST):gt(n.SCISSOR_TEST)}function He(k){k===void 0&&(k=n.TEXTURE0+L-1),X!==k&&(n.activeTexture(k),X=k)}function ze(k,at,lt){lt===void 0&&(X===null?lt=n.TEXTURE0+L-1:lt=X);let xt=$[lt];xt===void 0&&(xt={type:void 0,texture:void 0},$[lt]=xt),(xt.type!==k||xt.texture!==at)&&(X!==lt&&(n.activeTexture(lt),X=lt),n.bindTexture(k,at||Z[k]),xt.type=k,xt.texture=at)}function I(){let k=$[X];k!==void 0&&k.type!==void 0&&(n.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function T(){try{n.compressedTexImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function H(){try{n.compressedTexImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function K(){try{n.texSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function it(){try{n.texSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function J(){try{n.compressedTexSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function At(){try{n.compressedTexSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ct(){try{n.texStorage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function wt(){try{n.texStorage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Tt(){try{n.texImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ot(){try{n.texImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function dt(k){Pt.equals(k)===!1&&(n.scissor(k.x,k.y,k.z,k.w),Pt.copy(k))}function Ft(k){$t.equals(k)===!1&&(n.viewport(k.x,k.y,k.z,k.w),$t.copy(k))}function Et(k,at){let lt=c.get(at);lt===void 0&&(lt=new WeakMap,c.set(at,lt));let xt=lt.get(k);xt===void 0&&(xt=n.getUniformBlockIndex(at,k.name),lt.set(k,xt))}function ut(k,at){let xt=c.get(at).get(k);l.get(at)!==xt&&(n.uniformBlockBinding(at,xt,k.__bindingPointIndex),l.set(at,xt))}function qt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},X=null,$={},u={},f=new WeakMap,d=[],m=null,x=!1,g=null,p=null,_=null,y=null,v=null,S=null,M=null,E=new bt(0,0,0),C=0,b=!1,w=null,R=null,z=null,F=null,W=null,Pt.set(0,0,n.canvas.width,n.canvas.height),$t.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:tt,disable:gt,bindFramebuffer:Nt,drawBuffers:Ct,useProgram:ne,setBlending:Te,setMaterial:Wt,setFlipSided:Ot,setCullFace:vt,setLineWidth:Ee,setPolygonOffset:Mt,setScissorTest:Jt,activeTexture:He,bindTexture:ze,unbindTexture:I,compressedTexImage2D:T,compressedTexImage3D:H,texImage2D:Tt,texImage3D:ot,updateUBOMapping:Et,uniformBlockBinding:ut,texStorage2D:ct,texStorage3D:wt,texSubImage2D:K,texSubImage3D:it,compressedTexSubImage2D:J,compressedTexSubImage3D:At,scissor:dt,viewport:Ft,reset:qt}}function ob(n,t,e,i,r,s,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new kt,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(I,T){return d?new OffscreenCanvas(I,T):Xo("canvas")}function x(I,T,H){let K=1,it=ze(I);if((it.width>H||it.height>H)&&(K=H/Math.max(it.width,it.height)),K<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let J=Math.floor(K*it.width),At=Math.floor(K*it.height);u===void 0&&(u=m(J,At));let ct=T?m(J,At):u;return ct.width=J,ct.height=At,ct.getContext("2d").drawImage(I,0,0,J,At),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+J+"x"+At+")."),ct}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),I;return I}function g(I){return I.generateMipmaps}function p(I){n.generateMipmap(I)}function _(I){return I.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?n.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(I,T,H,K,it=!1){if(I!==null){if(n[I]!==void 0)return n[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let J=T;if(T===n.RED&&(H===n.FLOAT&&(J=n.R32F),H===n.HALF_FLOAT&&(J=n.R16F),H===n.UNSIGNED_BYTE&&(J=n.R8)),T===n.RED_INTEGER&&(H===n.UNSIGNED_BYTE&&(J=n.R8UI),H===n.UNSIGNED_SHORT&&(J=n.R16UI),H===n.UNSIGNED_INT&&(J=n.R32UI),H===n.BYTE&&(J=n.R8I),H===n.SHORT&&(J=n.R16I),H===n.INT&&(J=n.R32I)),T===n.RG&&(H===n.FLOAT&&(J=n.RG32F),H===n.HALF_FLOAT&&(J=n.RG16F),H===n.UNSIGNED_BYTE&&(J=n.RG8)),T===n.RG_INTEGER&&(H===n.UNSIGNED_BYTE&&(J=n.RG8UI),H===n.UNSIGNED_SHORT&&(J=n.RG16UI),H===n.UNSIGNED_INT&&(J=n.RG32UI),H===n.BYTE&&(J=n.RG8I),H===n.SHORT&&(J=n.RG16I),H===n.INT&&(J=n.RG32I)),T===n.RGB_INTEGER&&(H===n.UNSIGNED_BYTE&&(J=n.RGB8UI),H===n.UNSIGNED_SHORT&&(J=n.RGB16UI),H===n.UNSIGNED_INT&&(J=n.RGB32UI),H===n.BYTE&&(J=n.RGB8I),H===n.SHORT&&(J=n.RGB16I),H===n.INT&&(J=n.RGB32I)),T===n.RGBA_INTEGER&&(H===n.UNSIGNED_BYTE&&(J=n.RGBA8UI),H===n.UNSIGNED_SHORT&&(J=n.RGBA16UI),H===n.UNSIGNED_INT&&(J=n.RGBA32UI),H===n.BYTE&&(J=n.RGBA8I),H===n.SHORT&&(J=n.RGBA16I),H===n.INT&&(J=n.RGBA32I)),T===n.RGB&&(H===n.UNSIGNED_INT_5_9_9_9_REV&&(J=n.RGB9_E5),H===n.UNSIGNED_INT_10F_11F_11F_REV&&(J=n.R11F_G11F_B10F)),T===n.RGBA){let At=it?Go:re.getTransfer(K);H===n.FLOAT&&(J=n.RGBA32F),H===n.HALF_FLOAT&&(J=n.RGBA16F),H===n.UNSIGNED_BYTE&&(J=At===pe?n.SRGB8_ALPHA8:n.RGBA8),H===n.UNSIGNED_SHORT_4_4_4_4&&(J=n.RGBA4),H===n.UNSIGNED_SHORT_5_5_5_1&&(J=n.RGB5_A1)}return(J===n.R16F||J===n.R32F||J===n.RG16F||J===n.RG32F||J===n.RGBA16F||J===n.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function v(I,T){let H;return I?T===null||T===pr||T===to?H=n.DEPTH24_STENCIL8:T===jn?H=n.DEPTH32F_STENCIL8:T===js&&(H=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===pr||T===to?H=n.DEPTH_COMPONENT24:T===jn?H=n.DEPTH_COMPONENT32F:T===js&&(H=n.DEPTH_COMPONENT16),H}function S(I,T){return g(I)===!0||I.isFramebufferTexture&&I.minFilter!==mn&&I.minFilter!==$e?Math.log2(Math.max(T.width,T.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?T.mipmaps.length:1}function M(I){let T=I.target;T.removeEventListener("dispose",M),C(T),T.isVideoTexture&&h.delete(T)}function E(I){let T=I.target;T.removeEventListener("dispose",E),w(T)}function C(I){let T=i.get(I);if(T.__webglInit===void 0)return;let H=I.source,K=f.get(H);if(K){let it=K[T.__cacheKey];it.usedTimes--,it.usedTimes===0&&b(I),Object.keys(K).length===0&&f.delete(H)}i.remove(I)}function b(I){let T=i.get(I);n.deleteTexture(T.__webglTexture);let H=I.source,K=f.get(H);delete K[T.__cacheKey],o.memory.textures--}function w(I){let T=i.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),i.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(T.__webglFramebuffer[K]))for(let it=0;it<T.__webglFramebuffer[K].length;it++)n.deleteFramebuffer(T.__webglFramebuffer[K][it]);else n.deleteFramebuffer(T.__webglFramebuffer[K]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[K])}else{if(Array.isArray(T.__webglFramebuffer))for(let K=0;K<T.__webglFramebuffer.length;K++)n.deleteFramebuffer(T.__webglFramebuffer[K]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let K=0;K<T.__webglColorRenderbuffer.length;K++)T.__webglColorRenderbuffer[K]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[K]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let H=I.textures;for(let K=0,it=H.length;K<it;K++){let J=i.get(H[K]);J.__webglTexture&&(n.deleteTexture(J.__webglTexture),o.memory.textures--),i.remove(H[K])}i.remove(I)}let R=0;function z(){R=0}function F(){let I=R;return I>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+r.maxTextures),R+=1,I}function W(I){let T=[];return T.push(I.wrapS),T.push(I.wrapT),T.push(I.wrapR||0),T.push(I.magFilter),T.push(I.minFilter),T.push(I.anisotropy),T.push(I.internalFormat),T.push(I.format),T.push(I.type),T.push(I.generateMipmaps),T.push(I.premultiplyAlpha),T.push(I.flipY),T.push(I.unpackAlignment),T.push(I.colorSpace),T.join()}function L(I,T){let H=i.get(I);if(I.isVideoTexture&&Jt(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&H.__version!==I.version){let K=I.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(H,I,T);return}}else I.isExternalTexture&&(H.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,H.__webglTexture,n.TEXTURE0+T)}function O(I,T){let H=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&H.__version!==I.version){Z(H,I,T);return}e.bindTexture(n.TEXTURE_2D_ARRAY,H.__webglTexture,n.TEXTURE0+T)}function G(I,T){let H=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&H.__version!==I.version){Z(H,I,T);return}e.bindTexture(n.TEXTURE_3D,H.__webglTexture,n.TEXTURE0+T)}function D(I,T){let H=i.get(I);if(I.version>0&&H.__version!==I.version){tt(H,I,T);return}e.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture,n.TEXTURE0+T)}let X={[Hs]:n.REPEAT,[sr]:n.CLAMP_TO_EDGE,[qc]:n.MIRRORED_REPEAT},$={[mn]:n.NEAREST,[P0]:n.NEAREST_MIPMAP_NEAREST,[pa]:n.NEAREST_MIPMAP_LINEAR,[$e]:n.LINEAR,[wl]:n.LINEAR_MIPMAP_NEAREST,[dr]:n.LINEAR_MIPMAP_LINEAR},nt={[U0]:n.NEVER,[V0]:n.ALWAYS,[N0]:n.LESS,[sf]:n.LEQUAL,[F0]:n.EQUAL,[B0]:n.GEQUAL,[k0]:n.GREATER,[O0]:n.NOTEQUAL};function pt(I,T){if(T.type===jn&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===$e||T.magFilter===wl||T.magFilter===pa||T.magFilter===dr||T.minFilter===$e||T.minFilter===wl||T.minFilter===pa||T.minFilter===dr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(I,n.TEXTURE_WRAP_S,X[T.wrapS]),n.texParameteri(I,n.TEXTURE_WRAP_T,X[T.wrapT]),(I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY)&&n.texParameteri(I,n.TEXTURE_WRAP_R,X[T.wrapR]),n.texParameteri(I,n.TEXTURE_MAG_FILTER,$[T.magFilter]),n.texParameteri(I,n.TEXTURE_MIN_FILTER,$[T.minFilter]),T.compareFunction&&(n.texParameteri(I,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(I,n.TEXTURE_COMPARE_FUNC,nt[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===mn||T.minFilter!==pa&&T.minFilter!==dr||T.type===jn&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let H=t.get("EXT_texture_filter_anisotropic");n.texParameterf(I,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,r.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function Pt(I,T){let H=!1;I.__webglInit===void 0&&(I.__webglInit=!0,T.addEventListener("dispose",M));let K=T.source,it=f.get(K);it===void 0&&(it={},f.set(K,it));let J=W(T);if(J!==I.__cacheKey){it[J]===void 0&&(it[J]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,H=!0),it[J].usedTimes++;let At=it[I.__cacheKey];At!==void 0&&(it[I.__cacheKey].usedTimes--,At.usedTimes===0&&b(T)),I.__cacheKey=J,I.__webglTexture=it[J].texture}return H}function $t(I,T,H){return Math.floor(Math.floor(I/H)/T)}function Dt(I,T,H,K){let J=I.updateRanges;if(J.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,T.width,T.height,H,K,T.data);else{J.sort((ot,dt)=>ot.start-dt.start);let At=0;for(let ot=1;ot<J.length;ot++){let dt=J[At],Ft=J[ot],Et=dt.start+dt.count,ut=$t(Ft.start,T.width,4),qt=$t(dt.start,T.width,4);Ft.start<=Et+1&&ut===qt&&$t(Ft.start+Ft.count-1,T.width,4)===ut?dt.count=Math.max(dt.count,Ft.start+Ft.count-dt.start):(++At,J[At]=Ft)}J.length=At+1;let ct=n.getParameter(n.UNPACK_ROW_LENGTH),wt=n.getParameter(n.UNPACK_SKIP_PIXELS),Tt=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,T.width);for(let ot=0,dt=J.length;ot<dt;ot++){let Ft=J[ot],Et=Math.floor(Ft.start/4),ut=Math.ceil(Ft.count/4),qt=Et%T.width,k=Math.floor(Et/T.width),at=ut,lt=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,qt),n.pixelStorei(n.UNPACK_SKIP_ROWS,k),e.texSubImage2D(n.TEXTURE_2D,0,qt,k,at,lt,H,K,T.data)}I.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,ct),n.pixelStorei(n.UNPACK_SKIP_PIXELS,wt),n.pixelStorei(n.UNPACK_SKIP_ROWS,Tt)}}function Z(I,T,H){let K=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(K=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(K=n.TEXTURE_3D);let it=Pt(I,T),J=T.source;e.bindTexture(K,I.__webglTexture,n.TEXTURE0+H);let At=i.get(J);if(J.version!==At.__version||it===!0){e.activeTexture(n.TEXTURE0+H);let ct=re.getPrimaries(re.workingColorSpace),wt=T.colorSpace===Qn?null:re.getPrimaries(T.colorSpace),Tt=T.colorSpace===Qn||ct===wt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Tt);let ot=x(T.image,!1,r.maxTextureSize);ot=He(T,ot);let dt=s.convert(T.format,T.colorSpace),Ft=s.convert(T.type),Et=y(T.internalFormat,dt,Ft,T.colorSpace,T.isVideoTexture);pt(K,T);let ut,qt=T.mipmaps,k=T.isVideoTexture!==!0,at=At.__version===void 0||it===!0,lt=J.dataReady,xt=S(T,ot);if(T.isDepthTexture)Et=v(T.format===eo,T.type),at&&(k?e.texStorage2D(n.TEXTURE_2D,1,Et,ot.width,ot.height):e.texImage2D(n.TEXTURE_2D,0,Et,ot.width,ot.height,0,dt,Ft,null));else if(T.isDataTexture)if(qt.length>0){k&&at&&e.texStorage2D(n.TEXTURE_2D,xt,Et,qt[0].width,qt[0].height);for(let rt=0,j=qt.length;rt<j;rt++)ut=qt[rt],k?lt&&e.texSubImage2D(n.TEXTURE_2D,rt,0,0,ut.width,ut.height,dt,Ft,ut.data):e.texImage2D(n.TEXTURE_2D,rt,Et,ut.width,ut.height,0,dt,Ft,ut.data);T.generateMipmaps=!1}else k?(at&&e.texStorage2D(n.TEXTURE_2D,xt,Et,ot.width,ot.height),lt&&Dt(T,ot,dt,Ft)):e.texImage2D(n.TEXTURE_2D,0,Et,ot.width,ot.height,0,dt,Ft,ot.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){k&&at&&e.texStorage3D(n.TEXTURE_2D_ARRAY,xt,Et,qt[0].width,qt[0].height,ot.depth);for(let rt=0,j=qt.length;rt<j;rt++)if(ut=qt[rt],T.format!==kn)if(dt!==null)if(k){if(lt)if(T.layerUpdates.size>0){let _t=uf(ut.width,ut.height,T.format,T.type);for(let Gt of T.layerUpdates){let we=ut.data.subarray(Gt*_t/ut.data.BYTES_PER_ELEMENT,(Gt+1)*_t/ut.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,rt,0,0,Gt,ut.width,ut.height,1,dt,we)}T.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,rt,0,0,0,ut.width,ut.height,ot.depth,dt,ut.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,rt,Et,ut.width,ut.height,ot.depth,0,ut.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else k?lt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,rt,0,0,0,ut.width,ut.height,ot.depth,dt,Ft,ut.data):e.texImage3D(n.TEXTURE_2D_ARRAY,rt,Et,ut.width,ut.height,ot.depth,0,dt,Ft,ut.data)}else{k&&at&&e.texStorage2D(n.TEXTURE_2D,xt,Et,qt[0].width,qt[0].height);for(let rt=0,j=qt.length;rt<j;rt++)ut=qt[rt],T.format!==kn?dt!==null?k?lt&&e.compressedTexSubImage2D(n.TEXTURE_2D,rt,0,0,ut.width,ut.height,dt,ut.data):e.compressedTexImage2D(n.TEXTURE_2D,rt,Et,ut.width,ut.height,0,ut.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):k?lt&&e.texSubImage2D(n.TEXTURE_2D,rt,0,0,ut.width,ut.height,dt,Ft,ut.data):e.texImage2D(n.TEXTURE_2D,rt,Et,ut.width,ut.height,0,dt,Ft,ut.data)}else if(T.isDataArrayTexture)if(k){if(at&&e.texStorage3D(n.TEXTURE_2D_ARRAY,xt,Et,ot.width,ot.height,ot.depth),lt)if(T.layerUpdates.size>0){let rt=uf(ot.width,ot.height,T.format,T.type);for(let j of T.layerUpdates){let _t=ot.data.subarray(j*rt/ot.data.BYTES_PER_ELEMENT,(j+1)*rt/ot.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,j,ot.width,ot.height,1,dt,Ft,_t)}T.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ot.width,ot.height,ot.depth,dt,Ft,ot.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Et,ot.width,ot.height,ot.depth,0,dt,Ft,ot.data);else if(T.isData3DTexture)k?(at&&e.texStorage3D(n.TEXTURE_3D,xt,Et,ot.width,ot.height,ot.depth),lt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ot.width,ot.height,ot.depth,dt,Ft,ot.data)):e.texImage3D(n.TEXTURE_3D,0,Et,ot.width,ot.height,ot.depth,0,dt,Ft,ot.data);else if(T.isFramebufferTexture){if(at)if(k)e.texStorage2D(n.TEXTURE_2D,xt,Et,ot.width,ot.height);else{let rt=ot.width,j=ot.height;for(let _t=0;_t<xt;_t++)e.texImage2D(n.TEXTURE_2D,_t,Et,rt,j,0,dt,Ft,null),rt>>=1,j>>=1}}else if(qt.length>0){if(k&&at){let rt=ze(qt[0]);e.texStorage2D(n.TEXTURE_2D,xt,Et,rt.width,rt.height)}for(let rt=0,j=qt.length;rt<j;rt++)ut=qt[rt],k?lt&&e.texSubImage2D(n.TEXTURE_2D,rt,0,0,dt,Ft,ut):e.texImage2D(n.TEXTURE_2D,rt,Et,dt,Ft,ut);T.generateMipmaps=!1}else if(k){if(at){let rt=ze(ot);e.texStorage2D(n.TEXTURE_2D,xt,Et,rt.width,rt.height)}lt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,dt,Ft,ot)}else e.texImage2D(n.TEXTURE_2D,0,Et,dt,Ft,ot);g(T)&&p(K),At.__version=J.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function tt(I,T,H){if(T.image.length!==6)return;let K=Pt(I,T),it=T.source;e.bindTexture(n.TEXTURE_CUBE_MAP,I.__webglTexture,n.TEXTURE0+H);let J=i.get(it);if(it.version!==J.__version||K===!0){e.activeTexture(n.TEXTURE0+H);let At=re.getPrimaries(re.workingColorSpace),ct=T.colorSpace===Qn?null:re.getPrimaries(T.colorSpace),wt=T.colorSpace===Qn||At===ct?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,wt);let Tt=T.isCompressedTexture||T.image[0].isCompressedTexture,ot=T.image[0]&&T.image[0].isDataTexture,dt=[];for(let j=0;j<6;j++)!Tt&&!ot?dt[j]=x(T.image[j],!0,r.maxCubemapSize):dt[j]=ot?T.image[j].image:T.image[j],dt[j]=He(T,dt[j]);let Ft=dt[0],Et=s.convert(T.format,T.colorSpace),ut=s.convert(T.type),qt=y(T.internalFormat,Et,ut,T.colorSpace),k=T.isVideoTexture!==!0,at=J.__version===void 0||K===!0,lt=it.dataReady,xt=S(T,Ft);pt(n.TEXTURE_CUBE_MAP,T);let rt;if(Tt){k&&at&&e.texStorage2D(n.TEXTURE_CUBE_MAP,xt,qt,Ft.width,Ft.height);for(let j=0;j<6;j++){rt=dt[j].mipmaps;for(let _t=0;_t<rt.length;_t++){let Gt=rt[_t];T.format!==kn?Et!==null?k?lt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,_t,0,0,Gt.width,Gt.height,Et,Gt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,_t,qt,Gt.width,Gt.height,0,Gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):k?lt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,_t,0,0,Gt.width,Gt.height,Et,ut,Gt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,_t,qt,Gt.width,Gt.height,0,Et,ut,Gt.data)}}}else{if(rt=T.mipmaps,k&&at){rt.length>0&&xt++;let j=ze(dt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,xt,qt,j.width,j.height)}for(let j=0;j<6;j++)if(ot){k?lt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,dt[j].width,dt[j].height,Et,ut,dt[j].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,qt,dt[j].width,dt[j].height,0,Et,ut,dt[j].data);for(let _t=0;_t<rt.length;_t++){let we=rt[_t].image[j].image;k?lt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,_t+1,0,0,we.width,we.height,Et,ut,we.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,_t+1,qt,we.width,we.height,0,Et,ut,we.data)}}else{k?lt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,Et,ut,dt[j]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,qt,Et,ut,dt[j]);for(let _t=0;_t<rt.length;_t++){let Gt=rt[_t];k?lt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,_t+1,0,0,Et,ut,Gt.image[j]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,_t+1,qt,Et,ut,Gt.image[j])}}}g(T)&&p(n.TEXTURE_CUBE_MAP),J.__version=it.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function gt(I,T,H,K,it,J){let At=s.convert(H.format,H.colorSpace),ct=s.convert(H.type),wt=y(H.internalFormat,At,ct,H.colorSpace),Tt=i.get(T),ot=i.get(H);if(ot.__renderTarget=T,!Tt.__hasExternalTextures){let dt=Math.max(1,T.width>>J),Ft=Math.max(1,T.height>>J);it===n.TEXTURE_3D||it===n.TEXTURE_2D_ARRAY?e.texImage3D(it,J,wt,dt,Ft,T.depth,0,At,ct,null):e.texImage2D(it,J,wt,dt,Ft,0,At,ct,null)}e.bindFramebuffer(n.FRAMEBUFFER,I),Mt(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,K,it,ot.__webglTexture,0,Ee(T)):(it===n.TEXTURE_2D||it>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,K,it,ot.__webglTexture,J),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Nt(I,T,H){if(n.bindRenderbuffer(n.RENDERBUFFER,I),T.depthBuffer){let K=T.depthTexture,it=K&&K.isDepthTexture?K.type:null,J=v(T.stencilBuffer,it),At=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ct=Ee(T);Mt(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ct,J,T.width,T.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,ct,J,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,J,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,At,n.RENDERBUFFER,I)}else{let K=T.textures;for(let it=0;it<K.length;it++){let J=K[it],At=s.convert(J.format,J.colorSpace),ct=s.convert(J.type),wt=y(J.internalFormat,At,ct,J.colorSpace),Tt=Ee(T);H&&Mt(T)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Tt,wt,T.width,T.height):Mt(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Tt,wt,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,wt,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ct(I,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,I),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let K=i.get(T.depthTexture);K.__renderTarget=T,(!K.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),L(T.depthTexture,0);let it=K.__webglTexture,J=Ee(T);if(T.depthTexture.format===Ws)Mt(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,it,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,it,0);else if(T.depthTexture.format===eo)Mt(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,it,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,it,0);else throw new Error("Unknown depthTexture format")}function ne(I){let T=i.get(I),H=I.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==I.depthTexture){let K=I.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),K){let it=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,K.removeEventListener("dispose",it)};K.addEventListener("dispose",it),T.__depthDisposeCallback=it}T.__boundDepthTexture=K}if(I.depthTexture&&!T.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");let K=I.texture.mipmaps;K&&K.length>0?Ct(T.__webglFramebuffer[0],I):Ct(T.__webglFramebuffer,I)}else if(H){T.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[K]),T.__webglDepthbuffer[K]===void 0)T.__webglDepthbuffer[K]=n.createRenderbuffer(),Nt(T.__webglDepthbuffer[K],I,!1);else{let it=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,J=T.__webglDepthbuffer[K];n.bindRenderbuffer(n.RENDERBUFFER,J),n.framebufferRenderbuffer(n.FRAMEBUFFER,it,n.RENDERBUFFER,J)}}else{let K=I.texture.mipmaps;if(K&&K.length>0?e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),Nt(T.__webglDepthbuffer,I,!1);else{let it=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,J=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,J),n.framebufferRenderbuffer(n.FRAMEBUFFER,it,n.RENDERBUFFER,J)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function tn(I,T,H){let K=i.get(I);T!==void 0&&gt(K.__webglFramebuffer,I,I.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),H!==void 0&&ne(I)}function U(I){let T=I.texture,H=i.get(I),K=i.get(T);I.addEventListener("dispose",E);let it=I.textures,J=I.isWebGLCubeRenderTarget===!0,At=it.length>1;if(At||(K.__webglTexture===void 0&&(K.__webglTexture=n.createTexture()),K.__version=T.version,o.memory.textures++),J){H.__webglFramebuffer=[];for(let ct=0;ct<6;ct++)if(T.mipmaps&&T.mipmaps.length>0){H.__webglFramebuffer[ct]=[];for(let wt=0;wt<T.mipmaps.length;wt++)H.__webglFramebuffer[ct][wt]=n.createFramebuffer()}else H.__webglFramebuffer[ct]=n.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){H.__webglFramebuffer=[];for(let ct=0;ct<T.mipmaps.length;ct++)H.__webglFramebuffer[ct]=n.createFramebuffer()}else H.__webglFramebuffer=n.createFramebuffer();if(At)for(let ct=0,wt=it.length;ct<wt;ct++){let Tt=i.get(it[ct]);Tt.__webglTexture===void 0&&(Tt.__webglTexture=n.createTexture(),o.memory.textures++)}if(I.samples>0&&Mt(I)===!1){H.__webglMultisampledFramebuffer=n.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let ct=0;ct<it.length;ct++){let wt=it[ct];H.__webglColorRenderbuffer[ct]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,H.__webglColorRenderbuffer[ct]);let Tt=s.convert(wt.format,wt.colorSpace),ot=s.convert(wt.type),dt=y(wt.internalFormat,Tt,ot,wt.colorSpace,I.isXRRenderTarget===!0),Ft=Ee(I);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ft,dt,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ct,n.RENDERBUFFER,H.__webglColorRenderbuffer[ct])}n.bindRenderbuffer(n.RENDERBUFFER,null),I.depthBuffer&&(H.__webglDepthRenderbuffer=n.createRenderbuffer(),Nt(H.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(J){e.bindTexture(n.TEXTURE_CUBE_MAP,K.__webglTexture),pt(n.TEXTURE_CUBE_MAP,T);for(let ct=0;ct<6;ct++)if(T.mipmaps&&T.mipmaps.length>0)for(let wt=0;wt<T.mipmaps.length;wt++)gt(H.__webglFramebuffer[ct][wt],I,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,wt);else gt(H.__webglFramebuffer[ct],I,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0);g(T)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(At){for(let ct=0,wt=it.length;ct<wt;ct++){let Tt=it[ct],ot=i.get(Tt),dt=n.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(dt=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(dt,ot.__webglTexture),pt(dt,Tt),gt(H.__webglFramebuffer,I,Tt,n.COLOR_ATTACHMENT0+ct,dt,0),g(Tt)&&p(dt)}e.unbindTexture()}else{let ct=n.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ct=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(ct,K.__webglTexture),pt(ct,T),T.mipmaps&&T.mipmaps.length>0)for(let wt=0;wt<T.mipmaps.length;wt++)gt(H.__webglFramebuffer[wt],I,T,n.COLOR_ATTACHMENT0,ct,wt);else gt(H.__webglFramebuffer,I,T,n.COLOR_ATTACHMENT0,ct,0);g(T)&&p(ct),e.unbindTexture()}I.depthBuffer&&ne(I)}function Te(I){let T=I.textures;for(let H=0,K=T.length;H<K;H++){let it=T[H];if(g(it)){let J=_(I),At=i.get(it).__webglTexture;e.bindTexture(J,At),p(J),e.unbindTexture()}}}let Wt=[],Ot=[];function vt(I){if(I.samples>0){if(Mt(I)===!1){let T=I.textures,H=I.width,K=I.height,it=n.COLOR_BUFFER_BIT,J=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,At=i.get(I),ct=T.length>1;if(ct)for(let Tt=0;Tt<T.length;Tt++)e.bindFramebuffer(n.FRAMEBUFFER,At.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Tt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,At.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Tt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,At.__webglMultisampledFramebuffer);let wt=I.texture.mipmaps;wt&&wt.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,At.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,At.__webglFramebuffer);for(let Tt=0;Tt<T.length;Tt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(it|=n.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(it|=n.STENCIL_BUFFER_BIT)),ct){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,At.__webglColorRenderbuffer[Tt]);let ot=i.get(T[Tt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ot,0)}n.blitFramebuffer(0,0,H,K,0,0,H,K,it,n.NEAREST),l===!0&&(Wt.length=0,Ot.length=0,Wt.push(n.COLOR_ATTACHMENT0+Tt),I.depthBuffer&&I.resolveDepthBuffer===!1&&(Wt.push(J),Ot.push(J),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Ot)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Wt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ct)for(let Tt=0;Tt<T.length;Tt++){e.bindFramebuffer(n.FRAMEBUFFER,At.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Tt,n.RENDERBUFFER,At.__webglColorRenderbuffer[Tt]);let ot=i.get(T[Tt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,At.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Tt,n.TEXTURE_2D,ot,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,At.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&l){let T=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function Ee(I){return Math.min(r.maxSamples,I.samples)}function Mt(I){let T=i.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Jt(I){let T=o.render.frame;h.get(I)!==T&&(h.set(I,T),I.update())}function He(I,T){let H=I.colorSpace,K=I.format,it=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||H!==Gr&&H!==Qn&&(re.getTransfer(H)===pe?(K!==kn||it!==Kn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),T}function ze(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=F,this.resetTextureUnits=z,this.setTexture2D=L,this.setTexture2DArray=O,this.setTexture3D=G,this.setTextureCube=D,this.rebindTextures=tn,this.setupRenderTarget=U,this.updateRenderTargetMipmap=Te,this.updateMultisampleRenderTarget=vt,this.setupDepthRenderbuffer=ne,this.setupFrameBufferTexture=gt,this.useMultisampledRTT=Mt}function ab(n,t){function e(i,r=Qn){let s,o=re.getTransfer(r);if(i===Kn)return n.UNSIGNED_BYTE;if(i===Sl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Tl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===ju)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Qu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Ju)return n.BYTE;if(i===Ku)return n.SHORT;if(i===js)return n.UNSIGNED_SHORT;if(i===bl)return n.INT;if(i===pr)return n.UNSIGNED_INT;if(i===jn)return n.FLOAT;if(i===Qs)return n.HALF_FLOAT;if(i===tf)return n.ALPHA;if(i===ef)return n.RGB;if(i===kn)return n.RGBA;if(i===Ws)return n.DEPTH_COMPONENT;if(i===eo)return n.DEPTH_STENCIL;if(i===El)return n.RED;if(i===Al)return n.RED_INTEGER;if(i===nf)return n.RG;if(i===Cl)return n.RG_INTEGER;if(i===Rl)return n.RGBA_INTEGER;if(i===ga||i===xa||i===ya||i===_a)if(o===pe)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===ga)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===xa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ya)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===_a)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===ga)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===xa)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ya)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===_a)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Il||i===Pl||i===Dl||i===Ll)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Il)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Pl)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Dl)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ll)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===zl||i===Ul||i===Nl)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(i===zl||i===Ul)return o===pe?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Nl)return o===pe?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Fl||i===kl||i===Ol||i===Bl||i===Vl||i===Gl||i===Hl||i===Wl||i===Xl||i===ql||i===Yl||i===Zl||i===$l||i===Jl)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Fl)return o===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===kl)return o===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ol)return o===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Bl)return o===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Vl)return o===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Gl)return o===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Hl)return o===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Wl)return o===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Xl)return o===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ql)return o===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Yl)return o===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Zl)return o===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===$l)return o===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Jl)return o===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Kl||i===jl||i===Ql)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(i===Kl)return o===pe?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===jl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ql)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===th||i===eh||i===nh||i===ih)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(i===th)return s.COMPRESSED_RED_RGTC1_EXT;if(i===eh)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===nh)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ih)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===to?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var cb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,lb=`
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

}`,Sf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new ia(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Fe({vertexShader:cb,fragmentShader:lb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new St(new Tn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Tf=class extends Ui{constructor(t,e){super();let i=this,r=null,s=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,m=null,x=typeof XRWebGLBinding<"u",g=new Sf,p={},_=e.getContextAttributes(),y=null,v=null,S=[],M=[],E=new kt,C=null,b=new Xe;b.viewport=new oe;let w=new Xe;w.viewport=new oe;let R=[b,w],z=new fl,F=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let tt=S[Z];return tt===void 0&&(tt=new Ys,S[Z]=tt),tt.getTargetRaySpace()},this.getControllerGrip=function(Z){let tt=S[Z];return tt===void 0&&(tt=new Ys,S[Z]=tt),tt.getGripSpace()},this.getHand=function(Z){let tt=S[Z];return tt===void 0&&(tt=new Ys,S[Z]=tt),tt.getHandSpace()};function L(Z){let tt=M.indexOf(Z.inputSource);if(tt===-1)return;let gt=S[tt];gt!==void 0&&(gt.update(Z.inputSource,Z.frame,c||o),gt.dispatchEvent({type:Z.type,data:Z.inputSource}))}function O(){r.removeEventListener("select",L),r.removeEventListener("selectstart",L),r.removeEventListener("selectend",L),r.removeEventListener("squeeze",L),r.removeEventListener("squeezestart",L),r.removeEventListener("squeezeend",L),r.removeEventListener("end",O),r.removeEventListener("inputsourceschange",G);for(let Z=0;Z<S.length;Z++){let tt=M[Z];tt!==null&&(M[Z]=null,S[Z].disconnect(tt))}F=null,W=null,g.reset();for(let Z in p)delete p[Z];t.setRenderTarget(y),d=null,f=null,u=null,r=null,v=null,Dt.stop(),i.isPresenting=!1,t.setPixelRatio(C),t.setSize(E.width,E.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){s=Z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(r,e)),u},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(Z){if(r=Z,r!==null){if(y=t.getRenderTarget(),r.addEventListener("select",L),r.addEventListener("selectstart",L),r.addEventListener("selectend",L),r.addEventListener("squeeze",L),r.addEventListener("squeezestart",L),r.addEventListener("squeezeend",L),r.addEventListener("end",O),r.addEventListener("inputsourceschange",G),_.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(E),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let gt=null,Nt=null,Ct=null;_.depth&&(Ct=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,gt=_.stencil?eo:Ws,Nt=_.stencil?to:pr);let ne={colorFormat:e.RGBA8,depthFormat:Ct,scaleFactor:s};u=this.getBinding(),f=u.createProjectionLayer(ne),r.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),v=new Un(f.textureWidth,f.textureHeight,{format:kn,type:Kn,depthTexture:new na(f.textureWidth,f.textureHeight,Nt,void 0,void 0,void 0,void 0,void 0,void 0,gt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let gt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,e,gt),r.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new Un(d.framebufferWidth,d.framebufferHeight,{format:kn,type:Kn,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),Dt.setContext(r),Dt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function G(Z){for(let tt=0;tt<Z.removed.length;tt++){let gt=Z.removed[tt],Nt=M.indexOf(gt);Nt>=0&&(M[Nt]=null,S[Nt].disconnect(gt))}for(let tt=0;tt<Z.added.length;tt++){let gt=Z.added[tt],Nt=M.indexOf(gt);if(Nt===-1){for(let ne=0;ne<S.length;ne++)if(ne>=M.length){M.push(gt),Nt=ne;break}else if(M[ne]===null){M[ne]=gt,Nt=ne;break}if(Nt===-1)break}let Ct=S[Nt];Ct&&Ct.connect(gt)}}let D=new N,X=new N;function $(Z,tt,gt){D.setFromMatrixPosition(tt.matrixWorld),X.setFromMatrixPosition(gt.matrixWorld);let Nt=D.distanceTo(X),Ct=tt.projectionMatrix.elements,ne=gt.projectionMatrix.elements,tn=Ct[14]/(Ct[10]-1),U=Ct[14]/(Ct[10]+1),Te=(Ct[9]+1)/Ct[5],Wt=(Ct[9]-1)/Ct[5],Ot=(Ct[8]-1)/Ct[0],vt=(ne[8]+1)/ne[0],Ee=tn*Ot,Mt=tn*vt,Jt=Nt/(-Ot+vt),He=Jt*-Ot;if(tt.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(He),Z.translateZ(Jt),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),Ct[10]===-1)Z.projectionMatrix.copy(tt.projectionMatrix),Z.projectionMatrixInverse.copy(tt.projectionMatrixInverse);else{let ze=tn+Jt,I=U+Jt,T=Ee-He,H=Mt+(Nt-He),K=Te*U/I*ze,it=Wt*U/I*ze;Z.projectionMatrix.makePerspective(T,H,K,it,ze,I),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function nt(Z,tt){tt===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(tt.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(r===null)return;let tt=Z.near,gt=Z.far;g.texture!==null&&(g.depthNear>0&&(tt=g.depthNear),g.depthFar>0&&(gt=g.depthFar)),z.near=w.near=b.near=tt,z.far=w.far=b.far=gt,(F!==z.near||W!==z.far)&&(r.updateRenderState({depthNear:z.near,depthFar:z.far}),F=z.near,W=z.far),z.layers.mask=Z.layers.mask|6,b.layers.mask=z.layers.mask&3,w.layers.mask=z.layers.mask&5;let Nt=Z.parent,Ct=z.cameras;nt(z,Nt);for(let ne=0;ne<Ct.length;ne++)nt(Ct[ne],Nt);Ct.length===2?$(z,b,w):z.projectionMatrix.copy(b.projectionMatrix),pt(Z,z,Nt)};function pt(Z,tt,gt){gt===null?Z.matrix.copy(tt.matrixWorld):(Z.matrix.copy(gt.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(tt.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(tt.projectionMatrix),Z.projectionMatrixInverse.copy(tt.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Wo*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(Z){l=Z,f!==null&&(f.fixedFoveation=Z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Z)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(z)},this.getCameraTexture=function(Z){return p[Z]};let Pt=null;function $t(Z,tt){if(h=tt.getViewerPose(c||o),m=tt,h!==null){let gt=h.views;d!==null&&(t.setRenderTargetFramebuffer(v,d.framebuffer),t.setRenderTarget(v));let Nt=!1;gt.length!==z.cameras.length&&(z.cameras.length=0,Nt=!0);for(let U=0;U<gt.length;U++){let Te=gt[U],Wt=null;if(d!==null)Wt=d.getViewport(Te);else{let vt=u.getViewSubImage(f,Te);Wt=vt.viewport,U===0&&(t.setRenderTargetTextures(v,vt.colorTexture,vt.depthStencilTexture),t.setRenderTarget(v))}let Ot=R[U];Ot===void 0&&(Ot=new Xe,Ot.layers.enable(U),Ot.viewport=new oe,R[U]=Ot),Ot.matrix.fromArray(Te.transform.matrix),Ot.matrix.decompose(Ot.position,Ot.quaternion,Ot.scale),Ot.projectionMatrix.fromArray(Te.projectionMatrix),Ot.projectionMatrixInverse.copy(Ot.projectionMatrix).invert(),Ot.viewport.set(Wt.x,Wt.y,Wt.width,Wt.height),U===0&&(z.matrix.copy(Ot.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),Nt===!0&&z.cameras.push(Ot)}let Ct=r.enabledFeatures;if(Ct&&Ct.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){u=i.getBinding();let U=u.getDepthInformation(gt[0]);U&&U.isValid&&U.texture&&g.init(U,r.renderState)}if(Ct&&Ct.includes("camera-access")&&x){t.state.unbindTexture(),u=i.getBinding();for(let U=0;U<gt.length;U++){let Te=gt[U].camera;if(Te){let Wt=p[Te];Wt||(Wt=new ia,p[Te]=Wt);let Ot=u.getCameraImage(Te);Wt.sourceTexture=Ot}}}}for(let gt=0;gt<S.length;gt++){let Nt=M[gt],Ct=S[gt];Nt!==null&&Ct!==void 0&&Ct.update(Nt,tt,c||o)}Pt&&Pt(Z,tt),tt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:tt}),m=null}let Dt=new xm;Dt.setAnimationLoop($t),this.setAnimationLoop=function(Z){Pt=Z},this.dispose=function(){}}},Jr=new Jn,hb=new Me;function ub(n,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,cf(n)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function r(g,p,_,y,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(g,p):p.isMeshToonMaterial?(s(g,p),u(g,p)):p.isMeshPhongMaterial?(s(g,p),h(g,p)):p.isMeshStandardMaterial?(s(g,p),f(g,p),p.isMeshPhysicalMaterial&&d(g,p,v)):p.isMeshMatcapMaterial?(s(g,p),m(g,p)):p.isMeshDepthMaterial?s(g,p):p.isMeshDistanceMaterial?(s(g,p),x(g,p)):p.isMeshNormalMaterial?s(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?l(g,p,_,y):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===un&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===un&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let _=t.get(p),y=_.envMap,v=_.envMapRotation;y&&(g.envMap.value=y,Jr.copy(v),Jr.x*=-1,Jr.y*=-1,Jr.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Jr.y*=-1,Jr.z*=-1),g.envMapRotation.value.setFromMatrix4(hb.makeRotationFromEuler(Jr)),g.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,_,y){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*_,g.scale.value=y*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,_){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===un&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let _=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function fb(n,t,e,i){let r={},s={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,y){let v=y.program;i.uniformBlockBinding(_,v)}function c(_,y){let v=r[_.id];v===void 0&&(m(_),v=h(_),r[_.id]=v,_.addEventListener("dispose",g));let S=y.program;i.updateUBOMapping(_,S);let M=t.render.frame;s[_.id]!==M&&(f(_),s[_.id]=M)}function h(_){let y=u();_.__bindingPointIndex=y;let v=n.createBuffer(),S=_.__size,M=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,S,M),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,y,v),v}function u(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(_){let y=r[_.id],v=_.uniforms,S=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let M=0,E=v.length;M<E;M++){let C=Array.isArray(v[M])?v[M]:[v[M]];for(let b=0,w=C.length;b<w;b++){let R=C[b];if(d(R,M,b,S)===!0){let z=R.__offset,F=Array.isArray(R.value)?R.value:[R.value],W=0;for(let L=0;L<F.length;L++){let O=F[L],G=x(O);typeof O=="number"||typeof O=="boolean"?(R.__data[0]=O,n.bufferSubData(n.UNIFORM_BUFFER,z+W,R.__data)):O.isMatrix3?(R.__data[0]=O.elements[0],R.__data[1]=O.elements[1],R.__data[2]=O.elements[2],R.__data[3]=0,R.__data[4]=O.elements[3],R.__data[5]=O.elements[4],R.__data[6]=O.elements[5],R.__data[7]=0,R.__data[8]=O.elements[6],R.__data[9]=O.elements[7],R.__data[10]=O.elements[8],R.__data[11]=0):(O.toArray(R.__data,W),W+=G.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,z,R.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(_,y,v,S){let M=_.value,E=y+"_"+v;if(S[E]===void 0)return typeof M=="number"||typeof M=="boolean"?S[E]=M:S[E]=M.clone(),!0;{let C=S[E];if(typeof M=="number"||typeof M=="boolean"){if(C!==M)return S[E]=M,!0}else if(C.equals(M)===!1)return C.copy(M),!0}return!1}function m(_){let y=_.uniforms,v=0,S=16;for(let E=0,C=y.length;E<C;E++){let b=Array.isArray(y[E])?y[E]:[y[E]];for(let w=0,R=b.length;w<R;w++){let z=b[w],F=Array.isArray(z.value)?z.value:[z.value];for(let W=0,L=F.length;W<L;W++){let O=F[W],G=x(O),D=v%S,X=D%G.boundary,$=D+X;v+=X,$!==0&&S-$<G.storage&&(v+=S-$),z.__data=new Float32Array(G.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=v,v+=G.storage}}}let M=v%S;return M>0&&(v+=S-M),_.__size=v,_.__cache={},this}function x(_){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=48,y.storage=48):_.isMatrix4?(y.boundary=64,y.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),y}function g(_){let y=_.target;y.removeEventListener("dispose",g);let v=o.indexOf(y.__bindingPointIndex);o.splice(v,1),n.deleteBuffer(r[y.id]),delete r[y.id],delete s[y.id]}function p(){for(let _ in r)n.deleteBuffer(r[_]);o=[],r={},s={}}return{bind:l,update:c,dispose:p}}var lh=class{constructor(t={}){let{canvas:e=G0(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;let m=new Uint32Array(4),x=new Int32Array(4),g=null,p=null,_=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Bi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,S=!1;this._outputColorSpace=ln;let M=0,E=0,C=null,b=-1,w=null,R=new oe,z=new oe,F=null,W=new bt(0),L=0,O=e.width,G=e.height,D=1,X=null,$=null,nt=new oe(0,0,O,G),pt=new oe(0,0,O,G),Pt=!1,$t=new $s,Dt=!1,Z=!1,tt=new Me,gt=new N,Nt=new oe,Ct={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ne=!1;function tn(){return C===null?D:1}let U=i;function Te(A,B){return e.getContext(A,B)}try{let A={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",lt,!1),e.addEventListener("webglcontextrestored",xt,!1),e.addEventListener("webglcontextcreationerror",rt,!1),U===null){let B="webgl2";if(U=Te(B,A),U===null)throw Te(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let Wt,Ot,vt,Ee,Mt,Jt,He,ze,I,T,H,K,it,J,At,ct,wt,Tt,ot,dt,Ft,Et,ut,qt;function k(){Wt=new IM(U),Wt.init(),Et=new ab(U,Wt),Ot=new bM(U,Wt,t,Et),vt=new sb(U,Wt),Ot.reversedDepthBuffer&&f&&vt.buffers.depth.setReversed(!0),Ee=new LM(U),Mt=new qw,Jt=new ob(U,Wt,vt,Mt,Ot,Et,Ee),He=new TM(v),ze=new RM(v),I=new O_(U),ut=new MM(U,I),T=new PM(U,I,Ee,ut),H=new UM(U,T,I,Ee),ot=new zM(U,Ot,Jt),ct=new SM(Mt),K=new Xw(v,He,ze,Wt,Ot,ut,ct),it=new ub(v,Mt),J=new Zw,At=new tb(Wt),Tt=new vM(v,He,ze,vt,H,d,l),wt=new ib(v,H,Ot),qt=new fb(U,Ee,Ot,vt),dt=new wM(U,Wt,Ee),Ft=new DM(U,Wt,Ee),Ee.programs=K.programs,v.capabilities=Ot,v.extensions=Wt,v.properties=Mt,v.renderLists=J,v.shadowMap=wt,v.state=vt,v.info=Ee}k();let at=new Tf(v,U);this.xr=at,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let A=Wt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=Wt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return D},this.setPixelRatio=function(A){A!==void 0&&(D=A,this.setSize(O,G,!1))},this.getSize=function(A){return A.set(O,G)},this.setSize=function(A,B,q=!0){if(at.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=A,G=B,e.width=Math.floor(A*D),e.height=Math.floor(B*D),q===!0&&(e.style.width=A+"px",e.style.height=B+"px"),this.setViewport(0,0,A,B)},this.getDrawingBufferSize=function(A){return A.set(O*D,G*D).floor()},this.setDrawingBufferSize=function(A,B,q){O=A,G=B,D=q,e.width=Math.floor(A*q),e.height=Math.floor(B*q),this.setViewport(0,0,A,B)},this.getCurrentViewport=function(A){return A.copy(R)},this.getViewport=function(A){return A.copy(nt)},this.setViewport=function(A,B,q,Y){A.isVector4?nt.set(A.x,A.y,A.z,A.w):nt.set(A,B,q,Y),vt.viewport(R.copy(nt).multiplyScalar(D).round())},this.getScissor=function(A){return A.copy(pt)},this.setScissor=function(A,B,q,Y){A.isVector4?pt.set(A.x,A.y,A.z,A.w):pt.set(A,B,q,Y),vt.scissor(z.copy(pt).multiplyScalar(D).round())},this.getScissorTest=function(){return Pt},this.setScissorTest=function(A){vt.setScissorTest(Pt=A)},this.setOpaqueSort=function(A){X=A},this.setTransparentSort=function(A){$=A},this.getClearColor=function(A){return A.copy(Tt.getClearColor())},this.setClearColor=function(){Tt.setClearColor(...arguments)},this.getClearAlpha=function(){return Tt.getClearAlpha()},this.setClearAlpha=function(){Tt.setClearAlpha(...arguments)},this.clear=function(A=!0,B=!0,q=!0){let Y=0;if(A){let V=!1;if(C!==null){let st=C.texture.format;V=st===Rl||st===Cl||st===Al}if(V){let st=C.texture.type,ft=st===Kn||st===pr||st===js||st===to||st===Sl||st===Tl,yt=Tt.getClearColor(),mt=Tt.getClearAlpha(),Ut=yt.r,Bt=yt.g,It=yt.b;ft?(m[0]=Ut,m[1]=Bt,m[2]=It,m[3]=mt,U.clearBufferuiv(U.COLOR,0,m)):(x[0]=Ut,x[1]=Bt,x[2]=It,x[3]=mt,U.clearBufferiv(U.COLOR,0,x))}else Y|=U.COLOR_BUFFER_BIT}B&&(Y|=U.DEPTH_BUFFER_BIT),q&&(Y|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",lt,!1),e.removeEventListener("webglcontextrestored",xt,!1),e.removeEventListener("webglcontextcreationerror",rt,!1),Tt.dispose(),J.dispose(),At.dispose(),Mt.dispose(),He.dispose(),ze.dispose(),H.dispose(),ut.dispose(),qt.dispose(),K.dispose(),at.dispose(),at.removeEventListener("sessionstart",hi),at.removeEventListener("sessionend",Xd),Rr.stop()};function lt(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function xt(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;let A=Ee.autoReset,B=wt.enabled,q=wt.autoUpdate,Y=wt.needsUpdate,V=wt.type;k(),Ee.autoReset=A,wt.enabled=B,wt.autoUpdate=q,wt.needsUpdate=Y,wt.type=V}function rt(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function j(A){let B=A.target;B.removeEventListener("dispose",j),_t(B)}function _t(A){Gt(A),Mt.remove(A)}function Gt(A){let B=Mt.get(A).programs;B!==void 0&&(B.forEach(function(q){K.releaseProgram(q)}),A.isShaderMaterial&&K.releaseShaderCache(A))}this.renderBufferDirect=function(A,B,q,Y,V,st){B===null&&(B=Ct);let ft=V.isMesh&&V.matrixWorld.determinant()<0,yt=Py(A,B,q,Y,V);vt.setMaterial(Y,ft);let mt=q.index,Ut=1;if(Y.wireframe===!0){if(mt=T.getWireframeAttribute(q),mt===void 0)return;Ut=2}let Bt=q.drawRange,It=q.attributes.position,te=Bt.start*Ut,xe=(Bt.start+Bt.count)*Ut;st!==null&&(te=Math.max(te,st.start*Ut),xe=Math.min(xe,(st.start+st.count)*Ut)),mt!==null?(te=Math.max(te,0),xe=Math.min(xe,mt.count)):It!=null&&(te=Math.max(te,0),xe=Math.min(xe,It.count));let De=xe-te;if(De<0||De===1/0)return;ut.setup(V,Y,yt,q,mt);let be,ve=dt;if(mt!==null&&(be=I.get(mt),ve=Ft,ve.setIndex(be)),V.isMesh)Y.wireframe===!0?(vt.setLineWidth(Y.wireframeLinewidth*tn()),ve.setMode(U.LINES)):ve.setMode(U.TRIANGLES);else if(V.isLine){let Lt=Y.linewidth;Lt===void 0&&(Lt=1),vt.setLineWidth(Lt*tn()),V.isLineSegments?ve.setMode(U.LINES):V.isLineLoop?ve.setMode(U.LINE_LOOP):ve.setMode(U.LINE_STRIP)}else V.isPoints?ve.setMode(U.POINTS):V.isSprite&&ve.setMode(U.TRIANGLES);if(V.isBatchedMesh)if(V._multiDrawInstances!==null)Xs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ve.renderMultiDrawInstances(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount,V._multiDrawInstances);else if(Wt.get("WEBGL_multi_draw"))ve.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let Lt=V._multiDrawStarts,Ce=V._multiDrawCounts,se=V._multiDrawCount,_n=mt?I.get(mt).bytesPerElement:1,_s=Mt.get(Y).currentProgram.getUniforms();for(let vn=0;vn<se;vn++)_s.setValue(U,"_gl_DrawID",vn),ve.render(Lt[vn]/_n,Ce[vn])}else if(V.isInstancedMesh)ve.renderInstances(te,De,V.count);else if(q.isInstancedBufferGeometry){let Lt=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Ce=Math.min(q.instanceCount,Lt);ve.renderInstances(te,De,Ce)}else ve.render(te,De)};function we(A,B,q){A.transparent===!0&&A.side===Ie&&A.forceSinglePass===!1?(A.side=un,A.needsUpdate=!0,lc(A,B,q),A.side=zi,A.needsUpdate=!0,lc(A,B,q),A.side=Ie):lc(A,B,q)}this.compile=function(A,B,q=null){q===null&&(q=A),p=At.get(q),p.init(B),y.push(p),q.traverseVisible(function(V){V.isLight&&V.layers.test(B.layers)&&(p.pushLight(V),V.castShadow&&p.pushShadow(V))}),A!==q&&A.traverseVisible(function(V){V.isLight&&V.layers.test(B.layers)&&(p.pushLight(V),V.castShadow&&p.pushShadow(V))}),p.setupLights();let Y=new Set;return A.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let st=V.material;if(st)if(Array.isArray(st))for(let ft=0;ft<st.length;ft++){let yt=st[ft];we(yt,q,V),Y.add(yt)}else we(st,q,V),Y.add(st)}),p=y.pop(),Y},this.compileAsync=function(A,B,q=null){let Y=this.compile(A,B,q);return new Promise(V=>{function st(){if(Y.forEach(function(ft){Mt.get(ft).currentProgram.isReady()&&Y.delete(ft)}),Y.size===0){V(A);return}setTimeout(st,10)}Wt.get("KHR_parallel_shader_compile")!==null?st():setTimeout(st,10)})};let he=null;function Ti(A){he&&he(A)}function hi(){Rr.stop()}function Xd(){Rr.start()}let Rr=new xm;Rr.setAnimationLoop(Ti),typeof self<"u"&&Rr.setContext(self),this.setAnimationLoop=function(A){he=A,at.setAnimationLoop(A),A===null?Rr.stop():Rr.start()},at.addEventListener("sessionstart",hi),at.addEventListener("sessionend",Xd),this.render=function(A,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),at.enabled===!0&&at.isPresenting===!0&&(at.cameraAutoUpdate===!0&&at.updateCamera(B),B=at.getCamera()),A.isScene===!0&&A.onBeforeRender(v,A,B,C),p=At.get(A,y.length),p.init(B),y.push(p),tt.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),$t.setFromProjectionMatrix(tt,$n,B.reversedDepth),Z=this.localClippingEnabled,Dt=ct.init(this.clippingPlanes,Z),g=J.get(A,_.length),g.init(),_.push(g),at.enabled===!0&&at.isPresenting===!0){let st=v.xr.getDepthSensingMesh();st!==null&&jh(st,B,-1/0,v.sortObjects)}jh(A,B,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(X,$),ne=at.enabled===!1||at.isPresenting===!1||at.hasDepthSensing()===!1,ne&&Tt.addToRenderList(g,A),this.info.render.frame++,Dt===!0&&ct.beginShadows();let q=p.state.shadowsArray;wt.render(q,A,B),Dt===!0&&ct.endShadows(),this.info.autoReset===!0&&this.info.reset();let Y=g.opaque,V=g.transmissive;if(p.setupLights(),B.isArrayCamera){let st=B.cameras;if(V.length>0)for(let ft=0,yt=st.length;ft<yt;ft++){let mt=st[ft];Yd(Y,V,A,mt)}ne&&Tt.render(A);for(let ft=0,yt=st.length;ft<yt;ft++){let mt=st[ft];qd(g,A,mt,mt.viewport)}}else V.length>0&&Yd(Y,V,A,B),ne&&Tt.render(A),qd(g,A,B);C!==null&&E===0&&(Jt.updateMultisampleRenderTarget(C),Jt.updateRenderTargetMipmap(C)),A.isScene===!0&&A.onAfterRender(v,A,B),ut.resetDefaultState(),b=-1,w=null,y.pop(),y.length>0?(p=y[y.length-1],Dt===!0&&ct.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,_.pop(),_.length>0?g=_[_.length-1]:g=null};function jh(A,B,q,Y){if(A.visible===!1)return;if(A.layers.test(B.layers)){if(A.isGroup)q=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(B);else if(A.isLight)p.pushLight(A),A.castShadow&&p.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||$t.intersectsSprite(A)){Y&&Nt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(tt);let ft=H.update(A),yt=A.material;yt.visible&&g.push(A,ft,yt,q,Nt.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||$t.intersectsObject(A))){let ft=H.update(A),yt=A.material;if(Y&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Nt.copy(A.boundingSphere.center)):(ft.boundingSphere===null&&ft.computeBoundingSphere(),Nt.copy(ft.boundingSphere.center)),Nt.applyMatrix4(A.matrixWorld).applyMatrix4(tt)),Array.isArray(yt)){let mt=ft.groups;for(let Ut=0,Bt=mt.length;Ut<Bt;Ut++){let It=mt[Ut],te=yt[It.materialIndex];te&&te.visible&&g.push(A,ft,te,q,Nt.z,It)}}else yt.visible&&g.push(A,ft,yt,q,Nt.z,null)}}let st=A.children;for(let ft=0,yt=st.length;ft<yt;ft++)jh(st[ft],B,q,Y)}function qd(A,B,q,Y){let V=A.opaque,st=A.transmissive,ft=A.transparent;p.setupLightsView(q),Dt===!0&&ct.setGlobalState(v.clippingPlanes,q),Y&&vt.viewport(R.copy(Y)),V.length>0&&cc(V,B,q),st.length>0&&cc(st,B,q),ft.length>0&&cc(ft,B,q),vt.buffers.depth.setTest(!0),vt.buffers.depth.setMask(!0),vt.buffers.color.setMask(!0),vt.setPolygonOffset(!1)}function Yd(A,B,q,Y){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Y.id]===void 0&&(p.state.transmissionRenderTarget[Y.id]=new Un(1,1,{generateMipmaps:!0,type:Wt.has("EXT_color_buffer_half_float")||Wt.has("EXT_color_buffer_float")?Qs:Kn,minFilter:dr,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:re.workingColorSpace}));let st=p.state.transmissionRenderTarget[Y.id],ft=Y.viewport||R;st.setSize(ft.z*v.transmissionResolutionScale,ft.w*v.transmissionResolutionScale);let yt=v.getRenderTarget(),mt=v.getActiveCubeFace(),Ut=v.getActiveMipmapLevel();v.setRenderTarget(st),v.getClearColor(W),L=v.getClearAlpha(),L<1&&v.setClearColor(16777215,.5),v.clear(),ne&&Tt.render(q);let Bt=v.toneMapping;v.toneMapping=Bi;let It=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),p.setupLightsView(Y),Dt===!0&&ct.setGlobalState(v.clippingPlanes,Y),cc(A,q,Y),Jt.updateMultisampleRenderTarget(st),Jt.updateRenderTargetMipmap(st),Wt.has("WEBGL_multisampled_render_to_texture")===!1){let te=!1;for(let xe=0,De=B.length;xe<De;xe++){let be=B[xe],ve=be.object,Lt=be.geometry,Ce=be.material,se=be.group;if(Ce.side===Ie&&ve.layers.test(Y.layers)){let _n=Ce.side;Ce.side=un,Ce.needsUpdate=!0,Zd(ve,q,Y,Lt,Ce,se),Ce.side=_n,Ce.needsUpdate=!0,te=!0}}te===!0&&(Jt.updateMultisampleRenderTarget(st),Jt.updateRenderTargetMipmap(st))}v.setRenderTarget(yt,mt,Ut),v.setClearColor(W,L),It!==void 0&&(Y.viewport=It),v.toneMapping=Bt}function cc(A,B,q){let Y=B.isScene===!0?B.overrideMaterial:null;for(let V=0,st=A.length;V<st;V++){let ft=A[V],yt=ft.object,mt=ft.geometry,Ut=ft.group,Bt=ft.material;Bt.allowOverride===!0&&Y!==null&&(Bt=Y),yt.layers.test(q.layers)&&Zd(yt,B,q,mt,Bt,Ut)}}function Zd(A,B,q,Y,V,st){A.onBeforeRender(v,B,q,Y,V,st),A.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),V.onBeforeRender(v,B,q,Y,A,st),V.transparent===!0&&V.side===Ie&&V.forceSinglePass===!1?(V.side=un,V.needsUpdate=!0,v.renderBufferDirect(q,B,Y,V,A,st),V.side=zi,V.needsUpdate=!0,v.renderBufferDirect(q,B,Y,V,A,st),V.side=Ie):v.renderBufferDirect(q,B,Y,V,A,st),A.onAfterRender(v,B,q,Y,V,st)}function lc(A,B,q){B.isScene!==!0&&(B=Ct);let Y=Mt.get(A),V=p.state.lights,st=p.state.shadowsArray,ft=V.state.version,yt=K.getParameters(A,V.state,st,B,q),mt=K.getProgramCacheKey(yt),Ut=Y.programs;Y.environment=A.isMeshStandardMaterial?B.environment:null,Y.fog=B.fog,Y.envMap=(A.isMeshStandardMaterial?ze:He).get(A.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&A.envMap===null?B.environmentRotation:A.envMapRotation,Ut===void 0&&(A.addEventListener("dispose",j),Ut=new Map,Y.programs=Ut);let Bt=Ut.get(mt);if(Bt!==void 0){if(Y.currentProgram===Bt&&Y.lightsStateVersion===ft)return Jd(A,yt),Bt}else yt.uniforms=K.getUniforms(A),A.onBeforeCompile(yt,v),Bt=K.acquireProgram(yt,mt),Ut.set(mt,Bt),Y.uniforms=yt.uniforms;let It=Y.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(It.clippingPlanes=ct.uniform),Jd(A,yt),Y.needsLights=Ly(A),Y.lightsStateVersion=ft,Y.needsLights&&(It.ambientLightColor.value=V.state.ambient,It.lightProbe.value=V.state.probe,It.directionalLights.value=V.state.directional,It.directionalLightShadows.value=V.state.directionalShadow,It.spotLights.value=V.state.spot,It.spotLightShadows.value=V.state.spotShadow,It.rectAreaLights.value=V.state.rectArea,It.ltc_1.value=V.state.rectAreaLTC1,It.ltc_2.value=V.state.rectAreaLTC2,It.pointLights.value=V.state.point,It.pointLightShadows.value=V.state.pointShadow,It.hemisphereLights.value=V.state.hemi,It.directionalShadowMap.value=V.state.directionalShadowMap,It.directionalShadowMatrix.value=V.state.directionalShadowMatrix,It.spotShadowMap.value=V.state.spotShadowMap,It.spotLightMatrix.value=V.state.spotLightMatrix,It.spotLightMap.value=V.state.spotLightMap,It.pointShadowMap.value=V.state.pointShadowMap,It.pointShadowMatrix.value=V.state.pointShadowMatrix),Y.currentProgram=Bt,Y.uniformsList=null,Bt}function $d(A){if(A.uniformsList===null){let B=A.currentProgram.getUniforms();A.uniformsList=ro.seqWithValue(B.seq,A.uniforms)}return A.uniformsList}function Jd(A,B){let q=Mt.get(A);q.outputColorSpace=B.outputColorSpace,q.batching=B.batching,q.batchingColor=B.batchingColor,q.instancing=B.instancing,q.instancingColor=B.instancingColor,q.instancingMorph=B.instancingMorph,q.skinning=B.skinning,q.morphTargets=B.morphTargets,q.morphNormals=B.morphNormals,q.morphColors=B.morphColors,q.morphTargetsCount=B.morphTargetsCount,q.numClippingPlanes=B.numClippingPlanes,q.numIntersection=B.numClipIntersection,q.vertexAlphas=B.vertexAlphas,q.vertexTangents=B.vertexTangents,q.toneMapping=B.toneMapping}function Py(A,B,q,Y,V){B.isScene!==!0&&(B=Ct),Jt.resetTextureUnits();let st=B.fog,ft=Y.isMeshStandardMaterial?B.environment:null,yt=C===null?v.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Gr,mt=(Y.isMeshStandardMaterial?ze:He).get(Y.envMap||ft),Ut=Y.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,Bt=!!q.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),It=!!q.morphAttributes.position,te=!!q.morphAttributes.normal,xe=!!q.morphAttributes.color,De=Bi;Y.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(De=v.toneMapping);let be=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,ve=be!==void 0?be.length:0,Lt=Mt.get(Y),Ce=p.state.lights;if(Dt===!0&&(Z===!0||A!==w)){let an=A===w&&Y.id===b;ct.setState(Y,A,an)}let se=!1;Y.version===Lt.__version?(Lt.needsLights&&Lt.lightsStateVersion!==Ce.state.version||Lt.outputColorSpace!==yt||V.isBatchedMesh&&Lt.batching===!1||!V.isBatchedMesh&&Lt.batching===!0||V.isBatchedMesh&&Lt.batchingColor===!0&&V.colorTexture===null||V.isBatchedMesh&&Lt.batchingColor===!1&&V.colorTexture!==null||V.isInstancedMesh&&Lt.instancing===!1||!V.isInstancedMesh&&Lt.instancing===!0||V.isSkinnedMesh&&Lt.skinning===!1||!V.isSkinnedMesh&&Lt.skinning===!0||V.isInstancedMesh&&Lt.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Lt.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Lt.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Lt.instancingMorph===!1&&V.morphTexture!==null||Lt.envMap!==mt||Y.fog===!0&&Lt.fog!==st||Lt.numClippingPlanes!==void 0&&(Lt.numClippingPlanes!==ct.numPlanes||Lt.numIntersection!==ct.numIntersection)||Lt.vertexAlphas!==Ut||Lt.vertexTangents!==Bt||Lt.morphTargets!==It||Lt.morphNormals!==te||Lt.morphColors!==xe||Lt.toneMapping!==De||Lt.morphTargetsCount!==ve)&&(se=!0):(se=!0,Lt.__version=Y.version);let _n=Lt.currentProgram;se===!0&&(_n=lc(Y,B,V));let _s=!1,vn=!1,To=!1,Re=_n.getUniforms(),Dn=Lt.uniforms;if(vt.useProgram(_n.program)&&(_s=!0,vn=!0,To=!0),Y.id!==b&&(b=Y.id,vn=!0),_s||w!==A){vt.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),Re.setValue(U,"projectionMatrix",A.projectionMatrix),Re.setValue(U,"viewMatrix",A.matrixWorldInverse);let fn=Re.map.cameraPosition;fn!==void 0&&fn.setValue(U,gt.setFromMatrixPosition(A.matrixWorld)),Ot.logarithmicDepthBuffer&&Re.setValue(U,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&Re.setValue(U,"isOrthographic",A.isOrthographicCamera===!0),w!==A&&(w=A,vn=!0,To=!0)}if(V.isSkinnedMesh){Re.setOptional(U,V,"bindMatrix"),Re.setOptional(U,V,"bindMatrixInverse");let an=V.skeleton;an&&(an.boneTexture===null&&an.computeBoneTexture(),Re.setValue(U,"boneTexture",an.boneTexture,Jt))}V.isBatchedMesh&&(Re.setOptional(U,V,"batchingTexture"),Re.setValue(U,"batchingTexture",V._matricesTexture,Jt),Re.setOptional(U,V,"batchingIdTexture"),Re.setValue(U,"batchingIdTexture",V._indirectTexture,Jt),Re.setOptional(U,V,"batchingColorTexture"),V._colorsTexture!==null&&Re.setValue(U,"batchingColorTexture",V._colorsTexture,Jt));let Ln=q.morphAttributes;if((Ln.position!==void 0||Ln.normal!==void 0||Ln.color!==void 0)&&ot.update(V,q,_n),(vn||Lt.receiveShadow!==V.receiveShadow)&&(Lt.receiveShadow=V.receiveShadow,Re.setValue(U,"receiveShadow",V.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(Dn.envMap.value=mt,Dn.flipEnvMap.value=mt.isCubeTexture&&mt.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&B.environment!==null&&(Dn.envMapIntensity.value=B.environmentIntensity),vn&&(Re.setValue(U,"toneMappingExposure",v.toneMappingExposure),Lt.needsLights&&Dy(Dn,To),st&&Y.fog===!0&&it.refreshFogUniforms(Dn,st),it.refreshMaterialUniforms(Dn,Y,D,G,p.state.transmissionRenderTarget[A.id]),ro.upload(U,$d(Lt),Dn,Jt)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(ro.upload(U,$d(Lt),Dn,Jt),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&Re.setValue(U,"center",V.center),Re.setValue(U,"modelViewMatrix",V.modelViewMatrix),Re.setValue(U,"normalMatrix",V.normalMatrix),Re.setValue(U,"modelMatrix",V.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){let an=Y.uniformsGroups;for(let fn=0,Qh=an.length;fn<Qh;fn++){let Ir=an[fn];qt.update(Ir,_n),qt.bind(Ir,_n)}}return _n}function Dy(A,B){A.ambientLightColor.needsUpdate=B,A.lightProbe.needsUpdate=B,A.directionalLights.needsUpdate=B,A.directionalLightShadows.needsUpdate=B,A.pointLights.needsUpdate=B,A.pointLightShadows.needsUpdate=B,A.spotLights.needsUpdate=B,A.spotLightShadows.needsUpdate=B,A.rectAreaLights.needsUpdate=B,A.hemisphereLights.needsUpdate=B}function Ly(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(A,B,q){let Y=Mt.get(A);Y.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),Mt.get(A.texture).__webglTexture=B,Mt.get(A.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:q,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,B){let q=Mt.get(A);q.__webglFramebuffer=B,q.__useDefaultFramebuffer=B===void 0};let zy=U.createFramebuffer();this.setRenderTarget=function(A,B=0,q=0){C=A,M=B,E=q;let Y=!0,V=null,st=!1,ft=!1;if(A){let mt=Mt.get(A);if(mt.__useDefaultFramebuffer!==void 0)vt.bindFramebuffer(U.FRAMEBUFFER,null),Y=!1;else if(mt.__webglFramebuffer===void 0)Jt.setupRenderTarget(A);else if(mt.__hasExternalTextures)Jt.rebindTextures(A,Mt.get(A.texture).__webglTexture,Mt.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let It=A.depthTexture;if(mt.__boundDepthTexture!==It){if(It!==null&&Mt.has(It)&&(A.width!==It.image.width||A.height!==It.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Jt.setupDepthRenderbuffer(A)}}let Ut=A.texture;(Ut.isData3DTexture||Ut.isDataArrayTexture||Ut.isCompressedArrayTexture)&&(ft=!0);let Bt=Mt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Bt[B])?V=Bt[B][q]:V=Bt[B],st=!0):A.samples>0&&Jt.useMultisampledRTT(A)===!1?V=Mt.get(A).__webglMultisampledFramebuffer:Array.isArray(Bt)?V=Bt[q]:V=Bt,R.copy(A.viewport),z.copy(A.scissor),F=A.scissorTest}else R.copy(nt).multiplyScalar(D).floor(),z.copy(pt).multiplyScalar(D).floor(),F=Pt;if(q!==0&&(V=zy),vt.bindFramebuffer(U.FRAMEBUFFER,V)&&Y&&vt.drawBuffers(A,V),vt.viewport(R),vt.scissor(z),vt.setScissorTest(F),st){let mt=Mt.get(A.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+B,mt.__webglTexture,q)}else if(ft){let mt=B;for(let Ut=0;Ut<A.textures.length;Ut++){let Bt=Mt.get(A.textures[Ut]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Ut,Bt.__webglTexture,q,mt)}}else if(A!==null&&q!==0){let mt=Mt.get(A.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,mt.__webglTexture,q)}b=-1},this.readRenderTargetPixels=function(A,B,q,Y,V,st,ft,yt=0){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let mt=Mt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&ft!==void 0&&(mt=mt[ft]),mt){vt.bindFramebuffer(U.FRAMEBUFFER,mt);try{let Ut=A.textures[yt],Bt=Ut.format,It=Ut.type;if(!Ot.textureFormatReadable(Bt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ot.textureTypeReadable(It)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=A.width-Y&&q>=0&&q<=A.height-V&&(A.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+yt),U.readPixels(B,q,Y,V,Et.convert(Bt),Et.convert(It),st))}finally{let Ut=C!==null?Mt.get(C).__webglFramebuffer:null;vt.bindFramebuffer(U.FRAMEBUFFER,Ut)}}},this.readRenderTargetPixelsAsync=async function(A,B,q,Y,V,st,ft,yt=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let mt=Mt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&ft!==void 0&&(mt=mt[ft]),mt)if(B>=0&&B<=A.width-Y&&q>=0&&q<=A.height-V){vt.bindFramebuffer(U.FRAMEBUFFER,mt);let Ut=A.textures[yt],Bt=Ut.format,It=Ut.type;if(!Ot.textureFormatReadable(Bt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ot.textureTypeReadable(It))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let te=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,te),U.bufferData(U.PIXEL_PACK_BUFFER,st.byteLength,U.STREAM_READ),A.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+yt),U.readPixels(B,q,Y,V,Et.convert(Bt),Et.convert(It),0);let xe=C!==null?Mt.get(C).__webglFramebuffer:null;vt.bindFramebuffer(U.FRAMEBUFFER,xe);let De=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await H0(U,De,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,te),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,st),U.deleteBuffer(te),U.deleteSync(De),st}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,B=null,q=0){let Y=Math.pow(2,-q),V=Math.floor(A.image.width*Y),st=Math.floor(A.image.height*Y),ft=B!==null?B.x:0,yt=B!==null?B.y:0;Jt.setTexture2D(A,0),U.copyTexSubImage2D(U.TEXTURE_2D,q,0,0,ft,yt,V,st),vt.unbindTexture()};let Uy=U.createFramebuffer(),Ny=U.createFramebuffer();this.copyTextureToTexture=function(A,B,q=null,Y=null,V=0,st=null){st===null&&(V!==0?(Xs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),st=V,V=0):st=0);let ft,yt,mt,Ut,Bt,It,te,xe,De,be=A.isCompressedTexture?A.mipmaps[st]:A.image;if(q!==null)ft=q.max.x-q.min.x,yt=q.max.y-q.min.y,mt=q.isBox3?q.max.z-q.min.z:1,Ut=q.min.x,Bt=q.min.y,It=q.isBox3?q.min.z:0;else{let Ln=Math.pow(2,-V);ft=Math.floor(be.width*Ln),yt=Math.floor(be.height*Ln),A.isDataArrayTexture?mt=be.depth:A.isData3DTexture?mt=Math.floor(be.depth*Ln):mt=1,Ut=0,Bt=0,It=0}Y!==null?(te=Y.x,xe=Y.y,De=Y.z):(te=0,xe=0,De=0);let ve=Et.convert(B.format),Lt=Et.convert(B.type),Ce;B.isData3DTexture?(Jt.setTexture3D(B,0),Ce=U.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(Jt.setTexture2DArray(B,0),Ce=U.TEXTURE_2D_ARRAY):(Jt.setTexture2D(B,0),Ce=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,B.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,B.unpackAlignment);let se=U.getParameter(U.UNPACK_ROW_LENGTH),_n=U.getParameter(U.UNPACK_IMAGE_HEIGHT),_s=U.getParameter(U.UNPACK_SKIP_PIXELS),vn=U.getParameter(U.UNPACK_SKIP_ROWS),To=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,be.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,be.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Ut),U.pixelStorei(U.UNPACK_SKIP_ROWS,Bt),U.pixelStorei(U.UNPACK_SKIP_IMAGES,It);let Re=A.isDataArrayTexture||A.isData3DTexture,Dn=B.isDataArrayTexture||B.isData3DTexture;if(A.isDepthTexture){let Ln=Mt.get(A),an=Mt.get(B),fn=Mt.get(Ln.__renderTarget),Qh=Mt.get(an.__renderTarget);vt.bindFramebuffer(U.READ_FRAMEBUFFER,fn.__webglFramebuffer),vt.bindFramebuffer(U.DRAW_FRAMEBUFFER,Qh.__webglFramebuffer);for(let Ir=0;Ir<mt;Ir++)Re&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Mt.get(A).__webglTexture,V,It+Ir),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Mt.get(B).__webglTexture,st,De+Ir)),U.blitFramebuffer(Ut,Bt,ft,yt,te,xe,ft,yt,U.DEPTH_BUFFER_BIT,U.NEAREST);vt.bindFramebuffer(U.READ_FRAMEBUFFER,null),vt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(V!==0||A.isRenderTargetTexture||Mt.has(A)){let Ln=Mt.get(A),an=Mt.get(B);vt.bindFramebuffer(U.READ_FRAMEBUFFER,Uy),vt.bindFramebuffer(U.DRAW_FRAMEBUFFER,Ny);for(let fn=0;fn<mt;fn++)Re?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ln.__webglTexture,V,It+fn):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Ln.__webglTexture,V),Dn?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,an.__webglTexture,st,De+fn):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,an.__webglTexture,st),V!==0?U.blitFramebuffer(Ut,Bt,ft,yt,te,xe,ft,yt,U.COLOR_BUFFER_BIT,U.NEAREST):Dn?U.copyTexSubImage3D(Ce,st,te,xe,De+fn,Ut,Bt,ft,yt):U.copyTexSubImage2D(Ce,st,te,xe,Ut,Bt,ft,yt);vt.bindFramebuffer(U.READ_FRAMEBUFFER,null),vt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Dn?A.isDataTexture||A.isData3DTexture?U.texSubImage3D(Ce,st,te,xe,De,ft,yt,mt,ve,Lt,be.data):B.isCompressedArrayTexture?U.compressedTexSubImage3D(Ce,st,te,xe,De,ft,yt,mt,ve,be.data):U.texSubImage3D(Ce,st,te,xe,De,ft,yt,mt,ve,Lt,be):A.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,st,te,xe,ft,yt,ve,Lt,be.data):A.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,st,te,xe,be.width,be.height,ve,be.data):U.texSubImage2D(U.TEXTURE_2D,st,te,xe,ft,yt,ve,Lt,be);U.pixelStorei(U.UNPACK_ROW_LENGTH,se),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,_n),U.pixelStorei(U.UNPACK_SKIP_PIXELS,_s),U.pixelStorei(U.UNPACK_SKIP_ROWS,vn),U.pixelStorei(U.UNPACK_SKIP_IMAGES,To),st===0&&B.generateMipmaps&&U.generateMipmap(Ce),vt.unbindTexture()},this.initRenderTarget=function(A){Mt.get(A).__webglFramebuffer===void 0&&Jt.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Jt.setTextureCube(A,0):A.isData3DTexture?Jt.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Jt.setTexture2DArray(A,0):Jt.setTexture2D(A,0),vt.unbindTexture()},this.resetState=function(){M=0,E=0,C=null,vt.reset(),ut.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return $n}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=re._getDrawingBufferColorSpace(t),e.unpackColorSpace=re._getUnpackColorSpace()}};function On(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),s={},o={},a=n[0].morphTargetsRelative,l=new ce,c=0;for(let h=0;h<n.length;++h){let u=n[h],f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;s[d]===void 0&&(s[d]=[]),s[d].push(u.attributes[d]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!r.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(e){let h=0,u=[];for(let f=0;f<n.length;++f){let d=n[f].index;for(let m=0;m<d.count;++m)u.push(d.getX(m)+h);h+=n[f].attributes.position.count}l.setIndex(u)}for(let h in s){let u=wm(s[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let x=0;x<o[h].length;++x)d.push(o[h][x][f]);let m=wm(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}return l}function wm(n){let t,e,i,r=-1,s=0;for(let c=0;c<n.length;++c){let h=n[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=h.gpuType),r!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*e}let o=new t(s),a=new me(o,e,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let f=0,d=h.count;f<d;f++)for(let m=0;m<e;m++){let x=h.getComponent(f,m);a.setComponent(f+u,m,x)}}else o.set(h.array,l);l+=h.count*e}return r!==void 0&&(a.gpuType=r),a}var Qr=13081186,ts=15721160,uh=9067059,bm=2760474,db=new ie({vertexColors:!0,roughness:.95});function fh(n,t){let e=new bt(t),i=new Float32Array(n.attributes.position.count*3);for(let r=0;r<i.length;r+=3)e.toArray(i,r);return n.setAttribute("color",new me(i,3)),n}var ti=(n,t,e,i,r,s,o)=>fh(new ke(1,12,9),n).scale(r,s,o).translate(t,e,i);function Af(n,t,e,i,r=i){let s=new N(...t),o=new N(...e),a=o.clone().sub(s),l=fh(new ue(r,i,a.length(),7),n);return l.applyQuaternion(new Sn().setFromUnitVectors(new N(0,1,0),a.normalize())),l.translate(...s.add(o).multiplyScalar(.5).toArray())}function Ma(n,t,e,i,r,s){return fh(new Js(.02,r,5),n).rotateX(s).rotateZ(-t*5).translate(t,e,i)}function wa(n,t){let e=new St(On(t),db);return e.layers.set(1),n.add(e),e}function Sm(){let n=new Rt,t=new Rt;n.add(t);let e=[ti(Qr,0,.27,.01,.092,.095,.2),ti(Qr,0,.285,-.13,.088,.1,.09),ti(ts,0,.245,-.165,.066,.08,.062),ti(uh,0,.325,.04,.065,.048,.13)];for(let f=0;f<16;f++)e.push(Ma(f%3?Qr:uh,.07*Math.sin(f*2.4),.35-.018*(f%3),-.14+.022*f,.065,.95));for(let f=0;f<7;f++)e.push(Ma(ts,.05*Math.sin(f*1.9),.2,-.19+.012*f,.06,Math.PI-.3));wa(t,e);let i=new Rt;i.position.set(0,.32,.18),t.add(i),wa(i,[Af(Qr,[0,0,0],[0,.12,.055],.024,.017),ti(ts,0,.145,.055,.026,.045,.026)]);let r=new Rt;r.position.set(0,.35,-.17),t.add(r);let s=[Af(Qr,[0,-.06,.03],[0,.05,-.02],.066,.056),ti(Qr,0,.09,-.045,.076,.07,.078),ti(ts,0,.064,-.125,.04,.034,.055),ti(bm,0,.082,-.18,.017,.013,.012)];for(let f of[-1,1])s.push(ti(bm,f*.034,.108,-.108,.012,.013,.009),ti(16777215,f*.031,.113,-.116,.003,.003,.002)),s.push(Ma(ts,f*.035,.138,-.105,.045,-.9),Ma(ts,f*.026,.035,-.135,.06,Math.PI+.35),Ma(uh,f*.06,.14,-.03,.05,.3));wa(r,s);let o=[-1,1].map(f=>{let d=new Rt;return d.position.set(f*.055,.142,-.03),r.add(d),wa(d,[fh(new Js(.032,.085,6),uh).scale(1,1,.45).translate(0,.036,0)]),d}),a=[[-.055,-.12],[.055,-.12],[-.058,.13],[.058,.13]].map(([f,d])=>{let m=new Rt;return m.position.set(f,.22,d),t.add(m),wa(m,[Af(Qr,[0,.02,0],[0,-.17,0],.03,.02),ti(ts,0,-.2,-.012,.025,.02,.034)]),m}),l=0,c=0,h=0,u=0;return n.pose=(f,d,m)=>{let x=1-Math.exp(-d*8),g=f.mood==="alert"||f.mood==="uneasy",p=f.mood==="working",_=f.mood==="lying down",y=f.swimming?2.4:f.pace||0;l+=d*(y?5+y*3.1:0),c+=((_?1:0)-c)*(1-Math.exp(-d*3)),h+=((g?1:0)-h)*x,u+=((f.mood==="here"&&Math.sin(m*.6)>.75?.42:0)-u)*x,t.position.y=-.135*c+Math.abs(Math.sin(l))*Math.min(.045,y*.008)+.004*Math.sin(m*2.2),a.forEach((S,M)=>{S.rotation.x=Math.min(.75,y*.17)*Math.sin(l+(M===0||M===3?0:Math.PI))+c*(M<2?1.45:-1.45)}),r.rotation.set(f.mood==="uneasy"?-.25:f.mood==="reporting"?.45:p?-.6+.12*Math.sin(m*6):-.42*c+.1*h+.05*Math.sin(m*.9),0,u),r.position.y=.35-.05*c,o[0].rotation.set(.1-.15*h,0,.35-.3*h),o[1].rotation.set(-1.5+1.15*h+.12*Math.sin(l),0,-.5+.2*h);let v=f.mood==="happy"?17:g?0:_?3:9;i.rotation.set(f.mood==="uneasy"?1.7:c*.9,0,g?0:(f.mood==="happy"?.85:.42)*Math.sin(m*v)),t.rotation.z=f.mood==="happy"?.09*Math.sin(m*17):0},n}function ph(){let n=null;return{hear(t,e){let i=e-t;n===null||Math.abs(i-n)>5e3?n=i:n=i<n?n+(i-n)*.25:n+Math.min(1,(i-n)*.005)},then:t=>t-(n??0)-800}}function dh(n=14,t=n){let e=[],i=-1/0,r=-1/0;return{get last(){return e.at(-1)},push(s,o){if(s<=i)return;i=s;let a=e.at(-1),l={t:s,x:o.x,y:o.y??0,z:o.z,yaw:o.yaw??0,d:o};if(!a)return void(e=[l]);let c=Math.hypot(l.x-a.x,l.z-a.z);if(c>45)return void(e=[l]);let h=s-a.t>1200;(h||r>a.t)&&e.push({...a,t:Math.max(h?s-250:0,r,a.t+1)}),l.t=Math.min(s+2500,Math.max(s,e.at(-1).t+1,e.at(-1).t+c/(h?t:n)*1e3)),l.t<=e.at(-1).t&&(l.t=e.at(-1).t+1),e.push(l),e.length>24&&e.shift()},read(s){if(!e.length)return null;for(r=s;e.length>3&&e[2].t<s;)e.shift();let o=e.findIndex(x=>x.t>s);if(o<=0){let x=o===0?e[0]:e.at(-1);return{...x.d,x:x.x,y:x.y,z:x.z,yaw:x.yaw,pace:0}}let a=e[o-1],l=e[o],c=l.t-a.t,h=(s-a.t)/c,u=(x,g,p,_)=>{let y=g&&(p[x]-g[x])/(p.t-g.t),v=_&&(_[x]-p[x])/(_.t-p.t);return g===void 0?v:_===void 0?y:y*v<=0?0:2*y*v/(y+v)},f={...a.d},d=0,m=0;for(let x of["x","y","z"]){let g=u(x,e[o-2],a,l)*c,p=u(x,a,l,e[o+1])*c,_=l[x]-a[x];f[x]=a[x]+g*h+(3*_-2*g-p)*h*h+(g+p-2*_)*h*h*h;let y=(g+2*(3*_-2*g-p)*h+3*(g+p-2*_)*h*h)/c*1e3;x==="x"&&(d=y),x==="z"&&(m=y)}return f.yaw=a.yaw+Math.atan2(Math.sin(l.yaw-a.yaw),Math.cos(l.yaw-a.yaw))*h,f.pace=Math.hypot(d,m),f}}}function Bn(n){let t=ph(),e=new Map,i=-1/0;return{feed(r,s,o=performance.now()){if(s<i-5e3)e.clear();else if(s<i+100)return;i=s,t.hear(s,o);let a=new Set;for(let l of r){a.add(l.id),e.has(l.id)||e.set(l.id,{track:dh(n)});let c=e.get(l.id);c.gone&&Object.assign(c,{track:dh(n),gone:null}),c.track.push(s,l)}for(let[l,c]of e)a.has(l)||(c.gone??=s)},list(r=performance.now()){let s=t.then(r),o=[];for(let[a,l]of e)l.gone&&s>l.gone?e.delete(a):o.push(l.track.read(s));return o}}}function Tm(n,t,e){let i=new Map,r=Bn(),s=[],o=0,a=()=>s.find(c=>Math.hypot(c.x-t.x,c.z-t.z)<2.2);function l(c,h){let u=!1,f=new Set;s=r.list();for(let d of s){f.add(d.id);let m=i.get(d.id);m||(m=Sm(),m.position.set(d.x,d.y,d.z),m.rotation.y=d.yaw,i.set(d.id,m),n.add(m)),m.position.x=d.x,m.position.z=d.z,m.position.y=d.swimming?d.y+.03*Math.sin(h*5):e(m.position.x,m.position.z);let x=Math.atan2(Math.sin(d.yaw-m.rotation.y),Math.cos(d.yaw-m.rotation.y));m.rotation.y+=zt(x,-1.5,1.5)*(1-Math.exp(-c*8));let g=Math.hypot(m.position.x-t.x,m.position.z-t.z);m.visible=g<160,u||=g<80,m.visible&&m.pose(d,c,h)}for(let[d,m]of i)f.has(d)||(n.remove(m),i.delete(d));o=u?Math.floor(h*4):0}return{update:(c,h=performance.now())=>r.feed(c||[],h),draw:l,near:a,get stamp(){return o}}}var mr=.32,ba=new Map;function es(n,t,e){let i=[],r=Math.floor((n-e)/dn),s=Math.floor((t-e)/dn),o=Math.floor((n+e)/dn),a=Math.floor((t+e)/dn);for(let l=r;l<=o;l++)for(let c=s;c<=a;c++){let h=l+","+c,u=ba.get(h);u||(u=fc(l,c),ba.size>=32&&ba.delete(ba.keys().next().value),ba.set(h,u));for(let f of u)Math.abs(f.x-n)<=e&&Math.abs(f.z-t)<=e&&i.push(f)}return i}function mh(n,t,e,i,r,s){let o=i*i+r*r,a=1,l=null;if(o>1e-14)for(let c of n){let h=c.x-t,u=c.z-e,f=h*i+u*r;if(f<=0)continue;let d=c.radius+s,m=h*r-u*i,x=d*d*o-m*m;if(x<=0)continue;let g=(f-Math.sqrt(x))/o;g<a&&(a=Math.max(0,g),l=c)}return{fraction:a,tree:l}}function Em(n,t,e,i,r,s,o){for(let a of n){let l=a.w+s,c=a.d+s,h=a.x-t,u=a.z-e,f=(h-Math.sign(i)*l)/i,d=(u-Math.sign(r)*c)/r;i&&f>=0&&f<o&&Math.abs(u-r*f)<=c&&(o=f),r&&d>=0&&d<o&&Math.abs(h-i*d)<=l&&(o=d)}return o}function Am(n,t,e,i,r){let s=es(n,t,Math.hypot(e,i)+1);return mh(s,n,t,e,i,mr).fraction===1&&Em(r,n,t,e,i,mr,1)===1}function Cm(n,t,e,i,r=[]){let s=mh(es(n,t,Math.hypot(e,i)+.6),n,t,e,i,.19).fraction;return Em(r,n,t,e,i,.19,s)}function pb(n,t,e,i){let r=n.x,s=n.z,o=t,a=e;for(let l of i){let c=l.w+mr,h=l.d+mr;Math.abs(l.x-r)>=c&&Math.abs(l.x-r-o)<c&&Math.abs(l.z-s)<h&&(o=0),Math.abs(l.z-s)>=h&&Math.abs(l.z-s-a)<h&&Math.abs(l.x-r-o)<c&&(a=0)}return[o,a]}function mb(n,t){let e=0;if(!t.airborne&&!t.swimming){let i=uc(t.x,t.z);if(i>.74){let r=Q(t.x,t.z);r>.75&&r<85&&(e=.16*ye(.74,.96,i))}}for(let i of n){let r=Math.hypot(i.x-t.x,i.z-t.z),s=i.size*.18+.32;if(r>=s)continue;let o=(t.airborne?t.y:Q(t.x,t.z))+1.78-.54*(t.crouch||0),a=i.y+.125*i.size,l=ye(a-.35,a+.35,o);e=Math.max(e,.41*l*(1-ye(i.radius+mr,s,r)))}return e}function ns(n,t,e,i=[],r=()=>!1){let s=Math.hypot(t,e),o=es(n.x,n.z,s+3.6),a=Math.ceil(s/.2),l=n.x,c=n.z,h=!1,u=0,f=!1,d=!1;for(let m=0;m<a;m++){let x=r(n.x,n.z)?0:mb(o,n);d||=x>0;let g=t*(1-x)/a,p=e*(1-x)/a;for(let _=0;_<3;_++){let{fraction:y,tree:v}=mh(o,n.x,n.z,g,p,mr),S=v?Math.max(0,y-1e-6):1,[M,E]=pb(n,g*S,p*S,i);if(M!==g*S||E!==p*S){h=!0,f=!0,mh(o,n.x,n.z,M,E,mr).tree||(n.x+=M,n.z+=E,u+=Math.hypot(M,E));break}if(n.x+=g*S,n.z+=p*S,u+=Math.hypot(g,p)*S,!v)break;f=!0;let C=n.x-v.x,b=n.z-v.z,w=(p*C-g*b)*(1-S)/(C*C+b*b);if(g=-b*w,p=C*w,g*g+p*p<1e-14)break}}return!f&&!d&&(n.x=l+t,n.z=c+e,u=s),{distance:u,blocked:f,slowed:d,wall:h}}var Cf=es;function Vn(n,t,e=1.8){let i=null,r=e;for(let s of es(n,t,e+.5)){let o=Math.hypot(s.x-n,s.z-t)-s.radius;o<r&&(r=o,i=s)}return i}function Rm(n){let t=es(n.x,n.z,4),e=(i,r)=>t.every(s=>Math.hypot(s.x-i,s.z-r)>=s.radius+mr);if(e(n.x,n.z))return n;for(let i=.1;i<=3;i+=.1)for(let r=0;r<24;r++){let s=r*Math.PI/12+n.yaw,o=n.x+i*Math.sin(s),a=n.z+i*Math.cos(s);if(e(o,a)&&Q(o,a)>.4)return{...n,x:o,z:a}}return n}function oo(n,t,e,i=1.31,r=1.43){let s=Math.cos(e),o=Math.sin(e);return es(n,t,2.4).every(a=>{let l=a.x-n,c=a.z-t,h=Math.max(0,Math.abs(s*l-o*c)-i),u=Math.max(0,Math.abs(o*l+s*c)-r);return Math.hypot(h,u)>a.radius})}var Gn=5,is=(n,t)=>{let e=Q(n,t);return e>.7&&e<82};function Rf(n,t){let e=_=>[Math.round(_.x/Gn),Math.round(_.z/Gn)],[i,r]=e(n),[s,o]=e(t),a=14,l=Math.min(i,s)-a,c=Math.max(i,s)+a,h=Math.min(r,o)-a,u=Math.max(r,o)+a,f=(_,y)=>_+","+y,d=new Map([[f(i,r),0]]),m=new Map,x=[[0,i,r]],g=new Set;for(;x.length;){let _=0;for(let M=1;M<x.length;M++)x[M][0]<x[_][0]&&(_=M);let[,y,v]=x.splice(_,1)[0],S=f(y,v);if(!g.has(S)){if(g.add(S),y===s&&v===o)break;for(let M=-1;M<=1;M++)for(let E=-1;E<=1;E++){let C=y+M,b=v+E,w=f(C,b);if(!M&&!E||C<l||C>c||b<h||b>u||g.has(w)||!is(C*Gn,b*Gn))continue;let R=Math.hypot(M,E)*Gn,z=Math.abs(Q(C*Gn,b*Gn)-Q(y*Gn,v*Gn))/R,F=d.get(S)+R*(1+9*z*z);F<(d.get(w)??1/0)&&(d.set(w,F),m.set(w,[y,v]),x.push([F+Math.hypot(C-s,b-o)*Gn,C,b]))}}}let p=[{x:t.x,z:t.z}];for(let _=m.get(f(s,o));_;_=m.get(f(..._)))p.unshift({x:_[0]*Gn,z:_[1]*Gn});return p[0]=p.length>1?{x:n.x,z:n.z}:p[0],gb(p)}function gb(n){for(let t=0;t<3;t++)n=n.map((e,i)=>i&&i<n.length-1?{x:(n[i-1].x+2*e.x+n[i+1].x)/4,z:(n[i-1].z+2*e.z+n[i+1].z)/4}:e);return n.map((t,e)=>{let i=e&&e<n.length-1&&Vn(t.x,t.z,.8);if(!i)return t;let r=Math.hypot(t.x-i.x,t.z-i.z)||1,s=i.radius+1;return{x:i.x+(t.x-i.x)/r*s,z:i.z+(t.z-i.z)/r*s}})}var Pm={x:-8,z:100},ao=[{x:-8,z:206},{x:-38,z:238}],Dm=n=>n===void 0?"feed":n<4.5||n>=22?"night":n<10||n>=16?"feed":"bed",xb,gh=()=>xb||=ao.map(n=>Rf(Pm,n)),Lm=[{kind:"doe",room:.85,bold:!0,mark:!0},{kind:"doe",room:1.1,mother:!0},{kind:"buck",room:1.2},{kind:"doe",room:1.4},{kind:"fawn",room:1}],If=.25,zm=90,Df=-.4;function Um(n,t,e=1){let i=n<0?de(38,60,n/Df):de(38,10,n);return e*i*zt(.55+.107*t,.55,1.8)}function Nm(n,t,e,i){let r=Math.hypot(e-n,i-t);if(r>zm||r>45&&Mn((n+e)/2,(t+i)/2)>.54)return!1;let s=Math.max(0,Q(n,t))+1.4,o=Math.max(0,Q(e,i))+1.4,a=Math.ceil(r/4);for(let l=1;l<a;l++){let c=l/a;if(Q(de(n,e,c),de(t,i,c))>de(s,o,c))return!1}return!0}var yb=(n,t)=>n<8+3*Math.min(t,9);function _b(n,t){let e=n.x;for(;e<n.x+160&&Q(e+.5,t)>0;)e+=.5;for(;Q(e+.02,t)>0;)e+=.02;return{x:e,z:t}}function Fm({home:n=Pm,seed:t=947,known:e=[],hour:i}={}){let r={home:n,at:n,part:"feed",bed:0,seed:t>>>0,left:0,alarm:0,walls:[],known:new Map(e.map(([s,o])=>[s,zt(Number(o)||0,Df,1)])),seen:new Map};return r.thirst=150+200*Sa(r),r.interest=30+60*Sa(r),r.deer=Lm.map((s,o)=>{let a=n.x+Math.sin(o*2.4)*(4+2*o),l=n.z+Math.cos(o*2.4)*(4+2*o);return{...s,id:o,x:a,z:l,y:Q(a,l),yaw:o*1.7,pace:0,mood:"grazing",goal:null,wait:o*2,heed:10,errand:null,file:null,lying:!1,up:0,rest:0}}),vb(r,i)}function vb(n,t){let e=Dm(t);if(n.alarm=0,n.startled=!1,e===n.part&&e==="feed")return n;n.part=e,n.at=e==="bed"?ao[n.bed]:n.home;for(let i of n.deer){let r=e==="feed"?{x:n.at.x+Math.sin(i.id*2.4)*(4+2*i.id),z:n.at.z+Math.cos(i.id*2.4)*(4+2*i.id)}:Ta(n.at,i);Object.assign(i,r,{y:Q(r.x,r.z),goal:null,errand:null,file:null,lying:e!=="feed",mood:"grazing",rest:Ke(n,120,900),up:0})}return n}function Ta(n,t){let e=Lm.findIndex(i=>i.mother);if(t.kind==="fawn"){let i=Ta(n,{id:e,kind:"doe"});return Im(i.x,i.z,1.7)}return Im(n.x,n.z,3.5+1.6*t.id,t.id*1.9)}function Im(n,t,e,i=0){for(let r=0;r<16;r++){let s=i+(r%2?-1:1)*Math.ceil(r/2)*.4,o={x:n+Math.sin(s)*e,z:t+Math.cos(s)*e};if(is(o.x,o.z)&&!Vn(o.x,o.z,1))return o}return{x:n,z:t}}var Mb=[1,4,0,3,2];function Pf(n,t,e){n.at=t,e||=Rf(n.deer[1],t);for(let i of n.deer){let r=0;e.forEach((s,o)=>{Math.hypot(s.x-i.x,s.z-i.z)<Math.hypot(e[r].x-i.x,e[r].z-i.z)-.01&&(r=o)}),Object.assign(i,{file:{way:e,n:r,delay:Mb.indexOf(i.id)*5+Ke(n,0,2),time:60},goal:null,errand:null,lying:!1,up:0})}}function wb(n,t){if(t===n.part)return;let e=n.part;n.part=t,t==="bed"?Pf(n,ao[n.bed],gh()[n.bed]):e==="bed"&&(Pf(n,n.home,gh()[n.bed].toReversed()),n.thirst=20)}function Sa(n){return n.seed=Math.imul(n.seed,1664525)+1013904223>>>0,n.seed/4294967296}var Ke=(n,t,e)=>t+(e-t)*Sa(n),bb=.1;function rs(n,t,e,i,r,s,o=!1){let a=Math.atan2(t,e),l=Q(n.x,n.z),c=o?0:Math.min(4,i),h=(u,f)=>is(u,f)||o&&Q(u,f)>-.05||Q(u,f)>l&&l<.8;for(let u of[0,.5,-.5,1,-1,1.6,-1.6,2.4,-2.4]){let f=a+u,d=Math.sin(f),m=Math.cos(f);if(!(!h(n.x+d*c,n.z+m*c)&&c)&&h(n.x+d*i*r,n.z+m*i*r)){ns(n,d*i*r,m*i*r,s),n.y=Q(n.x,n.z),n.yaw=Math.atan2(-d,-m),n.pace=i;return}}}function Sb(n,t,e){let i=new Set,r=new Map,s=null;for(let o of n.deer)o.sensed=null;for(let o of t){let a=o.id??o.key;i.add(a);let l=n.seen.get(a);l||n.seen.set(a,l={x:o.x,z:o.z,pace:0,rest:0});let c=Math.hypot(o.x-l.x,o.z-l.z);l.pace=c>40?0:l.pace+(c/e-l.pace)*(1-Math.exp(-e/2)),l.x=o.x,l.z=o.z,l.rest=o.seated&&l.pace<.6?l.rest+e:0;let h=de(1,.65,zt(l.rest/600));if(o.under)continue;let u=n.known.get(o.key)||0,f=1/0,d=1/0;for(let m of n.deer){let x=Math.hypot(o.x-m.x,o.z-m.z);x>zm||!yb(x,l.pace)&&!Nm(m.x,m.z,o.x,o.z)||(x<60&&(!m.sensed||x<m.sensed.d)&&(m.sensed={key:o.key,x:o.x,z:o.z,d:x,pace:l.pace,familiar:u}),f=Math.min(f,x),d=Math.min(d,x-Um(u,l.pace,m.room)*h*(m.lying?.8:1)))}f!==1/0&&(d<0?((!s||d<s.margin)&&(s={...o,margin:d}),r.set(o.key,Math.min(r.get(o.key)??0,l.pace>5?-.15:-.08))):l.pace<.6&&f<75&&!r.has(o.key)&&r.set(o.key,e/480))}if(n.alarm<=0)for(let[o,a]of r)n.known.set(o,zt((n.known.get(o)||0)+a,Df,1));for(let o of n.seen.keys())i.has(o)||n.seen.delete(o);return s}function Tb(n,t,e){if(t.mood="grazing",t.lying){if((t.rest-=e)>0)return;t.lying=!1,t.up=Ke(n,50,110),t.wait=Ke(n,8,20)}let i=Ta(n.at,t);if((t.up-=e)>0&&Math.hypot(i.x-t.x,i.z-t.z)<9){if(t.goal){let a=t.goal.x-t.x,l=t.goal.z-t.z;Math.hypot(a,l)<.5||(t.goal.time-=e)<0?t.goal=null:rs(t,a,l,.6,e,n.walls)}else if((t.wait-=e)<0){let a=Sa(n)*Math.PI*2;t.goal={x:i.x+Math.sin(a)*3,z:i.z+Math.cos(a)*3,time:12},t.wait=Ke(n,10,25)}return}let r=i.x-t.x,s=i.z-t.z,o=Math.hypot(r,s);if(o>.4&&t.up>-45)return rs(t,r,s,Math.min(.9,o/e),e,n.walls);t.goal=null,t.lying=!0,t.rest=n.part==="night"?Ke(n,240,600):Ke(n,480,1e3)}function Eb(n,t){let e=Sa(n)*Math.PI*2,i=t.kind==="fawn"&&n.deer.find(c=>c.mother),r=n.at.x-t.x,s=n.at.z-t.z,o=Math.hypot(r,s);t.wait=Ke(n,6,18);let a,l;if(i)a=i.x+Math.sin(e)*2.5,l=i.z+Math.cos(e)*2.5,t.wait*=.4;else if(o>18){let c=Math.min(14,o)/o;a=t.x+r*c+Math.sin(e)*3,l=t.z+s*c+Math.cos(e)*3,t.wait*=.3}else{let c=Ke(n,3,14);a=n.at.x+Math.sin(e)*c,l=n.at.z+Math.cos(e)*c}is(a,l)&&(t.goal={x:a,z:l,time:30})}function Ab(n,t,e,i){n.alarm<=0&&wb(n,Dm(i));let r=Sb(n,t,e);r?(n.alarm=Ke(n,3.5,5),n.from={x:r.x,z:r.z},n.thirst=Math.max(n.thirst,90),n.startled=!0):n.alarm=Math.max(0,n.alarm-e),n.startled&&n.alarm<=0&&(n.startled=!1,n.part==="bed"&&Pf(n,ao[n.bed=1-n.bed]));let s=n.deer.some(a=>a.file);if(n.alarm<=0&&n.part==="feed"&&!s&&(n.thirst-=e)<0){n.thirst=Ke(n,420,780);for(let a of n.deer){let l=_b(n.home,n.home.z+(a.id-2)*3.2);a.errand={...l,delay:Ke(n,0,9),drink:Ke(n,20,45),time:240},a.goal=null}}n.interest-=e,n.interest<-45&&(n.interest=Ke(n,120,360));let o=n.deer.find(a=>a.sensed&&a.heed>0);for(let a of n.deer){if(a.pace=0,a.facing=null,n.alarm>0){a.mood="leaving",a.goal=a.errand=a.file=null,a.lying=!1,a.up=Ke(n,40,120),a.wait=Ke(n,2,6),rs(a,a.x-n.from.x,a.z-n.from.z,a.kind==="fawn"?9.8:10.4,e,n.walls);continue}let l=a.sensed,c=l||o!==a&&o;if(a.heed=c?a.heed-e*(l?.pace>2&&a.heed>0?.3:1):Math.min(a.heed+e,8+a.id),l?.pace>2&&a.heed<-6&&(a.heed=Ke(n,4,9)),c&&a.heed>0){a.mood=l?"watching":"alert",a.facing=l?l.key:null,a.lying||(a.yaw=Math.atan2(a.x-c.x,a.z-c.z));continue}if(a.file){let h=a.file,u=h.way[h.n];if(a.mood="grazing",(h.delay-=e)>0)continue;let f=u.x-a.x,d=u.z-a.z;Math.hypot(f,d)<1.6||(h.time-=e)<0?(h.time=30,++h.n>=h.way.length&&(a.file=null)):rs(a,f,d,a.kind==="fawn"?1.25:1.15,e,n.walls);continue}if(n.part!=="feed"){Tb(n,a,e);continue}if(a.lying=!1,a.errand){let h=a.errand,u=h.x-a.x,f=h.z-a.z;if(a.mood="grazing",(h.delay-=e)>0)continue;(h.time-=e)<0?a.errand=null:Math.hypot(u,f)>bb?rs(a,u,f,Math.min(1.2,Math.hypot(u,f)/e),e,n.walls,Math.hypot(u,f)<6):(a.mood="drinking",a.yaw=-Math.PI/2,(h.drink-=e)<0&&(a.errand=null));continue}if(a.bold&&n.interest<0&&l&&l.familiar>.7&&l.pace<.2&&l.d<40){let h=l.x-a.x,u=l.z-a.z;a.facing=l.key,l.d>Um(l.familiar,0,1.4)+2?(a.mood="approaching",rs(a,h,u,.7,e,n.walls)):(a.mood="watching",a.yaw=Math.atan2(-h,-u));continue}if(a.mood="grazing",a.goal){let h=a.goal.x-a.x,u=a.goal.z-a.z;Math.hypot(h,u)<.8||(a.goal.time-=e)<0?a.goal=null:rs(a,h,u,.8,e,n.walls)}else(a.wait-=e)<0&&Eb(n,a)}}function km(n,t,e,i){for(n.left=Math.min(10,n.left+Math.max(0,e));n.left>=If;)Ab(n,t,If,i),n.left-=If}var Om=(n,t)=>n.known.delete(t);var Bm=n=>[...n.known].map(([t,e])=>[t,Math.round(e*1e3)/1e3]),Vm=n=>n.deer.map(({id:t,kind:e,mark:i,x:r,z:s,y:o,yaw:a,pace:l,mood:c,lying:h})=>({id:t,kind:e,mark:i,x:r,z:s,y:o,yaw:a,pace:l,mood:c,...h&&{lying:h}}));var Cb=[.24,.17,.1];function Rb(n){let t=[],e=[],i=[],r=0;for(let s=1;s<n.length;s++){let o=n[s-1],a=n[s],l=Math.hypot(a.x-o.x,a.z-o.z),c=Math.max(1,Math.ceil(l/.8)),h=(a.z-o.z)/(l||1),u=-(a.x-o.x)/(l||1);for(let f=s===1?0:1;f<=c;f++){let d=o.x+(a.x-o.x)*f/c,m=o.z+(a.z-o.z)*f/c,x=Math.min(1,Math.min(r,400)/14),g=(.6+.35*Ue(d*.21,m*.21))*x,p=.22+.1*Ue(d*.6+9,m*.6);r+=l/c;for(let[y,v]of[[-p*2.1,0],[0,g],[p*2.1,0]]){let S=d+h*y,M=m+u*y;t.push(S,Q(S,M)+.06,M),e.push(...Cb,v)}let _=t.length/3/3-1;if(_){let y=(_-1)*3;for(let v of[0,1])i.push(y+v,y+v+1,y+v+3,y+v+1,y+v+4,y+v+3)}}}return[t,e,i]}function Ib({x:n,z:t},e){let i=[n,Q(n,t)+.04,t],r=[.42,.37,.2,.5],s=[],o=18;for(let a=0;a<o;a++){let l=a/o*Math.PI*2,c=e*(.85+.25*Ue(n+Math.cos(l)*2,t+Math.sin(l)*2)),h=n+Math.cos(l)*c*1.35,u=t+Math.sin(l)*c;i.push(h,Q(h,u)+.04,u),r.push(.42,.37,.2,0),s.push(0,1+(a+1)%o,1+a)}return[i,r,s]}function Gm(n){let t=new ie({vertexColors:!0,transparent:!0,depthWrite:!1,roughness:1,polygonOffset:!0,polygonOffsetFactor:-8,polygonOffsetUnits:-8,side:Ie}),e=([i,r,s])=>{let o=new ce;o.setAttribute("position",new Vt(i,3)),o.setAttribute("color",new Vt(r,4)),o.setIndex(s),o.computeVertexNormals();let a=new St(o,t);a.layers.set(1),n.add(a)};for(let i of gh())e(Rb(i));for(let i of ao)for(let[r,s]of["doe","doe","buck","doe","fawn"].entries())e(Ib(Ta(i,{id:r,kind:s}),s==="fawn"?.42:.68))}var ss=.25,zf=[{x:13,z:15},{x:-9,z:78},{x:16,z:110}],Pb=[[-6.5,-3.7],[8.6,-3.7],[1.9,12.6],[-13.5,129],[-9.9,143.5]],Db,Lb=()=>Db||=Pb.map(([n,t])=>Vn(n,t,1.5)).filter(Boolean);function Hm(n,t,e){return n==="squirrel"?t>=6&&t<18.5:t>=5&&t<9.5||t>=16&&t<21.5?!0:e%2===0}var Wm=n=>(n.seed=Math.imul(n.seed,1664525)+1013904223>>>0)/4294967296,qe=(n,t,e)=>t+(e-t)*Wm(n);function Xm({hour:n=12,seed:t=412}={}){let e={seed:t,left:0,walls:[],seen:new Map,hour:n,snacks:[],tossed:0,fires:[],others:[]};return e.animals=[...zf.flatMap((i,r)=>[0,1].map(s=>({kind:"rabbit",home:i,n:s,id:`rabbit-${r}-${s}`}))),...Lb().map((i,r)=>({kind:"squirrel",home:i,n:r,id:"squirrel-"+r}))],zb(e,n)}function zb(n,t){n.hour=t;for(let e of n.animals)Object.assign(e,{...Ym(n,e)||e.home,yaw:qe(n,0,6),pace:0,up:0,mood:"feeding",goal:null,wait:qe(n,0,8),heed:0,fear:null,after:null,treat:0}),e.hidden=!Hm(e.kind,t,e.n),e.hidden&&qm(e),e.y=Q(e.x,e.z);return n}var qm=n=>Object.assign(n,{x:n.home.x,z:n.home.z,pace:0,up:0,goal:null});function Ym(n,t){let[e,i]=t.kind==="rabbit"?[1.5,8]:[1.4,6];for(let r=0;r<8;r++){let s=qe(n,0,Math.PI*2),o=qe(n,e,i),a=t.home.x+Math.sin(s)*o,l=t.home.z+Math.cos(s)*o;if(is(a,l)&&!Vn(a,l,.5))return{x:a,z:l}}return null}var Ub=300,Nb=12;function Zm(n,t){if(t.under||t.swimming||t.airborne)return"Find your feet first";if(n.snacks.length>=Nb)return"There are plenty on the ground already";let e=qe(n,2.2,3),i=qe(n,-.2,.2);for(let r of[0,.6,-.6,1.2,-1.2,1.9,-1.9,2.6,-2.6,Math.PI]){let s=t.yaw+i+r,o=t.x-Math.sin(s)*e,a=t.z-Math.cos(s)*e;if(!(Q(o,a)<.3||Vn(o,a,.35)||n.fires.some(l=>Math.hypot(l.x-o,l.z-a)<1.5)))return n.snacks.push({id:"snack-"+ ++n.tossed,x:o,z:a,left:Ub}),"You toss a marshmallow. Now keep still"}return"It would only float away. Find some dry ground"}function Fb(n,t,e){let i=null;for(let r of n.snacks){let s=Math.hypot(r.x-t.x,r.z-t.z);s>13||i&&s>=i.d||e.some(o=>o.pace>.5&&Math.hypot(o.x-r.x,o.z-r.z)<9)||n.animals.some(o=>o!==t&&o.after===r.id)||(i={s:r,d:s})}return i?.s??null}function kb(n,t){let e=null;for(let i of t){let r=Math.hypot(i.x-n.x,i.z-n.z);if(r>26)continue;let s=n.kind==="rabbit",o=n.after&&i.pace<.5?.9:i.dog?i.pace>.4?7.5:3:((s?4.4:3.2)+1.05*Math.min(9,i.pace))*i.ease,a=r-o;(!e||a<e.margin)&&(e={...i,d:r,margin:a})}return e}function Lf(n,t,e,i,r){let s=e.x-t.x,o=e.z-t.z,a=Math.hypot(s,o);if(a<.05)return a;let l=Math.min(a,i*r),c=t.x,h=t.z;return ns(t,s/a*l,o/a*l,n.walls),t.yaw=Math.atan2(-s,-o),t.pace=Math.hypot(t.x-c,t.z-h)/r,Math.hypot(e.x-t.x,e.z-t.z)}function Ob(n,t,e){for(let i of n.animals){i.pace=0;let r=Hm(i.kind,n.hour,i.n),s=kb(i,t);if(i.hidden){if((i.wait-=e)<0&&r&&!(s&&s.margin<3)&&(Object.assign(i,{hidden:!1,mood:"watchful",heed:4,wait:0}),i.kind==="squirrel")){let u=qe(n,0,Math.PI*2);Object.assign(i,{x:i.home.x+Math.sin(u)*(i.home.radius+.05),z:i.home.z+Math.cos(u)*(i.home.radius+.05),yaw:u,up:5,mood:"coming down",den:i.home}),i.y=Q(i.home.x,i.home.z)+i.up}continue}if(i.kind==="squirrel"&&i.up>0){Vb(n,i,s,e);continue}if(i.mood!=="bolting"&&(s&&s.margin<0||!r)&&(i.fear=s&&s.margin<0?s.id:null,i.mood=i.fear?"bolting":"going home",i.goal=i.after=null,i.den=i.fear&&i.kind==="squirrel"?Bb(i,s):i.home),i.mood==="bolting"||i.mood==="going home"){let u=i.mood==="bolting"?i.kind==="rabbit"?8.5:7:1.4,f=i.den.radius??0;i.zig=((i.zig||0)+e*7)%(Math.PI*2);let d=Math.hypot(i.den.x-i.x,i.den.z-i.z),m=i.kind==="rabbit"&&i.fear&&d>2.5?Math.sin(i.zig)*1.1:0,x=(i.den.x-i.x)/(d||1),g=(i.den.z-i.z)/(d||1),p=i.fear&&s&&s.d<4.5&&d>1?(4.5-s.d)*1.6:0,_=Math.sign((s?.x-i.x)*g-(s?.z-i.z)*x)||1,y=p&&(s.x-i.x)*x+(s.z-i.z)*g>0?p:0,v={x:i.den.x+g*m,z:i.den.z-x*m};y&&Object.assign(v,{x:i.x+x*1.5-g*_*y,z:i.z+g*1.5+x*_*y}),Lf(n,i,v,u,e);let S=Math.hypot(i.den.x-i.x,i.den.z-i.z);if(i.y=Q(i.x,i.z),i.long=(i.long||0)+e,S-f<.55||i.long>15){if(i.long=0,i.kind==="squirrel"){let M=Math.atan2(i.x-i.den.x,i.z-i.den.z);i.x=i.den.x+Math.sin(M)*(f+.05),i.z=i.den.z+Math.cos(M)*(f+.05),i.yaw=M,i.up=.1,i.top=i.fear||i.treat>0?qe(n,1.9,2.8):6,i.wait=qe(n,12,26),i.mood="climbing"}else qm(i),i.hidden=!0,i.wait=i.fear?qe(n,45,110):qe(n,20,60);i.kind==="rabbit"&&(i.fear=null)}continue}let o=Fb(n,i,t);if(i.after=o?.id??null,o){let u=Math.hypot(o.x-i.x,o.z-i.z);if(i.nerve=(i.nerve??0)-e,u<.3){if(n.snacks=n.snacks.filter(f=>f!==o),i.after=i.goal=null,i.treat=qe(n,9,16),i.kind==="squirrel"){i.mood="going home",i.den=i.home;continue}}else if(i.nerve>0){i.mood="creeping",Lf(n,i,o,1.7,e),i.y=Q(i.x,i.z);continue}else{i.mood="wondering",s&&(i.yaw=Math.atan2(i.x-s.x,i.z-s.z)),i.nerve<-qe(n,.5,s&&s.d<4?3:1.6)&&(i.nerve=qe(n,.4,.9));continue}}if(i.treat>0){i.treat-=e,i.mood="eating";continue}if(s&&s.margin<6&&i.heed>-5){if(i.heed-=e,i.heed>0){i.mood="watchful",i.yaw=Math.atan2(i.x-s.x,i.z-s.z);continue}}else(!s||s.margin>=6)&&(i.heed=Math.min(6,i.heed+e));if(i.goal){i.mood="feeding";let u=Lf(n,i,i.goal,i.kind==="rabbit"?1.5:2.2,e);i.y=Q(i.x,i.z),(u<.2||(i.goal.time-=e)<0)&&(i.goal=null);continue}if((i.wait-=e)>0||(i.wait=qe(n,2.5,9),i.mood=Wm(n)<.18?"washing":"feeding",i.mood==="washing"))continue;let a=Ym(n,i);if(!a)continue;let l=a.x-i.x,c=a.z-i.z,h=Math.min(1,qe(n,.8,2.4)/(Math.hypot(l,c)||1));i.goal={x:i.x+l*h,z:i.z+c*h,time:4}}}function Bb(n,t){let e=n.home,i=1/0;for(let r of Cf(n.x,n.z,9)){if(r.radius<.12||r.y<0)continue;let s=Math.hypot(r.x-n.x,r.z-n.z),o=Math.hypot(r.x-t.x,r.z-t.z),a=s+Math.max(0,s+2.5-o)*4-(Math.hypot(r.x-n.home.x,r.z-n.home.z)<.01?2:0);a<i&&(i=a,e=r)}return e}function Vb(n,t,e,i){let r=Q(t.den.x,t.den.z);if(t.mood==="climbing"){if(t.up=Math.min(t.top,t.up+2.4*i),t.pace=2.4,t.up>=t.top){if(t.pace=0,t.treat>0)return t.mood="eating";if(!t.fear)return Object.assign(t,{hidden:!0,wait:qe(n,20,60)},{x:t.home.x,z:t.home.z,up:0});t.mood="scolding"}}else if(t.mood==="eating")(t.treat-=i)<=0&&(t.mood="coming down");else if(t.mood==="scolding")(t.wait-=i)<0&&!(e&&e.margin<2)?t.mood="coming down":e&&(t.fear=e.id);else if(e&&e.margin<0)t.mood="climbing",t.wait=qe(n,8,16);else if(t.up-=1.1*i,t.pace=1.1,t.up<=0){let s=Math.atan2(t.x-t.den.x,t.z-t.den.z),o=t.den.radius+.4;Object.assign(t,{up:0,x:t.den.x+Math.sin(s)*o,z:t.den.z+Math.cos(s)*o,mood:"feeding",fear:null,wait:1,heed:3})}t.y=de(Q(t.x,t.z),r,zt(t.up))+t.up}function $m(n,t,e,i,r=n.hour){for(n.hour=r,n.left=Math.min(10,n.left+Math.max(0,i));n.left>=ss;){let s=new Set,o=[];for(let a of t){s.add(a.id);let l=n.seen.get(a.id);l||n.seen.set(a.id,l={x:a.x,z:a.z,pace:0,rest:0});let c=Math.hypot(a.x-l.x,a.z-l.z);l.pace=c>40?0:l.pace+(c/ss-l.pace)*(1-Math.exp(-ss/1.2)),l.x=a.x,l.z=a.z,l.rest=a.seated&&l.pace<.6?l.rest+ss:0,a.under||o.push({id:a.id,x:a.x,z:a.z,pace:l.pace,ease:de(1,.4,zt(l.rest/300))})}for(let a of n.seen.keys())s.has(a)||n.seen.delete(a);for(let a of e)o.push({id:a.id,x:a.x,z:a.z,pace:a.pace,ease:1,dog:!0});n.others=o,n.snacks=n.snacks.filter(a=>(a.left-=ss)>0),Ob(n,o,ss),n.left-=ss}}var Jm=n=>n.animals.filter(t=>!t.hidden).map(({id:t,kind:e,x:i,z:r,y:s,yaw:o,pace:a,mood:l,up:c,treat:h})=>({id:t,kind:e,x:i,z:r,y:s,yaw:o,pace:a,mood:l,up:c,...h>0&&{treat:!0}})),Km=n=>n.snacks.map(({id:t,x:e,z:i})=>({id:t,x:e,z:i}));var Gb=new ie({vertexColors:!0,roughness:.95});function Hb(n,t){let e=new bt(t),i=new Float32Array(n.attributes.position.count*3);for(let r=0;r<i.length;r+=3)e.toArray(i,r);return n.setAttribute("color",new me(i,3)),n}var le=(n,t,e,i,r,s,o)=>Hb(new ke(1,12,9),n).scale(r,s,o).translate(t,e,i);function os(n,t){let e=new St(On(t),Gb);e.layers.set(1),n.add(e)}var as=(n,t,e,i)=>{let r=new Rt;return r.position.set(t,e,i),n.add(r),r},gr=9206370,Wb=7168594,Uf=15854816,co=1906452,xr=10112806,xh=15325629;function Xb(){let n=new Rt,t=as(n,0,.05,.07);os(t,[le(gr,0,.06,0,.075,.08,.095),le(gr,0,.055,-.1,.06,.064,.085),le(Uf,0,.02,-.06,.05,.036,.1),le(Wb,0,.105,-.02,.05,.036,.1),le(Uf,0,.075,.1,.034,.034,.03),le(gr,-.05,-.028,-.03,.022,.02,.07),le(gr,.05,-.028,-.03,.022,.02,.07)]);let e=as(t,0,0,-.15);os(e,[le(gr,-.027,-.02,0,.014,.036,.016),le(gr,.027,-.02,0,.014,.036,.016)]);let i=as(t,0,.1,-.17);i.name="head",os(i,[le(gr,0,.012,-.01,.044,.046,.058),le(Uf,0,-.012,-.045,.026,.02,.024),le(co,0,.002,-.069,.007,.006,.005),le(co,-.038,.022,-.022,.009,.011,.011),le(co,.038,.022,-.022,.009,.011,.011)]);let r=as(i,0,.045,.015);os(r,[-1,1].flatMap(l=>[le(gr,l*.02,.055,0,.014,.062,.009),le(13213836,l*.02,.055,-.006,.008,.046,.006)])),n.scale.setScalar(1.25);let s=0,o=0,a=0;return n.pose=(l,c,h)=>{let u=l.mood==="bolting",f=1-Math.exp(-c*9);s+=c*(l.pace>.2?u?17:11:0);let d=l.pace>.2?Math.abs(Math.sin(s/2)):0;o+=((["watchful","washing","wondering","eating"].includes(l.mood)?.95:0)-o)*f,a+=((u?1.25:l.mood==="watchful"?-.1:.45)-a)*f,t.position.y=.05+d*(u?.15:.07),t.rotation.x=o+(d?.3*Math.cos(s/2):0),i.rotation.x=-o*.85+(l.mood==="feeding"&&!l.pace?-.45+.05*Math.sin(h*13):0)+(l.mood==="washing"?-.35+.16*Math.sin(h*11):0),r.rotation.x=a+(l.mood==="watchful"?.08*Math.sin(h*2.1):0),e.position.y=l.mood==="washing"?.06+.02*Math.sin(h*11):0},n}function qb(){let n=new Rt,t=as(n,0,.035,.04);os(t,[le(xr,0,.035,0,.042,.046,.065),le(xr,0,.035,-.07,.034,.036,.055),le(xh,0,.012,-.04,.027,.022,.07),...[-1,1].flatMap(a=>[le(xr,a*.034,0,.01,.014,.022,.03),le(xr,a*.026,-.008,-.09,.009,.024,.011)])]);let e=as(t,0,.066,-.115);e.name="head",os(e,[le(xr,0,0,-.005,.028,.027,.036),le(xh,0,-.012,-.026,.015,.012,.015),le(co,0,-.004,-.041,.005,.004,.004),le(xh,-.022,.008,-.016,.009,.011,.011),le(xh,.022,.008,-.016,.009,.011,.011),le(co,-.026,.008,-.018,.007,.008,.008),le(co,.026,.008,-.018,.007,.008,.008),le(xr,-.017,.032,.008,.007,.015,.006),le(xr,.017,.032,.008,.007,.015,.006)]);let i=as(t,0,.04,.06);os(i,Array.from({length:18},(a,l)=>{let c=l/17;return le(c>.8?12085306:c>.5?10902062:xr,0,.03+.17*c,.03+.055*Math.sin(c*3.6),.02+.018*Math.sin(c*2.9),.03,.022+.014*Math.sin(c*2.9))})),n.scale.setScalar(1.45);let r=0,s=0,o=0;return n.pose=(a,l,c)=>{let h=1-Math.exp(-l*9),u=a.up>0;r+=l*(a.pace>.2?19:0);let f=a.pace>.2&&!u?Math.abs(Math.sin(r/2)):0;o+=((u?a.mood==="coming down"?-Math.PI/2:Math.PI/2:0)-o)*h,s+=((!u&&["watchful","washing","wondering"].includes(a.mood)?1.05:0)-s)*h,n.rotation.x=0,t.position.y=.035+f*.05,t.rotation.x=o+s+(f?.35*Math.cos(r/2):0),e.rotation.x=-s*.9+(a.mood==="feeding"&&!a.pace?-.4+.06*Math.sin(c*15):0)+(a.mood==="scolding"?.35:0)+(a.mood==="eating"?.25+.09*Math.sin(c*18):0),e.rotation.y=a.mood==="scolding"?.9*Math.sin(c*.9):0;let d=a.mood==="scolding"?Math.max(0,Math.sin(c*9))**3*(Math.sin(c*1.3)>-.5?1:0):0;i.rotation.x=(u?1.15:a.pace>.2?1.1:.05)-.75*d+.04*Math.sin(c*2)},n}function Yb({x:n,z:t}){let e=new Rt,i=new St(new ki(.15,18),new Le({color:854278}));i.rotation.x=-Math.PI/2+.35,i.scale.y=.75,i.position.set(0,.1,0);let r=new ie({color:5980976,roughness:1});for(let[s,o,a,l,c]of[[0,-.17,.27,.13,.13],[-.18,-.03,.1,.085,.17],[.18,-.03,.1,.085,.17],[.05,.27,.25,.035,.16]]){let h=new St(new ke(1,10,8),r);h.position.set(s,.02,o),h.scale.set(a,l,c),e.add(h)}return e.add(i),e.position.set(n,Q(n,t),t),e.traverse(s=>s.layers.set(1)),e}var Zb=new ue(.026,.028,.042,12),$b=new ie({color:16774894,roughness:1});function jm(){let n=new St(Zb,$b);return n.layers.set(1),n}function Qm(n,t,e,i){let r=new Map,s=new Map,o=Bn(),a=[],l=null,c=[],h=0,u=null,f=()=>1;for(let d of zf)n.add(Yb(d));return{start(d){d||(l=Xm({hour:i()}))},update(d,m,x=performance.now()){d&&o.feed(d,x),m&&(a=m)},get solo(){return l},others:()=>l?.others??[],toss:()=>Zm(l,t),listen(d,m){u??=mc(d),f=m},get stamp(){return h},draw(d,m){l&&(l.walls=e(),$m(l,[{id:"you",x:t.x,z:t.z,under:t.under,seated:Number.isFinite(t.sit)}],[],d,i()),o.feed(Jm(l),performance.now()-l.left*1e3),a=Km(l));let x=new Set;c=o.list();let g=!1;for(let _ of c){x.add(_.id);let y=r.get(_.id);y||(y=_.kind==="rabbit"?Xb():qb(),y.position.set(_.x,_.y,_.z),y.rotation.y=_.yaw,r.set(_.id,y),n.add(y)),y.position.set(_.x,_.up>0?_.y:Q(_.x,_.z),_.z);let v=Math.atan2(Math.sin(_.yaw-y.rotation.y),Math.cos(_.yaw-y.rotation.y));y.rotation.y+=zt(v,-1.5,1.5)*(1-Math.exp(-d*10));let S=Math.hypot(y.position.x-t.x,y.position.z-t.z);y.visible=S<75,g||=S<40,y.visible&&y.pose(_,d,m),y.held||(y.held=jm(),y.held.scale.setScalar(.7),y.held.rotation.z=Math.PI/2,y.held.position.set(0,_.kind==="rabbit"?-.035:-.03,_.kind==="rabbit"?-.075:-.05),y.children[0].children.find(M=>M.name==="head").add(y.held)),y.held.visible=!!_.treat}let p=new Set(a.map(_=>_.id));for(let _ of a){let y=s.get(_.id);y||(s.set(_.id,y=jm()),y.rotation.y=_.x*7,y.rotation.z=_.z%2>1?Math.PI/2:0,y.fall=1,n.add(y)),y.fall=Math.max(0,y.fall-d*2.4);let v=1-y.fall;y.position.set(_.x,Q(_.x,_.z)+.03+(v<.6?1.1*(1-(v/.6)**2):.12*Math.sin((v-.6)/.4*Math.PI)),_.z)}for(let[_,y]of s)p.has(_)||(n.remove(y),s.delete(_));for(let[_,y]of r)x.has(_)||(n.remove(y),y.traverse(v=>v.geometry?.dispose()),r.delete(_));if(u){let[_]=c.filter(v=>v.mood==="scolding").sort((v,S)=>Math.hypot(v.x-t.x,v.z-t.z)-Math.hypot(S.x-t.x,S.z-t.z)),y=_&&Math.hypot(_.x-t.x,_.z-t.z)<45;bs(u,t,y?_:null,.5*f())}h=g?Math.floor(m*8):0}}}function Nf(n,t){let e=Math.ceil(Math.hypot(t.x-n.x,t.z-n.z)/3);for(let i=1;i<e;i++){let r=i/e;if(Q(de(n.x,t.x,r),de(n.z,t.z,r))>de(n.y,t.y,r))return!1}return!0}var An={x:6,z:-36},Jb=[[5.4,9.2],[16.4,19.2]],Of=n=>Jb.some(([t,e])=>n>=t&&n<e),Ff=.25,Kb=26,jb=22,ig=n=>(n.seed=Math.imul(n.seed,1664525)+1013904223>>>0)/4294967296,yr=(n,t,e)=>t+(e-t)*ig(n),rg=(n,t)=>Q(n,t)<-.5;function sg({hour:n=12,seed:t=88}={}){let e={seed:t,left:0,mode:"away",t:0,wait:0};return e.ducks=[0,1,2,3,4].map(i=>({id:"duck-"+i,n:i,kind:i===0||i===3?"drake":"hen",x:0,z:0,y:0,yaw:0,pace:0,mood:"paddling",wait:0,goal:null})),Qb(e,n)}function Qb(n,t){n.wait=0,n.t=0,n.mode=Of(t)?"here":"away";for(let e of n.ducks)Object.assign(e,yh(n),{y:0,yaw:yr(n,0,6),pace:0,mood:"paddling",wait:yr(n,0,6),goal:null});return n}function yh(n,t=An,e=13){for(let i=0;i<10;i++){let r=yr(n,0,Math.PI*2),s=yr(n,2,e),o=t.x+Math.sin(r)*s,a=t.z+Math.cos(r)*s;if(rg(o,a)&&Math.hypot(o-An.x,a-An.z)<24)return{x:o,z:a}}return{x:An.x,z:An.z}}var kf=(n,t,e,i)=>(1-i)*(1-i)*n+2*i*(1-i)*t+i*i*e;function tg(n,t){let e=(n.n%2?-1:1)*Math.ceil(n.n/2)*1.9*(1-t);return{x:kf(An.x+190,An.x-70,n.land.x,t)+e,y:Math.max(0,kf(52,24,0,t)),z:kf(An.z-270,An.z-170,n.land.z,t)+e*.6}}var og=n=>{let t=Q(n.x,n.z);return t>0?{...n,y:Math.max(n.y,t+Math.min(9,1+t*.6))}:n};function eg(n,t,e){t=og(t);let i=t.x-n.x,r=t.z-n.z;Math.hypot(i,r)>.01&&(n.yaw=Math.atan2(-i,-r)),n.pace=Math.hypot(i,r)/e,Object.assign(n,t)}function ng(n,t){n.mode="going",n.t=0,n.heading=yr(n,-.7,.7),n.rush=!!t;let e=n.ducks.map(i=>i.n);if(t){let i=s=>Math.hypot(s.x-t.x,s.z-t.z),r=[...n.ducks].sort((s,o)=>i(s)-i(o));n.heading=zt(Math.atan2(r[0].x-t.x,t.z-r[0].z),-1.3,1.3),e=n.ducks.map(s=>r.indexOf(s)*.4)}n.ducks.forEach((i,r)=>i.turn=e[r]*.3),n.wait=t?yr(n,240,420):0;for(let i of n.ducks)Object.assign(i,{mood:"flying",goal:null,from:{x:i.x,z:i.z}})}function tS(n,t,e,i){if(n.t+=e,n.mode==="away"){if(n.wait-=e,Of(i)&&n.wait<=0){n.mode="coming",n.t=0;for(let r of n.ducks)r.land=yh(n,An,8),Object.assign(r,og(tg(r,0)),{mood:"flying"})}return}if(n.mode==="coming"){let r=0;for(let s of n.ducks){let o=zt((n.t-s.n*.45)/Kb);o>=1?(r++,s.mood==="flying"&&Object.assign(s,{mood:"landing",wait:1.6,y:0,x:s.land.x,z:s.land.z,pace:0})):eg(s,tg(s,o),e)}r===n.ducks.length&&(n.mode="here");return}if(n.mode==="going"){let r=0;for(let s of n.ducks){let o=Math.max(0,n.t-s.turn),a=(n.rush?6:3)*o+.42*o*o,l=n.heading+(s.n-2)*.03;o>=jb?r++:o>0&&eg(s,{x:s.from.x+Math.sin(l)*a,z:s.from.z-Math.cos(l)*a,y:Math.max(0,(o-1)*1.1+.09*Math.max(0,o-1)**2)},e)}r===n.ducks.length&&(n.mode="away");return}if(!Of(i))return ng(n,!1);for(let r of n.ducks){r.pace=0,r.y=0;let s=null;for(let a of t){let l=Math.hypot(a.x-r.x,a.z-r.z),c=l-(5+1.1*Math.min(9,a.pace))*(a.dog?1:a.ease);(!s||c<s.margin)&&(s={...a,far:l,margin:c})}if(s&&s.margin<0){if(s.pace>5||s.far<3+1.2*s.pace)return ng(n,s);let a=r.x-s.x,l=r.z-s.z,c=Math.hypot(a,l)||1,h=r.x+a/c*4,u=r.z+l/c*4;r.goal=rg(h,u)?{x:h,z:u}:yh(n),r.mood="edging away"}if(r.goal){let a=r.goal.x-r.x,l=r.goal.z-r.z,c=Math.hypot(a,l);if(c<.3)r.goal=null;else{let h=Math.min(c,(r.mood==="edging away"?1.3:.55)*e);r.x+=a/c*h,r.z+=l/c*h,r.yaw=Math.atan2(-a,-l),r.pace=h/e;continue}}if((r.wait-=e)>0)continue;let o=ig(n);r.mood=o<.45?"paddling":o<.75?"dabbling":o<.88?"preening":"resting",r.wait=r.mood==="dabbling"?yr(n,3,7):yr(n,5,14),r.mood==="paddling"&&(r.goal=yh(n,n.ducks[0]===r?An:{x:de(n.ducks[0].x,An.x,.3),z:de(n.ducks[0].z,An.z,.3)},9))}}function ag(n,t,e,i){for(n.left=Math.min(10,n.left+Math.max(0,e));n.left>=Ff;)tS(n,t,Ff,i),n.left-=Ff}var cg=n=>n.mode==="away"?[]:n.ducks.map(({id:t,kind:e,x:i,y:r,z:s,yaw:o,pace:a,mood:l})=>({id:t,kind:e,x:i,y:r,z:s,yaw:o,pace:a,mood:l}));var eS=new aa(.85,1,40).rotateX(-Math.PI/2);function _h(n){let t=[];return{add(e,i,r,s){let o=new St(eS,new Le({color:15267572,transparent:!0,opacity:.5,depthWrite:!1}));o.position.set(e,.03,i),o.renderOrder=2,o.layers.set(1),n.add(o),t.push({m:o,age:0,size:r,life:s})},draw(e){for(let i=t.length-1;i>=0;i--){let r=t[i],s=(r.age+=e)/r.life;s>=1?(n.remove(r.m),r.m.material.dispose(),t.splice(i,1)):(r.m.scale.setScalar(.15+r.size*s),r.m.material.opacity=.42*(1-s))}}}}var nS=new ie({vertexColors:!0,roughness:.8});function iS(n,t){let e=new bt(t),i=new Float32Array(n.attributes.position.count*3);for(let r=0;r<i.length;r+=3)e.toArray(i,r);return n.setAttribute("color",new me(i,3)),n}var gn=(n,t,e,i,r,s,o)=>iS(new ke(1,14,10),n).scale(r,s,o).translate(t,e,i),Bf=(n,t)=>{let e=new St(On(t),nS);return n.add(e),e},Vf=(n,t,e,i)=>{let r=new Rt;return r.position.set(t,e,i),n.add(r),r};function rS(n){let t=new Rt,e=Vf(t,0,.03,0),i=n==="drake",r=i?12170925:9071173,s=i?5910306:8215867,o=i?2054716:7295797;Bf(e,[gn(r,0,.045,.02,.105,.085,.2),gn(s,0,.055,-.13,.088,.08,.085),gn(i?7168597:6243881,0,.1,.04,.085,.045,.17),gn(i?1645084:7032624,0,.075,.2,.05,.045,.06),gn(i?15789282:11045474,0,.09,.255,.032,.018,.05)]);let a=Vf(e,0,.1,-.17);Bf(a,[gn(o,0,.07,-.005,.034,.085,.036),...i?[gn(16052712,0,.012,0,.041,.012,.043)]:[],gn(o,0,.155,-.02,.043,.042,.055),gn(i?14202428:12154415,0,.142,-.095,.021,.01,.042),gn(986380,-.036,.166,-.04,.008,.009,.009),gn(986380,.036,.166,-.04,.008,.009,.009)]);let l=[-1,1].map(d=>{let m=Vf(e,d*.07,.1,-.03);return Bf(m,[gn(r,d*.15,0,.02,.16,.012,.085),gn(i?7827551:6572588,d*.34,0,.045,.13,.009,.058),gn(3100584,d*.17,.004,.085,.07,.01,.02)]),m});t.scale.setScalar(1.2);let c=0,h=0,u=0,f=0;return t.pose=(d,m,x)=>{let g=Number(d.id.slice(-1)),p=1-Math.exp(-m*6),_=d.mood==="flying",y=_&&d.y<9&&d.falling;c+=m*(y?9:34),h+=((_||d.mood==="landing"?1:0)-h)*p,l.forEach((v,S)=>{let M=S?1:-1;v.visible=h>.03,v.scale.x=Math.max(.05,h),v.rotation.z=M*(y||d.mood==="landing"?.45+.12*Math.sin(c):.15+.75*Math.sin(c+g))*h}),u+=((d.mood==="dabbling"?1:0)-u)*p*.6,f+=((d.mood==="preening"?1:0)-f)*p,e.rotation.x=-1.35*u+(d.mood==="landing"?.45:y?.3:0)+.05*u*Math.sin(x*4+g),e.position.y=.03+(_?0:.012*Math.sin(x*1.7+g*1.3))-.02*u,a.rotation.x=_?-.95*h:d.pace>.2?-.1+.07*Math.sin(x*6+g):d.mood==="resting"?.55:0,a.rotation.y=2.2*f+.15*f*Math.sin(x*9)},t}function lg(n,t,e){let i=new Map,r=Bn(40),s=_h(n),o=null,a=[],l=0,c=null,h=null,u=()=>1,f=!1,d=s.add;return{start(m){m||(o=sg({hour:e()}))},update(m,x=performance.now()){m&&r.feed(m,x)},listen(m,x){c??=mc(m,"sounds/ducks.ogg",11),h=m,u=x},get stamp(){return l},draw(m,x,g){o&&(ag(o,g(),m,e()),r.feed(cg(o),performance.now()-o.left*1e3));let p=new Set;a=r.list();let _=1/0,y={x:0,y:0,z:0};for(let M of a){p.add(M.id);let E=i.get(M.id);E||(E=rS(M.kind),E.position.set(M.x,M.y,M.z),E.rotation.y=M.yaw,i.set(M.id,E),n.add(E));let C=E.position.y;E.position.set(M.x,M.y,M.z);let b=Math.atan2(Math.sin(M.yaw-E.rotation.y),Math.cos(M.yaw-E.rotation.y));if(E.rotation.y+=zt(b,-1.2,1.2)*(1-Math.exp(-m*5)),E.pose({...M,falling:E.position.y<C-.002},m,x),M.mood==="landing"&&E.last!=="landing")for(let w of[1.1,2,3])d(M.x,M.z,w,1.4+w*.5);else M.mood!=="flying"&&M.pace>.3&&x-(E.wake||0)>.9&&(E.wake=x,d(E.position.x,E.position.z,.7,1.8));E.last=M.mood,_=Math.min(_,Math.hypot(E.position.x-t.x,E.position.z-t.z));for(let w of["x","y","z"])y[w]+=E.position[w]/a.length}for(let[M,E]of i)p.has(M)||(n.remove(E),E.traverse(C=>C.geometry?.dispose()),i.delete(M));s.draw(m);let v=a.filter(M=>M.mood==="flying").length>2&&y.y<3&&a.some(M=>M.mood!=="landing"&&M.y<1.5&&M.pace>2);v&&!f&&i.size&&h?.state==="running"&&a.every(M=>M.mood==="flying")&&dp(h,"sounds/ducks-away.ogg",t,y,.9*u(),14),f=a.length?v||f&&a.every(M=>M.mood==="flying"):!1;let S=a.length&&a.every(M=>M.mood!=="flying");c&&bs(c,t,S&&_<160?y:null,.55*u()),l=_<200?Math.floor(x*8):0}}}var je={bluegill:{x:-8,z:-29,reach:9},weeds:{x:-19,z:-32,reach:5},carp:{x:15,z:-33,reach:13},log:{x:-3,z:-46,yaw:.5,length:7},minnows:[{x:5,z:-25,reach:9},{x:-15,z:-26,reach:8}]},ug={minnows:{cruise:.45,dash:4.2,shy:1.6,lift:.9},bluegill:{cruise:.4,dash:4.6,shy:1.4,lift:1.5},bass:{cruise:.35,dash:5.5,shy:1.9,lift:.8},carp:{cruise:.3,dash:4.2,shy:2.3,lift:.22},catfish:{cruise:.28,dash:4,shy:1.6,lift:.2}},_r=.25,Wf=-.3,Xf=n=>(n.seed=Math.imul(n.seed,1664525)+1013904223>>>0)/4294967296,Ge=(n,t,e)=>t+(e-t)*Xf(n),sS=n=>n>=5&&n<8.5||n>=16.5&&n<20.5,fg=n=>n>=21||n<5,vh=(n,t)=>Q(n,t)<-1.5;function dg({hour:n=12,seed:t=61}={}){let e={seed:t,left:0,hour:n,seen:new Map,rises:[],rose:0,clock:0},i=(r,s)=>({id:r+"-"+s,kind:r,n:s,x:0,y:0,z:0,vx:0,vy:0,vz:0,yaw:0,pace:0,mood:"drifting",goal:null,wait:0,scare:0});return e.fish=[...[0,1].map(r=>i("minnows",r)),...Array.from({length:12},(r,s)=>i("bluegill",s)),...[0,1].map(r=>i("bass",r)),...[0,1,2].map(r=>i("carp",r)),...[0,1].map(r=>i("catfish",r))],oS(e,n)}var Hf=n=>n.kind==="minnows"?je.minnows[n.n]:n.kind==="bass"?je.weeds:n.kind==="catfish"?je.log:je[n.kind],lo=(n,t)=>Q(n,t),ho=(n,t,e,i=ug[n.kind].lift)=>Math.min(Wf,lo(t,e)+i);function Mr(n,t,e){for(let i=0;i<12;i++){let r=Ge(n,0,Math.PI*2),s=e*Math.sqrt(Xf(n)),o=t.x+Math.sin(r)*s,a=t.z+Math.cos(r)*s;if(vh(o,a))return{x:o,z:a}}return{x:t.x,z:t.z}}var pg=n=>{let t=n.n?1:-1,{x:e,z:i,yaw:r}=je.log;return{x:e+Math.sin(r)*t*1.9+.75*Math.cos(r),z:i+Math.cos(r)*t*1.9-.75*Math.sin(r)}};function oS(n,t){n.hour=t,n.school={...Mr(n,je.bluegill,3),goal:null,wait:Ge(n,4,12),mood:"feeding"},n.rises=[];for(let e of n.fish){let i=Hf(e),r=e.kind==="bluegill"?Mr(n,n.school,1.4):e.kind==="catfish"&&!fg(t)?pg(e):Mr(n,i,e.kind==="minnows"?3:i.reach||4);Object.assign(e,r,{y:ho(e,r.x,r.z),vx:0,vy:0,vz:0,yaw:Ge(n,0,6),pace:0,goal:null,wait:Ge(n,2,14),scare:0,burst:0,kiss:0,hunt:Ge(n,20,80),turn:Ge(n,0,6),out:Ge(n,.5,1.5),mood:"drifting"})}return n}function Cn(n,t,e,i,r=1.6){let s=t.x-n.x,o=t.y-n.y,a=t.z-n.z,l=Math.hypot(s,o,a),c=l<.05?0:Math.min(e,l/.7)/l,h=1-Math.exp(-i*r);n.vx+=(s*c-n.vx)*h,n.vy+=(o*c-n.vy)*h,n.vz+=(a*c-n.vz)*h;let u=n.x+n.vx*i,f=n.z+n.vz*i;vh(u,f)||(n.vx*=-.3,n.vz*=-.3,u=n.x,f=n.z,n.goal=null);let d={x:n.x,y:n.y,z:n.z};return n.x=u,n.z=f,n.y=zt(n.y+n.vy*i,lo(u,f)+.12,n.kiss?-.06:Wf),n.pace=Math.hypot(n.x-d.x,n.y-d.y,n.z-d.z)/i,Math.hypot(n.vx,n.vz)>.06&&(n.yaw=Math.atan2(-n.vx,-n.vz)),l}function Gf(n,t,e){let i=t.x-e.x,r=t.z-e.z,s=(e.vx||0)*r-(e.vz||0)*i>0?-1:1,o=Math.atan2(i||.1,r)+s*1.25*zt(((e.pace||0)-1)/2)+Ge(n,-.35,.35),a=Ge(n,5,8);for(let l of[0,.7,-.7,1.4,-1.4,2.2,-2.2]){let c=t.x+Math.sin(o+l)*a,h=t.z+Math.cos(o+l)*a;if(vh(c,h)){t.goal={x:c,z:h,y:de(t.y,ho(t,c,h),.7)};break}}t.kiss=0,t.mood="darting",t.burst=t.kind==="minnows"?4:0,t.scare=Ge(n,7,16)}var hg=4;function aS(n,t,e,i){n.clock+=e,n.rises=n.rises.filter(c=>n.clock-c.at<20);let r=sS(i),s=fg(i),o=n.fish.filter(c=>c.kind==="minnows"),a=t.find(c=>!c.dog&&c.rest>hg&&Math.hypot(c.x-n.school.x,c.z-n.school.z)<14),l=n.school;if(l.wait-=e,a&&!s){let c=l.x-a.x,h=l.z-a.z,u=Math.hypot(c,h)||1;l.goal={x:a.x+c/u*2.3,z:a.z+h/u*2.3},l.y=a.y,l.mood="curious"}else l.mood==="curious"&&Object.assign(l,{goal:null,wait:2,mood:"feeding"}),l.y=null,!l.goal&&l.wait<=0&&!s&&Object.assign(l,{goal:Mr(n,je.bluegill,je.bluegill.reach),mood:"drifting"});if(l.goal){let c=l.goal.x-l.x,h=l.goal.z-l.z,u=Math.hypot(c,h);if(u<.3)l.mood!=="curious"&&Object.assign(l,{goal:null,wait:Ge(n,8,26),mood:"feeding"});else{let f=Math.min(u,(l.mood==="curious"?.85:.32)*e),d=l.x+c/u*f,m=l.z+h/u*f;vh(d,m)?Object.assign(l,{x:d,z:m}):l.goal=null}}for(let c of n.fish){let h=ug[c.kind];c.burst=Math.max(0,(c.burst||0)-e);let u=null;for(let f of t){let d=Math.hypot(f.x-c.x,f.y-c.y,f.z-c.z),m=(f.rest>hg?.5:1)*h.shy*(s?.8:1)+.95*Math.min(8,f.pace)+.13*Math.min(8,f.pace)**2+(c.kind==="minnows"?.8:0);d<m&&(!u||d-m<u.margin)&&(u={...f,margin:d-m})}if(u&&c.mood!=="darting"&&(Gf(n,c,u),c.kind==="bluegill"))for(let f of n.fish)f.kind==="bluegill"&&f.mood!=="darting"&&Math.hypot(f.x-c.x,f.z-c.z)<1.6&&Gf(n,f,u);if(c.mood==="darting"){(!c.goal||Cn(c,c.goal,h.dash,e,7)<.8)&&Object.assign(c,{mood:"hiding",goal:null});continue}if(c.mood==="hiding"){Cn(c,{x:c.x,z:c.z,y:ho(c,c.x,c.z)},h.cruise,e),(c.scare-=e)<=0&&Object.assign(c,{mood:"drifting",wait:0,goal:null});continue}if(c.wait-=e,c.kind==="bluegill"){if(c.turn+=e*(.1+.04*(c.n%4))*(c.n%2?1:-1),c.kiss>0){(Cn(c,{x:c.x,z:c.z,y:0},.9,e,3)<.12||(c.kiss-=e)<=0)&&(c.y>-.2&&n.rises.push({id:++n.rose,x:c.x,z:c.z,at:n.clock}),Object.assign(c,{kiss:0,wait:Ge(n,10,30)})),c.mood="rising";continue}if(r&&c.wait<=0&&Xf(n)<.005){c.kiss=9;continue}let f=c.out*(s?.7:1),d=l.x+Math.sin(c.turn)*f,m=l.z+Math.cos(c.turn)*f,x=l.y===null?ho(c,d,m,s?.5:h.lift+.35*Math.sin(c.n*2.4)):zt(l.y+.4*Math.sin(c.n*2.4),lo(d,m)+.3,Wf),g=Cn(c,{x:d,z:m,y:x},l.mood==="curious"?1.3:h.cruise,e);c.mood=s?"resting":l.mood,l.mood==="curious"&&a&&g<.6&&(c.yaw=Math.atan2(c.x-a.x,c.z-a.z))}else if(c.kind==="minnows"){if(!c.goal&&c.wait<=0){let f=Mr(n,Hf(c),Hf(c).reach);c.goal={...f,y:ho(c,f.x,f.z,Ge(n,.6,1.9))}}c.goal&&Cn(c,c.goal,h.cruise,e)<.5&&Object.assign(c,{goal:null,wait:Ge(n,2,9)}),c.goal||Cn(c,{x:c.x,y:c.y,z:c.z},h.cruise,e),c.mood="drifting"}else if(c.kind==="bass"){c.hunt-=e*(r?1:s?0:.35);let f=o.map(d=>({m:d,far:Math.hypot(d.x-c.x,d.z-c.z)})).sort((d,m)=>d.far-m.far)[0];if(c.mood==="stalking"){let d=Cn(c,f.m,.6,e);d<2.6?c.mood="lunging":d>34&&Object.assign(c,{mood:"cruising",goal:null,hunt:Ge(n,60,120)})}else if(c.mood==="lunging")Cn(c,f.m,h.dash,e,8)<1.1&&(Gf(n,f.m,c),Object.assign(c,{mood:"cruising",goal:null,wait:0,hunt:Ge(n,90,200)}));else if(c.hunt<=0&&f.far<30)c.mood="stalking";else{if(!c.goal&&c.wait<=0){let d=Mr(n,je.weeds,je.weeds.reach);c.goal={...d,y:ho(c,d.x,d.z)}}c.goal&&Cn(c,c.goal,h.cruise,e)<.4&&Object.assign(c,{goal:null,wait:Ge(n,20,60)}),c.mood=c.goal?"cruising":"hanging",c.goal||Cn(c,{x:c.x,y:c.y,z:c.z},h.cruise,e)}}else if(c.kind==="catfish"&&!s){let d=pg(c),m=Cn(c,{...d,y:lo(d.x,d.z)+.2},h.cruise*1.4,e);c.mood=m<.5?"resting":"going home",m<.5&&(c.yaw=je.log.yaw+(c.n?.25:Math.PI-.25)),c.goal=null}else{if(!c.goal&&c.wait<=0){let d=c.kind==="carp"?Mr(n,je.carp,je.carp.reach):Mr(n,{x:0,z:-37},13);c.goal=d}c.goal?Cn(c,{...c.goal,y:lo(c.x,c.z)+h.lift+(c.kind==="carp"?.15:0)},h.cruise,e)<.5&&Object.assign(c,{goal:null,wait:c.kind==="carp"?Ge(n,8,22):Ge(n,2,7)}):Cn(c,{x:c.x,z:c.z,y:lo(c.x,c.z)+h.lift},h.cruise,e),c.mood=c.goal?c.kind==="carp"?"cruising":"prowling":c.kind==="carp"?"rooting":"prowling"}}}function mg(n,t,e,i=n.hour){for(n.hour=i,n.left=Math.min(10,n.left+Math.max(0,e));n.left>=_r;){let r=[],s=new Set;for(let o of t){if(Q(o.x,o.z)>-.3||o.y>.3)continue;s.add(o.id);let a=o.dog?-.1:Math.min(-.2,o.y+1),l=n.seen.get(o.id);l||n.seen.set(o.id,l={x:o.x,y:a,z:o.z,pace:0,rest:0});let c=Math.hypot(o.x-l.x,a-l.y,o.z-l.z);l.pace=c>40?0:l.pace+(c/_r-l.pace)*(1-Math.exp(-_r/.25)),l.rest=l.pace<.35?l.rest+_r:0,Object.assign(l,{vx:(o.x-l.x)/_r,vz:(o.z-l.z)/_r,x:o.x,y:a,z:o.z}),r.push({id:o.id,dog:o.dog,...l})}for(let o of n.seen.keys())s.has(o)||n.seen.delete(o);aS(n,r,_r,i),n.left-=_r}}var vr=n=>Math.round(n*100)/100,gg=n=>({fish:n.fish.map(({id:t,kind:e,x:i,y:r,z:s,yaw:o,pace:a,mood:l,burst:c})=>({id:t,kind:e,x:vr(i),y:vr(r),z:vr(s),yaw:vr(o),pace:vr(a),mood:l,...c>0&&{burst:vr(c)}})),rises:n.rises.map(({id:t,x:e,z:i})=>({id:t,x:vr(e),z:vr(i)}))});var Vi=512,Ea=new Uint8Array(Vi*Vi*4);for(let n=0;n<Vi;n++)for(let t=0;t<Vi;t++){let e=(n*Vi+t)*4,i=0;for(let r=4;r<512;r*=2){let s=t*r/Vi,o=n*r/Vi,a=s|0,l=o|0,c=(a+1)%r,h=(l+1)%r,u=s-a,f=o-l;i+=((fe(a,l)*(1-u)+fe(c,l)*u)*(1-f)+(fe(a,h)*(1-u)+fe(c,h)*u)*f)*Math.pow(4/r,.72)}Ea[e]=Math.min(255,i*123),Ea[e+1]=fe(t,n)*255,Ea[e+2]=fe(t+122,n+56)*255,Ea[e+3]=255}var cs=new xi(Ea,Vi,Vi);cs.wrapS=cs.wrapT=Hs;cs.magFilter=$e;cs.minFilter=ma;cs.generateMipmaps=!0;cs.needsUpdate=!0;var Yt={grain:{value:cs},time:{value:0},sun:{value:new N(.55,.287,-.79).normalize()},mirror:{value:null},size:{value:new kt},cloudDrift:{value:0},night:{value:0},moon:{value:new N(0,1,0)},moonAge:{value:0},moonlight:{value:1},dusk:{value:0},under:{value:0},fires:{value:[0,1,2,3,4].map(()=>new oe(0,-999,0,0))},reaches:{value:[1,1,1,1,1]},beams:{value:[0,1].map(()=>new oe(0,-999,0,0))},beamsTo:{value:[0,1].map(()=>new N(0,0,-1))}},ls=`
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
`,xg=`
varying vec3 wp;
void main(){
 wp=position;
 gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
}`;function Aa(n,t=xg){return new Fe({uniforms:Yt,vertexShader:t,fragmentShader:ls+`varying vec3 wp;
`+n,side:Ie})}var qf=Aa(`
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
}`,"varying vec3 wp;void main(){wp=cameraPosition+position;gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);gl_Position.z=gl_Position.w;}");qf.depthWrite=!1;var yg=Aa(`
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
}`,"attribute float cover;varying vec3 wp,norm;varying float forest;void main(){wp=position;norm=normal;forest=cover;gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);}"),_g=Aa(`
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
}`,xg.replace("wp=position","wp=position+vec3(cameraPosition.x,0.,cameraPosition.z)")),Yf=Aa(`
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
 vec4 w=m*vec4(p,1.);wp=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`),vg=Aa(`
varying vec3 tint;varying float up;
void main(){gl_FragColor=vec4(mist(tint*(.75+.75*up),wp),1.);}`,`uniform float time;attribute vec3 tone;varying vec3 wp,tint;varying float up;void main(){
 vec4 w=modelMatrix*instanceMatrix*vec4(position,1.);
 up=position.y;tint=tone;
 float reach=up*up*length(instanceMatrix[1].xyz)*.16;
 w.x+=reach*(sin(time*.7+w.x*.5+w.z*.3+up*1.4)+.6);
 w.z+=reach*cos(time*.55+w.z*.6+up);
 wp=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`);var Qt=n=>[(n>>16)/255,(n>>8&255)/255,(n&255)/255],sn=(n,t,e)=>n.map((i,r)=>de(i,t[r],zt(e)));function hs(){let n=[],t=[],e=[],i=(r,s)=>(n.push(...r),t.push(...s),n.length/3-1);return{point:i,index:e,loft(r,s,o=30,a=18){let l=f=>{let d=1;for(;d<r.length-1&&r[d][0]<f;)d++;let m=r[Math.max(0,d-2)],x=r[d-1],g=r[d],p=r[Math.min(r.length-1,d+1)],_=(f-x[0])/(g[0]-x[0]);return[1,2,3].map(y=>Math.max(.002,.5*(2*x[y]+(g[y]-m[y])*_+(2*m[y]-5*x[y]+4*g[y]-p[y])*_*_+(3*x[y]-m[y]-3*g[y]+p[y])*_*_*_)))},c=r[0][0],h=r.at(-1)[0],u=n.length/3;for(let f=0;f<=o;f++){let d=de(c,h,f/o),[m,x,g]=l(d);for(let p=0;p<a;p++){let _=p/a*Math.PI*2,y=Math.sin(_);i([Math.cos(_)*m,y*(y>0?x:g),d],s(y,d))}}for(let f=0;f<o;f++)for(let d=0;d<a;d++){let m=u+f*a+d,x=u+f*a+(d+1)%a;e.push(m,m+a,x,x,m+a,x+a)}for(let[f,d]of[[0,1],[o,0]]){let m=f?h:c,x=i([0,0,m],s(0,m)),g=u+f*a;for(let p=0;p<a;p++)e.push(x,g+(d?p:(p+1)%a),g+(d?(p+1)%a:p))}return this},fin(r,s,o=s){let a=r.map((l,c)=>i(l,c?o:s));for(let l=1;l<a.length-1;l++)e.push(a[0],a[l],a[l+1]);return this},eye(r,s,o,a,l){for(let c of[-1,1])for(let[h,u,f]of[[a,0,l],[a*.6,a*.12,[.03,.03,.04]]]){let d=Array.from({length:10},(m,x)=>i([c*(r+u),s+h*Math.sin(x/10*Math.PI*2),o+h*Math.cos(x/10*Math.PI*2)],f));for(let m=1;m<9;m++)e.push(d[0],d[m],d[m+1])}return this},done(){let r=new ce;return r.setAttribute("position",new Vt(n,3)),r.setAttribute("tone",new Vt(t,3)),r.setIndex(e),r.computeVertexNormals(),r}}}var ei=(n,t,e,i)=>{for(let r of[-1,1])n.fin(t.map(([s,o,a])=>[r*s,o,a]),e,i)},Mg={bluegill(){let n=Qt(4148528),t=Qt(8227410),e=Qt(14719548),i=Qt(12171658),r=Qt(5003834),s=Qt(1054780),o=Qt(5211816),a=Qt(6056517),l=Qt(3753262),c=hs().loft([[-.49,.022,.028,.03],[-.44,.042,.06,.055],[-.32,.07,.14,.12],[-.15,.082,.205,.185],[0,.074,.195,.185],[.15,.048,.125,.12],[.27,.024,.06,.056],[.35,.013,.05,.046]],(h,u)=>{let f=h>0?sn(t,n,h*1.5):sn(t,u<-.05?e:i,-h*2.2);return u>-.18&&h>-.55&&(f=sn(f,r,.75*zt(Math.sin(u*58)*2-.6))),u<-.26&&h<.05&&(f=sn(f,o,.55*zt(1-Math.abs(h+.35)*3))),f},44,22);return ei(c,Array.from({length:12},(h,u)=>[.089,.035+.036*Math.sin(u/12*Math.PI*2),-.2+.028*Math.cos(u/12*Math.PI*2)]),s),c.fin([[0,.17,-.16],[0,.27,-.1],[0,.285,.02],[0,.3,.12],[0,.22,.21],[0,.1,.19]],a,l),c.fin([[0,-.15,.05],[0,-.27,.1],[0,-.2,.21],[0,-.09,.2]],a,l),c.fin([[0,0,.32],[0,.12,.47],[0,.07,.5],[0,0,.46],[0,-.07,.5],[0,-.12,.47]],a,l),ei(c,[[.075,-.05,-.2],[.13,0,-.08],[.15,-.07,-.03],[.1,-.11,-.1]],a,t),ei(c,[[.03,-.17,-.12],[.06,-.27,-.04],[.02,-.18,0]],e,a),c.eye(.052,.035,-.385,.03,Qt(13212234)).done()},bass(){let n=Qt(3360043),t=Qt(8360281),e=Qt(15132367),i=Qt(1845016),r=Qt(5596735),s=Qt(3556652),o=hs().loft([[-.5,.022,.016,.034],[-.43,.052,.05,.068],[-.3,.074,.093,.098],[-.12,.08,.122,.125],[.05,.07,.108,.115],[.2,.045,.07,.07],[.31,.022,.043,.04],[.38,.013,.045,.042]],(a,l)=>{let c=a>0?sn(t,n,a*1.7):sn(t,e,-a*2.4),h=.2+.1*Math.sin(l*70)+.06*Math.sin(l*131);return sn(c,i,zt((h-Math.abs(a-.08))*9)*.85)},48,22);return ei(o,[[.026,-.008,-.497],[.058,-.022,-.43],[.074,-.044,-.35],[.07,-.054,-.36],[.056,-.034,-.43]],i),o.fin([[0,.09,-.14],[0,.175,-.09],[0,.17,0],[0,.12,.05],[0,.09,.03]],r,s),o.fin([[0,.085,.06],[0,.185,.1],[0,.17,.18],[0,.06,.21]],r,s),o.fin([[0,-.08,.11],[0,-.16,.16],[0,-.13,.22],[0,-.05,.23]],r,s),o.fin([[0,0,.35],[0,.115,.48],[0,.08,.5],[0,0,.455],[0,-.08,.5],[0,-.11,.48]],r,s),ei(o,[[.07,-.04,-.2],[.13,-.03,-.09],[.12,-.08,-.07]],r,t),ei(o,[[.03,-.11,-.14],[.06,-.18,-.07],[.02,-.12,-.05]],r,e),o.eye(.056,.025,-.4,.017,Qt(12160314)).done()},carp(){let n=Qt(5917222),t=Qt(11569726),e=Qt(14862468),i=Qt(8150826),r=Qt(9067056),s=Qt(5913122),o=hs().loft([[-.5,.018,.012,.022],[-.43,.052,.05,.05],[-.3,.078,.105,.08],[-.12,.09,.152,.105],[.05,.078,.128,.1],[.2,.05,.08,.07],[.31,.025,.05,.042],[.37,.014,.05,.042]],(a,l)=>{let c=a>0?sn(t,n,a*1.3):sn(t,e,-a*1.8);return l>-.27?sn(c,i,.5*zt(Math.sin(l*150+Math.round(a*9)%2*Math.PI))):c},60,26);return o.fin([[0,.12,-.12],[0,.24,-.09],[0,.19,.02],[0,.17,.16],[0,.08,.18]],r,s),o.fin([[0,-.07,.15],[0,-.16,.2],[0,-.05,.25]],r,s),o.fin([[0,0,.34],[0,.15,.5],[0,.06,.47],[0,0,.43],[0,-.06,.47],[0,-.14,.5]],r,s),ei(o,[[.07,-.06,-.24],[.15,-.09,-.13],[.09,-.1,-.12]],r,s),ei(o,[[.04,-.09,-.05],[.09,-.15,.04],[.03,-.09,.04]],r,s),ei(o,[[.02,-.02,-.47],[.045,-.06,-.48],[.024,-.026,-.455]],e,n),o.eye(.058,.03,-.4,.013,Qt(14070876)).done()},catfish(){let n=Qt(3093304),t=Qt(6054495),e=Qt(13617851),i=Qt(4080454),r=hs().loft([[-.49,.065,.022,.026],[-.45,.088,.04,.04],[-.34,.105,.07,.06],[-.2,.088,.09,.08],[0,.066,.085,.078],[.2,.04,.06,.055],[.33,.018,.036,.034],[.39,.01,.034,.032]],(s,o)=>sn(s>-.1?sn(t,n,s*1.6+.2):sn(t,e,(-s-.1)*2.2),n,.35*zt(Math.sin(o*43+s*7)*Math.sin(o*91)*2)),40,22);r.fin([[0,.08,-.16],[0,.19,-.1],[0,.085,-.06]],i),r.fin([[0,.05,.2],[0,.1,.27],[0,.04,.28]],i),r.fin([[0,-.06,.02],[0,-.13,.08],[0,-.11,.24],[0,-.03,.29]],i),r.fin([[0,0,.36],[0,.12,.5],[0,0,.44],[0,-.12,.5]],i),ei(r,[[.085,-.03,-.26],[.19,-.05,-.15],[.09,-.05,-.16]],i);for(let[s,o,a,l,c,h]of[[.08,0,-.47,.24,-.03,-.33],[.035,.02,-.49,.07,.07,-.53],[.05,-.03,-.45,.1,-.09,-.44],[.025,-.03,-.46,.045,-.09,-.47]])ei(r,[[s,o,a],[s,o+.006,a+.006],[l,c,h]],n);return r.eye(.085,.045,-.41,.009,Qt(9210486)).done()},minnows(){let n=Qt(4872780),t=Qt(14871526),e=Qt(4608604),i=hs().loft([[-.5,.012,.01,.012],[-.38,.042,.055,.05],[-.15,.052,.085,.08],[.1,.038,.06,.058],[.34,.012,.028,.028]],r=>r>.45?n:Math.abs(r-.2)<.16?e:t,10,12);return i.fin([[0,0,.32],[0,.09,.5],[0,0,.42],[0,-.09,.5]],n,t),i.fin([[0,.07,-.02],[0,.14,.05],[0,.05,.1]],n),i.eye(.036,.018,-.41,.019,t).done()}},wg={bluegill:.24,bass:.62,carp:.78,catfish:.86,minnows:.085},Zf={bluegill:12,bass:2,carp:3,catfish:2,minnows:140},xn=(n,t)=>fe(n*7.13+t*31.7,n*1.91-t*11.3);function cS(){let n=hs(),t=Qt(2375722),e=Qt(9413448);for(let o=0;o<7;o++){let a=o*2.4,l=.08+.05*(o%3),c=.7+.3*xn(o,1),h=.02+.008*(o%2),u=null;for(let f=0;f<=7;f++){let d=f/7,m=Math.sin(a)*(.05+l*d*d*2),x=Math.cos(a)*(.05+l*d*d*2),g=h*Math.sin(Math.PI*(.18+.8*d)),p=sn(t,e,d),_=[-1,1].map(y=>n.point([m+y*g*Math.cos(a),d*c,x-y*g*Math.sin(a)],p));u&&n.index.push(u[0],u[1],_[0],_[0],u[1],_[1]),u=_}}let i=[];for(let o=0;i.length<230&&o<900;o++){let a=o%3<2,l=xn(o,2)*Math.PI*2,c=Math.sqrt(xn(o,3)),h=a?je.weeds.x+Math.sin(l)*c*7:de(-34,32,xn(o,4)),u=a?je.weeds.z+Math.cos(l)*c*6:de(-44,-19,xn(o,5)),f=-Q(h,u);f<1.6||!a&&xn(Math.floor(h/4),Math.floor(u/4))<.62||i.push({x:h,z:u,y:-f-.04,tall:Math.min(f-.5,.7+2.1*xn(o,6)),turn:l*3})}let r=new Fn(n.done(),vg,i.length),s=new ae;return i.forEach((o,a)=>{s.position.set(o.x,o.y,o.z),s.rotation.y=o.turn,s.scale.set(1.1,o.tall,1.1),s.updateMatrix(),r.setMatrixAt(a,s.matrix)}),r}function lS(){let{x:n,z:t,yaw:e,length:i}=je.log,r=hs(),s=Qt(3813158),o=Qt(9074780),a=Qt(5465658),l=(u,f)=>sn(sn(s,o,.5+.5*Math.sin(f*9+Math.round(u*6)*2.1)),a,u*1.2-.25);r.loft([[-.5,.05,.05,.05],[-.49,.062,.062,.062],[-.2,.056,.058,.056],[.1,.05,.051,.05],[.4,.04,.041,.04],[.5,.034,.035,.034]],(u,f)=>l(u,f*7),36,16);for(let[u,f,d,m]of[[-.12,1,.13,.1],[.14,-1,.15,.06],[.3,1,.06,.13]])for(let x=0;x<3;x++){let g=x*2.1;r.fin([[f*m,d,u+.03],[.012*Math.cos(g),.03+.012*Math.sin(g),u],[.012*Math.cos(g+2.1),.03+.012*Math.sin(g+2.1),u+.012]],o,s)}let c=new St(r.done(),Yf),h=u=>Q(n+Math.sin(e)*u*i*.5,t+Math.cos(e)*u*i*.5);return c.scale.setScalar(i),c.rotation.order="YXZ",c.rotation.set(-Math.atan2(h(1)-h(-1),i),e,0),c.position.set(n,(h(1)+h(-1))/2+.42,t),c}function bg(n,t,e){let i=Bn(8),r=_h(n),s=new Rt,o=new Set,a=new Map,l=new ae,c={},h=null,u=[],f=!0,d=0;s.visible=!1,n.add(s);function m(){for(let y of Object.keys(Mg)){let v=Mg[y](),S=new Fn(v,Yf,Zf[y]);S.instanceMatrix.setUsage(rh),v.setAttribute("swim",new lr(new Float32Array(Zf[y]*2),2).setUsage(rh)),S.frustumCulled=!1,c[y]=S,s.add(S)}let _=cS();_.frustumCulled=!1,s.add(_,lS()),s.traverse(y=>y.layers.set(1))}let x=Array.from({length:Zf.minnows},(_,y)=>({school:"minnows-"+y%2,a:xn(y,1)*Math.PI*2,r:.25+1.15*Math.sqrt(xn(y,2)),h:xn(y,3)*2-1,k:1.6+1.8*xn(y,4),phase:xn(y,5)*9,x:null,y:0,z:0,yaw:0}));function g(_,y,v,S,M,E,C,b,w,R){l.position.set(v,S,M),l.rotation.set(C,E,0,"YXZ"),l.scale.setScalar(b),l.updateMatrix(),c[_].setMatrixAt(y,l.matrix),c[_].geometry.attributes.swim.setXY(y,w,R)}let p=(_,y)=>Math.atan2(Math.sin(y-_),Math.cos(y-_));return{start(_){_||(h=dg({hour:e()}))},update(_,y=performance.now()){_&&(i.feed(_.fish,y),u=_.rises)},get stamp(){return d},draw(_,y){if(h){mg(h,[{id:"you",x:t.x,y:t.y,z:t.z}],_,e());let M=gg(h);i.feed(M.fish,performance.now()-h.left*1e3),u=M.rises}for(let M of u)if(!o.has(M.id)&&(o.add(M.id),!f&&!t.under))for(let E of[.6,1.3])r.add(M.x,M.z,E,1.6+E);if((u.length||h)&&(f=!1),r.draw(_),s.visible=!!t.under,d=t.under?Math.floor(y*20):0,!t.under)return;c.bass||m();let v=i.list(),S={};for(let M of v){if(M.kind==="minnows"){S[M.id]=M;continue}let E=Number(M.id.split("-")[1]),C=a.get(M.id);C||a.set(M.id,C={yaw:M.yaw,pitch:0,phase:E*1.7,y:M.y,amp:0});let b=1-Math.exp(-_*5),w=_?(M.y-C.y)/_:0;C.y=M.y,C.yaw+=p(C.yaw,M.yaw)*b;let R=M.mood==="rooting"?-.5+.12*Math.sin(y*1.3+E*2):M.mood==="rising"?.8:zt(Math.atan2(w,Math.max(.3,M.pace)),-.6,.6);C.pitch+=(R-C.pitch)*b*.6;let z=wg[M.kind]*(.9+.2*xn(E,8));C.phase+=_*(1.6+M.pace*4.2/Math.sqrt(z)),C.amp+=(.022+.075*zt(M.pace/1.6)-C.amp)*b,g(M.kind,E,M.x,M.y+.015*Math.sin(y*1.1+E),M.z,C.yaw,C.pitch,z,C.phase,C.amp)}x.forEach((M,E)=>{let C=S[M.school];if(!C)return;let b=C.burst>0?1+1.3*zt(C.burst/2.5):1,w=M.a+y*.16,R=M.r*b,z=C.x+Math.sin(w)*R+.12*Math.sin(y*.9+M.phase),F=C.z+Math.cos(w)*R+.12*Math.cos(y*.8+M.phase),W=zt(C.y+M.h*.42*b+.06*Math.sin(y+M.phase),Q(z,F)+.12,-.1);(M.x===null||Math.hypot(M.x-z,M.z-F)>12)&&Object.assign(M,{x:z,y:W,z:F,yaw:C.yaw});let L=1-Math.exp(-_*M.k*(C.burst>0?2.4:1)),O=(z-M.x)*L,G=(F-M.z)*L;M.x+=O,M.y+=(W-M.y)*L,M.z+=G;let D=_?Math.hypot(O,G)/_:0,X=D>.55?Math.atan2(-O,-G):C.yaw+.35*Math.sin(M.phase+y*.3);M.yaw+=p(M.yaw,X)*(1-Math.exp(-_*6)),M.phase+=_*2*zt(D,0,3),g("minnows",E,M.x,M.y,M.z,M.yaw,0,wg.minnows*(.8+.4*xn(E,7)),y*9+M.phase*5,.05+.05*zt(D))});for(let M of Object.values(c))M.instanceMatrix.needsUpdate=!0,M.geometry.attributes.swim.needsUpdate=!0}}}var hS=1.9,$f=45;var AC=6*36e5,Ca={x:-5.8,z:-9.6};function Ra(n){return!n.some(t=>t.id==="welcome-fire")||n.some(t=>Jf(t))?null:{...Ca,y:Q(Ca.x,Ca.z)}}var Jf=n=>n.id!=="welcome-fire"&&["deck","fire","sign"].includes(n.kind)&&Math.abs(n.x-Ca.x)<1.8&&Math.abs(n.z-Ca.z)<1.8,Sg=(n,t)=>!!n&&!t.under&&!t.airborne&&Math.hypot(t.x-n.x,t.z-n.z)<=hS,Tg=n=>Math.max(0,Math.min(1,1-(n-1.5)/($f-1.5)))**2;var uo=n=>n.title?`\u201C${n.title}\u201D`:"a song";var uS=({song:n,sound:t,away:e,far:i})=>!!n&&t&&!e&&i<$f;function fS(){let n=new Rt,t=[],e=(o,a,l,c,h,u={})=>{let f=new ie({color:a,roughness:.75,...u}),d=new St(o,f);return t.push(f),d.position.set(l,c,h),n.add(d),d};e(new ue(.29,.34,.52,14),4863526,0,.2,0),e(new ue(.285,.285,.012,14),11898206,0,.466,0),e(new ue(.15,.15,.014,14),10516296,0,.467,0);let i=.6;e(new Je(.5,.25,.13),10238762,0,i,0),e(new Je(.51,.03,.135),14272416,0,i+.075,0);for(let o of[-.155,.155]){let a=e(new ue(.083,.083,.012,20),13223096,o,i-.03,.066,{metalness:.5,roughness:.4}),l=e(new ue(.07,.07,.014,20),1842206,o,i-.03,.068);a.rotation.x=l.rotation.x=Math.PI/2}let r=e(new Je(.12,.04,.012),3813410,0,i-.005,.064,{emissive:16757596,emissiveIntensity:0});for(let o of[-.035,0,.035])e(new Je(.022,.016,.014),14272416,o,i-.075,.066);for(let o of[-.2,.2])e(new Je(.018,.075,.03),2763308,o,i+.155,0);e(new Je(.418,.02,.034),2763308,0,i+.195,0);let s=e(new ue(.004,.005,.42,6),14211288,.27,i+.3,-.03,{metalness:.7,roughness:.3});return s.rotation.z=-.35,{g:n,dial:r}}function dS(n){let t=document.createElement("canvas");t.width=t.height=64;let e=t.getContext("2d");e.fillStyle="#ffdca6",e.font="bold 50px Georgia, serif",e.textAlign="center",e.textBaseline="middle",e.fillText("\u266A",32,34);let i=new Fi(t);return[0,1,2].map(()=>{let r=new Nn(new cr({map:i,transparent:!0,depthWrite:!1,opacity:0}));return r.scale.setScalar(.17),r.renderOrder=3,n.add(r),r})}var pS=({protocol:n,hostname:t,host:e,port:i})=>n+"//"+(t==="127.0.0.1"?"localhost"+(i&&":"+i):e);function Eg(n,t,{pieces:e,box:i,tube:r,label:s,finished:o,toast:a,loud:l=()=>1}){let{g:c,dial:h}=fS(),u=dS(c);c.visible=!1,n.add(c);let f=null,d={now:null,next:[]},m=0,x=null,g=!1,p=-1,_=null,y=!1,v=0,S=0,M=()=>d.now,E=pS(location),C={offline:"YouTube can\u2019t be reached just now",2:"The radio can\u2019t read that link",5:"That song can\u2019t play in this browser",100:"That video is private or gone. Press E at the radio for the next song",101:"Its owner doesn\u2019t let that one play here. Press E at the radio for the next song",150:"Its owner doesn\u2019t let that one play here. Press E at the radio for the next song"},b=z=>g&&x.contentWindow.postMessage(z,E);function w({id:z}){_=z;let F=()=>_&&M()?.id===_&&b({play:{id:_,video:M().video,since:m},volume:0});if(x)return F();x=document.createElement("iframe"),x.title="YouTube player",x.allow="autoplay; encrypted-media",x.referrerPolicy="strict-origin-when-cross-origin",x.src=E+"/player.html",window.addEventListener("message",({source:W,origin:L,data:O})=>{if(!(W!==x.contentWindow||L!==E||!O?.radio))if(O.open)g=!0,F();else{if(!_||O.id!==_)return;O.state===0?o(_):O.error&&a(C[O.error]||"That song couldn\u2019t play",6)}}),r.append(x)}function R(){_=null,b({stop:!0})}return{near:()=>Sg(f,t)&&Math.hypot(t.x-f.x,t.z-f.z),get song(){return M()},get next(){return d.next},get stamp(){return S},get away(){return y},tune(z){y=!z},update(z){z&&(z.now?.id!==d.now?.id&&(m=Date.now()-(z.now?.played||0)),d=z)},draw(z,F,W){f=Ra(e()),c.visible=!!f;let L=f?Math.hypot(f.x-t.x,f.z-t.z):1/0,O=!!f&&!!M();if(f&&(c.position.set(f.x,f.y,f.z),c.rotation.y=.85),h.material.emissiveIntensity+=((O?1.5+.3*Math.sin(F*5):0)-h.material.emissiveIntensity)*Math.min(1,z*5),u.forEach(($,nt)=>{let pt=(F*.24+nt/3)%1;$.visible=O,$.position.set(.16*Math.sin(pt*5+nt*2),.95+pt*.75,.1),$.material.opacity=.8*Math.sin(pt*Math.PI)}),S=O&&L<60?Math.floor(F*10):0,Date.now()-v<200)return;v=Date.now();let G=uS({song:M(),sound:W,away:y,far:L});G&&_!==M().id?w(M()):!G&&_&&R();let D=G?Math.min(100,Math.round(75*l()*Tg(L)*(t.under?.15:1))):-1;G&&D!==p&&b({volume:D}),p=g?D:-1,i.hidden=!G;let X=O?`${uo(M())} \xB7 from ${M().by}${M().words?" \xB7 \u201C"+M().words+"\u201D":""}`:"";s.textContent!==X&&(s.textContent=X)}}}var Ag=({what:n,title:t,by:e,from:i,note:r})=>`${n}: \u201C${t}\u201D by ${e} (${i})${r?", "+r:""}`;var wr=["deck","wall","window","doorway","rail","roof","sign","fire","door","glass","gable"],wh=["Cedar deck","Timber wall","Window","Doorway","Lantern rail","Gable roof","Signpost","Campfire","Timber door","Window glass","Gable end"],Ig=["North","East","South","West"],Pa=[[0,-1],[1,0],[0,1],[-1,0]],Kf=192,Cg=240,Rg=n=>String(n??"").normalize("NFC").replace(/[\p{Cc}\p{Zl}\p{Zp}]+/gu," ").replace(/\p{Cf}/gu,t=>t==="\u200D"?t:"").replace(/\s+/g," ").trim();function Pg(n,t,e,i,r,{hail:s=7,close:o=2.5,ms:a=14e3}={}){let l=mS(t,e,i,s+4);for(let c of n.keys())l.some(h=>h.sign.id===c)||n.delete(c);for(let{sign:c,d:h}of l){if(h>s)break;if(n.has(c.id)||n.set(c.id,r),h<=o||r-n.get(c.id)<a)return c}return null}var mS=(n,t,e,i=12)=>n.filter(r=>r.kind==="sign").map(r=>({sign:r,d:Math.hypot(r.x-t,r.z-e)})).filter(r=>r.d<=i).sort((r,s)=>r.d-s.d),fo=n=>Math.round(n/3)*3,ni=(n,t,e)=>n.x===t&&n.z===e;function Dg(n,t=!1){let e=t?0:3;return{x:fo(n.x-e*Math.sin(n.yaw)),z:fo(n.z-e*Math.cos(n.yaw))}}var ii=(n,t,e)=>n.find(i=>i.kind==="deck"&&ni(i,fo(t),fo(e)));function Da(n,t,e){return n.some(i=>i.kind==="roof"&&ni(i,fo(t),fo(e)))}function Lg(n,t,e){return Math.max(Q(t,e),ii(n,t,e)?.y??-1/0)}function Ia(n,t){if(!t)return!1;let e=Math.abs(Math.cos(t.yaw)),i=Math.abs(Math.sin(t.yaw));return Math.abs(n.x-t.x)<1.54+1.31*e+1.43*i&&Math.abs(n.z-t.z)<1.54+1.43*e+1.31*i}function Rn(n){let[t,e]=Pa[n.side];return[n.x+t*1.5,n.z+e*1.5]}var bh={door:"doorway",glass:"window"},zg=n=>!["deck","roof","sign","fire","door","glass","gable"].includes(n.kind),jf=(n,t)=>{let[e,i]=Rn(n),[r,s]=Rn(t);return e===r&&i===s},Ug=(n,t)=>n.find(e=>bh[e.kind]===t.kind&&jf(e,t));function gS(n){let t=n.filter(e=>e.kind==="roof");return t.flatMap(e=>[e.side,(e.side+2)%4].map(i=>({kind:"end",x:e.x,z:e.z,y:e.y,side:i}))).filter(e=>{let[i,r]=Pa[e.side];return!n.some(s=>s.kind==="gable"&&jf(s,e))&&!t.some(s=>ni(s,e.x+3*i,e.z+3*r)&&s.y===e.y&&(s.side-e.side)%2===0)})}function xS(n,t,e){let i=t.kind==="gable"?gS(n):n.filter(l=>l.kind===bh[t.kind]&&!Ug(n,l)),r=i.find(l=>jf(t,l));if(r)return r;let s=e.x-1.2*Math.sin(e.yaw||0),o=e.z-1.2*Math.cos(e.yaw||0),a=l=>Math.hypot(Rn(l)[0]-s,Rn(l)[1]-o);return i.filter(l=>a(l)<3).sort((l,c)=>a(l)-a(c))[0]}var Ng=2.4;function Qf(n,t,e=!1){let i=null,r=Ng;for(let s of n){if(s.kind!=="door")continue;let[o,a]=Rn(s),l=Math.hypot(o-t.x,a-t.z),c=((t.x-o)*Math.sin(t.yaw)+(t.z-a)*Math.cos(t.yaw))/(l||1);l>r||e&&c<.55||(i=s,r=l)}return i}var yS={deck:0,wall:1.4,window:.45,doorway:2.55,rail:.6,roof:3.4,sign:1.4,fire:.2,door:1.1,glass:1.6,gable:3.05};function td(n,t,e=0){let i=null,r=.9;for(let s of n){if(!s.mine)continue;let[o,a]=["deck","roof","sign","fire"].includes(s.kind)?[s.x,s.z]:Rn(s),l=o-t.x,c=s.y+yS[s.kind]-((t.y??Q(t.x,t.z))+1.62),h=a-t.z,u=Math.hypot(l,c,h);if(u>7||u<.01)continue;let f=(-l*Math.sin(t.yaw)*Math.cos(e)+c*Math.sin(e)-h*Math.cos(t.yaw)*Math.cos(e))/u;f<=r||(r=f,i=s)}return i}function Fg(n,t,e=[],i){let r=i?n.find(f=>f.kind==="door"&&f.id===i):Qf(n,t);if(!r)return{error:"No door in reach"};let[s,o]=Rn(r),[a,l]=Pa[r.side];if(Math.hypot(s-t.x,o-t.z)>Ng+.8)return{error:"No door in reach"};let c={...r,open:0};if(r.open){if(Mh(c,t))return{error:"Step clear of the door first"};let f=e.find(d=>Mh(c,d));if(f)return{error:`${f.name||"Someone"} is in the doorway`}}let h=(t.x-s)*a+(t.z-o)*l>0,u=r.open?c:{...r,open:h?1:-1};return{list:n.map(f=>f===r?u:f),result:u.open?"Door open":"Door latched"}}function ed(n){let t=[],e=Ra(n);e&&t.push({x:e.x,z:e.z,w:.27,d:.27,bottom:e.y,top:e.y+.75});for(let i of n){if(!zg(i)&&(i.kind!=="door"||i.open))continue;let[r,s]=Rn(i);for(let[o,a]of i.kind==="doorway"?[[-1.1,.4],[1.1,.4]]:[[0,i.kind==="door"?.7:1.5]]){let l=i.side%2===0;t.push({x:r+(l?o:0),z:s+(l?0:o),w:l?a:.09,d:l?.09:a,bottom:i.y,top:i.y+(i.kind==="rail"?1:2.8)})}}return t}function Mh(n,t){return ed([n]).some(e=>Math.abs(e.x-t.x)<e.w+.35&&Math.abs(e.z-t.z)<e.d+.35)}function La(n,t,e,i=[]){let{x:r,z:s,kind:o,side:a}=t;if(!wr.includes(o)||!Number.isInteger(a)||!Pa[a]||!Number.isSafeInteger(r)||!Number.isSafeInteger(s)||r%3||s%3||Math.hypot(r-e.x,s-e.z)>5.2)return{error:"Choose a nearby grid square"};let l=ii(n,r,s),c={x:r,z:s,kind:o,side:a,y:l?.y??Q(r,s)+.24},h=u=>({piece:c,error:u});if(n.length>=Kf)return h("Building limit reached");if(e.swimming||e.airborne)return h("Stand on land or a deck");if(Ra(n)&&Jf(c))return h("The radio stands here");if(o==="deck"){if(l)return h("Deck already here");if(n.some(x=>x.kind==="sign"&&ni(x,r,s)))return h("A signpost stands here");if(n.some(x=>x.kind==="fire"&&ni(x,r,s)))return h("There is a fire ring here");let u=[];for(let x=-1;x<=1;x++)for(let g=-1;g<=1;g++)u.push(Q(r+1.5*x,s+1.5*g));let f=Math.max(...u),d=Math.min(...u),m=Pa.map(([x,g])=>ii(n,r+3*x,s+3*g)).filter(Boolean);if(c.y=m[0]?.y??f+.24,m.some(x=>Math.abs(x.y-c.y)>.001))return h("Adjacent decks are at different heights");if(!m.length&&d<.05)return h("Start on land, then extend over water");if(f>c.y-.04)return h("Ground rises above the deck");if(c.y-d>5)return h("Too high for the support posts");if(!oo(r,s,0,1.5,1.5))return h("A tree is in the way");if([e,...i].some(x=>Ia(c,x.tent)))return h("Leave room for the tent");if(Ji.some(([,x,g])=>Math.abs(x-r)<1.85&&Math.abs(g-s)<1.85))return h("Keep the trailhead clear");if(Ki(r,s).some(x=>Math.abs(x.x-r)<1.8&&Math.abs(x.z-s)<1.8))return h("Leave the supply flag clear")}else if(o==="fire"){if(c.y=Q(r,s),l)return h("Not on a wooden deck");if(n.some(u=>ni(u,r,s)))return h("Something stands here");if(c.y<.45)return h("Find dry ground");if(!oo(r,s,0,1.3,1.3))return h("Too close to a tree");if(n.some(u=>u.kind==="fire"&&Math.hypot(u.x-r,u.z-s)<12))return h("Another fire is close by");if([e,...i].some(u=>Ia(c,u.tent)))return h("Too close to a tent");if(Ki(r,s).some(u=>Math.hypot(u.x-r,u.z-s)<1.6))return h("Leave the supply flag clear");if([e,...i].some(u=>Math.hypot(u.x-r,u.z-s)<.9))return h("Move away from this spot")}else if(o==="sign"){if(n.some(u=>u.kind==="fire"&&ni(u,r,s)))return h("There is a fire ring here");if(n.some(u=>u.kind==="sign"&&ni(u,r,s)))return h("A signpost stands here");if(!l){if(c.y=Q(r,s),c.y<.35)return h("Find dry ground or a deck");if(!oo(r,s,0,.8,.35))return h("A tree is in the way");if([e,...i].some(u=>Ia(c,u.tent)))return h("Leave room for the tent");if(Ki(r,s).some(u=>Math.hypot(u.x-r,u.z-s)<1.2))return h("Leave the supply flag clear")}if([e,...i].some(u=>Math.hypot(u.x-r,u.z-s)<.5))return h("Move away from this spot")}else if(bh[o]||o==="gable"){let u=xS(n,c,e);if(!u)return{error:{door:"A door hangs in a doorway \xB7 Stand by an empty one",glass:"Glass goes in a window \xB7 Stand by an empty one",gable:"A gable closes the open end of a roof \xB7 Stand near one"}[o]};if(Object.assign(c,{x:u.x,z:u.z,side:u.side,y:u.y}),o==="door"&&(c.open=0,[e,...i].some(f=>Mh(c,f))))return h("Move away from this doorway")}else{if(!l)return h(`${o==="roof"?"A roof stands":"Walls stand"} on a deck \xB7 Press 1 and lay one here`);if(o==="roof"){if(n.some(u=>u.kind==="roof"&&ni(u,r,s)))return h("Roof already here")}else{let[u,f]=Rn(c);if(n.some(d=>zg(d)&&Rn(d)[0]===u&&Rn(d)[1]===f))return h("Edge occupied \xB7 R to rotate");if([e,...i].some(d=>Mh(c,d)))return h("Move away from this edge")}}return{piece:c}}function kg(n,t,e,i,r){if(t.undo===!0||t.remove){if(!t.remove&&!t.undoId)return{error:"Say which piece: undo needs your undoId"};let a=t.remove?n.find(c=>c.id===t.remove&&c.owner===r):n.findLast(c=>c.owner===r);if(!a)return{error:t.remove?"Only the one who built it can take it down":"Nothing of yours to undo"};if(!t.remove&&a.id!==t.undoId)return{error:"Plans changed \xB7 check before undoing"};if(t.remove&&Math.hypot(a.x-e.x,a.z-e.z)>8.5)return{error:"Come closer to take it down"};if(a.kind==="roof"&&n.some(c=>c.kind==="gable"&&ni(c,a.x,a.z)))return{error:"A gable rests on this roof"};if(a.kind==="deck"&&n.some(c=>c!==a&&ni(c,a.x,a.z)))return{error:"Another piece depends on this deck"};let l=Object.values(bh).includes(a.kind)&&Ug(n,a);return l?{error:l.kind==="door"?"A door hangs here":"There is glass in this window"}:a.kind==="deck"&&i.some(c=>Math.abs(c.x-a.x)<1.5&&Math.abs(c.z-a.z)<1.5)?{error:"Someone is standing on this deck"}:{list:n.filter(c=>c!==a),result:(t.remove?"Took down the ":"Undid ")+a.kind}}let{piece:s,error:o}=La(n,t,e,i);if(o)return{error:o};if(s.kind==="sign"){let a=Rg(t.text);if(!a)return{error:"A sign needs a few words"};let l=Array.from(a).length;if(l>Cg)return{error:`That is ${l} characters. A sign holds ${Cg}`};Object.assign(s,{text:a,maker:Rg(e.name).slice(0,24)||"Explorer",made:Date.now()})}return{list:[...n,{...s,owner:r,id:crypto.randomUUID?.()??crypto.getRandomValues(new Uint32Array(4)).join("-")}],result:wh[wr.indexOf(s.kind)]+" placed"}}function Og(n,t){return n.map(({owner:e,...i})=>({...i,mine:e===t}))}function Bg(n,t,{gain:e=1,side:i=0}={}){if(!(e>.001)||n.state!=="running")return;let r=n.currentTime,s=n.createGain(),o=n.createStereoPanner();s.gain.value=e,o.pan.value=i,s.connect(o).connect(n.destination);let a=(x,g,p,_)=>{let y=n.createOscillator(),v=n.createGain();y.type="triangle",y.frequency.setValueAtTime(g,x),y.frequency.exponentialRampToValueAtTime(g*.55,x+p),v.gain.setValueAtTime(_,x),v.gain.exponentialRampToValueAtTime(1e-4,x+p),y.connect(v).connect(s),y.start(x),y.stop(x+p)},l=t?.55:.3,c=Math.ceil(n.sampleRate*l),h=n.createBuffer(1,c,n.sampleRate),u=h.getChannelData(0);for(let x=0,g=0;x<c;x++)x<g||(u[x]=.5+Math.random()*.5,g=x+n.sampleRate/(42+50*(x/c)+Math.random()*22));let f=n.createBufferSource(),d=n.createBiquadFilter(),m=n.createGain();f.buffer=h,d.type="bandpass",d.frequency.value=720,d.Q.value=5,m.gain.setValueAtTime(0,r),m.gain.linearRampToValueAtTime(.9,r+.05),m.gain.linearRampToValueAtTime(0,r+l),f.connect(d).connect(m).connect(s),f.start(r+.04),t?(a(r,1900,.035,.12),a(r+.012,260,.06,.2)):(a(r+.34,112,.2,.9),a(r+.345,310,.07,.35),a(r+.43,2100,.04,.14))}function br(n,t){if(!n)return 0;let e=n-t;return e>=6*6e4?1:e>0?.3+.7*e/(6*6e4):e>-72e4?.12*(1+e/72e4):0}function Sh(n,t){let e=br(n,t);if(e<=0)return 0;let i=n-t;return i>0?7+17*Math.sqrt(Math.min(1,i/(75*6e4))):3+33*e}var za=n=>n.filter(t=>t.kind==="fire");function po(n,t,e,i=2.4){let r=null,s=i;for(let o of za(n)){let a=Math.hypot(o.x-t,o.z-e);a<=s&&(s=a,r=o)}return r}function Vg(n,t,e){let i=n.get(t)||0;return i<=e?(n.set(t,e+27e5),br(i,e)>0?"You blow on the embers and the fire catches":"You light the fire"):i-e>72e5-5*6e4?"The fire has all the wood it needs":(n.set(t,Math.min(e+72e5,i+18e5)),"You add wood to the fire")}var _S=10*6e4;var nd=(n,t)=>{let e=(n||0)-t;return e<=0?0:e>6e4?1:.35+.65*(e/6e4)};function Gg(n,t,e,i,r){if(t==="off"||t&&t===n.light&&t==="flashlight"){let s=n.light;return n.light=n.lightUntil=null,s==="torch"?"You put the torch out":s?"Flashlight off":"You carry no light"}if(t==="torch"){if(n.swimming||n.under)return"Not in the water";let s=po(e,n.x,n.z);return!s||br(i.get(s.id),r)<=.13?"Light a torch at a burning fire":(n.light="torch",n.lightUntil=r+_S,"Torch lit \xB7 It burns for ten minutes")}return t!=="flashlight"?"Carry a torch or a flashlight, or say off":(n.light="flashlight",n.lightUntil=null,"Flashlight on")}function Hg(n,t){if(n.light!=="torch")return"";let e=n.swimming||n.under;return!e&&nd(n.lightUntil,t)>0?"":(n.light=n.lightUntil=null,e?"The water put your torch out":"Your torch burned out")}var Th=({x:n,y:t,z:e,yaw:i,sit:r,crouch:s=0},o=1.42)=>{let a=Number.isFinite(r)?r:i,l=Number.isFinite(r)?.7:.45*s;return{x:n-.5*Math.sin(a)+.4*Math.cos(a),y:t+o-l,z:e-.5*Math.cos(a)-.4*Math.sin(a)}};var vS=new ie({color:2304043,roughness:.5,metalness:.4}),MS=new Le({color:16774098}),wS=new ue(.024,.032,.2,10),bS=new ki(.03,12);function Wg(n){let t=new Map,e=new ua(16773590,0,48,.34,.55,1.1),i=new N;n.add(e,e.target);let r="";return{get stamp(){return r},draw(s,o,a=0,l=0){let c=s.filter(f=>f.light==="flashlight");for(let[f,d]of t)c.some(m=>m.id===f)||(n.remove(d),t.delete(f));let h=Math.max(Yt.night.value,Yt.dusk.value*.8,.08);c.sort((f,d)=>Math.hypot(f.x-o.x,f.z-o.z)-Math.hypot(d.x-o.x,d.z-o.z)),c.forEach(f=>{if(!t.has(f.id)){let x=new Rt,g=new St(wS,vS),p=new St(bS,MS);g.rotation.x=Math.PI/2,p.position.z=-.101,p.rotation.y=Math.PI,x.add(g,p),x.rotation.order="YXZ",n.add(x),t.set(f.id,x)}let d=t.get(f.id),m=Th(f,1.3);d.position.set(m.x,m.y,m.z),d.rotation.set(f.look||0,Number.isFinite(f.sit)?f.sit:f.yaw,0)});let u=1;for(let f of[0,1]){let d=c[f];if(!d){Yt.beams.value[f].set(0,-999,0,0);continue}let m=t.get(d.id);i.set(0,0,-1).applyEuler(m.rotation);let x=d.id==="me"?1-a*(.45+.55*Math.max(0,Math.sin(l*23)*Math.sin(l*7.3)>.25?1:Math.sin(l*3.1))):1;f||(u=x),Yt.beams.value[f].set(m.position.x,m.position.y,m.position.z,h*x),Yt.beamsTo.value[f].copy(i),f||(e.position.copy(m.position),e.target.position.copy(m.position).addScaledVector(i,5))}e.intensity=c.length?22*h*u:0,r=(a>0&&c.length?Math.floor(l*30):"")+c.map(f=>[f.id,f.x.toFixed(2),f.z.toFixed(2),f.yaw.toFixed(3),(f.look||0).toFixed(3)].join()).join(";")}}}var vi=64,Xg=new Uint8Array(vi*vi*4);for(let n=0;n<vi;n++)for(let t=0;t<vi;t++){let e=Math.min(1,Math.hypot(t-(vi-1)/2,n-(vi-1)/2)/(vi/2)),i=(1-e)**2*.75+(1-e)**9*.25;Xg.set([255,255,255,255*i],4*(t+vi*n))}var rd=new xi(Xg,vi,vi);rd.magFilter=$e;rd.needsUpdate=!0;var Ua=new cr({map:rd,color:16755021,transparent:!0,opacity:0,depthWrite:!1,blending:fr});function Na(n){let t=Ua.clone();return t.color.set(n),t.visible=!0,t}var qg=new Set,SS=({night:n,dusk:t})=>Math.min(1,Math.max(n,(t-.35)*.9,0));function Fa(n,t,e,i,r){let s=new Nn(Ua);return s.position.set(t,e,i),s.scale.setScalar(r),s.renderOrder=3,n.add(s),s}var TS=n=>zt((n-7)/9)*(1-zt((n-45)/45)),id=7,Yg=0;function mo(n,t,e,i,r,s=()=>Yg,o=1){let a=Ua.clone(),l=new Nn(a),c=new N;a.visible=!0;let h=-1e9,u=!1;return l.position.set(t,e,i),l.scale.setScalar(r),l.renderOrder=4,l.layers.set(1),l.onBeforeRender=(f,d,m)=>{c.setFromMatrixPosition(l.matrixWorld);let x=m.position.distanceTo(c),g=s()*TS(x/o);if(g<=0||m.position.y<=0){a.opacity=0;return}let p=performance.now();p-h>250&&(h=p,u=Nf(m.position,c)),a.opacity=u?.5*g:0,c.sub(m.position).multiplyScalar(id/x).add(m.position),l.matrixWorld.makeScale(r*id/x,r*id/x,1).setPosition(c)},n.add(l),l}var Zg=n=>qg.add(n);function $g(n){let t=SS(n);Yg=t,Ua.opacity=.85*t,Ua.visible=t>.01;for(let e of qg)e.emissiveIntensity=.5*t}function Jg(n,t){if(n.light!=="flashlight")return!1;let e=t.x-n.x,i=t.z-n.z,r=Math.hypot(e,i);return r>36?!1:r<.6?!0:(-e*Math.sin(n.yaw)-i*Math.cos(n.yaw))/r>.955&&Math.abs((n.look||0)-Math.atan2((t.y??0)+.6-(n.y??0)-1.3,r))<.42}function sd(n,t){let e=9;for(let i of n)i.eyes==="yellow"&&(e=Math.min(e,Math.hypot(i.x-t.x,i.z-t.z)));return Math.max(0,Math.min(1,(9-e)/3))}var Kg=(n,t,e)=>t.light==="torch"?3e3*e*sd(n,t):0,go=5,ES=2.5;function jg(n){return n.cooties=Math.min(go,(n.cooties||0)+1),n.washed=0,n.cooties>=go}function Qg(n,t,e){return n.cooties?e?(n.washed=(n.washed||0)+t,n.washed<ES?"":(n.cooties=n.washed=0,"All clean. No more cooties")):(n.washed=0,n.thirst=Math.max(0,n.thirst-.07*n.cooties*t),n.hunger=Math.max(0,n.hunger-.07*n.cooties*t),""):""}var AS=new ie({color:461066,roughness:.16,metalness:.25}),CS=new Le({color:16769597}),RS=new Le({color:16722450}),IS=new Le({color:329220}),od=new ke(1,18,14),Eh={yellow:Na(16765498),red:Na(16726556)};Eh.yellow.opacity=.2;Eh.red.opacity=.26;function PS({n,size:t,eyes:e}){let i=new Rt,r=new Rt,s=[];i.add(r);let o=(h,u,f,d,m,x)=>{let g=new St(od,AS);return g.position.set(h,u,f),g.scale.set(d,m,x),r.add(g),g};o(0,.42,0,.42,.5,.38),o(.03,.8,.02,.27,.3,.25),o(0,.05,.05,.64,.07,.58);let a=[o(-.33,.4,-.12,.09,.17,.09),o(.34,.33,.1,.1,.2,.1)],l=e==="red",c=(h,u,f)=>{let d=new Rt,m=new St(od,l?RS:CS),x=new St(od,IS),g=new Nn(Eh[e]||Eh.yellow);m.scale.set(f*(l?1.12:.86),f*(l?.66:1.22),f*.5),x.position.z=-f*.4,d.rotation.z=l?h<0?-.42:.42:0,d.r=f,g.scale.setScalar(f*5),g.renderOrder=3,d.add(m,x,g),d.position.set(h,u,-.27),r.add(d),s.push(d),d.pupil=x};return c(-.135,.8,.125),c(.135,.82,.112),n%6===2&&c(.02,.56,.075),i.scale.setScalar(t),i.tall=1,i.pose=(h,u,f)=>{let d=u*1.7+n*2.1,m=f||h.mood==="frozen",x=m?1:{hiding:.3,crouching:.55+.05*Math.sin(u*22),darting:.8,running:.85,fleeing:.75,pouncing:1.45}[h.mood]??1;if(i.tall+=(x-i.tall)*.16,!m){let g=1/Math.sqrt(i.tall);r.scale.set(g*(1+.05*Math.sin(d)),i.tall*(1+.07*Math.sin(d*1.3+1)),g*(1+.05*Math.cos(d))),r.position.y=h.mood==="pouncing"?Math.min(.7,r.position.y+.07):r.position.y*.8,r.rotation.x=h.mood==="pouncing"?-.5:h.mood==="running"||h.mood==="darting"?-.22:0,r.rotation.z=.07*Math.sin(d*.7),a.forEach((p,_)=>p.position.y=.42-.3*((u*.13+_*.5+n*.37)%1))}s.forEach((g,p)=>{let _=(u*.23+n*.31+p*.013)%1;g.scale.y=m?1.25:_<.03?.08:1;let y=g.r*(m?.4:1);g.pupil.scale.set(y*(l?.17:.4),y*(l?.62:.5),g.r*.3)})},i}function tx(n,t,e){let i=Bn(10),r=new Map,s=0,o=[],a=null,l=()=>1,c=0;function h(m){let x=a.currentTime,g=a.createOscillator(),p=a.createGain(),_=a.createStereoPanner(),y=Math.hypot(m.x-t.x,m.z-t.z),v=70+60*Math.random(),S=.3*l()/(1+(y/4)**2);S<.002||(_.pan.value=.8*((m.x-t.x)*Math.cos(t.yaw)-(m.z-t.z)*Math.sin(t.yaw))/Math.max(1.5,y),g.frequency.setValueAtTime(v,x),g.frequency.exponentialRampToValueAtTime(v*2.6,x+.13),p.gain.setValueAtTime(0,x),p.gain.linearRampToValueAtTime(S,x+.02),p.gain.exponentialRampToValueAtTime(1e-4,x+.17),g.connect(p).connect(_).connect(a.destination),g.start(x),g.stop(x+.2))}let u=document.createElement("div");u.id="got",u.innerHTML="<i></i><i></i>",document.body.append(u);function f(){if(a?.state!=="running")return;let m=a.currentTime,x=a.createOscillator(),g=a.createGain();x.frequency.setValueAtTime(52,m),x.frequency.exponentialRampToValueAtTime(210,m+.16),x.frequency.exponentialRampToValueAtTime(45,m+.5),g.gain.setValueAtTime(0,m),g.gain.linearRampToValueAtTime(.75*l(),m+.03),g.gain.exponentialRampToValueAtTime(1e-4,m+.62),x.connect(g).connect(a.destination),x.start(m),x.stop(m+.65)}let d=null;return{listen(m,x){a=m,l=x},got(m=[]){let x=m.at(-1)?.n??0,g=d!==null&&x>d?m.at(-1):null;return d=Math.max(d??0,x),g?(f(),g.how==="pounce"&&(u.className="",u.offsetWidth,u.className=g.eyes),g.how):null},update(m,x=performance.now()){i.feed(m||[],x)},get stamp(){return s},get list(){return o},hunger:()=>sd(o,t),draw(m,x,g=0){let p=new Set;o=i.list();for(let _ of o){p.add(_.id);let y=r.get(_.id),v=!y;v&&(y=PS(_),r.set(_.id,y),n.add(y));let S=!v&&Jg({...t,look:g},y.position);(v||!S||Math.hypot(_.x-y.position.x,_.z-y.position.z)>1.5)&&y.position.set(_.x,e(_.x,_.z),_.z),y.rotation.y=_.yaw,y.pose(_,x,S)}for(let[_,y]of r)p.has(_)||(n.remove(y),r.delete(_));if(a?.state==="running"&&r.size&&x>c){c=x+1.2+4*Math.random();let _=[...r.values()];h(_[Math.floor(Math.random()*_.length)].position)}s=r.size?Math.floor(x*12):0}}}var DS=150,LS=82,ad=(n,t,e,i,r)=>za(n).some(s=>{let o=Sh(t.get(s.id),r);return o>0&&Math.hypot(s.x-e,s.z-i)<Math.max(3,o*.6)});function zS({ground:n,wet:t,night:e=0,fire:i,roof:r,torch:s}){let o=(l,c)=>l+(c-l)*e;if(t)return-o(.28,.5);if(i)return 2.2;let a=n>DS?o(.12,.3):n>LS?o(0,.12):0;return a>0?-a*(r?.25:1)*(s?.55:1):r?.6:.25}function ex(n,t,e){let i=n.warmth??100;return n.hardy?(n.warmth=100,""):(n.warmth=Math.max(0,Math.min(100,i+zS(e)*t)),n.warmth<=0?"frozen":i>20&&n.warmth<=20?"You\u2019re freezing \xB7 Get to a fire":i>50&&n.warmth<=50?"You\u2019re getting cold \xB7 A fire would help":"")}var ka=n=>String(n).padStart(2,"0");function nx(n,t,e=new Date){let i=String(n||"Farwater").replace(/[^\p{L}\p{N} '-]/gu," ").replace(/\s+/g," ").trim().slice(0,40)||"Farwater";return`${`${e.getFullYear()}-${ka(e.getMonth()+1)}-${ka(e.getDate())} ${ka(e.getHours())}.${ka(e.getMinutes())}.${ka(e.getSeconds())}`} ${i} (${Math.round(t.x)}, ${Math.round(t.z)}).png`}function ix(n,t,e){n.toBlob(i=>{if(!i)return e(!1);let r=document.createElement("a"),s=URL.createObjectURL(i);r.href=s,r.download=t,r.click(),setTimeout(()=>URL.revokeObjectURL(s),1e4),e(!0)},"image/png")}var rx=n=>Object.assign(n,{thirst:100,flask:4});function cd(n){let t=n.flask??4;return n.under?"Not down here":t<1?"Your flask is empty \xB7 Fill it at any water":n.thirst>92?"You\u2019re not thirsty yet":(n.flask=t-1,n.thirst=Math.min(100,n.thirst+30),n.flask?`You drink from your flask \xB7 ${n.flask} left`:"You drink the last of your flask")}var Ah=100,sx=8;function US(n){return[[n.air<=0,12,"You ran out of air","You need air!"],[!n.hardy&&n.warmth<=0,3,"You got too cold","The cold is hurting you \xB7 Find a fire"],[n.cooties>=go,3,"Too many cooties","The cooties are hurting you \xB7 Run for the water"],[n.thirst<=0,2,"You had nothing to drink","You\u2019re parched, and it hurts \xB7 Find water"],[n.hunger<=0,1.2,"You had nothing to eat","You\u2019re starving, and it hurts \xB7 Find food"]].filter(([t])=>t)}function ld(n,t){return t>0?(n.health=Math.max(0,(n.health??Ah)-t),n.sore=sx,n.health<=0):!1}var ox=n=>Math.max(0,(n-15)*7);function ax(n,t,{fire:e=!1,roof:i=!1}={}){let r=n.health??Ah,s=US(n);if(n.health=r,n.sore=Math.max(0,(n.sore||0)-t),s.length?(n.health=Math.max(0,r-s.reduce((a,[,l])=>a+l,0)*t),n.sore=sx):!n.sore&&n.thirst>20&&n.hunger>20&&(n.health=Math.min(Ah,r+(e?2:i?1.2:.6)*t)),n.health<=0)return{died:s[0]?.[2]??"You were badly hurt"};if(r>25&&n.health<=25)return{say:"You\u2019re badly hurt \xB7 Get somewhere safe"};let o=n.trouble;return n.trouble=s[0]?.[2]??"",s.length&&n.trouble!==o?{say:s[0][3]}:{}}var cx=()=>({health:Ah,thirst:100,hunger:100,warmth:100,cooties:0,washed:0,sore:0,trouble:"",flask:0,sit:null});function lx({text:n,maker:t,made:e}){let s=document.createElement("canvas"),o=s.getContext?.("2d");if(!o)return null;s.width=768,s.height=448,o.fillStyle="#c9955c",o.fillRect(0,0,768,448);for(let m=6;m<448;m+=9)o.fillStyle=`rgba(70,38,18,${.05+.05*Math.abs(Math.sin(m*1.7))})`,o.fillRect(0,m,768,3);o.fillStyle="#2c170c",o.textAlign="center",o.textBaseline="middle";let a=[],l=92;for(;l>=26;l-=3){o.font=`600 ${l}px Georgia, serif`,a=[""];for(let m of n.split(" ")){let x=(a.at(-1)+" "+m).trim();o.measureText(x).width<=698||!a.at(-1)?a[a.length-1]=x:a.push(m)}if(a.length*l*1.18<338&&a.every(m=>o.measureText(m).width<=728))break}let c=388/2-(a.length-1)*l*1.18/2;a.forEach((m,x)=>o.fillText(m,768/2,c+x*l*1.18,728)),o.font="italic 27px Georgia, serif",o.globalAlpha=.75,o.fillText(`${t} \xB7 ${new Date(e).toLocaleDateString([],{year:"numeric",month:"long",day:"numeric"})}`,768/2,412,708);let h=new Fi(s);h.colorSpace=ln,h.anisotropy=8;let u=new ie({map:h,roughness:.9}),f=new Tn(1.5,.875),d=new Rt;for(let m of[0,1]){let x=new St(f,u);x.position.set(0,1.42,m?-.056:.056),x.rotation.y=m*Math.PI,d.add(x)}return d.dispose=()=>{h.dispose(),u.dispose(),f.dispose()},d}var hd=new Je,NS=ji(49,22),hx=new Uint8Array(16384*4);for(let n=0;n<128;n++)for(let t=0;t<128;t++){let e=213+14*Math.sin(n*2.4+1.3*Math.sin(t*Math.PI/64+n*.09))+NS()*27;hx.set([e,e,e,255],4*(t+128*n))}var Ba=new xi(hx,128,128);Ba.magFilter=$e;Ba.minFilter=ma;Ba.generateMipmaps=!0;Ba.needsUpdate=!0;var FS=new ie({map:Ba,roughness:.86}),ux=n=>new Le({color:n?8519641:16744549,transparent:!0,opacity:.52,depthWrite:!1}),fx=ux(!0),dx=ux(!1),Hn=6632735,on=10048557,ri=3421233,us=12879691,Oa=new ae,kS=new ie({color:12180696,transparent:!0,opacity:.09,roughness:.12,metalness:.15,side:Ie,depthWrite:!1}),ud=(n,t)=>(n.position.set(t.x,t.y,t.z),n.rotation.y=-t.side*Math.PI/2,n);function OS(n,t,e){let i=new St(hd,t?e?fx:dx:kS),r=ud(new Rt,n);return i.position.set(0,1.59,-1.5),i.scale.set(1.98,1.27,.018),t&&i.layers.set(1),r.add(i),r.dispose=()=>{},r}function fd(n,t=!1,e=!0){if(n.kind==="glass")return OS(n,t,e);let i=[],r=ji(n.x+11,n.z+13);function s(l,c,h,u,f,d,m=on,x=0){i.push({x:l,y:c,z:h,w:u,h:f,d,color:m,angle:x})}let o=()=>new bt([11760451,13142357,11363129,13538141,12351561][Math.floor(r()*5)]);if(n.kind==="deck"){for(let l=0;l<14;l++)s(0,-.055,(l-6.5)*3/14,2.994,.11,.204,o());for(let l of[-1,1]){s(0,-.23,l*1.39,2.99,.24,.19,Hn),s(l*1.39,-.23,0,.19,.24,2.59,Hn);for(let c of[-1,1]){let h=l*1.21,u=c*1.21,f=-n.side*Math.PI/2,d=Math.cos(f),m=Math.sin(f),x=Math.max(.37,n.y-Q(n.x+h*d+u*m,n.z+u*d-h*m)+.4);s(h,-.1-x/2,u,.235,x,.235,on),s(h,-.39,u,.258,.088,.258,ri),s(h,-.004,u,.075,.014,.075,ri),x>1&&s(l*.94,-.55,c*1.22,.93,.105,.12,Hn,-l*.8)}}}else if(n.kind==="fire"){for(let l=0;l<11;l++){let c=l/11*Math.PI*2,h=.17+.07*r();s(.62*Math.sin(c),.05,.62*Math.cos(c),h*1.15,h,h,[7828332,9078139,6644575][l%3],c*2.3)}s(0,.03,0,.95,.03,.95,2761503);for(let l of[-1,1])s(.13*l,.24,.02*l,.085,.56,.085,Hn,.62*l),s(0,.1,.16*l,.7,.095,.095,l>0?Hn:on,.06*l);s(.02,.2,0,.1,.09,.66,4860443)}else if(n.kind==="sign")s(0,.82,0,.13,2.2,.075,Hn),s(0,1.42,0,1.62,.98,.1,on),s(0,1.95,0,1.78,.075,.2,us),s(0,.06,0,.2,.16,.16,ri);else if(n.kind==="roof"){for(let l of[-1,1]){for(let c of[-1,1])s(1.395*l,1.42,1.395*c,.155,2.84,.155,Hn),s(1.16*l,2.47,1.39*c,.79,.105,.118,on,.81*l),s(.715*l,3.21,1.39*c,1.7,.15,.14,us,-.5*l);s(0,2.75,l*1.39,2.95,.18,.17,Hn),s(0,3.18,l*1.39,.12,.8,.12,on),s(l*1.39,2.8,0,.17,.2,2.96,Hn),s(.75*l,3.24,0,1.71,.135,2.99,3624784,-.5*l);for(let c=-4;c<=4;c++)s(.75*l,3.315,c*.36,1.715,.044,.04,2374720,-.5*l);s(1.49*l,2.83,0,.115,.18,3,us)}s(0,3.698,0,.18,.12,3,ri)}else if(n.kind==="gable"){for(let l=0;l<12;l++){let c=(l-5.5)*.2367,h=3.163-(Math.abs(c)-.75)*.5463+.07;s(c,(2.76+h)/2,-1.5,.232,h-2.76,.07,o())}s(0,2.86,-1.5,2.84,.1,.12,on),s(0,3.2,-1.5,.12,.62,.12,on);for(let l of[-1,1])s(.752*l,3.232,-1.55,1.73,.2,.07,us,-.5*l);s(0,3.6,-1.56,.2,.24,.08,Hn)}else if(n.kind==="door"){for(let l=0;l<5;l++)s(.142+l*.274,1.115,0,.268,2.19,.058,o());for(let l of[-1,1])s(.69,.3,l*.045,1.3,.15,.035,on),s(.69,1.93,l*.045,1.3,.15,.035,on),s(.69,1.115,l*.043,1.86,.13,.03,on,.88),s(.27,.3,l*.067,.56,.05,.014,ri),s(.27,1.93,l*.067,.56,.05,.014,ri),s(1.26,1.06,l*.062,.07,.24,.03,ri),s(1.26,1.06,l*.1,.04,.15,.05,us)}else{let c=n.kind==="rail",h=n.kind==="doorway",u=n.kind==="window",f=c?1:2.82;for(let d of[-1,1])s(d*1.416,f*.5,-1.5,.17,f,.17,Hn),s(d*1.416,.145,-1.5,.185,.23,.185,ri);if(s(0,f-.065,-1.5,3,.13,.205,us),c){s(0,.21,-1.5,2.83,.115,.105,on);for(let d of[-1,1])s(0,.57,-1.5+d*.035,2.76,.081,.065,on,.245*d);s(1.416,1.06,-1.5,.29,.12,.29,ri),s(1.416,1.255,-1.5,.205,.28,.205,16760662),s(1.416,1.43,-1.5,.285,.07,.285,ri);for(let d of[-1,1])for(let m of[-1,1])s(1.416+d*.1,1.255,-1.5+m*.1,.022,.28,.022,ri)}else{for(let d=0;d<12;d++){let m=.1125+d*.225;if(h&&d<10||u&&d>=4&&d<10){let x=h?.7:.99;for(let g of[-1,1])s(g*(1.335+x)/2,m,-1.5,1.335-x,.217,.1,o())}else s(0,m,-1.5,2.67,.217,.1,o())}if(u||h){let d=h?0:.9,m=h?.7:.99;for(let x of[-1,1])s(x*(m+.035),(2.25+d)/2,-1.5,.1,2.25-d,.185,Hn);s(0,2.29,-1.5,2*m+.25,.14,.2,on),u&&(s(0,.9,-1.5,2.31,.12,.3,us),s(0,1.55,-1.5,.058,1.32,.07,on),s(0,1.92,-1.5,2,.052,.068,on))}}}let a=new Fn(hd,t?e?fx:dx:FS,i.length);if(i.forEach(({x:l,y:c,z:h,w:u,h:f,d,color:m,angle:x},g)=>{Oa.position.set(l,c,h),Oa.rotation.set(0,0,x),Oa.scale.set(u,f,d),Oa.updateMatrix(),a.setMatrixAt(g,Oa.matrix),t||a.setColorAt(g,new bt(m))}),!t&&n.kind==="rail"){let l=new St(hd,VS);l.position.set(1.416,1.255,-1.5),l.scale.set(.207,.274,.207),a.add(l),Fa(a,1.416,1.255,-1.5,2.6),mo(a,1.416,1.6,-1.5,3.5)}if(!t&&n.kind==="sign"){let l=lx(n);l&&(a.add(l),a.addEventListener("dispose",l.dispose))}return t&&a.layers.set(1),n.kind==="door"?BS(a,n):ud(a,n)}function BS(n,t){let e=ud(new Rt,t),i=s=>-(s||0)*1.75,r=i(t.open);return n.position.set(-.69,0,-1.5),n.rotation.y=r,e.add(n),e.hang=s=>{let o=r!==i(s);return r=i(s),o},e.turn=s=>{let o=r-n.rotation.y;n.rotation.y=Math.abs(o)<.004?r:n.rotation.y+o*(1-Math.exp(-s*7))},e.dispose=()=>n.dispose(),e}var VS=new Le({color:16766846});var px="welcome",GS=Date.parse("2026-12-22T21:50:00-07:00"),HS=[{kind:"deck",x:0,z:-9,side:0},{kind:"rail",x:0,z:-9,side:0},{kind:"roof",x:0,z:-9,side:0},{kind:"fire",x:-3,z:-9,side:0},{kind:"sign",x:0,z:-6,side:0,maker:"Wren",made:GS,text:"You are welcomed and loved. Pitch your tent wherever the ground is kind; that is where you will wake. Crown Peak is north, across the water. Some peaks you save for company."}],WS=HS.reduce((n,t)=>{let{piece:e,error:i}=La(n,t,{x:t.x,z:t.z+3,yaw:0});if(i)throw Error("Welcome camp: "+i);return[...n,{...t,...e,owner:px,id:"welcome-"+t.kind}]},[]);function mx(n){let t=(a,l,c)=>n.some(h=>(!a||h.kind===a)&&h.x===l&&h.z===c),e=!t(null,0,-9),i=!t("sign",0,-6),r=!n.some(a=>Math.hypot(a.x+3,a.z+9)<(a.kind==="fire"?12:1)),s=WS.filter(a=>a.kind==="sign"?i:a.kind==="fire"?r:e),o=ii(n,0,-6);return[...s.map(a=>a.kind==="sign"&&o?{...a,y:o.y}:a),...n]}var dd=n=>n.filter(t=>t.owner!==px);var Ye=n=>document.getElementById(n),Ch="1234567890-",XS=["M2 15 13 9 30 15 19 22Z M2 15v4l17 7 11-7v-4M7 12l17 7M13 10l16 6","M4 5h24v22H4Z M4 11h24M4 16h24M4 21h24M8 5v22M24 5v22","M4 5h24v22H4Z M8 10h16v11H8Z M16 10v11M8 15h16","M4 27V5h24v22h-7V11H11v16Z M4 9h24","M3 27V11m25 16V11M2 12h28M3 24h25M4 13l23 10M4 23l23-10M23 11V5h5v6M22 5h7","M2 15 16 4 30 15M6 12v15M26 12v15M5 14h22M16 4v10M6 21l7-7M26 21l-7-7","M4 5h24v12H4Z M16 17v11 M8 9h16 M8 13h10","M16 4c1 6 7 8 7 14a7 7 0 0 1-14 0c0-4 3-5 4-9 2 2 2 4 2 6 2-2 2-7 1-11Z M5 28h22 M8 25l16 3 M24 25 8 28","M8 28V4h16v24M4 28h24M13 4v24M18.5 4v24M8 9h16M8 23h16M21 17v-2","M4 5h24v22H4Z M16 5v22M4 16h24M7 13l5-5M19 24l6-6","M3 23 16 8 29 23Z M9 16v7M13 12v11M19 12v11M23 16v7M3 27h26"];function gx(n,t,e,i,r,s=()=>{},o=()=>0){let a="farwater.structures.1",l="farwater.builder.1:"+e,c=localStorage.getItem(l);c||(c=crypto.getRandomValues(new Uint32Array(4)).join("-"),localStorage.setItem(l,c));let h=[],u=[],f=null,d="loading",m=!1,x=!1,g=0,p=0,_=!1,y=!1,v,S="",M=0,E=new Map,C=()=>mx(JSON.parse(localStorage.getItem(a)||"[]"));function b(D){if(D){f=D.revision,h=D.pieces,u=ed(h);for(let[X,$]of E)h.some(nt=>nt.id===X)||(n.remove($),$.dispose(),E.delete(X));for(let X of h)if(E.has(X.id))E.get(X.id).hang?.(X.open)&&s(X);else{let $=fd(X);n.add($),E.set(X.id,$)}M++,S=""}}function w(){b({pieces:Og(C(),c)})}window.addEventListener("storage",D=>{d==="local"&&D.key===a&&w()});function R(){let D=wr[g]==="sign"?{text:Ye("words").value}:{};return{...Dg(t,_),kind:wr[g],side:p,...D}}function z(){v&&(n.remove(v),v.dispose(),v=null),S="",M++}function F(){if(!x)return;let D=y&&td(h,t,o()),{piece:X,error:$}=y?{piece:D,error:"x"}:La(h,R(),t,i()),nt=[X?.x,X?.z,p,g,$,_,m,d,y&&(D?.id??"none")].join(":");if(S!==nt){z(),S=nt,X&&!/already here|Edge occupied/.test($||"")&&(v=fd(X,!0,!$),n.add(v)),Ye("buildHint").textContent=m?"Saving\u2026":y?D?"F takes down this "+wh[wr.indexOf(D.kind)].toLowerCase():"Look at something you built":$||"Ready to place",Ye("buildHint").classList.toggle("blocked",!!$),Ye("buildInfo").textContent=(_?"At feet":"Ahead")+"   /   "+Ig[p]+"   /   "+h.length+" of "+Kf,Ye("words").hidden=y||wr[g]!=="sign",Ye("takeDown").setAttribute("aria-pressed",y);for(let[pt,Pt]of Array.from(Ye("cuts").children).entries())Pt.setAttribute("aria-pressed",!y&&pt===g)}}function W(D=!x){x=D,Ye("ui").hidden=!1,Ye("ui").classList.toggle("building",x),Ye("workshop").hidden=!x,y=!1,x?F():z()}async function L(D=!1){if(!x||m)return;if(d==="loading")return r("Connecting to the world\u2026",2);let X=D?{undo:!0,undoId:h.findLast($=>$.mine)?.id}:y?{remove:td(h,t,o())?.id}:R();if(!(y&&!D&&!X.remove)){m=!0;try{let $;if(d==="host"){let nt=await fetch("/trail/build",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({...t,builder:c,command:X})});if(!nt.ok)throw Error();$=await nt.json(),b($.site)}else{let nt=()=>{let pt=kg(C(),X,t,i(),c);return pt.list&&localStorage.setItem(a,JSON.stringify(dd(pt.list))),w(),pt};$=navigator.locks?await navigator.locks.request(a,nt):nt()}r($.error||$.result,1.6),!D&&!y&&!$.error&&(Ye("words").value="")}catch{r(d==="host"?"Check the room connection before retrying":"Unable to save \xB7 Check browser storage")}finally{m=!1,F()}}}async function O({id:D}){try{let X;if(d==="host"){let $=await fetch("/trail/door",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({...t,builder:c,door:D})});if(!$.ok)throw Error();let nt=await $.json();b(nt.site),X=nt.result}else{let $=()=>{let nt=Fg(C(),t,i(),D);return nt.list&&localStorage.setItem(a,JSON.stringify(dd(nt.list))),w(),nt.error??nt.result};X=navigator.locks?await navigator.locks.request(a,$):$()}r(X,1.2)}catch{r("Check the room connection and try again",2)}}function G(D){if(D==="b")return W(),!0;if(!x)return!1;if(D==="escape")return W(!1),!1;if(D==="x")y=!y;else if(D==="r")p=(p+1)%4;else if(D==="q")_=!_;else if(D==="f")!y&&wr[g]==="sign"&&!Ye("words").value?.trim()?Ye("words").focus?.():L();else if(D==="z")L(!0);else if(Ch.includes(D))g=Ch.indexOf(D),y=!1;else return!1;return F(),!0}Ye("buildButton").onclick=()=>W(),Ye("words").onkeydown=D=>{D.stopPropagation(),!(D.key!=="Enter"&&D.key!=="Escape")&&(D.preventDefault(),Ye("words").blur(),D.key==="Enter"&&L())},wh.forEach((D,X)=>{let $=document.createElement("button");$.innerHTML="<b>"+Ch[X]+'</b><svg viewBox="0 0 32 32"><path d="'+XS[X]+'"/></svg>'+D,$.onclick=()=>G(Ch[X]),Ye("cuts").append($)});for(let D of Ye("workshop").querySelectorAll("[data-key]"))D.onclick=()=>G(D.dataset.key);return{draw:F,useDoor:O,door:()=>Qf(h,t,!0),turn:D=>{for(let X of E.values())X.turn?.(D)},keyDown:G,close:()=>W(!1),builder:c,start(D){d=D?"host":"local",D||w()},update(D){m||b(D)},get revision(){return f},get stamp(){return M},get walls(){return u},get pieces(){return h},floor:(D,X)=>Lg(h,D,X),onDeck:(D,X)=>ii(h,D,X),fits:D=>!h.some(X=>X.kind==="deck"&&Ia(X,D))}}var Sr=9398855,pd=13481361,Rh=3877408,Ih=15327179,Va=13218959,qS=new ie({vertexColors:!0,roughness:.92});function md(n,t){let e=new bt(t),i=n.attributes.position.count,r=new Float32Array(i*3);for(let s=0;s<i;s++)e.toArray(r,s*3);return n.setAttribute("color",new me(r,3)),n}var In=(n,t,e,i,r,s,o)=>md(new ke(1,14,10),n).scale(r,s,o).translate(t,e,i),xx=(n,t,e,i,r,s)=>md(new ke(1,10,8),n).scale(e,i,r).rotateZ(-t*.95).translate(t*.155,.6,s);function Gi(n,t,e,i,r=i){let s=new N(...t),o=new N(...e),a=o.clone().sub(s),l=md(new ue(r,i,a.length(),7),n);return l.applyQuaternion(new Sn().setFromUnitVectors(new N(0,1,0),a.normalize())),l.translate(...s.add(o).multiplyScalar(.5).toArray())}function Ph(n,t){let e=new St(On(t),qS);e.layers.set(1),n.add(e)}function yx({kind:n,mark:t}){let e=new Rt,i=new Rt;e.add(i);let r=[In(Sr,0,.88,.02,.2,.225,.5),In(Sr,0,.92,-.32,.175,.23,.24),In(Sr,0,.91,.36,.195,.23,.23),In(pd,0,.77,.02,.15,.13,.4),In(Ih,0,.93,.51,.115,.15,.09)];if(t&&r.push(In(Ih,.158,.99,-.3,.03,.055,.045)),n==="fawn")for(let d=0;d<14;d++)r.push(In(Ih,(d%2?1:-1)*.183,.92+.05*Math.sin(d*2.1),-.28+.045*d,.022,.022,.024));Ph(i,r);let s=new Rt;s.position.set(0,1.02,.55),i.add(s),Ph(s,[Gi(Ih,[0,0,0],[0,-.13,.03],.022),In(Rh,0,-.17,.035,.024,.045,.024)]);let o=new Rt;o.position.set(0,1,-.42),i.add(o);let a=[Gi(Sr,[0,-.08,.06],[0,.42,-.2],.125,.075),In(Sr,0,.48,-.26,.082,.092,.125),In(pd,0,.44,-.39,.052,.054,.1),In(Rh,0,.45,-.482,.033,.028,.022)];for(let d of[-1,1])a.push(In(Rh,d*.073,.5,-.31,.014,.018,.02),xx(Sr,d,.046,.125,.02,-.19),xx(pd,d,.03,.095,.014,-.203)),n==="buck"&&a.push(Gi(Va,[d*.045,.55,-.22],[d*.2,.78,-.17],.017,.014),Gi(Va,[d*.2,.78,-.17],[d*.18,.99,-.26],.014,.006),Gi(Va,[d*.2,.78,-.17],[d*.33,.95,-.1],.014,.01),Gi(Va,[d*.33,.95,-.1],[d*.32,1.08,-.2],.01,.005),Gi(Va,[d*.33,.95,-.1],[d*.42,1.06,-.02],.01,.005));Ph(o,a);let l=new ae;l.name="nose",l.position.set(0,.45,-.482),o.add(l);let c=[];for(let[d,m]of[[-.1,-.34],[.1,-.34],[-.11,.38],[.11,.38]]){let x=new Rt,g=m>0?1:0;x.position.set(d,.82,m),i.add(x),Ph(x,[Gi(Sr,[0,.06,0],[0,-.38,g*.07],g?.085:.062,.032),Gi(Sr,[0,-.38,g*.07],[0,-.76,g*.02],.03,.02),In(Rh,0,-.785,g*.02-.012,.029,.035,.042)]),c.push(x)}e.scale.setScalar(n==="fawn"?.58:n==="buck"?1.12:1);let h=0,u=0,f=null;return e.pose=(d,m,x)=>{let g=d.pace||0,p=d.mood==="leaving"&&g>3;u+=m*(p?9:g*5.2),f=f===null?d.lying?1:0:f+((d.lying?1:0)-f)*(1-Math.exp(-m*1.6));let _=!d.lying&&(d.mood==="drinking"||d.mood==="grazing"&&g<.1),y=_&&Math.sin(x*.37+d.id*2.3)>.86,v=_&&!y?-2.05+.05*Math.sin(x*5+d.id):p?-.12:d.mood==="watching"||d.mood==="alert"?.12:-.35;h+=(v-h)*(1-Math.exp(-m*3.2)),o.rotation.x=h;let S=Math.max(0,Math.min(1,(-h-.5)/1.5)),M=d.mood==="drinking"?.33:.27;if(o.position.set(0,1-M*S,-.42-.07*S),d.lying&&d.mood==="grazing"&&(o.rotation.x+=.02*Math.sin(x*7+d.id)*(Math.sin(x*.5+d.id)>-.7?1:0)),s.rotation.x=p?-1.5:.18*Math.max(0,Math.sin(x*2.7+d.id*4))**12,p){let E=Math.abs(Math.sin(u/2));f=0,c.forEach(C=>C.scale.y=1),i.position.y=.52*E,i.rotation.x=.13*Math.cos(u),c.forEach((C,b)=>C.rotation.x=(b<2?1:-1)*.32*E)}else{i.position.y=0,i.rotation.x=0;let E=Math.min(1,g)*.34;if(c.forEach((C,b)=>C.rotation.x=E*Math.sin(u+[0,Math.PI,Math.PI*1.5,Math.PI/2][b])),f>.001){let C=Math.min(1,f*1.5),b=Math.max(0,f*1.5-.5);i.position.y=-.31*(C+b),i.rotation.x=-.35*(C-b),c.forEach((w,R)=>{let z=R<2?C:b;w.rotation.x+=(R<2?-1.35:1.35)*z,w.scale.y=1-.55*z})}else c.forEach(C=>C.scale.y=1)}},e}function _x(n,t,e,i,r){let s="farwater.wildlife.1:"+e,o=new Map,a=null,l=[],c=0,h=0,u=Bn();function f(g,p=performance.now()){g&&u.feed(g,p)}function d(g){if(g)return;let p=[];try{p=JSON.parse(localStorage.getItem(s))||[]}catch{}a=Fm({known:p,hour:r()})}async function m(g){if(a)return Om(a,"you"),localStorage.removeItem(s),!0;try{return(await fetch("/trail/forget",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({builder:g})})).ok}catch{return!1}}function x(g,p){if(a&&(a.walls=i(),km(a,[{key:"you",x:t.x,z:t.z,under:t.under,seated:Number.isFinite(t.sit)}],g,r()),u.feed(Vm(a),performance.now()-a.left*1e3),p-c>5)){c=p;try{localStorage.setItem(s,JSON.stringify(Bm(a)))}catch{}}let _=!1;l=u.list();for(let y of l){let v=o.get(y.id);v||(v=yx(y),v.position.set(y.x,y.y,y.z),v.rotation.y=y.yaw,o.set(y.id,v),n.add(v)),v.position.x=y.x,v.position.z=y.z,v.position.y=Q(v.position.x,v.position.z);let S=Math.atan2(Math.sin(y.yaw-v.rotation.y),Math.cos(y.yaw-v.rotation.y));v.rotation.y+=zt(S,-1,1)*(1-Math.exp(-g*5));let M=Math.hypot(v.position.x-t.x,v.position.z-t.z);v.visible=M<280,_||=M<120,v.visible&&v.pose(y,g,p)}h=_?Math.floor(p*4):0}return{update:f,start:d,draw:x,forget:m,get stamp(){return h}}}var Dh={berries:{feeds:9,name:"huckleberries"},mushroom:{feeds:8,name:"golden mushroom"},root:{feeds:12,name:"biscuitroot"}},gd=2400*1e3,xd=1.9,yo=56,YS=(()=>{let n=[];for(let t=-20;t<300;t++){let e=ui(t)-ui(t-1),i=ui(t+1)-ui(t);e*i<0&&n.push({z:t,side:e>0?-1:1})}return n})(),ZS=(n,t)=>{let e=Q(n,t);return e>.75&&e<80&&!Vn(n,t,.55)&&Ji.every(i=>Math.hypot(i[1]-n,i[2]-t)>4)&&Ki(n,t).every(i=>Math.hypot(i.x-n,i.z-t)>2.5)};function Ga(n,t,e,i,r,s){let o=[];for(let a=0;o.length<r&&a<r*5;a++){let l=fe(n*31+a,71)*Math.PI*2,c=Math.sqrt(fe(n*17+a,137))*s,h=e+Math.sin(l)*c,u=i+Math.cos(l)*c;!ZS(h,u)||o.some(f=>Math.hypot(f.x-h,f.z-u)<.9)||o.push({id:`${t}:${n}:${a}`,kind:t,x:h,z:u,y:Q(h,u),turn:l,size:.8+.45*fe(a,n)})}return o}var $S=YS.map(({z:n,side:t},e)=>{let i=ui(n);for(;Math.abs(i-ui(n))<40&&Q(i,n)<1.3;)i+=t*.5;return Ga(9e5+e,"berries",i+t*2.5,n,9,4.5)}),xo=new Map;function JS(n,t){let e=n+","+t;if(xo.has(e))return xo.get(e);let i=(n&1023)<<10|t&1023,r=(n+.2+.6*fe(n,t+4001))*yo,s=(t+.2+.6*fe(n+4001,t))*yo,o=fe(n+77,t+991),a=Mn(r,s),l=Q(r,s),c=[];return l>.75&&l<80&&(a>.62&&o<.62?c=Ga(i,"mushroom",r,s,6,3.4):l<7&&o<.6?c=Ga(i,"root",r,s,5,5):a>.42&&a<=.62&&o<.5?c=Ga(i,"berries",r,s,7,4):a<=.42&&o<.3&&(c=Ga(i,o<.15?"root":"berries",r,s,5,4.5))),xo.size>400&&xo.delete(xo.keys().next().value),xo.set(e,c),c}function yd(n,t,e){let i=[],r=s=>{for(let o of s){let a=Math.hypot(o.x-n,o.z-t);a<=e&&i.push({...o,d:a})}};for(let s of $S)r(s);for(let s=Math.floor((n-e-6)/yo);s<=Math.floor((n+e+6)/yo);s++)for(let o=Math.floor((t-e-6)/yo);o<=Math.floor((t+e+6)/yo);o++)r(JS(s,o));return i.sort((s,o)=>s.d-o.d)}function Lh(n,t){for(let[e,i]of n)t-i>=gd&&n.delete(e);return n}var _d=(n,t,e,i,r)=>(Lh(n,r),yd(t,e,i).filter(s=>!n.has(s.id)));function vx(n,t,e,i,r){let s=_d(n,t,e,xd,i).find(o=>!r||o.id===r);return s?(n.set(s.id,i),s):null}var KS=new ie({vertexColors:!0,roughness:.9,side:Ie});function Sx(n,t){let e=new bt(t),i=new Float32Array(n.attributes.position.count*3);for(let r=0;r<i.length;r+=3)e.toArray(i,r);return n.setAttribute("color",new me(i,3)),n}var zh=(n,t,e,i,r,s=r,o=r)=>Sx(new oa(1,r>.03?1:0),n).scale(r,s,o).translate(t,e,i),Uh=(n,t,e,i,r,s=0)=>Sx(new ue(r*.7,r,i,6),n).toNonIndexed().rotateZ(s).translate(t,i/2,e),_o=n=>[Math.sin(n*2.4),Math.cos(n*2.4)];function Tx(n,t,e,i,r,s){let o=[],a=[],l=[],c=new bt(r),h=new bt(s),u=new bt,f=new N,d=new N,m=new N,x=new N;for(let p=0;p<n;p++){let _=(p+.5)/n,[y,v]=_o(p),S=Math.sqrt(1-(1-_)**2)*t*(.72+.4*Math.abs(Math.sin(p*7.3))),M=e*(1-_*.86)*(.8+.3*Math.abs(Math.sin(p*3.7)));x.set(y*S,M,v*S),d.set(y+.5*Math.sin(p*5.1),.35+.6*Math.sin(p*1.9),v+.5*Math.cos(p*4.3)).normalize(),m.set(-d.z,.25*Math.sin(p),d.x).normalize(),f.crossVectors(m,d).normalize();let E=i*(.8+.45*Math.abs(Math.sin(p*2.9))),C=E*.36,b=x.clone().addScaledVector(d,E),w=x.clone().addScaledVector(d,E*.45).addScaledVector(m,C).addScaledVector(f,C*.35),R=x.clone().addScaledVector(d,E*.45).addScaledVector(m,-C).addScaledVector(f,C*.35);u.copy(c).lerp(h,Math.min(1,M/e*.75+.35*Math.abs(Math.sin(p*11.7))));let z=new N(y*.55,1,v*.55).normalize();for(let F of[x,R,b,x,b,w])o.push(F.x,F.y,F.z),a.push(z.x,z.y,z.z),l.push(u.r,u.g,u.b)}let g=new ce;return g.setAttribute("position",new Vt(o,3)),g.setAttribute("normal",new Vt(a,3)),g.setAttribute("uv",new Vt(new Float32Array(o.length/3*2),2)),g.setAttribute("color",new Vt(l,3)),g}function Mx(n){let t=[Tx(150,.42,.46,.115,3099170,8822858)];for(let e=0;e<7;e++){let[i,r]=_o(e);t.push(Uh(5979946,i*.1,r*.1,.34,.011,-i*.5))}if(n)for(let e=0;e<26;e++){let[i,r]=_o(e*1.7+.3),s=(e+.5)/26,o=.14+.31*Math.sqrt(s);t.push(zh([3811939,4930173,2892624,8007509][e%4],i*o,.43-.27*s,r*o,.021))}return On(t)}function wx(n){let t=[];for(let[e,i,r]of[[0,0,.17],[.13,.06,.12],[-.07,.12,.09]])t.push(Uh(15326400,e,i,n?r:.03,.026)),n&&t.push(zh(14260789,e,r,i,.075,.042),zh(15779960,e,r-.012,i,.06,.03));return On(t)}function bx(n){let t=[];for(let e=0;e<6;e++){let[i,r]=_o(e);n&&t.push(Uh(7177552,i*.05,r*.05,.16,.009,-i*.6))}if(t.push(Tx(n?46:14,.24,n?.2:.07,.12,5074485,10139752)),n)for(let e=0;e<4;e++){let[i,r]=_o(e);t.push(Uh(8362583,i*.06,r*.06,.34+.05*e,.012));for(let s=0;s<5;s++){let[o,a]=_o(s);t.push(zh(15851658,i*.06+o*.05,.35+.05*e,r*.06+a*.05,.026,.016))}}return On(t)}var jS={berries:[Mx(!1),Mx(!0)],mushroom:[wx(!1),wx(!0)],root:[bx(!1),bx(!0)]},Ha=new ae;function Ex(n,t=85){let e=new Map,i="",r=0;for(let[s,o]of Object.entries(jS))o.forEach((a,l)=>{let c=new Fn(a,KS,160);c.count=0,c.frustumCulled=!1,c.layers.set(1),n.add(c),e.set(s+l,c)});return{draw(s,o,a,l){Lh(a,l);let c=[Math.round(s/9),Math.round(o/9),a.size,[...a.keys()].at(-1)].join();if(c!==i){i=c,r++;for(let h of e.values())h.count=0;for(let h of yd(s,o,t)){let u=e.get(h.kind+(a.has(h.id)?0:1));u.count>=160||(Ha.position.set(h.x,h.y-.02,h.z),Ha.rotation.set(0,h.turn,0),Ha.scale.setScalar(h.size*(h.kind==="berries"?1.25:1.1)),Ha.updateMatrix(),u.setMatrixAt(u.count++,Ha.matrix))}for(let h of e.values())h.instanceMatrix.needsUpdate=!0}},get stamp(){return r}}}function Ax(n){let t="farwater.picked.1:"+n,e=new Map,i=!1;return{picked:e,start(r){if(i=!r,!!i)try{for(let[s,o]of JSON.parse(localStorage.getItem(t))||[])Date.now()-o<gd&&e.set(s,o)}catch{}},save(){if(i)try{localStorage.setItem(t,JSON.stringify([...Lh(e,Date.now())]))}catch{}},update(r){if(!(!r||i)){for(let s of e.keys())r.includes(s)||e.delete(s);for(let s of r)e.has(s)||e.set(s,Date.now())}},get solo(){return i}}}var Cx=new Tn(1.6,1.7).translate(0,.85,0),QS=`
 vec3 c=(modelMatrix*vec4(0.,0.,0.,1.)).xyz;
 vec3 look=normalize(vec3(cameraPosition.x-c.x,0.,cameraPosition.z-c.z));
 vec3 side=vec3(look.z,0.,-look.x);`;function t2(n,t,e=1){return new Fe({uniforms:{...Yt,heat:n,seed:{value:t},size:{value:e}},transparent:!0,depthWrite:!1,blending:fr,vertexShader:`uniform float heat,size;varying vec2 v;void main(){v=uv;${QS}
 vec3 p=c+size*(side*position.x*(.55+.45*heat)+vec3(0.,position.y*(.3+.7*heat),0.)+look*.08);
 gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,fragmentShader:ls+`uniform float heat,seed;varying vec2 v;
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
 }`})}function e2(n,t=1){let e=t<1?9:34,i=new ce,r=new Float32Array(e*3);for(let a=0;a<r.length;a++)r[a]=Math.sin(a*127.1)*43758.5453%1;i.setAttribute("position",new me(r,3));let s=new Fe({uniforms:{time:Yt.time,heat:n,size:{value:t}},transparent:!0,depthWrite:!1,blending:fr,vertexShader:`uniform float time,heat,size;varying float k;void main(){
 vec3 s=abs(position);float life=fract(time*(.16+.2*s.x)+s.y*7.);
 vec3 p=(modelMatrix*vec4(0.,0.,0.,1.)).xyz;
 p.y+=size*(.35+life*(1.3+2.2*s.z)*(.4+.6*heat));
 float a=s.x*40.+life*(2.+3.*s.z);
 p.x+=size*sin(a)*(.1+.34*life);p.z+=size*cos(a*1.3)*(.1+.34*life);
 k=(1.-life)*smoothstep(0.,.08,life)*step(.4,heat+s.z*.5)*step(.13,heat);
 vec4 q=viewMatrix*vec4(p,1.);gl_Position=projectionMatrix*q;gl_PointSize=clamp(17./-q.z,1.2,5.);}`,fragmentShader:"varying float k;void main(){float r=length(gl_PointCoord-.5);if(r>.5||k<.02)discard;gl_FragColor=vec4(vec3(1.,.56,.17)*k*1.5,1.);}"}),o=new ea(i,s);return o.frustumCulled=!1,o}function Rx(n){let t=new Map,e=[0,1].map(()=>{let l=new Xr(16747325,0,20,1.6);return n.add(l),l}),i=null,r=()=>1;function s(l,c=1){let h={value:0},u=new Rt;u.position.set(l.x,l.y+.1,l.z);for(let m=0;m<2;m++){let x=new St(Cx,t2(h,.37+m*.41,c));x.frustumCulled=!1,x.renderOrder=3,x.scale.setScalar(1),u.add(x)}u.add(e2(h,c));let f=Na(16747066),d=new Nn(f);return d.position.y=.6,d.scale.setScalar(6.5),d.renderOrder=3,u.add(d),mo(u,0,1.4,0,10,()=>h.value*Math.max(Yt.night.value,Yt.dusk.value*.8),2.6),n.add(u),{group:u,heat:h,mat:f,a:l}}function o(l){let c=s({id:l,x:0,y:0,z:0},.27),h=new St(new ue(.02,.026,.62,7),new ie({color:5977633,roughness:.9}));return c.group.scale.setScalar(.34),h.scale.setScalar(1/.34),h.position.y=-.8,c.group.add(h),Object.assign(c,{torch:!0})}function a(l){let c=t.get(l);n.remove(c.group),c.group.traverse(h=>{h.geometry!==Cx&&h.geometry?.dispose?.(),h.material?.dispose?.()}),t.delete(l)}return{listen(l,c=()=>1){i??=lp(l),r=c},draw(l,c,h,u,f,d=[]){let m=new Set;for(let _ of za(l)){let y=br(c.get(_.id),u);if(y<=0)continue;m.add(_.id),t.has(_.id)||t.set(_.id,s(_));let v=t.get(_.id);v.heat.value+=(y-v.heat.value)*.04,v.far=Math.hypot(_.x-h.x,_.z-h.z),v.reach=Sh(c.get(_.id),u),v.flicker=v.heat.value*(.86+.09*Math.sin(f*9.1+_.x)+.07*Math.sin(f*15.7+_.z)+.05*Math.sin(f*27.3));let S=Math.max(Yt.night.value,Yt.dusk.value*.8,.16);v.mat.opacity=.42*v.flicker*S}for(let _ of d){if(_.light!=="torch")continue;let y="torch:"+_.id,v=Th(_,1.5);m.add(y),t.has(y)||t.set(y,o(y));let S=t.get(y),M=_.lightUntil?nd(_.lightUntil,u):1;S.heat.value=M,Object.assign(S.a,{x:v.x,y:v.y-.45,z:v.z}),S.group.position.set(v.x,v.y,v.z),S.far=Math.hypot(v.x-h.x,v.z-h.z),S.reach=6+7*M,S.flicker=.62*M*(.84+.1*Math.sin(f*11.3+v.x*.1)+.09*Math.sin(f*19.1)+.06*Math.sin(f*31.7)),S.mat.opacity=.3*S.flicker*Math.max(Yt.night.value,Yt.dusk.value*.8,.16)}for(let _ of[...t.keys()])m.has(_)||a(_);let x=[...t.values()].sort((_,y)=>_.far-y.far),g=Math.max(Yt.night.value,Yt.dusk.value*.8,.12);Yt.fires.value.forEach((_,y)=>{let v=x[y];v?(_.set(v.a.x,v.a.y+.55,v.a.z,v.flicker*g),Yt.reaches.value[y]=v.reach):_.set(0,-999,0,0)}),e.forEach((_,y)=>{let v=x[y];_.intensity=v?17*v.flicker*g:0,v&&(_.position.set(v.a.x,v.a.y+.85,v.a.z),_.distance=v.reach+1)});let p=x[0];return i&&bs(i,h,p&&{x:p.a.x,y:p.a.y,z:p.a.z},p?Math.min(1,p.heat.value*1.2)*r():0),x.length?Math.floor(f*12):0}}}var vd="farwater.preferences.1",Wa={all:"Everything",wind:"Wind",streams:"Water",animals:"Animals",hearth:"Fire",radio:"Radio",voices:"Friends\u2019 voices"},n2={wind:25,streams:25,hearth:25},Tr=(n,t)=>(n.sound.all*n.sound[t]/1e4)**1.6;function Nh(n={},t=!0){let e=(i,r,s,o)=>Number.isFinite(i)?Math.max(r,Math.min(i,s)):o;return{fov:e(n?.fov,45,100,62),sensitivity:e(n?.sensitivity,20,250,100),resolution:e(n?.resolution,50,100,100),sound:Object.fromEntries(Object.keys(Wa).map(i=>[i,e(n?.sound?.[i],0,150,n2[i]??100)])),invert:n?.invert===!0,gentle:n?.gentle===!0,hardy:n?.hardy===!0,high:typeof n?.high=="boolean"?n.high:t}}function Ix(n,t,e){let i=e.sensitivity/100;return[-n*.005*i,t*.004*i*(e.invert?1:-1)]}function Px(n,t,e,i,r){let s=r.high&&!i?Math.min(2560/n,Math.sqrt(3686400/(n*t))):(r.high?1640:i?808:980)/n;return Math.min(e,s,r.high?2:1)*(r.resolution/100)}function Dx(n,t,e){let i=n.ownerDocument,r=!0,s=!1,o=null;function a(){s&&(r=!1),s=!1,o=null,i.pointerLockElement===n&&i.exitPointerLock()}function l(){if(!i.pointerLockElement){r=!1,s=!0;try{n.requestPointerLock?.()?.catch(()=>{})}catch{}e("Mouse look \xB7 Esc releases the cursor")}}return i.addEventListener("pointerlockchange",()=>{i.pointerLockElement!==n?(s&&e("Click the landscape to resume mouse look"),s=!1):s||i.exitPointerLock()}),i.addEventListener("mousemove",c=>{s&&(i.pointerLockElement===n||c.target===n)&&t(c.movementX,c.movementY)}),n.addEventListener("pointerdown",c=>{if(c.pointerType==="mouse"){c.button===0&&l();return}o||(n.setPointerCapture(c.pointerId),o=c)}),n.addEventListener("lostpointercapture",c=>{c.pointerId===o?.pointerId&&(o=null)}),n.addEventListener("pointermove",c=>{c.pointerId===o?.pointerId&&(t(c.clientX-o.clientX,c.clientY-o.clientY),o=c)}),{release:a,key(c){c==="escape"&&a(),r&&/^[wasd]$/.test(c)&&l()}}}function Lx(n){let t=n.x-2.5*Math.sin(n.yaw),e=n.z-2.5*Math.cos(n.yaw),i=Q(t,e),r=0;for(let s=0;s<8;s++)r=Math.max(r,Math.abs(Q(t+1.6*Math.cos(s*.785),e+1.6*Math.sin(s*.785))-i));return i<.67||Q(n.x,n.z)<.4||r>.58?null:oo(t,e,n.yaw)?{x:t,z:e,yaw:n.yaw}:null}function zx(n){return n?Rm({x:n.x+Math.sin(n.yaw)*2.5,z:n.z+Math.cos(n.yaw)*2.5,yaw:n.yaw}):{x:0,z:0,yaw:0}}function Ux(n,t){if(jd(n,t))return!0;for(let e=0;e<6;e++)if(Q(n+Math.sin(e*1.047)*2,t+Math.cos(e*1.047)*2)<.08)return!0;return!1}function Nx(n,t=[],e=[]){if(n.swimming||n.airborne)return null;let i={x:n.x,z:n.z,sit:n.yaw,against:!1},r=po(t,n.x,n.z,3.4);if(r){let f=n.x-r.x,d=n.z-r.z||(n.x===r.x?1:0),m=Math.hypot(f,d),x=zt(m,1.55,2.2),g=r.x+f/m*x,p=r.z+d/m*x;if(ii(t,g,p)||Q(g,p)>.1)return{x:g,z:p,sit:Math.atan2(f,d),against:!1,fire:!0}}if(ii(t,n.x,n.z))return i;if(Q(n.x,n.z)<.1)return null;let s=Vn(n.x,n.z);if(!s)return i;let o=n.x-s.x,a=n.z-s.z,l=Math.hypot(o,a)||1,c=s.radius+.46,h=s.x+o/l*c,u=s.z+a/l*c;return Q(h,u)<.1||ii(t,h,u)||!Am(n.x,n.z,h-n.x,u-n.z,e)?i:{x:h,z:u,sit:Math.atan2(-o,-a),against:!0}}var i2=.05;function Fx(n,t,e){return Number.isFinite(n.sit)&&(t*=i2),n.thirst-=t*(e?.094:.04),n.hunger-=t*(e?.069:.032),n.thirst=Math.max(0,n.thirst),n.hunger=Math.max(0,n.hunger),n.thirst<=0||n.hunger<=0}var Md=[{radius:42,count:164,light:66},{radius:17,count:620,light:209}];function r2(n,t){let e=new Map,i=Math.floor(n/12),r=Math.floor(t/12);for(let[s,o]of Md.entries()){let a=o.radius+12,l=Math.ceil(a/12);for(let c=-l;c<=l;c++)for(let h=-l;h<=l;h++){let u=Math.hypot(Math.max(0,Math.abs(c)-1),Math.max(0,Math.abs(h)-1))*12;if(u>a)continue;let f=i+c,d=r+h;e.set([f,d,s].join(","),{i:f,j:d,layer:s,margin:u-o.radius})}}return e}function kx(n,t){let e=new Map,i="",r=[];return(s,o,a=!1)=>{let l=Math.floor(s/12)+","+Math.floor(o/12);if(i!==l){i=l;let h=r2(s,o);for(let[u,f]of e)h.has(u)||(t(f),e.delete(u));r=[...h].filter(([u])=>!e.has(u)).sort((u,f)=>f[1].margin-u[1].margin)}let c=performance.now();for(;r.length&&(a||performance.now()-c<1.8);){let[h,u]=r.pop();e.set(h,n(u))}for(let h of e.values()){let u=h.userData?.patch;u&&(h.visible=Math.hypot(s-u.x,o-u.z)<u.radius)}return!r.length}}function Ox(n,t,e,i){let r=i+3,s=new Float64Array(r*r),o=[],a=[];for(let l=0;l<r;l++)for(let c=0;c<r;c++)s[l*r+c]=Q(n+(c-1)*e,t+(l-1)*e);for(let l=1;l<=i+1;l++)for(let c=1;c<=i+1;c++){let h=l*r+c,u=s[h-1]-s[h+1],f=s[h-r]-s[h+r],d=Math.hypot(u,2*e,f);o.push(s[h]),a.push(u/d,2*e/d,f/d)}return{ys:o,normals:a}}function s2(){let n=document.createElement("canvas");n.width=384,n.height=768;let t=n.getContext("2d",{willReadFrequently:!0}),e=ji(14,20);t.fillStyle="#635046",t.beginPath(),t.moveTo(186,768),t.lineTo(192,6),t.lineTo(199,768),t.fill();function i(s,o,a,l,c,h,u){let f=Math.cos(l)*a,d=Math.sin(l)*a;if(t.lineWidth=c,t.strokeStyle="rgb("+u*.65+","+u+","+u*.77+")",t.beginPath(),t.moveTo(s,o),t.lineTo(s+f,o+d),t.stroke(),!!h)for(let m=0;m<11;m++){let x=e()*.94;i(s+f*x,o+d*x,a*(.12+e()*.25)*(1.15-x*.8),l+(m%2?1:-1)*(.25+e()*.81),c*.52,h-1,u*(.8+e()*.5))}}for(let s=0;s<210;s++){let o=s/210,a=16+652*o,l=s%2?-1:1,c=(9+145*Math.pow(o,.79))*(.36+.8*e()),h=e()*.55+.3*o-.25;i(192,a,c,l<0?Math.PI-h:h,3.25+e()*3,2,75+75*e()+40*(1-o))}let r=new Fi(n);return r.colorSpace=Qn,r}var Bx=new Fe({uniforms:{...Yt,tree:{value:s2()}},side:Ie,vertexShader:`varying vec2 v;varying vec3 wp;varying float k; attribute float shade;
 void main(){v=uv;wp=position;k=shade;gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);}`,fragmentShader:ls+`varying vec2 v;varying vec3 wp;varying float k;uniform sampler2D tree;
 void main(){vec4 a=texture2D(tree,v);if(a.a<.32||distance(cameraPosition,wp)<1.7)discard;
 vec3 c=mix(vec3(.05,.108,.103),vec3(.25,.392,.174),k)*(.46+a.g*1.14)*(.63+.58*v.y);
 c+=vec3(.19,.13,.038)*smoothstep(.52,1.,v.x)*v.y*k;
 if(v.y<.12)c=vec3(.24,.17,.12);
 gl_FragColor=vec4(mist(c,wp),1.);}`}),o2=new Fe({uniforms:Yt,vertexShader:`varying vec2 v; varying vec3 wp,n;
  void main(){
    v=uv;
    wp=(instanceMatrix*vec4(position,1.)).xyz;
    n=normalize(mat3(instanceMatrix)*vec3(normal.x,0.,normal.z));
    gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
  }`,fragmentShader:ls+`
  varying vec2 v; varying vec3 wp,n;
  void main(){
    vec2 p=vec2(v.x,wp.y*.048);
    float fissure=cloud(p*1.5+cloud(p*.64)*.08);
    float grainLight=.62+.42*fissure+.24*grit(p*vec2(2.,8.));
    float light=.74+.47*max(mix(dot(normalize(n),sun),dot(normalize(n),moon)*moonlight,night),0.);
    vec3 wood=mix(vec3(.115,.074,.051),vec3(.35,.255,.173),smoothstep(.28,.75,fissure));
    gl_FragColor=vec4(mist(wood*grainLight*light,wp),1.);
  }`}),Xa=new ae;function wd(n,t,e){if(t===Bx){let r=[],s=[],o=[],a=[];for(let[c,h,u,f,d,m,x,g]of e){let p=Math.cos(x)*f*.5,_=-Math.sin(x)*f*.5,y=r.length/3;r.push(c-p,h,u-_,c+p,h,u+_,c+p,h+d,u+_,c-p,h+d,u-_),s.push(0,0,1,0,1,1,0,1),o.push(g,g,g,g),a.push(y,y+1,y+2,y,y+2,y+3)}n.dispose();let l=new ce;for(let[c,h,u]of[["position",r,3],["uv",s,2],["shade",o,1]])l.setAttribute(c,new Vt(h,u));return l.setIndex(a),new St(l,t)}let i=new Fn(n,t,e.length);return t===Vx&&i.layers.set(1),e.forEach(([r,s,o,a,l,c,h,u],f)=>{Xa.position.set(r,s,o),Xa.rotation.set(0,h,0),Xa.scale.set(a,l,c),Xa.updateMatrix(),i.setMatrixAt(f,Xa.matrix)}),i.computeBoundingSphere(),i}var Vx=new ie({color:8550507,flatShading:!0,roughness:1}),oI=new Le({color:1710351,transparent:!0,opacity:.28,depthWrite:!1});function bd(n){n.traverse(t=>{t.geometry?.dispose(),t.isInstancedMesh&&t.dispose()}),n.removeFromParent()}var Fh=!1;function a2(n,t,e){let i=(Fh?[32,20,12,8,4]:[64,32,20,12,6])[e],r=dn/i,s=n*dn,o=t*dn,a=new Rt,l=new ce,c=[],h=[],u=[],{ys:f,normals:d}=Ox(s,o,r,i);for(let _=0;_<=i;_++)for(let y=0;y<=i;y++){let v=s+y*r,S=o+_*r,M=f[_*(i+1)+y];if(c.push(v,M,S),u.push(Mn(v,S)),y<i&&_<i){let E=_*(i+1)+y;h.push(E,E+i+1,E+1,E+1,E+i+1,E+i+2)}}for(let _ of[y=>y,y=>i*(i+1)+y,y=>y*(i+1),y=>y*(i+1)+i])for(let y=0;y<=i;y++){let v=_(y),S=c.length/3;c.push(c[3*v],c[3*v+1]-[.55,1.8,6,21,35][e],c[3*v+2]),u.push(u[v]),d.push(d[3*v],d[3*v+1],d[3*v+2]),y&&h.push(_(y-1),S-1,v,v,S-1,S)}if(l.setAttribute("position",new Vt(c,3)),l.setAttribute("cover",new Vt(u,1)),l.setIndex(h),l.setAttribute("normal",new Vt(d,3)),a.add(new St(l,yg)),e>2)return a;let m=[],x=[],g=[],p=ji(n+658,t);for(let{x:_,y,z:v,size:S,angle:M,shade:E,planted:C,radius:b}of fc(n,t,p,e===2?250:395)){for(let w=0;w<2;w++)m.push([_,y,v,S*(C?.53:.54),S,S,M+w*(C?1.5:1.57),E]);e===0&&g.push([_,y,v,b,S,b,M])}if(g.length&&a.add(wd(new ue(.12,1.05,.88,10,1,!0).translate(0,.44,0),o2,g)),m.length&&a.add(wd(new Tn(1,1).translate(0,.5,0),Bx,m)),e<2){for(let _=0;_<(Fh?36:140);_++){let y=s+p()*96,v=o+p()*96,S=.1+Math.pow(p(),5)*1.7,M=Q(y,v);if(M<-1||Math.hypot(y,v)<4||M>2&&M<58&&_%3)continue;let E=[y,M-.1*S,v,S,S*(.45+p()*.59),S*(.52+p()*.5),p()*6];(S<.3||Math.hypot(y+3,v+8)>5)&&x.push(E)}x.length&&a.add(wd(new sa(1,0),Vx,x))}return a}var c2=new Fe({uniforms:Yt,side:Ie,vertexShader:`attribute vec3 color,root;varying vec3 tint,wp;uniform float time;void main(){
 float dist=distance(root.xz,cameraPosition.xz);
 float visible=1.-smoothstep(uv.x*.48,uv.x,dist);
 wp=mix(root,position,visible);
 tint=color;wp.x+=visible*.068*uv.y*sin(1.55*time+wp.x*.7+wp.z*.34);
 gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);}`,fragmentShader:ls+"varying vec3 tint,wp;void main(){gl_FragColor=vec4(mist(tint,wp),1.);}"});function l2({i:n,j:t,layer:e}){let i=n*12,r=t*12,s=Md[e],o=[],a,l,c,h,u=[],f=[],d=[],m=ji(n*2+e,t+367),x=new ce;function g(_,y,v,S,M){u.push(_,y,v),f.push(...S),d.push(h,M),o.push(a,l,c)}for(let _=0;_<(Fh?s.light:s.count);_++){let y=i+m()*12,v=r+m()*12,S=Q(y,v),M=uc(y,v);if(S<.75||S>85||M<.19)continue;a=y,c=v,l=S-.13,h=s.radius*(.8+.2*m());let E=Mn(y,v),C=(.23+m()*.58)*(.25+M),b=m()*.29+.6,w=zt(1.46-E),R=[.27*w,.29,.08],z=[(.46+.32*M)*w*b,(.53+.32*M)*b,.16+.15*M],F=m()<.15,W=m(),L=W<.4?[.86,.67,1]:W<.69?[1,.78,.18]:[1,.98,.86];for(let O=0;O<6;O++){let G=y+m()*.37-.18,D=v+m()*.37-.18,X=C*(.35+m()*.86),$=m()*6.28,nt=.018+m()*.033,pt=Math.sin($)*nt,Pt=Math.cos($)*nt;if(g(G-pt,S-.12,D-Pt,R,0),g(G+pt,S-.12,D+Pt,R,0),g(G+Pt*3,S+X,D-pt*3,z,1),F&&O===1)for(let $t=0;$t<5;$t++){let Dt=$t*1.256,Z=Dt+1.05,tt=.06;g(G+Pt*3,S+X,D-pt*3,[1,.68,.1],1),g(G+Pt*3+tt*Math.cos(Dt),S+X+.044,D-pt*3+tt*Math.sin(Dt),L,1),g(G+Pt*3+tt*Math.cos(Z),S+X+.029,D-pt*3+tt*Math.sin(Z),L,1)}}}for(let[_,y,v]of[["position",u,3],["root",o,3],["color",f,3],["uv",d,2]])x.setAttribute(_,new Vt(y,v));let p=new St(x,c2);return p.layers.set(1),p.userData.patch={x:i+12/2,z:r+12/2,radius:s.radius+12*.71+5},p}function Gx(n,t=!1){Fh=t;let e=new Map,i=kx(o=>{let a=l2(o);return n.add(a),a},bd),r="",s=[];return(o,a,l=!1)=>{let c=Math.floor(o/96),h=Math.floor(a/96);if(r!==c+","+h){r=c+","+h,s=[];for(let f=-10;f<=10;f++)for(let d=-10;d<=10;d++){let m=Math.hypot(f,d);if(m>10.4)continue;let x=m<2?0:m<3?1:m<4.5?2:m<8?3:4,g=c+f+","+(h+d);e.get(g)?.l!==x&&s.push({i:c+f,j:h+d,key:g,l:x,d:m})}s.sort((f,d)=>d.d-f.d);for(let[f,d]of e)Math.hypot(d.i-c,d.j-h)>10.5&&(bd(d.obj),e.delete(f))}let u=performance.now();for(;s.length&&(l||performance.now()-u<5);){let f=s.pop(),d=e.get(f.key);d&&bd(d.obj),f.obj=a2(f.i,f.j,f.l),n.add(f.obj),e.set(f.key,f)}return i(o,a,l)&&!s.length}}var Sd=new Map;function ps(n,t,e,i,r,s){Sd.has(e)||Sd.set(e,new ie({color:e,roughness:.87}));let o=new St(t,Sd.get(e));return o.position.set(i,r,s),n.add(o),o}function yn(n,t,e,i,r,s,o,a){let l=ps(n,new ke(1,16,12),t,e,i,r);return l.scale.set(s,o,a),l}function Wn(n,t,e,i,r,s,o,a){return ps(n,new Je(s,o,a),t,e,i,r)}function kh(n,t,e,i,r){let s=new N(...e),o=new N(...i),a=ps(n,new ue(r,r,s.distanceTo(o),7),t,...s.clone().lerp(o,.5).toArray());return a.quaternion.setFromUnitVectors(new N(0,1,0),o.sub(s).normalize()),a}function Td(n,t){let e=new St(new ki(t,30),new Le({transparent:!0,opacity:.36,color:1314566,depthWrite:!1}));return e.rotation.x=-Math.PI/2,e.position.y=.038,n.add(e),e}var ds=4795425,qa=1911346,h2=15054711;function Ed(n=13065509){let t=new Rt,e=new Rt,i=[],r=[];t.add(e);let s=Td(t,.36);yn(e,n,0,1.13,0,.278,.42,.19),yn(e,n,0,1.39,.06,.26,.134,.204),yn(e,11630933,0,1.59,-.035,.15,.195,.145),yn(e,ds,0,1.61,.007,.16,.183,.151),yn(e,qa,0,1.71,0,.178,.149,.169),ps(e,new ue(.18,.18,.073,22),2900041,0,1.676,0),yn(e,9322537,0,1.428,0,.191,.075,.174);for(let l of[-1,1]){let c=new Rt,h=new Rt;c.position.set(.122*l,.88,0),h.position.set(.261*l,1.34,0),e.add(h,c),i.push(c),r.push(h),yn(c,qa,0,-.192,0,.122,.299,.133),yn(c,qa,0,-.568,0,.094,.263,.103),yn(c,ds,0,-.759,0,.104,.128,.122),yn(c,3745566,0,-.797,-.054,.107,.081,.17),Wn(c,1383200,0,-.85,-.045,.19,.038,.275),yn(h,n,.043*l,-.247,0,.105,.334,.117),yn(h,qa,.046*l,-.573,-.012,.071,.121,.081),yn(e,ds,.17*l,1.34,0,.05,.118,.205)}Wn(e,5065012,0,1.16,.218,.397,.473,.22),yn(e,7827792,0,1.353,.24,.222,.104,.149),Wn(e,7496770,0,1.096,.335,.32,.207,.084);let o=ps(e,new ue(.074,.074,.52,16),11049076,0,.938,.239);o.rotation.z=Math.PI/2;for(let l of[-1,1]){Wn(e,ds,l*.115,1.205,.38,.036,.316,.019),Wn(e,h2,l*.115,1.226,.393,.05,.042,.014);let c=ps(e,new ue(.078,.078,.034,16),ds,l*.141,.938,.239);c.rotation.z=Math.PI/2}t.stride=(l,c,h={},u=0)=>{a(l,c,h,u),h.light&&!h.swimming&&(r[1].rotation.x=h.light==="torch"?1.5:1.25,r[1].rotation.z=0)};let a=(l,c,h,u)=>{let f=h.swimming,d=h.crouch||0;if(s.visible=!f&&!h.airborne,Number.isFinite(h.sit)){e.scale.y=1,e.rotation.set(.1,0,0),e.position.y=-.71+.006*Math.sin(u*1.6),i.forEach((m,x)=>{m.rotation.x=x?1.32:1.46,r[x].rotation.x=.62,r[x].rotation.z=0});return}if(e.scale.y=1-.31*d,e.rotation.x=f?-.78*c:h.airborne?-.15:-.21*d,f){let m=u*4.8;e.position.y=(1-Math.cos(e.rotation.x))*1.54+.03*Math.sin(m),e.rotation.z=.11*Math.cos(m),i.forEach((x,g)=>{let p=m+g*Math.PI;x.rotation.x=.32*Math.sin(p*1.5),r[g].rotation.x=1.5+1.28*Math.sin(p),r[g].rotation.z=(g?1:-1)*(.45+.32*Math.cos(p))});return}if(r.forEach(m=>m.rotation.z=0),h.airborne){e.position.y=.04,e.rotation.z=0,i[0].rotation.x=.76,i[1].rotation.x=-.32,r[0].rotation.x=-.5,r[1].rotation.x=.96;return}i.forEach((m,x)=>{m.rotation.x=c*(x?1:-1)*.51*Math.sin(l),r[x].rotation.x=-m.rotation.x*.8}),e.position.y=.042*c*Math.abs(Math.sin(l)),e.rotation.z=.021*Math.sin(l*.58)};return t}function Ad(){let n=new Rt;Td(n,1.22);let t=13926950,e=16243360;for(let r of[-1,1]){let s=Wn(n,t,.63*r,.74,0,.045,2.12,2.86);s.rotation.z=r*.66,s.material.emissive.set(12871194),Zg(s.material);for(let o of[-1,1])kh(n,ds,[r*1.31,-.17,o*1.41],[0,1.65,o*1.41],.035),kh(n,e,[0,1.61,o*1.41],[r*1.68,0,o*1.79],.014)}kh(n,qa,[0,1.6,-1.6],[0,1.6,1.6],.052);for(let r of[-1,1]){let s=new ce;s.setAttribute("position",new Vt([-1.27,-.15,r*1.36,1.27,-.15,r*1.36,0,1.63,r*1.36],3)),s.computeVertexNormals();let o=ps(n,s,r===1?4666409:9785383,0,0,0);o.material.side=Ie}Wn(n,16767875,1.39,.21,1.49,.157,.29,.157);let i=new Xr(16751160,2,3);return i.position.set(1.4,.46,1.5),n.add(i),Fa(n,1.39,.3,1.49,1.5),Fa(n,0,.9,0,5),mo(n,0,2.2,0,7),n}function Hx(){let n=new Rt;Td(n,.49),Wn(n,11233596,0,.274,0,.74,.53,.62);for(let t of[-1,1])Wn(n,16044692,.24*t,.278,0,.072,.55,.64);return kh(n,ds,[.25,0,0],[.25,1.62,0],.018),Wn(n,16741947,.46,1.47,0,.42,.24,.02),Wn(n,16773327,.465,1.47,0,.135,.038,.024),Wn(n,16773327,.465,1.47,0,.038,.135,.024),n}function Wx({box:n,log:t,form:e,line:i,view:r,say:s,hold:o}){let a=!1;function l(){if(a)return i.focus();a=!0,o(),n.classList.add("open"),i.focus(),t.scrollTop=t.scrollHeight}function c(){a&&(a=!1,i.value="",i.blur(),n.classList.remove("open"),t.scrollTop=t.scrollHeight)}e.onsubmit=f=>{f.preventDefault();let d=i.value.trim();d&&s(d),c()},i.addEventListener("keydown",f=>{f.stopPropagation(),f.repeat&&!i.value&&f.key.toLowerCase()==="t"&&f.preventDefault(),f.key==="Escape"&&c()}),i.addEventListener("blur",c);let h=r.ownerDocument;h.addEventListener("pointerlockchange",()=>{h.pointerLockElement!==r&&c()});function u(f,d,m="Human"){let x=h.createElement("p"),g=h.createElement("b");for(g.className=m.toLowerCase(),g.textContent=f+(m==="Agent"?" \xB7 AI":""),x.append(g," "+d),t.append(x);t.children.length>100;)t.firstChild.remove();t.scrollTop=t.scrollHeight,setTimeout(()=>x.classList.add("read"),12e3)}return{open:l,close:c,add:u,get active(){return a}}}var Cd=n=>n&&Number.isFinite(n.x)&&Number.isFinite(n.z)&&Math.max(Math.abs(n.x),Math.abs(n.z))<1e7?n:null,Rd=(n,t)=>typeof n=="string"&&n.replace(/[\u0000-\u001f\u007f]/g," ").trim().slice(0,24)||"Waypoint "+(t+1);function qx(n){return Array.from({length:3},(t,e)=>{let i=Cd(Array.isArray(n)?n[e]:null);return i&&{x:i.x,z:i.z,name:Rd(i.name,e)}})}function Yx(n){let t=Cd(n);return t&&{x:t.x,z:t.z}}function Zx(n,t,e,i){let r=n.findIndex(s=>!s);return r>=0&&Cd({x:t,z:e})&&(n[r]={x:t,z:e,name:Rd(i,r)}),r}var $x=(n,t,e)=>{n[t]&&(n[t].name=Rd(e,t))},Oh=n=>n<1e3?Math.round(n)+" m":(n/1e3).toFixed(1)+" km";function Xx(n,t){let e=t.x-n.x,i=n.z-t.z,r=Math.hypot(e,i),s=(Math.atan2(e,i)+n.yaw)*(180/Math.PI),o=((s+180)%360+360)%360-180;return{distance:r,off:o,at:Math.max(-1,Math.min(1,o/60)),beyond:Math.abs(o)>60}}function Jx(n,t,e){let i=[...t.map((r,s)=>r&&{id:String(s+1),name:r.name,...Xx(n,r)}),e&&{id:"\u2620",name:"Where you died",...Xx(n,e)}].filter(Boolean);for(let r of i)for(r.row=0;i.some(s=>s!==r&&s.row===r.row&&Math.abs(s.at-r.at)<.24);)r.row++;return i}function Kx(n,t,e,i,r=2,s=16){let o=e/2+(t.x-n.x)/r,a=i/2+(t.z-n.z)/r,l=Math.max(s,Math.min(e-s,o)),c=Math.max(s,Math.min(i-s,a));return{x:l,y:c,off:l!==o||c!==a}}var jx=(n,t,e,i,r,s=2)=>({x:n.x+(t-i/2)*s,z:n.z+(e-r/2)*s});var et=n=>document.getElementById(n),Ae=(n,t)=>et(n).textContent=t,bo=(new URLSearchParams(location.search).get("profile")||"").trim().slice(0,24),ry="farwater.1"+(bo?"."+bo:""),Cr=window.localStorage,sy="farwater.dawn.1",Ya=Number(Cr.getItem(sy));(!Number.isSafeInteger(Ya)||Ya<=0)&&(Ya=Date.now(),Cr.setItem(sy,String(Ya)));var Zi=rp(Ya),ec=JSON.parse(Cr.getItem(ry)||"{}"),P={name:ec.name||bo||"Explorer",x:0,z:0,yaw:0,tent:ec.tent||null,kind:"Human",id:crypto.randomUUID?.()||Array.from(crypto.getRandomValues(new Uint32Array(4))).join("-")},Hi=qx(ec.marks),Wi=Yx(ec.fall),Gh=ec.eaten||{},Ze=.07,Hh=!1,Qx=0,Pn=0,Id=0,oy=0,Er=!1,vo=0;P.thirst=100;P.hunger=100;P.health=100;P.flask=4;P.sit=null;var Bh=0;function Ar(){Cr.setItem(ry,JSON.stringify({name:P.name,tent:P.tent,eaten:Gh,marks:Hi,fall:Wi}))}var Pe=new Qo,ge=new Xe(62,1,.055,2400),Mi=ge.clone();function f2(){try{return new lh({antialias:!1,powerPreference:"high-performance"})}catch(n){throw Ae("progress","WebGL 2 required \xB7 Enable hardware acceleration and reload"),n}}var oi=f2();oi.domElement.id="view";document.body.prepend(oi.domElement);var ay=et("view"),Nd=new Un(800,450),cy=oi.getContext(),ty=cy.getExtension("WEBGL_debug_renderer_info"),wo=!ty||/swiftshader|llvmpipe|software/i.test(cy.getParameter(ty.UNMASKED_RENDERER_WEBGL)),Fd=innerWidth>750&&!wo,jt=Nh({},Fd);try{jt=Nh(JSON.parse(Cr.getItem(vd)),Fd)}catch{}var xs=jt.high;for(let n in Wa){let t=document.createElement("label"),e=document.createElement("output"),i=document.createElement("input");e.id="vol-"+n+"-value",Object.assign(i,{id:"vol-"+n,type:"range",min:0,max:150,step:5}),t.htmlFor=i.id,t.append(Wa[n]+" ",e),i.oninput=()=>ys({...jt,sound:{...jt.sound,[n]:Number(i.value)}}),et("volumes").append(t,i)}function ly(){for(let n of["fov","sensitivity","resolution"])et(n).value=jt[n],et(n+"Value").textContent=jt[n]+(n==="fov"?"\xB0":"%");for(let n in Wa)et("vol-"+n).value=jt.sound[n],et("vol-"+n+"-value").textContent=jt.sound[n]?jt.sound[n]+"%":"Off";et("invert").checked=jt.invert,et("gentle").checked=jt.gentle,P.gentle=jt.gentle,et("hardy").checked=jt.hardy,P.hardy=jt.hardy,et("quality").textContent="Graphics \xB7 "+(xs?"High":"Light")}function ys(n){let t=jt.high!==n.high||jt.resolution!==n.resolution;jt=n,xs=jt.high,ly(),t?kd():ge.fov!==jt.fov&&(ge.fov=jt.fov,ge.updateProjectionMatrix(),Mi.fov=ge.fov,Mi.updateProjectionMatrix());try{Cr.setItem(vd,JSON.stringify(jt))}catch{Zt("Settings apply for this visit only")}}for(let n of["fov","sensitivity","resolution"])et(n).oninput=t=>ys({...jt,[n]:Number(t.target.value)});et("gentle").onchange=n=>ys({...jt,gentle:n.target.checked});et("hardy").onchange=n=>ys({...jt,hardy:n.target.checked});et("invert").onchange=n=>ys({...jt,invert:n.target.checked});et("forget").onclick=async()=>{let n=await ic.forget(Ht.builder);Qe.close(),Zt(n?"The animals no longer know you":"That did not go through \xB7 Try again",3)};et("defaults").onclick=()=>ys(Nh({},Fd));ly();function kd(){let n=innerWidth,t=innerHeight;ge.fov=jt.fov,ge.aspect=n/t,ge.updateProjectionMatrix(),Mi.copy(ge),Mi.layers.set(0),oi.setPixelRatio(Px(n,t,devicePixelRatio,wo,jt)),oi.setSize(n,t),oi.getDrawingBufferSize(Yt.size.value),Nd.setSize(Math.round(Yt.size.value.x*.58),Math.round(Yt.size.value.y*.58)),Ae("quality","Graphics \xB7 "+(xs?"High":"Light"))}window.onresize=kd;kd();var Od=new St(new ke(1200,32,20),qf);Od.frustumCulled=!1;Od.renderOrder=-10;Pe.add(Od);var nc=new St(new Tn(3800,3800).rotateX(-Math.PI/2),_g);nc.frustumCulled=!1;nc.renderOrder=2;Pe.add(nc);Yt.mirror.value=Nd.texture;var Ka=new Ks(16768938,2.1);Ka.position.copy(Yt.sun.value);var Dd=new la(16775410,12042206,1.62),Ld=new Ks(11783935,0);Pe.add(Dd,Ka,Ld);ge.layers.enable(1);var hy=Gx(Pe,wo||innerWidth<750),Za=Ed(),Bd=Ad();Pe.add(Za,Bd);var qi=!1,Mo=1,$a=new Map,Ja=[],ja,zd,Wh="",$i={},bi=[0,0];function Zt(n,t=4){oy=performance.now()+t*1e3,Ae("notice",n)}function Vd(n,t){n.visible=!!t,t&&(n.position.set(t.x,Q(t.x,t.z),t.z),n.rotation.y=t.yaw)}function uy(n,t,e=0){Object.assign(P,{x:n,z:t,yaw:e,sit:null}),au(P,Q(n,t)),qi=!1,Ze=.07,Mo=1,hy(n,t,!0),vo=0,Wh=""}function Gd(n=!1){let t=P.tent;n&&Object.assign(P,cx());let e=zx(t);uy(e.x,e.z,e.yaw)}function d2(n){Wi={x:P.x,z:P.z},Ar(),Gd(!0),Zt(n+" \xB7 You woke at "+(P.tent?"your tent":"First Light"),6)}var Ht=gx(Pe,P,bo,()=>Array.from(ci.values(),n=>n.data),Zt,n=>{if(!Er||!Xn)return;let[t,e]=Rn(n),i=Math.hypot(t-P.x,e-P.z);if(i>45)return;let r=((t-P.x)*Math.cos(P.yaw)-(e-P.z)*Math.sin(P.yaw))/Math.max(1.5,i);Bg(Xn,n.open,{gain:.6*(jt.sound.all/100)**1.6/(1+(i/4)**2),side:.7*r})},()=>Ze),ic=_x(Pe,P,bo,()=>Ht.walls,()=>Zi.read().hour);Gm(Pe);var Yi=Qm(Pe,P,()=>Ht.walls,()=>Zi.read().hour),rc=lg(Pe,P,()=>Zi.read().hour),Jh=bg(Pe,P,()=>Zi.read().hour),sc=Tm(Pe,P,(n,t)=>Ht.floor(n,t)),gs=tx(Pe,P,(n,t)=>Ht.floor(n,t)),li=Eg(Pe,P,{pieces:()=>Ht.pieces,box:et("player"),tube:et("tube"),label:et("songLine"),finished:n=>Kh({ended:n}),toast:Zt,loud:()=>Tr(jt,"radio")}),fy=Ex(Pe,xs?85:45),wi=Ax(bo),Qa=null,tc=null,Si=null,dy=0,ai=new Map,py=Rx(Pe),my=Wg(Pe),gy="farwater.fires.1";try{for(let[n,t]of JSON.parse(Cr.getItem(gy))||[])ai.set(n,t)}catch{}function xy(n){if(n){ai.clear();for(let[t,e]of n)ai.set(t,Date.now()+e)}}Vd(Bd,P.tent);Gd();function yy(){if(P.airborne||P.swimming)return Zt("Stand on dry ground to pitch your tent");let n=Lx(P);if(!n)return Zt("Find flat, dry ground clear of trunks");if(!Ht.fits(n))return Zt("Leave room for the deck");P.tent=n,Vd(Bd,P.tent),Ar(),Ud(),Zt("Camp saved \xB7 You\u2019ll return here next time")}function Xh(){let n=Math.round(P.x/68)+":"+Math.round(P.z/68);if(n!==Wh||Date.now()-(Xh.time||0)>5e3){Xh.time=Date.now(),Wh=n,Ja=Ki(P.x,P.z).filter(t=>!Gh[t.id]||Date.now()-Gh[t.id]>12e4);for(let[t,e]of $a)Ja.find(i=>i.id===t)||(Pe.remove(e),$a.delete(t));for(let t of Ja)if(!$a.has(t.id)){let e=Hx();e.position.set(t.x,t.y,t.z),Pe.add(e),$a.set(t.id,e)}}ja=null;for(let t of Ja)Math.hypot(t.x-P.x,t.z-P.z)<3&&(ja=t);tc=P.under||P.airborne?null:_d(wi.picked,P.x,P.z,xd,Date.now())[0],Si=P.under||P.airborne?null:po(Ht.pieces,P.x,P.z),Qa=P.under||P.airborne?null:Ht.door(),zd=!P.under&&!P.airborne&&Ux(P.x,P.z),performance.now()>oy&&Ae("notice",P.under?"":Qa?"E  \xB7  "+(Qa.open?"Close the door":"Open the door"):ja?"E  \xB7  Eat provisions":tc?"E  \xB7  Eat "+Dh[tc.kind].name:wy()?"E  \xB7  Radio"+(li.song?" \xB7 "+uo(li.song):""):Si?"E  \xB7  "+(ai.get(Si.id)>Date.now()?"Add wood"+(P.light==="torch"?"":"   \xB7   L  \xB7  Light a torch"):"Light the fire"):zd?"E  \xB7  Drink water":m2())}var p2=new Map;function m2(){let n=Pg(p2,Ht.pieces,P.x,P.z,performance.now());if(!n)return"";let{text:t,maker:e,made:i}=n;return`\u201C${t}\u201D  \u2014 ${e}, ${new Date(i).toLocaleDateString([],{month:"long",day:"numeric",year:"numeric"})}`}var _y=0,Pd=0;function g2(){if(Date.now()<_y)return Zt("Click. Click. Nothing",1.2);let n=Date.now(),t=Si&&br(ai.get(Si.id),n)>.13;Zt(Gg(P,P.light==="torch"?t?"torch":"off":t?"torch":"flashlight",Ht.pieces,ai,n),2)}async function x2({id:n}){if(wi.solo){Zt(Vg(ai,n,Date.now()),2),Cr.setItem(gy,JSON.stringify([...ai]));return}try{let t=await fetch("/trail/tend",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({...P,builder:Ht.builder})});if(!t.ok)throw Error();let{result:e,fires:i}=await t.json();xy(i),Zt(e,2)}catch{Zt("Check the room connection and try again",2)}}async function y2({id:n,kind:t}){let e=t;if(wi.solo)e=vx(wi.picked,P.x,P.z,Date.now(),n)?.kind;else try{let i=await fetch("/trail/pick",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({...P,builder:Ht.builder,plant:n})});if(!i.ok)throw Error();let{plant:r,picked:s}=await i.json();wi.update(s),e=r}catch{return Zt("Check the room connection and try again",2)}if(!e)return Zt("Someone picked it first",2);P.hunger=Math.min(100,P.hunger+Dh[e].feeds),wi.save(),Zt("You ate "+Dh[e].name,2)}function vy(){P.under||P.airborne||(Xh(),Qa?Ht.useDoor(Qa):ja?(P.hunger=100,Gh[ja.id]=Date.now(),Ar(),Wh="",Zt("Provisions collected \xB7 Food replenished",2)):sc.near()?My():tc?y2(tc):wy()?v2():Si?x2(Si):zd?(rx(P),Zt("Fresh water \xB7 Your flask is full",2)):Zt("Look for berries, an orange flag or the water\u2019s edge",3))}et("thanks").ontoggle=async()=>{if(!(!et("thanks").open||et("creditList").children.length))try{let n=await(await fetch("sounds/credits.json")).json();et("creditList").append(...[...n.map(Ag),"Radio: whoever each song is by, through YouTube\u2019s own player","Wind, water, owls and the fire: made in code for Farwater"].map(t=>Object.assign(document.createElement("li"),{textContent:t})))}catch{et("thanks").open=!1}};async function _2(){let n=sc.near(),t=n&&Math.cos(Math.atan2(P.x-n.x,P.z-n.z)-P.yaw);if(n&&t>.6)return My("snack");if(Yi.solo)return Zt(Yi.toss(),3);try{let e=await fetch("/trail/toss",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({...P,builder:Ht.builder})}),{result:i,snacks:r}=await e.json();Yi.update(null,r),Zt(i,3)}catch{}}async function My(n="pet"){try{let t=await fetch("/trail/"+n,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({...P,builder:Ht.builder})});Zt((await t.json()).result,3)}catch{}}function wy(){let n=li.near();return n!==!1&&!wi.solo&&(!Si||n<Math.hypot(Si.x-P.x,Si.z-P.z))}function qh(n=""){let{song:t,next:e,away:i}=li;Ae("playing",t?`${uo(t)}, from ${t.by}${t.words?": \u201C"+t.words+"\u201D":""}`:"The radio is quiet."),Ae("waiting",e.length?"Next: "+e.map(r=>`${uo(r)} (${r.by})`).join(" \xB7 "):""),Ae("radioNote",n||(t&&!Er?"Your sound is off. Close this and click the speaker at the top right to listen.":"")),Ae("tuneOut",i?"Listen again":"Not for me"),et("skipSong").hidden=et("radioOff").hidden=et("tuneOut").hidden=!t}function v2(){oc("radio","Radio by the fire"),qh(),et("song").focus()}async function Kh(n){try{let t=await fetch("/trail/radio",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({...P,builder:Ht.builder,...n})});if(!t.ok)throw Error();let{result:e,radio:i}=await t.json();return li.update(i),n.ended||qh(e),e}catch{n.ended||qh("Check the room connection and try again")}}et("tuneForm").onsubmit=async n=>{n.preventDefault();let t=et("song").value.trim();if(!t)return;et("putOn").disabled=!0;let e=await Kh({link:t.slice(0,300),words:et("why").value});et("putOn").disabled=!1,/^You put on| is (next|number)/.test(e||"")&&(et("song").value=et("why").value="",li.tune(!0),Er||et("sound").click(),Qe.close(),Zt(e,4))};et("skipSong").onclick=()=>Kh({tune:"next"});et("radioOff").onclick=()=>Kh({tune:"off"});et("tuneOut").onclick=()=>{li.tune(li.away),qh()};function by(){if(Number.isFinite(P.sit)){P.sit=null;return}let n=Nx(P,Ht.pieces,Ht.walls);if(!n)return Zt("Find dry ground to sit");Object.assign(P,{x:n.x,z:n.z,yaw:n.sit,sit:n.sit}),Zt(n.fire?"Settled by the fire \xB7 Move to stand":n.against?"Settled against the fir \xB7 Move to stand":"Seated \xB7 Move to stand",3)}et("rest").onclick=by;function Sy(){Hh=!Hh}et("camera").onclick=Sy;et("camp").onclick=yy;et("act").onclick=vy;var Yh=!1;et("photo").onclick=()=>Yh=!0;et("sip").onclick=()=>Zt(cd(P),3);var Qe=et("sheet"),Hd=Dx(ay,(n,t)=>{let[e,i]=Ix(n,t,jt);P.yaw+=e,Ze=zt(Ze+i,-1.13,1.18)},n=>Zt(n,2));et("another").onclick=()=>{let n=et("newname").value.trim();if(!n)return;let t=new URL(location.href);t.searchParams.set("profile",n),window.open(t,"_blank","noopener")};function oc(n,t){ac.close(),Ht.close(),Hd.release(),qi=!1,$i={},bi=[0,0],Qe.classList.toggle("adjust",n==="options");for(let e of["social","map","guide","options","radio"])et(e+"Page").hidden=e!==n;Ae("title",t),Qe.open||Qe.showModal(),Qe.scrollTop=0,n==="map"&&(Zh(),$h())}et("help").onclick=et("guide").onclick=()=>oc("guide","Field guide");et("mapBtn").onclick=()=>oc("map","Basin map");et("people").onclick=()=>oc("social","Explorers");et("close").onclick=()=>Qe.close();et("back").onclick=()=>{Gd(),Qe.close()};et("quality").onclick=()=>ys({...jt,high:!xs});et("options").onclick=()=>oc("options","Settings");et("done").onclick=()=>Qe.close();var ms=0,ey="",M2=new bt(16768938),w2=new bt(16754024),b2=new bt(16775410),S2=new bt(10009343);function T2(){let n=Zi.read(),{x:t,y:e,z:i,night:r,dusk:s,drift:o,moon:a}=ap(n,ms);Yt.cloudDrift.value=o,Yt.sun.value.set(t,e,i).normalize(),Yt.night.value=r,Yt.dusk.value=s,Ka.position.copy(Yt.sun.value),Ka.color.copy(M2).lerp(w2,s),Ka.intensity=(2.1-1.15*s)*(1-r),Yt.moon.value.set(a.x,a.y,a.z).normalize(),Yt.moonAge.value=a.age,Yt.moonlight.value=a.light,Ld.position.copy(Yt.moon.value),Ld.intensity=.52*r*a.light,Dd.color.copy(b2).lerp(S2,r),Dd.intensity=1.62-(1.18+.37*(1-a.light))*r-.23*s,$g({night:r,dusk:s});let l=ip(n)+[""," \xB7 Evening preview"," \xB7 Morning preview"][ms];return l!==ey&&(Ae("worldTime",l),ey=l),ms+"/"+Math.floor(n.hour*600)}et("light").onclick=()=>{ms=(ms+1)%3,Ae("light",["Evening light","Morning light","Live sky"][ms]),Zt(["Live sky","Evening preview \xB7 Only you","Morning preview \xB7 Only you"][ms],3),Qe.close()};var Xn,Ty;et("sound").onclick=()=>{Xn||(Xn=new AudioContext,py.listen(Xn,()=>Tr(jt,"hearth")),Yi.listen(Xn,()=>Tr(jt,"animals")),rc.listen(Xn,()=>Tr(jt,"animals")),gs.listen(Xn,()=>Tr(jt,"animals")),Ty=Ep(Xn,n=>Tr(jt,n)),So.listen(Xn)),Er=!Er,Er?Xn.resume():Xn.suspend(),et("audioIcon").setAttribute("d","M3 9H7L13 4V20L7 15H3Z"+(Er?"M17 8Q21 12 17 16M20 5Q26 12 20 19":"M17 9L22 14M17 14L22 9"))};window.addEventListener("keydown",n=>{if(Qe.open||n.metaKey||n.altKey||n.ctrlKey&&n.key!=="Control")return;let t=n.key.toLowerCase();if(t===" "&&(n.preventDefault(),n.repeat||(qi=!0)),t==="h"&&(et("ui").hidden=!et("ui").hidden),t==="escape"&&(et("ui").hidden=!1),!n.repeat){if(Hd.key(t),Ht.keyDown(t)){n.preventDefault();return}if(t==="k"&&Sy(),t==="v"&&So.press(),t==="t"||t==="enter"){n.preventDefault(),ac.open();return}t==="p"&&yy(),t==="x"&&by(),t==="e"&&vy(),t==="j"&&(Yh=!0),t==="f"&&Zt(cd(P),3),t==="g"&&_2(),t==="l"&&g2(),t==="m"&&et("mapBtn").click(),t==="o"&&et("options").click(),t==="?"&&et("help").click()}$i[t]=!0});window.addEventListener("beforeunload",n=>{$i.control&&(n.preventDefault(),n.returnValue="")});window.onkeyup=n=>{delete $i[n.key.toLowerCase()],n.key.toLowerCase()==="v"&&So.release()};window.onblur=()=>{So.release(),Hd.release(),qi=!1,$i={},bi=[0,0]};for(let[n,t]of[["lift"," "],["dive","c"]]){let e=et(n);e.onpointerdown=i=>{i.preventDefault(),e.setPointerCapture(i.pointerId),$i[t]=!0,t===" "&&(qi=!0)},e.onlostpointercapture=()=>delete $i[t],e.oncontextmenu=i=>i.preventDefault()}var Xi=et("pad");Xi.onpointerdown=n=>{Xi.setPointerCapture(n.pointerId),Xi.onpointermove(n)};Xi.onpointermove=n=>{if(!Xi.hasPointerCapture(n.pointerId))return;let t=Xi.getBoundingClientRect(),e=n.clientX-t.left-51,i=n.clientY-t.top-51,r=Math.max(35,Math.hypot(e,i));bi=[e/r,-i/r],Xi.firstChild.style.transform="translate("+35*bi[0]+"px,"+-35*bi[1]+"px)"};Xi.onlostpointercapture=()=>{bi=[0,0],Xi.firstChild.style.transform=""};for(let[n,t,e,i]of Ji){let r=document.createElement("button");r.textContent=n,r.onclick=()=>{uy(t,e,i),Qe.close(),Zt(n,2)},et("places").append(r)}function Zh(){let n=et("atlas").getContext("2d"),t=P.x/2,e=P.z/2,i=n.createImageData(520,420);for(let o=0;o<420;o++)for(let a=0;a<520;a++){let l=(a-260+t)*2,c=(o-210+e)*2,h=Q(l,c),u=zt((Q(l+3,c)-h)*.11+.9,.58,1.26),f=h<=0?[55,121,144]:h>152?[226,232,221]:h>74?[159,147,126]:Ue(l*.008+31,c*.008)>.54?[76,110,75]:[155,162,98];h>0&&h%20<1.1&&(u*=.8);let d=(o*520+a)*4;for(let m=0;m<3;m++)i.data[d+m]=f[m]*u;i.data[d+3]=255}n.putImageData(i,0,0),n.shadowColor="black",n.shadowBlur=4,n.font="bold 14px system-ui";function r(o,a,l,c="#fff"){n.fillStyle=c,n.fillText(l,o/2-t+255,a/2-e+215)}for(let[o,a,l]of Ji)o==="Loch Sentinel"?r(-400,190,o):r(a+15,l-25,o);for(let o of Ja)r(o.x,o.z,"\u25C6","#ff9a38");for(let{data:o}of ci.values())r(o.x,o.z,o.name,"#abfbff");n.font="22px sans-serif";for(let o of Ht.pieces)o.kind==="deck"&&r(o.x,o.z,"\u25AA","#acedda");P.tent&&r(P.tent.x,P.tent.z,"\u25B2","#ffda72");let s=(o,a,l)=>{let c=Kx(P,o,520,420);n.textAlign="center",n.fillStyle=l,n.font="bold 20px system-ui",n.fillText(a,c.x,c.y+7),n.font="bold 13px system-ui",o.name&&n.fillText(o.name,Math.max(60,Math.min(460,c.x)),c.y>380?c.y-14:c.y+24),n.textAlign="left",n.font="22px sans-serif"};Hi.forEach((o,a)=>o&&s(o,"\u2460\u2461\u2462"[a],"#ffe27a")),Wi&&s(Wi,"\u2620","#fff"),r(P.x,P.z,"\u25CF"),n.fillStyle="white",n.fillText("\u2191 N",15,31)}var E2=(n,t,e)=>{for(;n.children.length<t;)n.append(e());for(;n.children.length>t;)n.lastChild.remove();return[...n.children]};function $h(){let n=et("marks");n.replaceChildren(),Hi.forEach((e,i)=>{if(!e)return;let r=document.createElement("div"),s=document.createElement("input"),o=document.createElement("button");s.value=e.name,s.maxLength=24,s.setAttribute("aria-label","Name of waypoint "+(i+1)),s.onchange=()=>{$x(Hi,i,s.value),Ar(),Zh(),$h()},o.textContent="Remove",o.onclick=()=>{Hi[i]=null,Ar(),Zh(),$h()},r.append("\u2460\u2461\u2462"[i]+" ",s," "+Oh(Math.hypot(e.x-P.x,e.z-P.z))+" ",o),n.append(r)});let t=Hi.filter(e=>!e).length;Ae("markHint",t?"Click the map to save a place. "+t+" of 3 left.":"All three are in use. Remove one to save another."),et("markHere").disabled=!t}function Ey(n,t){Zx(Hi,n,t)<0||(Ar(),Zh(),$h())}et("atlas").onclick=n=>{let t=et("atlas").getBoundingClientRect(),e=jx(P,(n.clientX-t.left)*520/t.width,(n.clientY-t.top)*420/t.height,520,420);Ey(e.x,e.z)};et("markHere").onclick=()=>Ey(P.x,P.z);function A2(){let n=Jx(P,Hi,Wi),t=E2(et("pointers"),n.length,()=>document.createElement("span"));n.forEach((e,i)=>{let r=t[i];r.style.left=50+e.at*46+"%",r.style.top=e.row*40+"px",r.className=(e.id==="\u2620"?"skull":"")+(e.beyond?" beyond":"");let s=(e.beyond&&e.off<0?"\u2039 ":"")+(e.id==="\u2620"?"\u2620":"\u2460\u2461\u2462"[e.id-1])+(e.beyond&&e.off>0?" \u203A":"");r.firstChild||r.append(document.createElement("b"),document.createElement("i"));let[o,a]=r.children;o.textContent!==s&&(o.textContent=s),a.textContent!==Oh(e.distance)&&(a.textContent=Oh(e.distance)),r.title=e.name})}function Ud(){Wi&&Math.hypot(Wi.x-P.x,Wi.z-P.z)<4&&(Wi=null,Ar(),Zt("This is where you died",3));let{x:n,z:t,yaw:e}=P,i=Q(n,t),r=(Math.round(-e*180/Math.PI)%360+360)%360,s=Ji.slice().sort((a,l)=>Math.hypot(n-a[1],t-a[2])-Math.hypot(n-l[1],t-l[2]))[0];Ae("region",hc(n,t)?"Loch Sentinel":Math.hypot(n-s[1],t-s[2])>300?"Backcountry":s[0]),Ae("bio",eu(n,t)+"  \xB7  "+Math.round(1840+Math.max(i,0)).toLocaleString()+" m"),Ae("bearing",["N","NE","E","SE","S","SW","W","NW"][Math.round(r/45)%8]+"   "+String(r).padStart(3,"0")+"\xB0"),Ae("status",P.tent?"\u25B3  Camp   "+Math.round(Math.hypot(P.tent.x-n,P.tent.z-t))+" m":"No camp yet"),et("health").value=P.health,et("water").value=P.thirst;let o="\u25CF".repeat(P.flask)+"\u25CB".repeat(4-P.flask);et("flask").textContent!==o&&Ae("flask",o),et("food").value=P.hunger,et("warm").hidden=!(P.warmth<99),et("warmth").value=P.warmth,et("frost").style.opacity=Math.max(0,Math.min(1,(35-P.warmth)/35)),Xh()}var Ay=ph(),ci=new Map,Wd=new BroadcastChannel("farwater1"),Vh=!1,ny=new Set;function Cy(n){if(n.id===P.id)return;let t=ci.get(n.id);if(!t){let s=Ed(n.kind==="Agent"?2125682:5527962),o=Ad(),a=document.createElement("span");a.append(document.createElement("b"),document.createElement("q")),et("labels").append(a),Pe.add(s,o),t={avatar:s,s:o,tag:a,clock:n.moved===void 0?ph():Ay,track:dh(14,n.kind==="Agent"?5.6:14),walked:0},ci.set(n.id,t),s.position.set(n.x,0,n.z)}t.data=n;let e=n.moved??performance.now();n.moved===void 0&&t.clock.hear(e,performance.now()),t.track.push(e,n),t.at=performance.now();let[i,r]=t.tag.children;i.textContent=n.name+(n.kind==="Agent"?" \xB7 AI":"")+(n.resting?n.following?" \xB7 lost in thought":" \xB7 resting":""),r.textContent&&performance.now()>t.quiet&&(r.textContent=""),Vd(t.s,n.tent),n.say&&Date.now()-n.say.when<15e3&&!ny.has(n.say.id)&&(ny.add(n.say.id),ac.add(n.name,n.say.text,n.kind),r.textContent=n.say.text,n.say.voiced&&So.heard({id:n.id,at:()=>t.data},n.say.id),t.quiet=performance.now()+9e3)}Wd.onmessage=n=>Cy(n.data);et("nickname").value=P.name;et("nickname").onchange=()=>{P.name=et("nickname").value.trim()||"Explorer",Ar()};var ac=Wx({box:et("talk"),log:et("log"),form:et("chat"),line:et("line"),view:ay,hold(){et("ui").hidden=!1,qi=!1,$i={},bi=[0,0]},say:Ry});et("speak").onclick=()=>ac.open();var So=Cp({say:Ry,toast:Zt,mark:n=>Ae("mic",n),loud:()=>Tr(jt,"voices")});function Ry(n){P.say={text:n,when:Date.now(),id:crypto.randomUUID?.()||Array.from(crypto.getRandomValues(new Uint32Array(4))).join("-")},ac.add(P.name,n,"self"),Wd.postMessage(P)}async function Iy(){try{let n=performance.now(),t=await fetch("/trail/sync",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({...P,builder:Ht.builder,revision:Ht.revision})});if(!t.ok)throw Error();let{players:e,site:i,picked:r,fires:s,wildlife:o,dogs:a,moved:l,small:c,snacks:h,ducks:u,fish:f,oogles:d,caught:m,radio:x,elapsedMs:g}=await t.json();Zi.sample(g,n),Ay.hear(l,performance.now()),e.forEach(Cy),Ht.update(i),ic.update(o,l),sc.update(a,l),Yi.update(c,h,l),rc.update(u,l),Jh.update(f,l),gs.update(d,l);let p=gs.got(m);if(p==="snatch")P.light=P.lightUntil=null,_y=Date.now()+4e3,Zt("Something drank your light",3);else if(p){let _=jg(P);ld(P,8),Zt(_?"Covered in cooties! Run for the water!":`Cooties! ${P.cooties} of ${go} \xB7 Wash them off in the lake`,4)}wi.update(r),xy(s),li.update(x),Vh=!0}catch{Vh=!1}setTimeout(Iy,Vh?260:4500)}async function C2(){let n=await Kd(location.protocol,Zi);Ht.start(n),ic.start(n),Yi.start(n),rc.start(n),Jh.start(n),wi.start(n),n&&Iy()}C2();setInterval(()=>{Wd.postMessage(P);for(let[t,e]of ci)performance.now()-e.at>5500&&(Pe.remove(e.s,e.avatar),e.tag.remove(),ci.delete(t));let n=[...ci.values()].map(t=>t.data.name+" ("+t.data.kind+")");Ae("count",n.length+1),Ae("roster",[P.name+" (you)",...n].join(" \xB7 ")),Ae("mode",Vh?"Connected to the shared trail host":"Local trail \xB7 Open another tab here to meet. Separate devices need the shared host.")},220);function R2(n){let t=w=>$i[w]?1:0;P.yaw+=(t("arrowleft")-t("arrowright"))*n*1.55;let e=t("w")-t("s")+t("arrowup")-t("arrowdown")+bi[1],i=t("d")-t("a")+bi[0],r=Math.hypot(e,i),s=Math.sin(P.yaw),o=Math.cos(P.yaw),a=Ht.floor(P.x,P.z),l=0,c=t("c")||t("control");if((r>.01||qi)&&!Qe.open&&(P.sit=null),r>.01&&!Qe.open){let w=(i*o-e*s)/r,R=(-i*s-e*o)/r,z=Q(P.x+w,P.z+R)-a,F=n*(a<-.75?3.9:c?1.85:t("shift")||Math.hypot(...bi)>.94?9:4.2)*Math.min(1,r)/Math.hypot(1,P.swimming||P.airborne?0:z),{distance:W}=ns(P,F*w,F*R,Ht.walls,Ht.onDeck);l=F>0?Math.min(1,r)*W/F:0,Qx+=W*2.56,a=Ht.floor(P.x,P.z)}if(!Qe.open&&(mp(P,a,n,{jump:qi,up:t(" "),down:c,crouch:c}),qi=!1,Fx(P,n,l),P.landed)){let w=ox(P.landed);w&&Zt("That was a long way down",3),ld(P,w),P.landed=0}Ht.draw(),A2(),Ht.turn(n),ic.draw(n,Pn),Yi.draw(n,Pn),rc.draw(n,Pn,Yi.others),Jh.draw(n,Pn),sc.draw(n,Pn),gs.draw(n,Pn,Ze),fy.draw(P.x,P.z,wi.picked,Date.now()),P.light==="torch"&&(P.lightUntil-=Kg(gs.list,P,n));let h=Hg(P,Date.now());h&&Zt(h,3);let u=Qg(P,n,P.swimming||Ht.floor(P.x,P.z)<-.35);u&&Zt(u,3),P.cooties!==Pd&&(Pd=P.cooties,et("goo").style.opacity=(Pd||0)*.2);let f=ex(P,n,{ground:Q(P.x,P.z),wet:P.swimming||Ht.floor(P.x,P.z)<-.35,night:dc(Zi.read().hour).night,fire:ad(Ht.pieces,ai,P.x,P.z,Date.now()),roof:Da(Ht.pieces,P.x,P.z),torch:P.light==="torch"});if(f&&f!=="frozen"&&Zt(f,4),!Qe.open){let w=ax(P,n,{fire:ad(Ht.pieces,ai,P.x,P.z,Date.now()),roof:Da(Ht.pieces,P.x,P.z)});w.say&&Zt(w.say,4),w.died&&d2(w.died)}et("pain").style.opacity=Math.max(P.sore>7.4?.7:0,Math.min(1,(40-P.health)/40)),P.look=Ze;let d=[{id:"me",x:P.x,y:P.y,z:P.z,yaw:P.yaw,sit:P.sit,crouch:P.crouch,look:Ze,light:P.light,lightUntil:P.lightUntil},...[...ci].map(([w,R])=>({id:w,x:R.avatar.position.x,y:R.avatar.position.y,z:R.avatar.position.z,yaw:R.avatar.rotation.y,sit:null,crouch:R.data.crouch,look:R.data.look,light:R.data.light}))];dy=py.draw(Ht.pieces,ai,P,Date.now(),Pn,d),my.draw(d,P,gs.hunger(),Pn),Ty?.draw(P,Zi.read()),li.draw(n,Pn,Er),So.draw(P);let m=hy(P.x,P.z),x=Math.max(0,-P.y-fi),g=et("airPanel");if(g.hidden=!(P.swimming||P.air<Co),!g.hidden){et("oxygen").value=P.air;let w=P.air<9&&P.under;g.classList.toggle("urgent",w);let R=P.under?(w?"Low air \xB7 ":"")+"Air "+Math.ceil(P.air)+" s \xB7 "+x.toFixed(1)+" m \xB7 Hold Space / Rise":P.air<Co?"Breathing \xB7 "+Math.ceil(P.air)+" s":"Swimming \xB7 C to dive \xB7 Space to rise";et("airText").textContent!==R&&Ae("airText",R)}et("lift").textContent!==(P.swimming?"Rise":"Jump")&&(Ae("lift",P.swimming?"Rise":"Jump"),Ae("dive",P.swimming?"Dive":"Duck")),Yt.under.value=P.under?1:0;let p=P.y;Za.position.set(P.x,p,P.z);let _=Number.isFinite(P.sit);Za.rotation.y=_?P.sit:P.yaw,Bh+=((_?.72:0)-Bh)*(1-Math.exp(-n*5)),Za.stride(Qx,l,P,Pn);let y=Hh||P.under||Da(Ht.pieces,P.x,P.z),v=4.35*Math.cos(Ze),S=y?1:Cm(P.x,P.z,v*s,v*o,Ht.walls);Mo=Math.min(S,Mo+(1-Mo)*(1-Math.exp(-n*7)));let M=y?0:4.35*Mo,E=1-ye(.65,2.6,M);if(Za.visible=!y&&M>.85,p-=Math.max(P.crouch*.54,Bh),ge.position.set(P.x+M*s*Math.cos(Ze),P.under?Math.min(-.07,p+fi):Math.max(.09,p+(y?fi:2.08)-M*Math.sin(Ze)),P.z+M*o*Math.cos(Ze)),!y){for(let R=1;R<=9;R++){let z=M*R/9,F=P.x+z*s*Math.cos(Ze),W=P.z+z*o*Math.cos(Ze);if(Q(F,W)+.42-(p+2.08-z*Math.sin(Ze))>.36&&R>2){ge.position.x=F,ge.position.z=W;break}}let w=Math.hypot(ge.position.x-P.x,ge.position.z-P.z);ge.position.y=Math.max(.44,Ht.floor(ge.position.x,ge.position.z)+.44,p+2.08-E*(2.08-fi)-w*Math.tan(Ze))}ge.rotation.order="YXZ";let C=Math.hypot(ge.position.x-P.x,ge.position.z-P.z),b=y?Ze:Math.atan2(p+1.25-ge.position.y,C)+Math.atan2(.83,M);y||(b-=.15*(1-ye(2.8,3.4,C)),b+=(Ze-b)*E),ge.rotation.set(b,P.yaw,0),ge.updateMatrixWorld();for(let w of ci.values()){let{avatar:R,tag:z}=w,F=w.track.read(w.clock.then(performance.now())),W=1-Math.exp(-n*14);R.position.x=F.x,R.position.z=F.z;let L=Q(R.position.x,R.position.z),O=Number.isFinite(w.data.y)?Math.max(L,F.y):Math.max(-1.31,L);R.position.y+=(O-R.position.y)*W;let G=Number.isFinite(F.sit)?F.sit:F.yaw;R.rotation.y+=Math.atan2(Math.sin(G-R.rotation.y),Math.cos(G-R.rotation.y))*W,w.walked+=F.pace*n*2.56,R.stride(w.walked,Math.min(1,F.pace/2.2),{...F,light:w.data.light},Pn);let D=R.position.clone();D.y+=2.13,D.project(ge),z.hidden=Math.abs(D.z)>1||R.position.distanceTo(ge.position)>80,z.style.left=(D.x+1)*50+"%",z.style.top=(1-D.y)*50+"%"}return m}function si(n){let t=Id?Math.min(.1,(n-Id)*.001):0;Id=n,Pn+=t,Yt.time.value=Pn;let e=R2(t),i=[P.x,P.z,P.yaw,Math.round(Mo*1e3),P.y,Math.round(P.crouch*100),Math.round(Bh*50),e,Ze,Hh,P.tent?.x,P.tent?.z,T2(),innerWidth,innerHeight,xs,jt.resolution,jt.fov,ci.size,$a.size,Ht.stamp,ic.stamp,Yi.stamp,rc.stamp,Jh.stamp,sc.stamp,li.stamp,fy.stamp,my.stamp,gs.stamp,dy].join("|");if(wo&&i===si.sig&&vo>=1&&(!ci.size||n-si.at<460)){n-(si.lastHud||0)>300&&(Ud(),si.lastHud=n),requestAnimationFrame(si);return}if(si.at=n,si.sig=i,(vo%6===0||wo)&&Ud(),!P.under&&(xs||wo||Qe.open||vo%2===0||Math.abs(P.yaw-(si.lastYaw||0))>.05)){si.lastYaw=P.yaw;let r=ge.getWorldDirection(new N);r.y*=-1,Mi.position.copy(ge.position),Mi.position.y*=-1,Mi.up.set(0,-1,0),Mi.lookAt(r.add(Mi.position)),nc.visible=!1,oi.setRenderTarget(Nd),oi.render(Pe,Mi),oi.setRenderTarget(null),nc.visible=!0}if(oi.render(Pe,ge),Yh){Yh=!1;let[r]=Hi.filter(s=>s&&Math.hypot(s.x-P.x,s.z-P.z)<60);ix(oi.domElement,nx(r?.name??et("region").textContent,P),s=>{Zt(s?"Photo saved to your Downloads":"That photo didn\u2019t come out",3),et("flash").classList.remove("on"),et("flash").offsetWidth,s&&et("flash").classList.add("on")})}vo++,vo===1&&(et("load").style.display="none"),requestAnimationFrame(si)}requestAnimationFrame(si);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
