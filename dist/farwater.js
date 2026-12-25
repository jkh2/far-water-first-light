(()=>{async function Wp(n,t,e=fetch){if(n!=="http:"&&n!=="https:")return!1;try{let i=performance.now(),r=await e("/trail/info");if(!r.ok)return!1;let s=await r.json();return s?.farwater!==!0?!1:(t.sample(s.elapsedMs,i),!0)}catch{return!1}}var It=(n,t=0,e=1)=>Math.max(t,Math.min(e,n)),me=(n,t,e)=>n+(t-n)*e,ku=n=>n*n*(3-2*n),ve=(n,t,e)=>ku(It((e-n)/(t-n)));function Rt(n,t){let e=Math.imul(n,1597334677)^Math.imul(t,3812015801)^947;return e=Math.imul(e^e>>>16,2146121005),e=Math.imul(e^e>>>15,2221713035),((e^e>>>16)>>>0)/4294967296}function Oe(n,t){let e=Math.floor(n),i=Math.floor(t),r=ku(n-e),s=ku(t-i);return me(me(Rt(e,i),Rt(e+1,i),r),me(Rt(e,i+1),Rt(e+1,i+1),r),s)}var bi=n=>46+Math.sin(n*.049)*11+Math.sin(n*.017)*28;function Xr(n,t){return 1-Math.abs(Oe(n,t)*2-1)}function Z(n,t){let e=n+Oe(t*.005,n*.005)*80-40,i=t+Oe(n*.006,t*.006)*60-30,r=Math.sqrt(n*n*.68+(t+155)**2),s=r-142+26*(Oe(n*.012,t*.012)-.5)+6*(Oe(n*.04,t*.04)-.5),o=Oe(n*.009,t*.009),a=Oe(t*.028,n*.028),c=Oe(n*.106,t*.106),l=s*.218+(o-.5)*ve(0,55,s)*18+1.7*(a-.5)+.44*(c-.5),f=6+(Oe(e*.0022,i*.0022+31)-.29)*120+20*(o-.5)+4*(a-.5)+.6*(c-.5),d=Xr(e*.0027+1,i*.0027),u=Xr(e*.0067,i*.0067),p=Xr(e*.017,i*.017),x=Math.max(0,1-Math.hypot(e+114,(i+633)*1.05)/278,.82-Math.hypot(e+232,i+588)/235,.73-Math.hypot(e-25,i+575)/206,.69-Math.hypot(e-132,i+685)/211,.91-Math.hypot(e-387,i+479)/300,.88-Math.hypot(e+496,i+324)/295,.76-Math.hypot(e-403,i-168)/300),g=Math.max(x,ve(.48,.9,Oe(i*.0015,e*.0015))*ve(330,780,r)*.84),m=g*(138+150*d+87*u+53*p+28*Xr(e*.052,i*.052)+5*Xr(n*.12,t*.12)),y=me(l,f,ve(186,330,r))+m*.91,v=ve(160,258,r)*(1-ve(254,370,r));if(y+=v*(20+19*o+14*a+4*c)*(1-ve(-120,0,t)),y+=g*23*(Xr((n+o*24)*.07,t*.014)-.45),t<-245&&t>-500&&(y+=ve(-245,-332,t)*(1-ve(-330,-500,t))*(10+32*Xr(e*.007,i*.004))),t>-90&&t<450){let _=Math.abs(n-bi(t))+(a-.5)*3;y=me(y,Math.min(y,-1.12+.3*_+.008*_*_+.4*(c-.5)),(1-ve(310,450,t))*ve(-90,-26,t)*(1-ve(14,42,_)))}return y}var Xp=(n,t)=>Z(n,t)<.68;function Uu(n,t){let e=Z(n,t);return e>150?"High snowfields":e>82?"Alpine ridge":e<0?"Open water":e<2?"Water\u2019s edge":Oe(n*.008+31,t*.008)>.54?"Fir forest":n>180?"Golden steppe":"Wildflower meadow"}var ur=[["First Light",0,0,0],["Willow Run",63,70,-.42],["West Bluff",-212,-106,1.23],["Crown Peak",-93,-625,3.15],["Sunlit Pass",336,-318,-1.15],["South Wood",-75,185,0],["Loch Sentinel",-117,129,1.93]],kl=(n,t)=>n>-1480&&n<-100&&t>-290&&t<760&&Math.sqrt(n*n*.68+(t+155)**2)>250&&Z(n,t)<0;function fr(n,t){let e=Math.round(n/68),i=Math.round(t/68),r=[];for(let s=e-2;s<=e+2;s++)for(let o=i-2;o<=i+2;o++){let a=s*68+36*Rt(s,o)-18,c=o*68+36*Rt(o,s+26)-18;!s&&!o&&(a=-5,c=-5);let l=Z(a,c);l>.5&&r.push({id:s+":"+o,x:a,z:c,y:l,d:Math.hypot(a-n,c-t)})}return r.sort((s,o)=>s.d-o.d)}var Pe=96,Ul=(n,t)=>Oe(n*.25,t*.25),Si=(n,t)=>{let e=Rt(n,t)*2147483647|0;return()=>(e=Math.imul(e,1664525)+1013904223>>>0)/4294967296},en=(n,t)=>Oe(n*.008+31,t*.008);function ks(n,t,e=Si(n+658,t),i=395){let r=[],s=n*Pe,o=t*Pe;function a(c,l,h,f,d,u,p=!1){r.push({id:Math.round(c*100)+","+Math.round(h*100),x:c,y:l,z:h,size:f,angle:d,shade:u,planted:p,radius:.045+f*.013})}for(let c=0;c<i;c++){let l=s+e()*Pe,h=o+e()*Pe,f=e(),d=e(),u=e()*Math.PI,p=e(),x=en(l,h);if(f>Math.max(h<-240?.48:.11,(x-.29)*1.8)||Math.abs(l)<5+Math.max(0,-h)*.67&&h>-58&&h<12)continue;let g=Z(l,h);if(g<1.3||g>108+p*23||Math.hypot(l-63,h-70)<6)continue;let m=5+d*10+3*x;a(l,g-.59,h,m,u,p)}if(n===0&&t===-1||n===-1&&t===-1)for(let[c,l,h]of[[-6.5,-3.7,12],[-8.4,-4.8,8],[7.2,-4.4,11],[8.6,-3.7,14],[6.9,-6.3,6.3],[-9.3,-6.6,15]])Math.floor(c/Pe)===n&&a(c,Z(c,l)-.32,l,h,0,.55,!0);return r}var dv=["north","northeast","east","southeast","south","southwest","west","northwest"];function dr(n,t){return(Math.atan2(n,-t)*180/Math.PI+360)%360}var pr=n=>dv[Math.round(n/45)%8];function qp(n,t){return t>-26&&t<310&&Math.abs(n-bi(t))<14}var Yp=(n,t)=>kl(n,t)?{name:"Loch Sentinel"}:{};function Zp(n,t,e=40){if(Z(n,t)<0)return{distance:0,bearing:null,toward:"here",flowing:qp(n,t),...Yp(n,t)};for(let i=2;i<=e;i+=2){let r=Math.max(16,Math.ceil(i*1.6)),s=null;for(let o=0;o<r;o++){let a=o/r*Math.PI*2,c=Math.sin(a)*i,l=-Math.cos(a)*i;if(Z(n+c,t+l)<0){let h=dr(c,l);s||(s={distance:i,bearing:Math.round(h),toward:pr(h),flowing:qp(n+c,t+l),...Yp(n+c,t+l)})}}if(s)return s}return null}function Ou(n){let t=7.25+Math.max(0,n)*24/18e6,e=1+Math.floor(t/24),i=t%24,r=i<5?"night":i<7?"dawn":i<11?"morning":i<14?"midday":i<17?"afternoon":i<19?"dusk":"night";return{day:e,hour:i,phase:r}}var Nl=({day:n,hour:t})=>((n-1)*24+t-7.25)*18e6/24;function $p({day:n,hour:t,phase:e}){let i=Math.floor(t*60+1e-8)%1440,r=c=>String(c).padStart(2,"0"),s=Bu({day:n,hour:t}),a=t<5||t>=19?` \xB7 ${s}`:/^(full|new)/.test(s)?` \xB7 ${s} tonight`:"";return`Day ${n} \xB7 ${r(Math.floor(i/60))}:${r(i%60)} \xB7 ${e}${a}`}function Jp(n,t=Date.now,e=()=>performance.now()){let i;return{sample(r,s){if(!Number.isFinite(r)||r<0)return;let o=e(),a=Math.max(0,o-s);if(i!==void 0&&a>2e3)return;let c=o-r-a/2;(i===void 0||Math.abs(c-i)>250)&&(i=c)},read(){return Ou(i===void 0?t()-n:e()-i)}}}var Nu=8,Kp=10,pv=["full moon","waning gibbous","last quarter","waning crescent","new moon","waxing crescent","first quarter","waxing gibbous"],Fu=(n,t)=>(n%t+t)%t,Bu=({day:n,hour:t})=>pv[Fu((t<5?n-1:n)-Kp,Nu)];function mv({day:n,hour:t}){let e=Fu(n-1+t/24-Kp,Nu)/Nu,i=Fl(Fu(t-24*e,24)),r=(1+Math.cos(2*Math.PI*e))/2,s=Math.min(1,Math.max(0,(.06-i.y)/.26));return{x:-i.x,y:-i.y,z:-i.z,age:e,lit:r,light:r*s*s*(3-2*s)}}function Fl(n){let t=(n-6)*Math.PI/12,e=Math.sin(t),i=r=>(r=Math.min(1,Math.max(0,r)),r*r*(3-2*r));return{x:Math.cos(t),y:.95*e,z:1.1*e-.88,dusk:1-i(Math.abs(e)/.44),night:1-i((e+.26)/.33)}}function gv({day:n,hour:t}){return((n-1)*24+t-7.25)*18e6/24e3*95e-5%10}function jp(n,t=0){let e=t===1?17.5:t===2?7.25:n.hour;return{...Fl(e),drift:gv(n),moon:mv({day:n.day,hour:e})}}var qo=1e3,Ns={wolf:{name:"a wolf howling",slot:480*qo,chance:.6,reach:2400,shy:260,long:9,hours:[18.5,6.75]},pack:{name:"wolves howling together",reach:2400,shy:260,long:28,hours:[18.5,6.75]},owl:{name:"an owl calling",slot:80*qo,chance:.12,reach:480,shy:14,long:4,hours:[19,5.5],cell:170,share:.75},thrush:{name:"a thrush singing",slot:42*qo,chance:.55,reach:170,shy:8,long:10,hours:[4.75,8.5,16.5,19.25],cell:110,share:.6}},Xo=[[-620,-420],[620,-520],[520,420],[-250,700],[-900,-300]],xv=(n,t)=>{for(let e=0;e<n.length;e+=2){let[i,r]=[n[e],n[e+1]];if(i<r?t>=i&&t<r:t>=i||t<r)return!0}return!1},Vu=["wolf","owl","thrush"],Mn=(n,t,e,i)=>Rt(t*31+i,Vu.indexOf(n)*7919+e);function yv(n,t,e){let{cell:i,share:r}=Ns[n],s=Vu.indexOf(n)*101;if(Rt(t+s,e-s)>r)return null;for(let o=0;o<6;o++){let a=(t+.1+.8*Rt(t*13+o,e+57))*i,c=(e+.1+.8*Rt(t+91,e*13+o+s))*i,l=Z(a,c);if(l>1.3&&l<105&&en(a,c)>.52)return{x:a,y:l+7,z:c,who:(t&1023)<<10|e&1023}}return null}var Us=new Map;function vv(n,t,e){let{cell:i,reach:r}=Ns[n],s=[];for(let o=Math.floor((t-r)/i);o<=Math.floor((t+r)/i);o++)for(let a=Math.floor((e-r)/i);a<=Math.floor((e+r)/i);a++){let c=n+o+","+a;Us.has(c)||(Us.size>4e3&&Us.clear(),Us.set(c,yv(n,o,a))),Us.get(c)&&s.push(Us.get(c))}return s}function*_v(n){let{slot:t,chance:e}=Ns.wolf;if(Mn("wolf",n,0,0)>e)return;let i=n*t+Mn("wolf",n,0,1)*t*.75,r=Math.floor(Mn("wolf",n,0,2)*Xo.length),s=1+Math.floor(Mn("wolf",n,0,3)*3.4);for(let o=0;o<s;o++){let[a,c]=Xo[r],l=(Mn("wolf",n,o,4)-.5)*90,h=(Mn("wolf",n,o,5)-.5)*90;yield{at:i,x:a+l,y:Z(a+l,c+h)+1,z:c+h,id:`wolf:${n}:${o}`},i+=(10+9*Mn("wolf",n,o,6))*qo,Mn("wolf",n,o,7)<.45&&(r=(r+1+Math.floor(Mn("wolf",n,o,8)*(Xo.length-1)))%Xo.length)}if(Mn("wolf",n,0,10)<.3){let[o,a]=Xo[r];yield{at:i+4*qo,x:o,y:Z(o,a)+1,z:a,id:`wolf:${n}:pack`,kind:"pack"}}}function Mv(n,t){let{reach:e,shy:i}=Ns[n];return t>=e||t<i?0:(1-t/e)**1.4}function Qp(n,t,e,i){let r=[];function s(o,a,c){if(a.at<=n||a.at>t||a.at<0||!xv(Ns[o].hours,Ou(a.at).hour))return;let l=Math.hypot(a.x-e,a.z-i),h=Mv(o,l);h>.03&&r.push({...a,kind:o,d:l,loud:h,seed:c})}for(let o of Vu){let{slot:a,chance:c}=Ns[o];for(let l=Math.max(0,Math.floor(n/a)-1);l<=Math.floor(t/a);l++)if(o==="wolf")for(let h of _v(l))s(h.kind||o,h,Mn("wolf",l,1,9));else for(let h of vv(o,e,i))Mn(o,l,h.who,0)>c||s(o,{at:(l+.85*Mn(o,l,h.who,1))*a,x:h.x,y:h.y,z:h.z,id:`${o}:${l}:${h.who}`},Mn(o,l,h.who,2))}return r.sort((o,a)=>o.at-a.at)}function Gu(n,t,e){let i=n.createBuffer(1,Math.floor(n.sampleRate*t),n.sampleRate);return e(i.getChannelData(0),n.sampleRate),i}function Fs(n,t){let e=t.x-n.x,i=t.z-n.z,r=Math.cos(n.yaw),s=Math.sin(n.yaw);return{x:e*r-i*s,y:(t.y??0)-(n.y??0),z:e*s+i*r}}function t0(n){let t=n.createPanner(),e=n.createGain();t.panningModel="HRTF",t.distanceModel="inverse",t.refDistance=1.8,t.rolloffFactor=1.3,e.gain.value=0;let i=Gu(n,11,(s,o)=>{for(let a=0;a<90;a++){let c=Math.floor(Math.random()*(s.length-o*.06)),l=.12+.75*Math.random()**4,h=o*(.0015+.009*Math.random());for(let f=0;f<h*6;f++)s[c+f]+=(Math.random()*2-1)*l*Math.exp(-f/h)}}),r=Gu(n,7,s=>{let o=0;for(let a=0;a<s.length;a++)o+=(Math.random()*2-1-o)*.022,s[a]=o*(1.7+.5*Math.sin(a/s.length*Math.PI*6))});for(let[s,o]of[[i,.8],[r,.75]]){let a=n.createBufferSource(),c=n.createGain();a.buffer=s,a.loop=!0,c.gain.value=o,a.connect(c).connect(e),a.start()}return e.connect(t).connect(n.destination),{out:t,gain:e,audio:n}}function Bl(n,t="sounds/squirrel.ogg",e=2.5){let i=n.createPanner(),r=n.createGain();return i.panningModel="HRTF",i.distanceModel="inverse",i.refDistance=e,i.rolloffFactor=1.2,r.gain.value=0,r.connect(i).connect(n.destination),fetch(t).then(s=>s.ok?s.arrayBuffer():Promise.reject(s.status)).then(s=>n.decodeAudioData(s)).then(s=>{let o=n.createBufferSource();o.buffer=Gu(n,bv(s.duration),a=>Sv(a,s)),o.loop=!0,o.connect(r),o.start()}).catch(()=>{}),{out:i,gain:r,audio:n}}var wv=[{rate:1,rest:1.1},{rate:1.05,rest:.6},{rate:.96,rest:2.2},{rate:1.02,rest:1.6}],e0=n=>n>8?[{rate:1,rest:.8}]:wv,bv=n=>e0(n).reduce((t,{rate:e,rest:i})=>t+n/e+i,0);function Sv(n,t){let e=0,i=t.getChannelData(0),r=t.sampleRate;for(let{rate:s,rest:o}of e0(i.length/r)){let a=Math.floor((i.length-1)/s),c=r*.03;for(let l=0;l<a&&e+l<n.length;l++){let h=l*s,f=Math.floor(h),d=Math.min(1,l/c,(a-l)/c);n[e+l]=(i[f]+(i[f+1]-i[f])*(h-f))*d}e+=a+Math.floor(o*r)}}var Oi={count:12,long:1.4,reach:1.9,beat:.85};function n0(n=Math.random){let t=null,e=0,i=-1/0,r=-1;return(s,o)=>{let a=t?Math.hypot(s.x-t.x,s.y-t.y,s.z-t.z):0;return s.under&&!t?.under&&(e=Oi.reach),t={x:s.x,y:s.y,z:s.z,under:s.under},!s.under||a>5||(e=Math.min(e+a,Oi.reach),!a||e<Oi.reach||o-i<Oi.beat)?null:(e=0,i=o,r=(r+1+Math.floor(n()*(Oi.count-1)))%Oi.count,r)}}function i0(n){if(!(n>0))return{shallow:0,deep:0};let t=ve(2.5,13,n);return{shallow:1-.65*t,deep:t}}var Ol=new Map;async function r0(n,t,e,i,r,s=6){try{Ol.has(t)||Ol.set(t,fetch(t).then(h=>h.ok?h.arrayBuffer():Promise.reject(h.status)).then(h=>n.decodeAudioData(h)));let o=n.createBufferSource(),a=n.createGain(),c=n.createPanner(),l=Fs(e,i);o.buffer=await Ol.get(t),c.panningModel="HRTF",c.distanceModel="inverse",c.refDistance=s,c.rolloffFactor=1.2,c.positionX.value=l.x,c.positionY.value=l.y,c.positionZ.value=l.z,a.gain.value=r,o.connect(a).connect(c).connect(n.destination),o.onended=()=>c.disconnect(),o.start()}catch{Ol.delete(t)}}function Os({out:n,gain:t,audio:e},i,r,s){let o=e.currentTime;if(t.gain.setTargetAtTime(r?s*(i.under?.12:.9):0,o,.25),!r)return;let a=Fs(i,r);n.positionX.setTargetAtTime(a.x,o,.06),n.positionY.setTargetAtTime(a.y,o,.06),n.positionZ.setTargetAtTime(a.z,o,.06)}var s0=n=>ve(4.8,6,n)*(1-ve(18,19.4,n))*(1-.5*ve(8,11,n));var Yo=30,qr=-1.31,Ti=1.62;function Hu(n,t){Object.assign(n,{y:Math.max(t,qr),vy:0,air:Yo,swimming:t<qr,under:!1,airborne:!1,crouch:0})}function o0(n,t,e,{jump:i=!1,up:r=!1,down:s=!1,crouch:o=!1}={}){let c=Math.max(0,-t)>-qr,l=Math.max(t,qr);if(Number.isFinite(n.y)||Hu(n,t),i&&!n.airborne&&!n.swimming&&!c&&t>-.65&&(n.vy=5.35,n.airborne=!0),n.airborne&&(n.y+=n.vy*e-5.6*e*e,n.vy-=11.2*e,n.y<=l&&n.vy<=0&&(n.y=l,c||(n.landed=-n.vy),n.vy=0,n.airborne=!1)),n.swimming=c&&!n.airborne,!n.airborne)if(n.swimming){let h=r?3.6:s?-2.65:0;n.y=It(Math.min(n.y,qr)+h*e,t,qr),!r&&!s&&n.y>-Ti&&(n.y=Math.min(qr,n.y+e*1.2))}else n.y=t;return n.crouch+=((o&&t>-.48&&!n.airborne?1:0)-n.crouch)*(1-Math.exp(-e*15)),n.under=n.swimming&&n.y+Ti<0,n.air=It(n.air+e*(n.under?-1:8),0,Yo),n.air<=0}var Vl=Math.PI*2,l0=n=>n*n*(3-2*n);function a0(n,t){if(t<=n[0][0])return n[0][1];for(let e=1;e<n.length;e++)if(t<n[e][0]){let[i,r]=n[e-1],[s,o]=n[e];return r+(o-r)*l0((t-i)/(s-i))}return n.at(-1)[1]}function Zo(n,t,e,{seconds:i,pitch:r,loud:s,tones:o,throat:a,waver:c=0,speed:l=5,breath:h=0,rough:f=0,wander:d=6e-4},u){let p=Math.floor(i*t),x=Math.floor(e*t),g=u()*Vl,m=o.slice(),y=0,v=0,_=0,S=0,M=0;for(let T=0;T<p&&x+T<n.length;T++){let E=T/t;v+=(u()-.5)*d-v*4e-4,M+=(u()*2-1-M)*.004;let b=a0(r,E)*(1+c*Math.sin(Vl*l*E+g)+v+M*f*.12);if(y+=Vl*b/t,a&&T%64===0)for(let I=0;I<o.length;I++){m[I]=0;for(let[C,z,U]of a)m[I]+=o[I]*U*Math.exp(-(((b*(I+1)-C)/z)**2))}let w=0;for(let I=0;I<o.length;I++)b*(I+1)<t*.46&&(w+=m[I]*Math.sin(y*(I+1)+M*f*(I+1)*4));_+=(u()*2-1-_)*.25,S+=(_-S)*.2,n[x+T]+=(w*(1+M*f*5)+(_-S*.5)*h)*a0(s,E)}}var Gl=(n,t)=>new Float32Array(Math.floor(n*t));function Bs(n,t=.9){let e=0;for(let i of n)e=Math.max(e,Math.abs(i));if(e)for(let i=0;i<n.length;i++)n[i]*=t/e;return n}function c0(n,t){let e=560*(.86+.28*t()),i=.4+.2*t(),r=2.7+1.5*t(),s=i+r,o=s+1.4+.5*t(),a=[[0,e*.5],[i,e]],c=Gl(o+.1,n);for(let l=i+.5;l<s;l+=.35+.5*t())a.push([l,e*(1+(t()-.5)*.1-.05*(l-i)/r)]);return a.push([s,e*.93],[o,e*.45]),Zo(c,n,0,{seconds:o,pitch:a,loud:[[0,0],[i*.5,.4],[i+.3,.9],[i+r*.5,1],[s,.7],[o,0]],tones:[1,.55,.35,.16,.07],throat:[[430,300,1],[980,380,.6],[1900,600,.35]],waver:.003,speed:4.5,breath:.05,rough:.35,wander:.002},t),Bs(c)}function h0(n,t){let e=300+60*t(),i=Gl(4,n);for(let[r,s,o,a]of[[0,.34,1,.75],[.62,.13,1.02,.6],[.82,.42,1.06,1],[1.85,.44,1,.9],[2.85,.5,.98,.85]])Zo(i,n,r,{seconds:s,pitch:[[0,e*o*.93],[s*.3,e*o],[s,e*o*.92]],loud:[[0,0],[s*.22,a],[s*.65,a*.8],[s,0]],tones:[1,.1,.03],breath:.1},t);return Bs(i)}function u0(n,t){let e=Gl(10,n),i=0;for(let r=0;r<3;r++){let s=[1950,2650,2250,3e3][Math.floor(t()*4)]*(.96+.08*t()),o=.42+.2*t();Zo(e,n,i,{seconds:o,pitch:[[0,s*.99],[.06,s],[o,s*.995]],loud:[[0,0],[.09,.7],[o*.7,.8],[o,0]],tones:[1,.04],breath:.02},t);let a=i+o-.02,c=[1.5,1.26,1.68,1.34,1.89,1.41],l=5+Math.floor(t()*4);for(let h=0;h<l;h++){let f=s*c[Math.floor(t()*6)],d=f*(t()<.5?1.16:.84),u=.07+.13*t(),p=(.35+.5*t())*(1-h/(l+2));Zo(e,n,a,{seconds:u,pitch:[[0,f],[u*.45,d],[u,f*1.02]],loud:[[0,0],[u*.35,p],[u,0]],tones:[1,.05],waver:.012,speed:27+14*t(),breath:.02},t),t()<.6&&Zo(e,n,a+.015,{seconds:u,pitch:[[0,d*1.26],[u,f*1.31]],loud:[[0,0],[u*.5,p*.4],[u,0]],tones:[1]},t),a+=u*(.75+.5*t())}i+=2.7+.8*t()}return Bs(e)}function f0(n,t,e){let i=Math.floor(t*.8),r=Math.floor(n*t),s=new Float32Array(r+i);e(s,t);for(let o=0;o<i;o++){let a=o/i;s[o]=s[o]*Math.sqrt(a)+s[r+o]*Math.sqrt(1-a)}return Bs(s.slice(0,r),.8)}var d0=(n,t)=>f0(11,n,e=>{let i=0,r=0;for(let s=0;s<e.length;s++)i+=(t()*2-1-i)*.16,r+=(i-r)*.03,e[s]=(i-r)*(.34+.07*Math.sin(s/n*1.9)+.05*Math.sin(s/n*5.3));for(let s=0;s<e.length/n*46;s++){let o=Math.floor(t()*(e.length-n*.12)),a=320+1250*t()**1.8,c=n*(.006+.02*t()),l=.03+.2*t()**3,h=(.15+.5*t())/(c*5),f=0;for(let d=0;d<c*5;d++)f+=Vl*a*(1+h*d)/n,e[o+d]+=Math.sin(f)*l*Math.min(1,d/(n*.0015))*Math.exp(-d/c)}}),p0=(n,t)=>f0(17,n,e=>{let i=0;for(;i<e.length/n-1;){let r=.4+.6*t(),s=1.5+.9*t(),o=0,a=0;for(let c=0;c<s*n;c++){let l=Math.floor(i*n)+c;if(l>=e.length)break;let h=c/(s*n),f=h<.3?l0(h/.3):(1-(h-.3)/.7)**2;o+=(t()*2-1-o)*(.05+.16*f),a+=(o-a)*.02,e[l]+=(o-a)*f*r}i+=1.5+1.7*t()}});function Wu(n,t,e=3.2){let i=Gl(e,n),r=0;for(let o=0;o<i.length;o++){let a=o/n;r+=(t()*2-1-r)*(.5*Math.exp(-a*1.6)+.05)*(22050/n),i[o]=r*Math.exp(-a*2.1)*Math.min(1,a/.03)}for(let o=0;o<7;o++){let a=Math.floor((.22+1.9*t())*n),c=1.1*Math.exp(-a/n);for(let l=0;l<n*.03&&a+l<i.length;l++)i[a+l]+=(t()*2-1)*c*Math.exp(-l/(n*.008))}let s=0;for(let o of i)s+=o*o;for(let o=0;o<i.length;o++)i[o]/=Math.sqrt(s);return i}var Hl=22050,m0={wolf:c0,owl:h0,thrush:u0},g0=[["wolf","wolf-denali.mp3",0,4.4],["wolf","wolf-denali.mp3",0,8.38],["pack","wolves-fws.ogg",0,28.3],["thrush","thrush-yosemite.ogg",0,99]],Tv={wolf:{gain:.17,echo:.4,dulls:900},pack:{gain:.2,echo:.3,dulls:900},owl:{gain:.36,echo:.22,dulls:260},thrush:{gain:.26,echo:.3,dulls:240}};function x0(n,t=()=>1){let e=n.createBiquadFilter(),i=n.createGain(),r=n.createConvolver(),s=Math.random;e.type="lowpass",e.frequency.value=2e4,i.connect(e).connect(n.destination);let o=(P,O=Hl)=>{let G=n.createBuffer(P.length,P[0].length,O);return P.forEach((k,W)=>G.copyToChannel(k,W)),G},a=Object.fromEntries(["wind","streams","animals"].map(P=>[P,n.createGain()]));for(let P in a)a[P].connect(i);r.normalize=!1;let c=n.sampleRate;r.buffer=o([Wu(c,s),Wu(c,s)],c),r.connect(a.animals);let l=()=>{let P=n.createPanner();return P.panningModel="HRTF",P.rolloffFactor=0,P};function h(P,O,G,k=.06){let W=Fs(O,G),$=Math.hypot(W.x,W.y,W.z)||1,tt=n.currentTime;P.positionX.setTargetAtTime(W.x/$,tt,k),P.positionY.setTargetAtTime(W.y/$,tt,k),P.positionZ.setTargetAtTime(W.z/$,tt,k)}function f(P,O){let G=n.createBufferSource(),k=n.createGain();return G.buffer=o([P]),G.loop=!0,k.gain.value=0,G.connect(k).connect(O),G.start(0,s()*G.buffer.duration),k}let d=new Float32Array(Hl*9);for(let P=0;P<d.length;P++)d[P]=s()-.5;let u=[{type:"lowpass",hz:300,sway:.4,every:9.2},{type:"bandpass",hz:1150,sway:.35,every:6.1}].map(({type:P,hz:O,sway:G,every:k})=>{let W=n.createBiquadFilter(),$=n.createOscillator(),tt=n.createGain();return W.type=P,W.frequency.value=O,W.Q.value=.5,$.frequency.value=1/k,tt.gain.value=O*G,$.connect(tt).connect(W.frequency),$.start(),W.connect(a.wind),f(d,W)}),p=[{flowing:!0,make:d0,reach:38,gain:.5},{flowing:!1,make:p0,reach:16,gain:.3}].map(P=>{let O=l();return O.connect(a.streams),{...P,p:O,level:f(P.make(Hl,s),O)}}),x=(P,O)=>fetch("sounds/"+P).then(G=>G.ok?G.arrayBuffer():Promise.reject(G.status)).then(G=>n.decodeAudioData(G)).then(G=>{let k=n.createBufferSource(),W=n.createGain();return W.gain.value=0,k.buffer=G,k.loop=!0,k.connect(W).connect(O),k.start(0,s()*G.duration),W}).catch(()=>null),g=null,m=null,y=null;x("forest-day.ogg",a.animals).then(P=>g=P),x("underwater.ogg",n.destination).then(P=>m=P),x("deep.ogg",n.destination).then(P=>y=P);let v={wolf:[],owl:[],thrush:[],pack:[]},_=[1,2,3].flatMap(()=>Object.keys(m0));function S(){let P=_.shift();P&&(v[P].push(o([m0[P](Hl,s)])),setTimeout(S,120))}S();function M(P,O,G){let k=P.sampleRate,W=Math.floor(O*k),$=Math.min(P.length-W,Math.floor(G*k)),tt=new Float32Array($),pt=k*.12;for(let Dt=0;Dt<P.numberOfChannels;Dt++){let Kt=P.getChannelData(Dt);for(let Lt=0;Lt<$;Lt++)tt[Lt]+=Kt[W+Lt]}Bs(tt);for(let Dt=0;Dt<$;Dt++)tt[Dt]*=Math.min(1,Dt/pt,($-1-Dt)/(pt*3));return o([tt],k)}let T={wolf:[],thrush:[],pack:[]};for(let P of new Set(g0.map(O=>O[1])))fetch("sounds/"+P).then(O=>O.ok?O.arrayBuffer():Promise.reject(O.status)).then(O=>n.decodeAudioData(O)).then(O=>{for(let[G,k,W,$]of g0)k===P&&T[G].push(M(O,W,$))}).catch(()=>{});let E=new Set;function b(P,O){let G=T[P.kind]?.length?T[P.kind]:v[P.kind].length?v[P.kind]:P.kind==="pack"?v.wolf:[];if(!G.length)return;let{gain:k,echo:W,dulls:$}=Tv[P.kind],tt=n.createBufferSource(),pt=n.createBiquadFilter(),Dt=n.createGain(),Kt=n.createGain(),Lt=l();tt.buffer=G[Math.floor(P.at%1009/1009*G.length)],tt.playbackRate.value=.94+.12*((P.seed*7+P.at%977/977)%1),pt.type="lowpass",pt.frequency.value=Math.max(900,9e3/(1+P.d/$)),Dt.gain.value=k*P.loud,Kt.gain.value=k*P.loud*W*(.5+Math.min(1,P.d/900)),tt.connect(pt),pt.connect(Dt).connect(Lt).connect(a.animals),pt.connect(Kt).connect(r);let J={p:Lt,at:P};E.add(J),h(Lt,O,P,.001),tt.onended=()=>{E.delete(J),Lt.disconnect(),Kt.disconnect()},tt.start()}let w=null,I=n0(s);fetch("sounds/strokes.ogg").then(P=>P.ok?P.arrayBuffer():Promise.reject(P.status)).then(P=>n.decodeAudioData(P)).then(P=>w=P).catch(()=>{});function C(P){let O=n.createBufferSource(),G=n.createGain();O.buffer=w,O.playbackRate.value=.94+.12*s(),G.gain.value=1.5*t("streams")*(.7+.3*s()),O.connect(G).connect(n.destination),O.onended=()=>G.disconnect(),O.start(0,P*Oi.long,Oi.long-.02)}let z=null,U=0;return{calling:E,real:T,draw(P,O){for(let{p:J,at:nt}of E)h(J,P,nt);let G=n.currentTime,k=I(P,G);k!==null&&w&&n.state==="running"&&C(k);for(let J in a)a[J].gain.setTargetAtTime(t(J),G,.08);if(G<U||n.state!=="running")return;U=G+.25,e.frequency.setTargetAtTime(P.under?420:2e4,G,.12),i.gain.setTargetAtTime(P.under?.5:1,G,.12);let W=i0(P.under?-(P.y+Ti):0),$=P.under?.4:.12;m?.gain.setTargetAtTime(1.4*W.shallow*t("streams"),G,$),y?.gain.setTargetAtTime(1.6*W.deep*t("streams"),G,$);let tt=Z(P.x,P.z),pt=tt>1?ve(.42,.62,en(P.x,P.z)):0,Dt=ve(30,130,tt);u[0].gain.setTargetAtTime(.12+.2*Dt,G,1.5),u[1].gain.setTargetAtTime(.012+.075*pt+.06*Dt,G,1.5),g?.gain.setTargetAtTime(.75*s0(O.hour)*(.12+.88*pt)*(1-Dt),G,2);let Kt=Zp(P.x,P.z);for(let J of p){let nt=Kt&&Kt.flowing===J.flowing?Math.max(0,1-Kt.distance/J.reach):0;if(J.level.gain.setTargetAtTime(J.gain*nt**1.7,G,.4),nt){let gt=(Kt.bearing??0)*Math.PI/180,Bt=Math.max(Kt.distance,.01);h(J.p,P,{x:P.x+Math.sin(gt)*Bt,y:(P.y??0)-1,z:P.z-Math.cos(gt)*Bt},.3)}}let Lt=Nl(O);if((z===null||Lt<z-1e3||Lt-z>4e3)&&(z=Lt-250),Lt>z){for(let J of Qp(z,Lt,P.x,P.z))b(J,P);z=Lt}}}}var Av=60,Ev=n=>Math.max(0,Math.min(1,3.2/Math.max(n,3.2)))*Math.max(0,Math.min(1,(Av-n)/15)),$o=16e3;function Cv(n,t=$o){let e=new DataView(new ArrayBuffer(44+n.length*2)),i=(r,s)=>[...s].forEach((o,a)=>e.setUint8(r+a,o.charCodeAt(0)));return i(0,"RIFF"),e.setUint32(4,36+n.length*2,!0),i(8,"WAVEfmt "),e.setUint32(16,16,!0),e.setUint16(20,1,!0),e.setUint16(22,1,!0),e.setUint32(24,t,!0),e.setUint32(28,t*2,!0),e.setUint16(32,2,!0),e.setUint16(34,16,!0),i(36,"data"),e.setUint32(40,n.length*2,!0),n.forEach((r,s)=>e.setInt16(44+s*2,Math.max(-1,Math.min(1,r))*32767,!0)),e.buffer}function Rv(n,t=$o){if(n.length<t*.3)return!1;let e=Math.floor(t/20),i=0;for(let r=0;r+e<=n.length;r+=e){let s=0;for(let o=r;o<r+e;o++)s+=n[o]**2;Math.sqrt(s/e)>.008&&i++}return i>=4}function y0(n,t=$o){let e=0,i=0;for(let r of n)e=Math.max(e,Math.abs(r)),i+=r*r;return{seconds:n.length/t,loud:Math.sqrt(i/(n.length||1)),peak:e}}function Iv(n){let{peak:t}=y0(n),e=t>.001?Math.min(20,.85/t):1;return e>1.05?n.map(i=>i*e):n}async function Pv(n,{limit:t=4e3,every:e=40,enough:i=3,sleep:r=s=>new Promise(o=>setTimeout(o,s))}={}){let s=0;for(let o=0;o<t;o+=e){if(s=n().some(a=>a!==0)?s+1:0,s>=i)return!0;await r(e)}return!1}function v0({say:n,toast:t,mark:e,loud:i=()=>1}){let r=new Map,s=new Map,o,a;function c(_,S){if(!o)return;let M=(s.get(_.id)||Promise.resolve()).then(()=>l(_,S)).catch(()=>{});s.set(_.id,M)}async function l(_,S){let M=await fetch("/trail/voice/"+encodeURIComponent(S));if(!M.ok)return;let T=await o.decodeAudioData(await M.arrayBuffer());if(o.state!=="running")return;let E=o.createBufferSource(),b=o.createGain(),w=o.createPanner();w.panningModel="HRTF",w.rolloffFactor=0,b.gain.value=0,E.buffer=T,E.connect(b).connect(w).connect(o.destination);let I={speaker:_,gain:b,side:w};r.set(S,I),h(I,.001),await new Promise(C=>{E.onended=C,E.start()}),r.delete(S),w.disconnect()}function h({speaker:_,gain:S,side:M},T=.08){if(!a)return;let E=_.at(),b=Fs(a,E),w=Math.hypot(b.x,b.y,b.z)||1,I=o.currentTime;S.gain.setTargetAtTime(1.1*i()*Ev(w)*(a.under?.25:1),I,T),M.positionX.setTargetAtTime(b.x/w,I,T),M.positionY.setTargetAtTime(b.y/w,I,T),M.positionZ.setTargetAtTime(b.z/w,I,T)}let f;function d(_,S){let M=o?.state==="running"?o:f||=new AudioContext,T=M.createOscillator(),E=M.createGain(),b=M.currentTime;T.frequency.setValueAtTime(_,b),T.frequency.linearRampToValueAtTime(S,b+.07),E.gain.setValueAtTime(0,b),E.gain.linearRampToValueAtTime(.09,b+.008),E.gain.linearRampToValueAtTime(0,b+.08),T.connect(E).connect(M.destination),T.start(b),T.stop(b+.09)}let u=!1,p=!1,x="",g=null;async function m(){if(u||p)return;u=!0;let _;try{_=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:!0,noiseSuppression:!0,autoGainControl:!0}})}catch{return u=!1,t("The browser needs your OK to use the microphone")}let S=()=>_.getTracks().forEach(z=>z.stop());if(x=_.getAudioTracks()[0]?.label||"unnamed",!u)return S();e("One moment\u2026");let M=o||(f||=new AudioContext),T=M.createAnalyser(),E=M.createMediaStreamSource(_),b=new Float32Array(T.fftSize);await M.resume(),E.connect(T);let w=await Pv(()=>u?(T.getFloatTimeDomainData(b),b):[1]);if(E.disconnect(),!u||!w){S(),e(""),u=!1,w||t("No sound from the microphone. Is it muted?");return}let I=new MediaRecorder(_),C=[];I.ondataavailable=z=>C.push(z.data),I.onstop=async()=>{S(),d(660,440),e(""),p=!0;try{await v(new Blob(C,{type:I.mimeType}))}catch{t("I couldn\u2019t catch that. Try once more, or press T to type")}p=!1,e("")},I.onstart=()=>{d(620,930),e("Listening \xB7 let go of V when you\u2019re done")},I.start(),g=I,setTimeout(()=>g===I&&y(),28e3)}function y(){u=!1;let _=g;g=null,_?.state==="recording"&&setTimeout(()=>_.state==="recording"&&_.stop(),400)}async function v(_){let S=o||new AudioContext,M=await S.decodeAudioData(await _.arrayBuffer());o||S.close();let T=new OfflineAudioContext(1,Math.max(1,Math.ceil(M.duration*$o)),$o),E=T.createBufferSource();E.buffer=M,E.connect(T.destination),E.start();let b=(await T.startRendering()).getChannelData(0),w=y0(b);if(console.info("Microphone:",x,w.seconds.toFixed(1)+" s, loudness "+w.loud.toFixed(3)+", peak "+w.peak.toFixed(2)),!Rv(b))return t("I didn\u2019t hear anything. Hold V while you talk");e("\u2026");let I=await fetch("/trail/hear",{method:"POST",headers:{"Content-Type":"audio/wav"},body:Cv(Iv(b))});if(I.status===404)return t("This shore has no ears yet. Press T to type");if(!I.ok)throw Error();let{text:C}=await I.json();for(;C;){let z=C.length<=200?C:C.slice(0,C.lastIndexOf(" ",200)+1||200);n(z.trim()),C=C.slice(z.length),C&&await new Promise(U=>setTimeout(U,700))}}return{press:m,release:y,heard:c,listen:_=>o=_,draw(_){a=_;for(let S of r.values())h(S)}}}var q0=0,Ef=1,Y0=2;var Cf=1,Z0=2,Pi=3,Yi=0,yn=1,Le=2,Ki=0,jr=1,Er=2,Rf=3,If=4,$0=5,br=100,J0=101,K0=102,j0=103,Q0=104,tm=200,em=201,nm=202,im=203,mc=204,gc=205,rm=206,sm=207,om=208,am=209,lm=210,cm=211,hm=212,um=213,fm=214,Fc=0,Oc=1,Bc=2,Qr=3,Vc=4,Gc=5,Hc=6,Wc=7,Xc=0,dm=1,pm=2,ji=0,mm=1,gm=2,xm=3,ym=4,vm=5,_m=6,Mm=7;var Pf=300,rs=301,ss=302,qc=303,Yc=304,Da=306,so=1e3,Mr=1001,xc=1002,wn=1003,wm=1004;var La=1005;var nn=1006,Zc=1007;var Cr=1008,ka=1008,hi=1009,zf=1010,Df=1011,mo=1012,$c=1013,Rr=1014,ui=1015,go=1016,Jc=1017,Kc=1018,xo=1020,Lf=35902,kf=35899,Uf=1021,Nf=1022,Zn=1023,oo=1026,yo=1027,jc=1028,Qc=1029,Ff=1030,th=1031;var eh=1033,Ua=33776,Na=33777,Fa=33778,Oa=33779,nh=35840,ih=35841,rh=35842,sh=35843,oh=36196,ah=37492,lh=37496,ch=37808,hh=37809,uh=37810,fh=37811,dh=37812,ph=37813,mh=37814,gh=37815,xh=37816,yh=37817,vh=37818,_h=37819,Mh=37820,wh=37821,bh=36492,Sh=36494,Th=36495,Ah=36283,Eh=36284,Ch=36285,Rh=36286;var oa=2300,yc=2301,pc=2302,yf=2400,vf=2401,_f=2402;var bm=3200,Sm=3201;var Ih=0,Tm=1,fi="",gn="srgb",ts="srgb-linear",aa="linear",ge="srgb";var Kr=7680;var Mf=519,Am=512,Em=513,Cm=514,Of=515,Rm=516,Im=517,Pm=518,zm=519,vc=35044,Ph=35048;var Bf="300 es",ai=2e3,la=2001;var Zi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let r=i[t];if(r!==void 0){let s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,t);t.target=null}}},ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Xu=Math.PI/180,ca=180/Math.PI;function wr(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ln[n&255]+ln[n>>8&255]+ln[n>>16&255]+ln[n>>24&255]+"-"+ln[t&255]+ln[t>>8&255]+"-"+ln[t>>16&15|64]+ln[t>>24&255]+"-"+ln[e&63|128]+ln[e>>8&255]+"-"+ln[e>>16&255]+ln[e>>24&255]+ln[i&255]+ln[i>>8&255]+ln[i>>16&255]+ln[i>>24&255]).toLowerCase()}function ie(n,t,e){return Math.max(t,Math.min(e,n))}function zv(n,t){return(n%t+t)%t}function qu(n,t,e){return(1-e)*n+e*t}function Ei(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function _e(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Ot=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6],this.y=r[1]*e+r[4]*i+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ie(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ie(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),r=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*i-o*r+t.x,this.y=s*r+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ln=class{constructor(t=0,e=0,i=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=r}static slerpFlat(t,e,i,r,s,o,a){let c=i[r+0],l=i[r+1],h=i[r+2],f=i[r+3],d=s[o+0],u=s[o+1],p=s[o+2],x=s[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f;return}if(a===1){t[e+0]=d,t[e+1]=u,t[e+2]=p,t[e+3]=x;return}if(f!==x||c!==d||l!==u||h!==p){let g=1-a,m=c*d+l*u+h*p+f*x,y=m>=0?1:-1,v=1-m*m;if(v>Number.EPSILON){let S=Math.sqrt(v),M=Math.atan2(S,m*y);g=Math.sin(g*M)/S,a=Math.sin(a*M)/S}let _=a*y;if(c=c*g+d*_,l=l*g+u*_,h=h*g+p*_,f=f*g+x*_,g===1-a){let S=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=S,l*=S,h*=S,f*=S}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,r,s,o){let a=i[r],c=i[r+1],l=i[r+2],h=i[r+3],f=s[o],d=s[o+1],u=s[o+2],p=s[o+3];return t[e]=a*p+h*f+c*u-l*d,t[e+1]=c*p+h*d+l*f-a*u,t[e+2]=l*p+h*u+a*d-c*f,t[e+3]=h*p-a*f-c*d-l*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,r){return this._x=t,this._y=e,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,r=t._y,s=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(r/2),f=a(s/2),d=c(i/2),u=c(r/2),p=c(s/2);switch(o){case"XYZ":this._x=d*h*f+l*u*p,this._y=l*u*f-d*h*p,this._z=l*h*p+d*u*f,this._w=l*h*f-d*u*p;break;case"YXZ":this._x=d*h*f+l*u*p,this._y=l*u*f-d*h*p,this._z=l*h*p-d*u*f,this._w=l*h*f+d*u*p;break;case"ZXY":this._x=d*h*f-l*u*p,this._y=l*u*f+d*h*p,this._z=l*h*p+d*u*f,this._w=l*h*f-d*u*p;break;case"ZYX":this._x=d*h*f-l*u*p,this._y=l*u*f+d*h*p,this._z=l*h*p-d*u*f,this._w=l*h*f+d*u*p;break;case"YZX":this._x=d*h*f+l*u*p,this._y=l*u*f+d*h*p,this._z=l*h*p-d*u*f,this._w=l*h*f-d*u*p;break;case"XZY":this._x=d*h*f-l*u*p,this._y=l*u*f-d*h*p,this._z=l*h*p+d*u*f,this._w=l*h*f+d*u*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,r=Math.sin(i);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],r=e[4],s=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],f=e[10],d=i+a+f;if(d>0){let u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(h-c)*u,this._y=(s-l)*u,this._z=(o-r)*u}else if(i>a&&i>f){let u=2*Math.sqrt(1+i-a-f);this._w=(h-c)/u,this._x=.25*u,this._y=(r+o)/u,this._z=(s+l)/u}else if(a>f){let u=2*Math.sqrt(1+a-i-f);this._w=(s-l)/u,this._x=(r+o)/u,this._y=.25*u,this._z=(c+h)/u}else{let u=2*Math.sqrt(1+f-i-a);this._w=(o-r)/u,this._x=(s+l)/u,this._y=(c+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ie(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let r=Math.min(1,e/i);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,r=t._y,s=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+o*a+r*l-s*c,this._y=r*h+o*c+s*a-i*l,this._z=s*h+o*l+i*c-r*a,this._w=o*h-i*a-r*c-s*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,r=this._y,s=this._z,o=this._w,a=o*t._w+i*t._x+r*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;let c=1-a*a;if(c<=Number.EPSILON){let u=1-e;return this._w=u*o+e*this._w,this._x=u*i+e*this._x,this._y=u*r+e*this._y,this._z=u*s+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),f=Math.sin((1-e)*h)/l,d=Math.sin(e*h)/l;return this._w=o*f+this._w*d,this._x=i*f+this._x*d,this._y=r*f+this._y*d,this._z=s*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(_0.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(_0.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6]*r,this.y=s[1]*e+s[4]*i+s[7]*r,this.z=s[2]*e+s[5]*i+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,r=this.z,s=t.elements,o=1/(s[3]*e+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*e+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*e+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,r=this.z,s=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*r-a*i),h=2*(a*e-s*r),f=2*(s*i-o*e);return this.x=e+c*l+o*f-a*h,this.y=i+c*h+a*l-s*f,this.z=r+c*f+s*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*i+s[8]*r,this.y=s[1]*e+s[5]*i+s[9]*r,this.z=s[2]*e+s[6]*i+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this.z=ie(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this.z=ie(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ie(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,r=t.y,s=t.z,o=e.x,a=e.y,c=e.z;return this.x=r*c-s*a,this.y=s*o-i*c,this.z=i*a-r*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Yu.copy(this).projectOnVector(t),this.sub(Yu)}reflect(t){return this.sub(Yu.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ie(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,r=this.z-t.z;return e*e+i*i+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let r=Math.sin(e)*t;return this.x=r*Math.sin(i),this.y=Math.cos(e)*t,this.z=r*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Yu=new F,_0=new Ln,Zt=class n{constructor(t,e,i,r,s,o,a,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,r,s,o,a,c,l)}set(t,e,i,r,s,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=r,h[2]=a,h[3]=e,h[4]=s,h[5]=c,h[6]=i,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,r=e.elements,s=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],h=i[4],f=i[7],d=i[2],u=i[5],p=i[8],x=r[0],g=r[3],m=r[6],y=r[1],v=r[4],_=r[7],S=r[2],M=r[5],T=r[8];return s[0]=o*x+a*y+c*S,s[3]=o*g+a*v+c*M,s[6]=o*m+a*_+c*T,s[1]=l*x+h*y+f*S,s[4]=l*g+h*v+f*M,s[7]=l*m+h*_+f*T,s[2]=d*x+u*y+p*S,s[5]=d*g+u*v+p*M,s[8]=d*m+u*_+p*T,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-i*s*h+i*a*c+r*s*l-r*o*c}invert(){let t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],f=h*o-a*l,d=a*c-h*s,u=l*s-o*c,p=e*f+i*d+r*u;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=f*x,t[1]=(r*l-h*i)*x,t[2]=(a*i-r*o)*x,t[3]=d*x,t[4]=(h*e-r*c)*x,t[5]=(r*s-a*e)*x,t[6]=u*x,t[7]=(i*c-l*e)*x,t[8]=(o*e-i*s)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,r,s,o,a){let c=Math.cos(s),l=Math.sin(s);return this.set(i*c,i*l,-i*(c*o+l*a)+o+t,-r*l,r*c,-r*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Zu.makeScale(t,e)),this}rotate(t){return this.premultiply(Zu.makeRotation(-t)),this}translate(t,e){return this.premultiply(Zu.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let r=0;r<9;r++)if(e[r]!==i[r])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Zu=new Zt;function Vf(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function ha(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Dm(){let n=ha("canvas");return n.style.display="block",n}var M0={};function ao(n){n in M0||(M0[n]=!0,console.warn(n))}function Lm(n,t,e){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:i()}}setTimeout(s,e)})}var w0=new Zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),b0=new Zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Dv(){let n={enabled:!0,workingColorSpace:ts,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===ge&&(r.r=qi(r.r),r.g=qi(r.g),r.b=qi(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ge&&(r.r=ro(r.r),r.g=ro(r.g),r.b=ro(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===fi?aa:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return ao("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return ao("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(r,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ts]:{primaries:t,whitePoint:i,transfer:aa,toXYZ:w0,fromXYZ:b0,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:gn},outputColorSpaceConfig:{drawingBufferColorSpace:gn}},[gn]:{primaries:t,whitePoint:i,transfer:ge,toXYZ:w0,fromXYZ:b0,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:gn}}}),n}var ae=Dv();function qi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ro(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Vs,_c=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Vs===void 0&&(Vs=ha("canvas")),Vs.width=t.width,Vs.height=t.height;let r=Vs.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),i=Vs}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ha("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let r=i.getImageData(0,0,t.width,t.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=qi(s[o]/255)*255;return i.putImageData(r,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(qi(e[i]/255)*255):e[i]=qi(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Lv=0,lo=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Lv++}),this.uuid=wr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push($u(r[o].image)):s.push($u(r[o]))}else s=$u(r);i.url=s}return e||(t.images[this.uuid]=i),i}};function $u(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?_c.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var kv=0,Ju=new F,xn=class n extends Zi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Mr,r=Mr,s=nn,o=Cr,a=Zn,c=hi,l=n.DEFAULT_ANISOTROPY,h=fi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:kv++}),this.uuid=wr(),this.name="",this.source=new lo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Ot(0,0),this.repeat=new Ot(1,1),this.center=new Ot(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Zt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Ju).x}get height(){return this.source.getSize(Ju).y}get depth(){return this.source.getSize(Ju).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Pf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case so:t.x=t.x-Math.floor(t.x);break;case Mr:t.x=t.x<0?0:1;break;case xc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case so:t.y=t.y-Math.floor(t.y);break;case Mr:t.y=t.y<0?0:1;break;case xc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};xn.DEFAULT_IMAGE=null;xn.DEFAULT_MAPPING=Pf;xn.DEFAULT_ANISOTROPY=1;var ce=class n{constructor(t=0,e=0,i=0,r=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,r){return this.x=t,this.y=e,this.z=i,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,r=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*e+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*e+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*e+o[7]*i+o[11]*r+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,r,s,c=t.elements,l=c[0],h=c[4],f=c[8],d=c[1],u=c[5],p=c[9],x=c[2],g=c[6],m=c[10];if(Math.abs(h-d)<.01&&Math.abs(f-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+x)<.1&&Math.abs(p+g)<.1&&Math.abs(l+u+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(l+1)/2,_=(u+1)/2,S=(m+1)/2,M=(h+d)/4,T=(f+x)/4,E=(p+g)/4;return v>_&&v>S?v<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(v),r=M/i,s=T/i):_>S?_<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(_),i=M/r,s=E/r):S<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(S),i=T/s,r=E/s),this.set(i,r,s,e),this}let y=Math.sqrt((g-p)*(g-p)+(f-x)*(f-x)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(g-p)/y,this.y=(f-x)/y,this.z=(d-h)/y,this.w=Math.acos((l+u+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this.z=ie(this.z,t.z,e.z),this.w=ie(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this.z=ie(this.z,t,e),this.w=ie(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ie(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Mc=class extends Zi{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:nn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new ce(0,0,t,e),this.scissorTest=!1,this.viewport=new ce(0,0,t,e);let r={width:t,height:e,depth:i.depth},s=new xn(r);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){let e={minFilter:nn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=t,this.textures[r].image.height=e,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let r=Object.assign({},t.textures[e].image);this.textures[e].source=new lo(r)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xn=class extends Mc{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},ua=class extends xn{constructor(t=null,e=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:r},this.magFilter=wn,this.minFilter=wn,this.wrapR=Mr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var wc=class extends xn{constructor(t=null,e=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:r},this.magFilter=wn,this.minFilter=wn,this.wrapR=Mr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ci=class{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(ri.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(ri.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=ri.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let s=i.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,ri):ri.fromBufferAttribute(s,o),ri.applyMatrix4(t.matrixWorld),this.expandByPoint(ri);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Wl.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Wl.copy(i.boundingBox)),Wl.applyMatrix4(t.matrixWorld),this.union(Wl)}let r=t.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ri),ri.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Jo),Xl.subVectors(this.max,Jo),Gs.subVectors(t.a,Jo),Hs.subVectors(t.b,Jo),Ws.subVectors(t.c,Jo),mr.subVectors(Hs,Gs),gr.subVectors(Ws,Hs),Yr.subVectors(Gs,Ws);let e=[0,-mr.z,mr.y,0,-gr.z,gr.y,0,-Yr.z,Yr.y,mr.z,0,-mr.x,gr.z,0,-gr.x,Yr.z,0,-Yr.x,-mr.y,mr.x,0,-gr.y,gr.x,0,-Yr.y,Yr.x,0];return!Ku(e,Gs,Hs,Ws,Xl)||(e=[1,0,0,0,1,0,0,0,1],!Ku(e,Gs,Hs,Ws,Xl))?!1:(ql.crossVectors(mr,gr),e=[ql.x,ql.y,ql.z],Ku(e,Gs,Hs,Ws,Xl))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ri).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ri).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Bi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Bi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Bi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Bi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Bi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Bi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Bi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Bi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Bi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Bi=[new F,new F,new F,new F,new F,new F,new F,new F],ri=new F,Wl=new Ci,Gs=new F,Hs=new F,Ws=new F,mr=new F,gr=new F,Yr=new F,Jo=new F,Xl=new F,ql=new F,Zr=new F;function Ku(n,t,e,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){Zr.fromArray(n,s);let a=r.x*Math.abs(Zr.x)+r.y*Math.abs(Zr.y)+r.z*Math.abs(Zr.z),c=t.dot(Zr),l=e.dot(Zr),h=i.dot(Zr);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Uv=new Ci,Ko=new F,ju=new F,$i=class{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Uv.setFromPoints(t).getCenter(i);let r=0;for(let s=0,o=t.length;s<o;s++)r=Math.max(r,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ko.subVectors(t,this.center);let e=Ko.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),r=(i-this.radius)*.5;this.center.addScaledVector(Ko,r/i),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ju.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ko.copy(t.center).add(ju)),this.expandByPoint(Ko.copy(t.center).sub(ju))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Vi=new F,Qu=new F,Yl=new F,xr=new F,tf=new F,Zl=new F,ef=new F,fa=class{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Vi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Vi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Vi.copy(this.origin).addScaledVector(this.direction,e),Vi.distanceToSquared(t))}distanceSqToSegment(t,e,i,r){Qu.copy(t).add(e).multiplyScalar(.5),Yl.copy(e).sub(t).normalize(),xr.copy(this.origin).sub(Qu);let s=t.distanceTo(e)*.5,o=-this.direction.dot(Yl),a=xr.dot(this.direction),c=-xr.dot(Yl),l=xr.lengthSq(),h=Math.abs(1-o*o),f,d,u,p;if(h>0)if(f=o*c-a,d=o*a-c,p=s*h,f>=0)if(d>=-p)if(d<=p){let x=1/h;f*=x,d*=x,u=f*(f+o*d+2*a)+d*(o*f+d+2*c)+l}else d=s,f=Math.max(0,-(o*d+a)),u=-f*f+d*(d+2*c)+l;else d=-s,f=Math.max(0,-(o*d+a)),u=-f*f+d*(d+2*c)+l;else d<=-p?(f=Math.max(0,-(-o*s+a)),d=f>0?-s:Math.min(Math.max(-s,-c),s),u=-f*f+d*(d+2*c)+l):d<=p?(f=0,d=Math.min(Math.max(-s,-c),s),u=d*(d+2*c)+l):(f=Math.max(0,-(o*s+a)),d=f>0?s:Math.min(Math.max(-s,-c),s),u=-f*f+d*(d+2*c)+l);else d=o>0?-s:s,f=Math.max(0,-(o*d+a)),u=-f*f+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(Qu).addScaledVector(Yl,d),u}intersectSphere(t,e){Vi.subVectors(t.center,this.origin);let i=Vi.dot(this.direction),r=Vi.dot(Vi)-i*i,s=t.radius*t.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,r,s,o,a,c,l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return l>=0?(i=(t.min.x-d.x)*l,r=(t.max.x-d.x)*l):(i=(t.max.x-d.x)*l,r=(t.min.x-d.x)*l),h>=0?(s=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(s=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),f>=0?(a=(t.min.z-d.z)*f,c=(t.max.z-d.z)*f):(a=(t.max.z-d.z)*f,c=(t.min.z-d.z)*f),i>c||a>r)||((a>i||i!==i)&&(i=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(i>=0?i:r,e)}intersectsBox(t){return this.intersectBox(t,Vi)!==null}intersectTriangle(t,e,i,r,s){tf.subVectors(e,t),Zl.subVectors(i,t),ef.crossVectors(tf,Zl);let o=this.direction.dot(ef),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;xr.subVectors(this.origin,t);let c=a*this.direction.dot(Zl.crossVectors(xr,Zl));if(c<0)return null;let l=a*this.direction.dot(tf.cross(xr));if(l<0||c+l>o)return null;let h=-a*xr.dot(ef);return h<0?null:this.at(h/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},we=class n{constructor(t,e,i,r,s,o,a,c,l,h,f,d,u,p,x,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,r,s,o,a,c,l,h,f,d,u,p,x,g)}set(t,e,i,r,s,o,a,c,l,h,f,d,u,p,x,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=r,m[1]=s,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=h,m[10]=f,m[14]=d,m[3]=u,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,r=1/Xs.setFromMatrixColumn(t,0).length(),s=1/Xs.setFromMatrixColumn(t,1).length(),o=1/Xs.setFromMatrixColumn(t,2).length();return e[0]=i[0]*r,e[1]=i[1]*r,e[2]=i[2]*r,e[3]=0,e[4]=i[4]*s,e[5]=i[5]*s,e[6]=i[6]*s,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,r=t.y,s=t.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(r),l=Math.sin(r),h=Math.cos(s),f=Math.sin(s);if(t.order==="XYZ"){let d=o*h,u=o*f,p=a*h,x=a*f;e[0]=c*h,e[4]=-c*f,e[8]=l,e[1]=u+p*l,e[5]=d-x*l,e[9]=-a*c,e[2]=x-d*l,e[6]=p+u*l,e[10]=o*c}else if(t.order==="YXZ"){let d=c*h,u=c*f,p=l*h,x=l*f;e[0]=d+x*a,e[4]=p*a-u,e[8]=o*l,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=u*a-p,e[6]=x+d*a,e[10]=o*c}else if(t.order==="ZXY"){let d=c*h,u=c*f,p=l*h,x=l*f;e[0]=d-x*a,e[4]=-o*f,e[8]=p+u*a,e[1]=u+p*a,e[5]=o*h,e[9]=x-d*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let d=o*h,u=o*f,p=a*h,x=a*f;e[0]=c*h,e[4]=p*l-u,e[8]=d*l+x,e[1]=c*f,e[5]=x*l+d,e[9]=u*l-p,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let d=o*c,u=o*l,p=a*c,x=a*l;e[0]=c*h,e[4]=x-d*f,e[8]=p*f+u,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=u*f+p,e[10]=d-x*f}else if(t.order==="XZY"){let d=o*c,u=o*l,p=a*c,x=a*l;e[0]=c*h,e[4]=-f,e[8]=l*h,e[1]=d*f+x,e[5]=o*h,e[9]=u*f-p,e[2]=p*f-u,e[6]=a*h,e[10]=x*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Nv,t,Fv)}lookAt(t,e,i){let r=this.elements;return zn.subVectors(t,e),zn.lengthSq()===0&&(zn.z=1),zn.normalize(),yr.crossVectors(i,zn),yr.lengthSq()===0&&(Math.abs(i.z)===1?zn.x+=1e-4:zn.z+=1e-4,zn.normalize(),yr.crossVectors(i,zn)),yr.normalize(),$l.crossVectors(zn,yr),r[0]=yr.x,r[4]=$l.x,r[8]=zn.x,r[1]=yr.y,r[5]=$l.y,r[9]=zn.y,r[2]=yr.z,r[6]=$l.z,r[10]=zn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,r=e.elements,s=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],h=i[1],f=i[5],d=i[9],u=i[13],p=i[2],x=i[6],g=i[10],m=i[14],y=i[3],v=i[7],_=i[11],S=i[15],M=r[0],T=r[4],E=r[8],b=r[12],w=r[1],I=r[5],C=r[9],z=r[13],U=r[2],P=r[6],O=r[10],G=r[14],k=r[3],W=r[7],$=r[11],tt=r[15];return s[0]=o*M+a*w+c*U+l*k,s[4]=o*T+a*I+c*P+l*W,s[8]=o*E+a*C+c*O+l*$,s[12]=o*b+a*z+c*G+l*tt,s[1]=h*M+f*w+d*U+u*k,s[5]=h*T+f*I+d*P+u*W,s[9]=h*E+f*C+d*O+u*$,s[13]=h*b+f*z+d*G+u*tt,s[2]=p*M+x*w+g*U+m*k,s[6]=p*T+x*I+g*P+m*W,s[10]=p*E+x*C+g*O+m*$,s[14]=p*b+x*z+g*G+m*tt,s[3]=y*M+v*w+_*U+S*k,s[7]=y*T+v*I+_*P+S*W,s[11]=y*E+v*C+_*O+S*$,s[15]=y*b+v*z+_*G+S*tt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],r=t[8],s=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],f=t[6],d=t[10],u=t[14],p=t[3],x=t[7],g=t[11],m=t[15];return p*(+s*c*f-r*l*f-s*a*d+i*l*d+r*a*u-i*c*u)+x*(+e*c*u-e*l*d+s*o*d-r*o*u+r*l*h-s*c*h)+g*(+e*l*f-e*a*u-s*o*f+i*o*u+s*a*h-i*l*h)+m*(-r*a*h-e*c*f+e*a*d+r*o*f-i*o*d+i*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],f=t[9],d=t[10],u=t[11],p=t[12],x=t[13],g=t[14],m=t[15],y=f*g*l-x*d*l+x*c*u-a*g*u-f*c*m+a*d*m,v=p*d*l-h*g*l-p*c*u+o*g*u+h*c*m-o*d*m,_=h*x*l-p*f*l+p*a*u-o*x*u-h*a*m+o*f*m,S=p*f*c-h*x*c-p*a*d+o*x*d+h*a*g-o*f*g,M=e*y+i*v+r*_+s*S;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/M;return t[0]=y*T,t[1]=(x*d*s-f*g*s-x*r*u+i*g*u+f*r*m-i*d*m)*T,t[2]=(a*g*s-x*c*s+x*r*l-i*g*l-a*r*m+i*c*m)*T,t[3]=(f*c*s-a*d*s-f*r*l+i*d*l+a*r*u-i*c*u)*T,t[4]=v*T,t[5]=(h*g*s-p*d*s+p*r*u-e*g*u-h*r*m+e*d*m)*T,t[6]=(p*c*s-o*g*s-p*r*l+e*g*l+o*r*m-e*c*m)*T,t[7]=(o*d*s-h*c*s+h*r*l-e*d*l-o*r*u+e*c*u)*T,t[8]=_*T,t[9]=(p*f*s-h*x*s-p*i*u+e*x*u+h*i*m-e*f*m)*T,t[10]=(o*x*s-p*a*s+p*i*l-e*x*l-o*i*m+e*a*m)*T,t[11]=(h*a*s-o*f*s-h*i*l+e*f*l+o*i*u-e*a*u)*T,t[12]=S*T,t[13]=(h*x*r-p*f*r+p*i*d-e*x*d-h*i*g+e*f*g)*T,t[14]=(p*a*r-o*x*r-p*i*c+e*x*c+o*i*g-e*a*g)*T,t[15]=(o*f*r-h*a*r+h*i*c-e*f*c-o*i*d+e*a*d)*T,this}scale(t){let e=this.elements,i=t.x,r=t.y,s=t.z;return e[0]*=i,e[4]*=r,e[8]*=s,e[1]*=i,e[5]*=r,e[9]*=s,e[2]*=i,e[6]*=r,e[10]*=s,e[3]*=i,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,r))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),r=Math.sin(e),s=1-i,o=t.x,a=t.y,c=t.z,l=s*o,h=s*a;return this.set(l*o+i,l*a-r*c,l*c+r*a,0,l*a+r*c,h*a+i,h*c-r*o,0,l*c-r*a,h*c+r*o,s*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,r,s,o){return this.set(1,i,s,0,t,1,o,0,e,r,1,0,0,0,0,1),this}compose(t,e,i){let r=this.elements,s=e._x,o=e._y,a=e._z,c=e._w,l=s+s,h=o+o,f=a+a,d=s*l,u=s*h,p=s*f,x=o*h,g=o*f,m=a*f,y=c*l,v=c*h,_=c*f,S=i.x,M=i.y,T=i.z;return r[0]=(1-(x+m))*S,r[1]=(u+_)*S,r[2]=(p-v)*S,r[3]=0,r[4]=(u-_)*M,r[5]=(1-(d+m))*M,r[6]=(g+y)*M,r[7]=0,r[8]=(p+v)*T,r[9]=(g-y)*T,r[10]=(1-(d+x))*T,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,i){let r=this.elements,s=Xs.set(r[0],r[1],r[2]).length(),o=Xs.set(r[4],r[5],r[6]).length(),a=Xs.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),t.x=r[12],t.y=r[13],t.z=r[14],si.copy(this);let l=1/s,h=1/o,f=1/a;return si.elements[0]*=l,si.elements[1]*=l,si.elements[2]*=l,si.elements[4]*=h,si.elements[5]*=h,si.elements[6]*=h,si.elements[8]*=f,si.elements[9]*=f,si.elements[10]*=f,e.setFromRotationMatrix(si),i.x=s,i.y=o,i.z=a,this}makePerspective(t,e,i,r,s,o,a=ai,c=!1){let l=this.elements,h=2*s/(e-t),f=2*s/(i-r),d=(e+t)/(e-t),u=(i+r)/(i-r),p,x;if(c)p=s/(o-s),x=o*s/(o-s);else if(a===ai)p=-(o+s)/(o-s),x=-2*o*s/(o-s);else if(a===la)p=-o/(o-s),x=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=f,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,r,s,o,a=ai,c=!1){let l=this.elements,h=2/(e-t),f=2/(i-r),d=-(e+t)/(e-t),u=-(i+r)/(i-r),p,x;if(c)p=1/(o-s),x=o/(o-s);else if(a===ai)p=-2/(o-s),x=-(o+s)/(o-s);else if(a===la)p=-1/(o-s),x=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=f,l[9]=0,l[13]=u,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let r=0;r<16;r++)if(e[r]!==i[r])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Xs=new F,si=new we,Nv=new F(0,0,0),Fv=new F(1,1,1),yr=new F,$l=new F,zn=new F,S0=new we,T0=new Ln,qn=class n{constructor(t=0,e=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,r=this._order){return this._x=t,this._y=e,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let r=t.elements,s=r[0],o=r[4],a=r[8],c=r[1],l=r[5],h=r[9],f=r[2],d=r[6],u=r[10];switch(e){case"XYZ":this._y=Math.asin(ie(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ie(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(ie(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-ie(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ie(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-ie(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return S0.makeRotationFromQuaternion(t),this.setFromRotationMatrix(S0,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return T0.setFromEuler(this),this.setFromQuaternion(T0,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};qn.DEFAULT_ORDER="XYZ";var da=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Ov=0,A0=new F,qs=new Ln,Gi=new we,Jl=new F,jo=new F,Bv=new F,Vv=new Ln,E0=new F(1,0,0),C0=new F(0,1,0),R0=new F(0,0,1),I0={type:"added"},Gv={type:"removed"},Ys={type:"childadded",child:null},nf={type:"childremoved",child:null},he=class n extends Zi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ov++}),this.uuid=wr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new F,e=new qn,i=new Ln,r=new F(1,1,1);function s(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new we},normalMatrix:{value:new Zt}}),this.matrix=new we,this.matrixWorld=new we,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new da,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return qs.setFromAxisAngle(t,e),this.quaternion.multiply(qs),this}rotateOnWorldAxis(t,e){return qs.setFromAxisAngle(t,e),this.quaternion.premultiply(qs),this}rotateX(t){return this.rotateOnAxis(E0,t)}rotateY(t){return this.rotateOnAxis(C0,t)}rotateZ(t){return this.rotateOnAxis(R0,t)}translateOnAxis(t,e){return A0.copy(t).applyQuaternion(this.quaternion),this.position.add(A0.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(E0,t)}translateY(t){return this.translateOnAxis(C0,t)}translateZ(t){return this.translateOnAxis(R0,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Gi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Jl.copy(t):Jl.set(t,e,i);let r=this.parent;this.updateWorldMatrix(!0,!1),jo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Gi.lookAt(jo,Jl,this.up):Gi.lookAt(Jl,jo,this.up),this.quaternion.setFromRotationMatrix(Gi),r&&(Gi.extractRotation(r.matrixWorld),qs.setFromRotationMatrix(Gi),this.quaternion.premultiply(qs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(I0),Ys.child=t,this.dispatchEvent(Ys),Ys.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Gv),nf.child=t,this.dispatchEvent(nf),nf.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Gi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Gi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Gi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(I0),Ys.child=t,this.dispatchEvent(Ys),Ys.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,r=this.children.length;i<r;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(jo,t,Bv),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(jo,Vv,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(t),r.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let f=c[l];s(t.shapes,f)}else s(t.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(t.materials,this.material[c]));r.material=a}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];r.animations.push(s(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),f=o(t.shapes),d=o(t.skeletons),u=o(t.animations),p=o(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),d.length>0&&(i.skeletons=d),u.length>0&&(i.animations=u),p.length>0&&(i.nodes=p)}return i.object=r,i;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let r=t.children[i];this.add(r.clone())}return this}};he.DEFAULT_UP=new F(0,1,0);he.DEFAULT_MATRIX_AUTO_UPDATE=!0;he.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var oi=new F,Hi=new F,rf=new F,Wi=new F,Zs=new F,$s=new F,P0=new F,sf=new F,of=new F,af=new F,lf=new ce,cf=new ce,hf=new ce,Xi=class n{constructor(t=new F,e=new F,i=new F){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,r){r.subVectors(i,e),oi.subVectors(t,e),r.cross(oi);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,i,r,s){oi.subVectors(r,e),Hi.subVectors(i,e),rf.subVectors(t,e);let o=oi.dot(oi),a=oi.dot(Hi),c=oi.dot(rf),l=Hi.dot(Hi),h=Hi.dot(rf),f=o*l-a*a;if(f===0)return s.set(0,0,0),null;let d=1/f,u=(l*c-a*h)*d,p=(o*h-a*c)*d;return s.set(1-u-p,p,u)}static containsPoint(t,e,i,r){return this.getBarycoord(t,e,i,r,Wi)===null?!1:Wi.x>=0&&Wi.y>=0&&Wi.x+Wi.y<=1}static getInterpolation(t,e,i,r,s,o,a,c){return this.getBarycoord(t,e,i,r,Wi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Wi.x),c.addScaledVector(o,Wi.y),c.addScaledVector(a,Wi.z),c)}static getInterpolatedAttribute(t,e,i,r,s,o){return lf.setScalar(0),cf.setScalar(0),hf.setScalar(0),lf.fromBufferAttribute(t,e),cf.fromBufferAttribute(t,i),hf.fromBufferAttribute(t,r),o.setScalar(0),o.addScaledVector(lf,s.x),o.addScaledVector(cf,s.y),o.addScaledVector(hf,s.z),o}static isFrontFacing(t,e,i,r){return oi.subVectors(i,e),Hi.subVectors(t,e),oi.cross(Hi).dot(r)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,r){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,i,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return oi.subVectors(this.c,this.b),Hi.subVectors(this.a,this.b),oi.cross(Hi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,r,s){return n.getInterpolation(t,this.a,this.b,this.c,e,i,r,s)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,r=this.b,s=this.c,o,a;Zs.subVectors(r,i),$s.subVectors(s,i),sf.subVectors(t,i);let c=Zs.dot(sf),l=$s.dot(sf);if(c<=0&&l<=0)return e.copy(i);of.subVectors(t,r);let h=Zs.dot(of),f=$s.dot(of);if(h>=0&&f<=h)return e.copy(r);let d=c*f-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(i).addScaledVector(Zs,o);af.subVectors(t,s);let u=Zs.dot(af),p=$s.dot(af);if(p>=0&&u<=p)return e.copy(s);let x=u*l-c*p;if(x<=0&&l>=0&&p<=0)return a=l/(l-p),e.copy(i).addScaledVector($s,a);let g=h*p-u*f;if(g<=0&&f-h>=0&&u-p>=0)return P0.subVectors(s,r),a=(f-h)/(f-h+(u-p)),e.copy(r).addScaledVector(P0,a);let m=1/(g+x+d);return o=x*m,a=d*m,e.copy(i).addScaledVector(Zs,o).addScaledVector($s,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},km={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},vr={h:0,s:0,l:0},Kl={h:0,s:0,l:0};function uf(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var wt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=gn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ae.colorSpaceToWorking(this,e),this}setRGB(t,e,i,r=ae.workingColorSpace){return this.r=t,this.g=e,this.b=i,ae.colorSpaceToWorking(this,r),this}setHSL(t,e,i,r=ae.workingColorSpace){if(t=zv(t,1),e=ie(e,0,1),i=ie(i,0,1),e===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+e):i+e-i*e,o=2*i-s;this.r=uf(o,s,t+1/3),this.g=uf(o,s,t),this.b=uf(o,s,t-1/3)}return ae.colorSpaceToWorking(this,r),this}setStyle(t,e=gn){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=gn){let i=km[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=qi(t.r),this.g=qi(t.g),this.b=qi(t.b),this}copyLinearToSRGB(t){return this.r=ro(t.r),this.g=ro(t.g),this.b=ro(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=gn){return ae.workingToColorSpace(cn.copy(this),t),Math.round(ie(cn.r*255,0,255))*65536+Math.round(ie(cn.g*255,0,255))*256+Math.round(ie(cn.b*255,0,255))}getHexString(t=gn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ae.workingColorSpace){ae.workingToColorSpace(cn.copy(this),e);let i=cn.r,r=cn.g,s=cn.b,o=Math.max(i,r,s),a=Math.min(i,r,s),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let f=o-a;switch(l=h<=.5?f/(o+a):f/(2-o-a),o){case i:c=(r-s)/f+(r<s?6:0);break;case r:c=(s-i)/f+2;break;case s:c=(i-r)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ae.workingColorSpace){return ae.workingToColorSpace(cn.copy(this),e),t.r=cn.r,t.g=cn.g,t.b=cn.b,t}getStyle(t=gn){ae.workingToColorSpace(cn.copy(this),t);let e=cn.r,i=cn.g,r=cn.b;return t!==gn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(t,e,i){return this.getHSL(vr),this.setHSL(vr.h+t,vr.s+e,vr.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(vr),t.getHSL(Kl);let i=qu(vr.h,Kl.h,e),r=qu(vr.s,Kl.s,e),s=qu(vr.l,Kl.l,e);return this.setHSL(i,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*i+s[6]*r,this.g=s[1]*e+s[4]*i+s[7]*r,this.b=s[2]*e+s[5]*i+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},cn=new wt;wt.NAMES=km;var Hv=0,li=class extends Zi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Hv++}),this.uuid=wr(),this.name="",this.type="Material",this.blending=jr,this.side=Yi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=mc,this.blendDst=gc,this.blendEquation=br,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new wt(0,0,0),this.blendAlpha=0,this.depthFunc=Qr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Mf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Kr,this.stencilZFail=Kr,this.stencilZPass=Kr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==jr&&(i.blending=this.blending),this.side!==Yi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==mc&&(i.blendSrc=this.blendSrc),this.blendDst!==gc&&(i.blendDst=this.blendDst),this.blendEquation!==br&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Qr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Mf&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Kr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Kr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Kr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let o=[];for(let a in s){let c=s[a];delete c.metadata,o.push(c)}return o}if(e){let s=r(t.textures),o=r(t.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let r=e.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=e[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Ue=class extends li{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qn,this.combine=Xc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Be=new F,jl=new Ot,Wv=0,xe=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Wv++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=vc,this.updateRanges=[],this.gpuType=ui,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[i+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)jl.fromBufferAttribute(this,e),jl.applyMatrix3(t),this.setXY(e,jl.x,jl.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Be.fromBufferAttribute(this,e),Be.applyMatrix3(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Be.fromBufferAttribute(this,e),Be.applyMatrix4(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Be.fromBufferAttribute(this,e),Be.applyNormalMatrix(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Be.fromBufferAttribute(this,e),Be.transformDirection(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Ei(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=_e(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ei(e,this.array)),e}setX(t,e){return this.normalized&&(e=_e(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ei(e,this.array)),e}setY(t,e){return this.normalized&&(e=_e(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ei(e,this.array)),e}setZ(t,e){return this.normalized&&(e=_e(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ei(e,this.array)),e}setW(t,e){return this.normalized&&(e=_e(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=_e(e,this.array),i=_e(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,r){return t*=this.itemSize,this.normalized&&(e=_e(e,this.array),i=_e(i,this.array),r=_e(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this}setXYZW(t,e,i,r,s){return t*=this.itemSize,this.normalized&&(e=_e(e,this.array),i=_e(i,this.array),r=_e(r,this.array),s=_e(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==vc&&(t.usage=this.usage),t}};var pa=class extends xe{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var ma=class extends xe{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Xt=class extends xe{constructor(t,e,i){super(new Float32Array(t),e,i)}},Xv=0,Wn=new we,ff=new he,Js=new F,Dn=new Ci,Qo=new Ci,Ze=new F,ue=class n extends Zi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Xv++}),this.uuid=wr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Vf(t)?ma:pa)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new Zt().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Wn.makeRotationFromQuaternion(t),this.applyMatrix4(Wn),this}rotateX(t){return Wn.makeRotationX(t),this.applyMatrix4(Wn),this}rotateY(t){return Wn.makeRotationY(t),this.applyMatrix4(Wn),this}rotateZ(t){return Wn.makeRotationZ(t),this.applyMatrix4(Wn),this}translate(t,e,i){return Wn.makeTranslation(t,e,i),this.applyMatrix4(Wn),this}scale(t,e,i){return Wn.makeScale(t,e,i),this.applyMatrix4(Wn),this}lookAt(t){return ff.lookAt(t),ff.updateMatrix(),this.applyMatrix4(ff.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Js).negate(),this.translate(Js.x,Js.y,Js.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let r=0,s=t.length;r<s;r++){let o=t[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Xt(i,3))}else{let i=Math.min(t.length,e.count);for(let r=0;r<i;r++){let s=t[r];e.setXYZ(r,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ci);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,r=e.length;i<r;i++){let s=e[i];Dn.setFromBufferAttribute(s),this.morphTargetsRelative?(Ze.addVectors(this.boundingBox.min,Dn.min),this.boundingBox.expandByPoint(Ze),Ze.addVectors(this.boundingBox.max,Dn.max),this.boundingBox.expandByPoint(Ze)):(this.boundingBox.expandByPoint(Dn.min),this.boundingBox.expandByPoint(Dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new $i);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){let i=this.boundingSphere.center;if(Dn.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){let a=e[s];Qo.setFromBufferAttribute(a),this.morphTargetsRelative?(Ze.addVectors(Dn.min,Qo.min),Dn.expandByPoint(Ze),Ze.addVectors(Dn.max,Qo.max),Dn.expandByPoint(Ze)):(Dn.expandByPoint(Qo.min),Dn.expandByPoint(Qo.max))}Dn.getCenter(i);let r=0;for(let s=0,o=t.count;s<o;s++)Ze.fromBufferAttribute(t,s),r=Math.max(r,i.distanceToSquared(Ze));if(e)for(let s=0,o=e.length;s<o;s++){let a=e[s],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Ze.fromBufferAttribute(a,l),c&&(Js.fromBufferAttribute(t,l),Ze.add(Js)),r=Math.max(r,i.distanceToSquared(Ze))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,r=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new xe(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let E=0;E<i.count;E++)a[E]=new F,c[E]=new F;let l=new F,h=new F,f=new F,d=new Ot,u=new Ot,p=new Ot,x=new F,g=new F;function m(E,b,w){l.fromBufferAttribute(i,E),h.fromBufferAttribute(i,b),f.fromBufferAttribute(i,w),d.fromBufferAttribute(s,E),u.fromBufferAttribute(s,b),p.fromBufferAttribute(s,w),h.sub(l),f.sub(l),u.sub(d),p.sub(d);let I=1/(u.x*p.y-p.x*u.y);isFinite(I)&&(x.copy(h).multiplyScalar(p.y).addScaledVector(f,-u.y).multiplyScalar(I),g.copy(f).multiplyScalar(u.x).addScaledVector(h,-p.x).multiplyScalar(I),a[E].add(x),a[b].add(x),a[w].add(x),c[E].add(g),c[b].add(g),c[w].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let E=0,b=y.length;E<b;++E){let w=y[E],I=w.start,C=w.count;for(let z=I,U=I+C;z<U;z+=3)m(t.getX(z+0),t.getX(z+1),t.getX(z+2))}let v=new F,_=new F,S=new F,M=new F;function T(E){S.fromBufferAttribute(r,E),M.copy(S);let b=a[E];v.copy(b),v.sub(S.multiplyScalar(S.dot(b))).normalize(),_.crossVectors(M,b);let I=_.dot(c[E])<0?-1:1;o.setXYZW(E,v.x,v.y,v.z,I)}for(let E=0,b=y.length;E<b;++E){let w=y[E],I=w.start,C=w.count;for(let z=I,U=I+C;z<U;z+=3)T(t.getX(z+0)),T(t.getX(z+1)),T(t.getX(z+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new xe(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,u=i.count;d<u;d++)i.setXYZ(d,0,0,0);let r=new F,s=new F,o=new F,a=new F,c=new F,l=new F,h=new F,f=new F;if(t)for(let d=0,u=t.count;d<u;d+=3){let p=t.getX(d+0),x=t.getX(d+1),g=t.getX(d+2);r.fromBufferAttribute(e,p),s.fromBufferAttribute(e,x),o.fromBufferAttribute(e,g),h.subVectors(o,s),f.subVectors(r,s),h.cross(f),a.fromBufferAttribute(i,p),c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,g),a.add(h),c.add(h),l.add(h),i.setXYZ(p,a.x,a.y,a.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(g,l.x,l.y,l.z)}else for(let d=0,u=e.count;d<u;d+=3)r.fromBufferAttribute(e,d+0),s.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,s),f.subVectors(r,s),h.cross(f),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Ze.fromBufferAttribute(t,e),Ze.normalize(),t.setXYZ(e,Ze.x,Ze.y,Ze.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,f=a.normalized,d=new l.constructor(c.length*h),u=0,p=0;for(let x=0,g=c.length;x<g;x++){a.isInterleavedBufferAttribute?u=c[x]*a.data.stride+a.offset:u=c[x]*h;for(let m=0;m<h;m++)d[p++]=l[u++]}return new xe(d,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,r=this.attributes;for(let a in r){let c=r[a],l=t(c,i);e.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let c=[],l=s[a];for(let h=0,f=l.length;h<f;h++){let d=l[h],u=t(d,i);c.push(u)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let r={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let f=0,d=l.length;f<d;f++){let u=l[f];h.push(u.toJSON(t.data))}h.length>0&&(r[c]=h,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let r=t.attributes;for(let l in r){let h=r[l];this.setAttribute(l,h.clone(e))}let s=t.morphAttributes;for(let l in s){let h=[],f=s[l];for(let d=0,u=f.length;d<u;d++)h.push(f[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},z0=new we,$r=new fa,Ql=new $i,D0=new F,tc=new F,ec=new F,nc=new F,df=new F,ic=new F,L0=new F,rc=new F,vt=class extends he{constructor(t=new ue,e=new Ue){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let r=e[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(r,t);let a=this.morphTargetInfluences;if(s&&a){ic.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let h=a[c],f=s[c];h!==0&&(df.fromBufferAttribute(f,t),o?ic.addScaledVector(df,h):ic.addScaledVector(df.sub(e),h))}e.add(ic)}return e}raycast(t,e){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ql.copy(i.boundingSphere),Ql.applyMatrix4(s),$r.copy(t.ray).recast(t.near),!(Ql.containsPoint($r.origin)===!1&&($r.intersectSphere(Ql,D0)===null||$r.origin.distanceToSquared(D0)>(t.far-t.near)**2))&&(z0.copy(s).invert(),$r.copy(t.ray).applyMatrix4(z0),!(i.boundingBox!==null&&$r.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,$r)))}_computeIntersections(t,e,i){let r,s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,f=s.attributes.normal,d=s.groups,u=s.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=d.length;p<x;p++){let g=d[p],m=o[g.materialIndex],y=Math.max(g.start,u.start),v=Math.min(a.count,Math.min(g.start+g.count,u.start+u.count));for(let _=y,S=v;_<S;_+=3){let M=a.getX(_),T=a.getX(_+1),E=a.getX(_+2);r=sc(this,m,t,i,l,h,f,M,T,E),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=g.materialIndex,e.push(r))}}else{let p=Math.max(0,u.start),x=Math.min(a.count,u.start+u.count);for(let g=p,m=x;g<m;g+=3){let y=a.getX(g),v=a.getX(g+1),_=a.getX(g+2);r=sc(this,o,t,i,l,h,f,y,v,_),r&&(r.faceIndex=Math.floor(g/3),e.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let p=0,x=d.length;p<x;p++){let g=d[p],m=o[g.materialIndex],y=Math.max(g.start,u.start),v=Math.min(c.count,Math.min(g.start+g.count,u.start+u.count));for(let _=y,S=v;_<S;_+=3){let M=_,T=_+1,E=_+2;r=sc(this,m,t,i,l,h,f,M,T,E),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=g.materialIndex,e.push(r))}}else{let p=Math.max(0,u.start),x=Math.min(c.count,u.start+u.count);for(let g=p,m=x;g<m;g+=3){let y=g,v=g+1,_=g+2;r=sc(this,o,t,i,l,h,f,y,v,_),r&&(r.faceIndex=Math.floor(g/3),e.push(r))}}}};function qv(n,t,e,i,r,s,o,a){let c;if(t.side===yn?c=i.intersectTriangle(o,s,r,!0,a):c=i.intersectTriangle(r,s,o,t.side===Yi,a),c===null)return null;rc.copy(a),rc.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(rc);return l<e.near||l>e.far?null:{distance:l,point:rc.clone(),object:n}}function sc(n,t,e,i,r,s,o,a,c,l){n.getVertexPosition(a,tc),n.getVertexPosition(c,ec),n.getVertexPosition(l,nc);let h=qv(n,t,e,i,tc,ec,nc,L0);if(h){let f=new F;Xi.getBarycoord(L0,tc,ec,nc,f),r&&(h.uv=Xi.getInterpolatedAttribute(r,a,c,l,f,new Ot)),s&&(h.uv1=Xi.getInterpolatedAttribute(s,a,c,l,f,new Ot)),o&&(h.normal=Xi.getInterpolatedAttribute(o,a,c,l,f,new F),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new F,materialIndex:0};Xi.getNormal(tc,ec,nc,d.normal),h.face=d,h.barycoord=f}return h}var Ge=class n extends ue{constructor(t=1,e=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let c=[],l=[],h=[],f=[],d=0,u=0;p("z","y","x",-1,-1,i,e,t,o,s,0),p("z","y","x",1,-1,i,e,-t,o,s,1),p("x","z","y",1,1,t,i,e,r,o,2),p("x","z","y",1,-1,t,i,-e,r,o,3),p("x","y","z",1,-1,t,e,i,r,s,4),p("x","y","z",-1,-1,t,e,-i,r,s,5),this.setIndex(c),this.setAttribute("position",new Xt(l,3)),this.setAttribute("normal",new Xt(h,3)),this.setAttribute("uv",new Xt(f,2));function p(x,g,m,y,v,_,S,M,T,E,b){let w=_/T,I=S/E,C=_/2,z=S/2,U=M/2,P=T+1,O=E+1,G=0,k=0,W=new F;for(let $=0;$<O;$++){let tt=$*I-z;for(let pt=0;pt<P;pt++){let Dt=pt*w-C;W[x]=Dt*y,W[g]=tt*v,W[m]=U,l.push(W.x,W.y,W.z),W[x]=0,W[g]=0,W[m]=M>0?1:-1,h.push(W.x,W.y,W.z),f.push(pt/T),f.push(1-$/E),G+=1}}for(let $=0;$<E;$++)for(let tt=0;tt<T;tt++){let pt=d+tt+P*$,Dt=d+tt+P*($+1),Kt=d+(tt+1)+P*($+1),Lt=d+(tt+1)+P*$;c.push(pt,Dt,Lt),c.push(Dt,Kt,Lt),k+=6}a.addGroup(u,k,b),u+=k,d+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function os(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let r=n[e][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=r.clone():Array.isArray(r)?t[e][i]=r.slice():t[e][i]=r}}return t}function hn(n){let t={};for(let e=0;e<n.length;e++){let i=os(n[e]);for(let r in i)t[r]=i[r]}return t}function Yv(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Gf(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ae.workingColorSpace}var Um={clone:os,merge:hn},Zv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,$v=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ve=class extends li{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Zv,this.fragmentShader=$v,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=os(t.uniforms),this.uniformsGroups=Yv(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?e.uniforms[r]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[r]={type:"m4",value:o.toArray()}:e.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},ga=class extends he{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new we,this.projectionMatrix=new we,this.projectionMatrixInverse=new we,this.coordinateSystem=ai,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},_r=new F,k0=new Ot,U0=new Ot,$e=class extends ga{constructor(t=50,e=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ca*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Xu*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ca*2*Math.atan(Math.tan(Xu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){_r.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(_r.x,_r.y).multiplyScalar(-t/_r.z),_r.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(_r.x,_r.y).multiplyScalar(-t/_r.z)}getViewSize(t,e){return this.getViewBounds(t,k0,U0),e.subVectors(U0,k0)}setViewOffset(t,e,i,r,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Xu*.5*this.fov)/this.zoom,i=2*e,r=this.aspect*i,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/c,e-=o.offsetY*i/l,r*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Ks=-90,js=1,bc=class extends he{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new $e(Ks,js,t,e);r.layers=this.layers,this.add(r);let s=new $e(Ks,js,t,e);s.layers=this.layers,this.add(s);let o=new $e(Ks,js,t,e);o.layers=this.layers,this.add(o);let a=new $e(Ks,js,t,e);a.layers=this.layers,this.add(a);let c=new $e(Ks,js,t,e);c.layers=this.layers,this.add(c);let l=new $e(Ks,js,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,r,s,o,a,c]=e;for(let l of e)this.remove(l);if(t===ai)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===la)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,c,l,h]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,r),t.render(e,s),t.setRenderTarget(i,1,r),t.render(e,o),t.setRenderTarget(i,2,r),t.render(e,a),t.setRenderTarget(i,3,r),t.render(e,c),t.setRenderTarget(i,4,r),t.render(e,l),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,r),t.render(e,h),t.setRenderTarget(f,d,u),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},xa=class extends xn{constructor(t=[],e=rs,i,r,s,o,a,c,l,h){super(t,e,i,r,s,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Sc=class extends Xn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},r=[i,i,i,i,i,i];this.texture=new xa(r),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Ge(5,5,5),s=new Ve({name:"CubemapFromEquirect",uniforms:os(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:yn,blending:Ki});s.uniforms.tEquirect.value=e;let o=new vt(r,s),a=e.minFilter;return e.minFilter===Cr&&(e.minFilter=nn),new bc(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,r=!0){let s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,r);t.setRenderTarget(s)}},Mt=class extends he{constructor(){super(),this.isGroup=!0,this.type="Group"}},Jv={type:"move"},co=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Mt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Mt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Mt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let r=null,s=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,i),m=this._getHandJoint(l,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],d=h.position.distanceTo(f.position),u=.02,p=.005;l.inputState.pinching&&d>u+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=u-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(r=e.getPose(t.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Jv)))}return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Mt;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}};var ya=class extends he{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new qn,this.environmentIntensity=1,this.environmentRotation=new qn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},va=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=vc,this.updateRanges=[],this.version=0,this.uuid=wr()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let r=0,s=this.stride;r<s;r++)this.array[t+r]=e.array[i+r];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=wr()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=wr()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},mn=new F,ho=class n{constructor(t,e,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)mn.fromBufferAttribute(this,e),mn.applyMatrix4(t),this.setXYZ(e,mn.x,mn.y,mn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)mn.fromBufferAttribute(this,e),mn.applyNormalMatrix(t),this.setXYZ(e,mn.x,mn.y,mn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)mn.fromBufferAttribute(this,e),mn.transformDirection(t),this.setXYZ(e,mn.x,mn.y,mn.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=Ei(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=_e(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=_e(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=_e(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=_e(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=_e(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Ei(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Ei(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Ei(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Ei(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=_e(e,this.array),i=_e(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=_e(e,this.array),i=_e(i,this.array),r=_e(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=r,this}setXYZW(t,e,i,r,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=_e(e,this.array),i=_e(i,this.array),r=_e(r,this.array),s=_e(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=r,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[r+s])}return new xe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Ri=class extends li{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new wt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Qs,ta=new F,to=new F,eo=new F,no=new Ot,ea=new Ot,Nm=new we,oc=new F,na=new F,ac=new F,N0=new Ot,pf=new Ot,F0=new Ot,bn=class extends he{constructor(t=new Ri){if(super(),this.isSprite=!0,this.type="Sprite",Qs===void 0){Qs=new ue;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new va(e,5);Qs.setIndex([0,1,2,0,2,3]),Qs.setAttribute("position",new ho(i,3,0,!1)),Qs.setAttribute("uv",new ho(i,2,3,!1))}this.geometry=Qs,this.material=t,this.center=new Ot(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),to.setFromMatrixScale(this.matrixWorld),Nm.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),eo.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&to.multiplyScalar(-eo.z);let i=this.material.rotation,r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));let o=this.center;lc(oc.set(-.5,-.5,0),eo,o,to,r,s),lc(na.set(.5,-.5,0),eo,o,to,r,s),lc(ac.set(.5,.5,0),eo,o,to,r,s),N0.set(0,0),pf.set(1,0),F0.set(1,1);let a=t.ray.intersectTriangle(oc,na,ac,!1,ta);if(a===null&&(lc(na.set(-.5,.5,0),eo,o,to,r,s),pf.set(0,1),a=t.ray.intersectTriangle(oc,ac,na,!1,ta),a===null))return;let c=t.ray.origin.distanceTo(ta);c<t.near||c>t.far||e.push({distance:c,point:ta.clone(),uv:Xi.getInterpolation(ta,oc,na,ac,N0,pf,F0,new Ot),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function lc(n,t,e,i,r,s){no.subVectors(n,e).addScalar(.5).multiply(i),r!==void 0?(ea.x=s*no.x-r*no.y,ea.y=r*no.x+s*no.y):ea.copy(no),n.copy(t),n.x+=ea.x,n.y+=ea.y,n.applyMatrix4(Nm)}var Ii=class extends xn{constructor(t=null,e=1,i=1,r,s,o,a,c,l=wn,h=wn,f,d){super(null,o,a,c,l,h,r,s,f,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Sr=class extends xe{constructor(t,e,i,r=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},io=new we,O0=new we,cc=[],B0=new Ci,Kv=new we,ia=new vt,ra=new $i,Yn=class extends vt{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Sr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,Kv)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ci),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,io),B0.copy(t.boundingBox).applyMatrix4(io),this.boundingBox.union(B0)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new $i),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,io),ra.copy(t.boundingSphere).applyMatrix4(io),this.boundingSphere.union(ra)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=t*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(t,e){let i=this.matrixWorld,r=this.count;if(ia.geometry=this.geometry,ia.material=this.material,ia.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ra.copy(this.boundingSphere),ra.applyMatrix4(i),t.ray.intersectsSphere(ra)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,io),O0.multiplyMatrices(i,io),ia.matrixWorld=O0,ia.raycast(t,cc);for(let o=0,a=cc.length;o<a;o++){let c=cc[o];c.instanceId=s,c.object=this,e.push(c)}cc.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Sr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Ii(new Float32Array(r*this.count),r,this.count,jc,ui));let s=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=r*t;s[c]=a,s.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},mf=new F,jv=new F,Qv=new Zt,Ai=class{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,r){return this.normal.set(t,e,i),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let r=mf.subVectors(i,e).cross(jv.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(mf),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let s=-(t.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:e.copy(t.start).addScaledVector(i,s)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Qv.getNormalMatrix(t),r=this.coplanarPoint(mf).applyMatrix4(t),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Jr=new $i,t_=new Ot(.5,.5),hc=new F,uo=class{constructor(t=new Ai,e=new Ai,i=new Ai,r=new Ai,s=new Ai,o=new Ai){this.planes=[t,e,i,r,s,o]}set(t,e,i,r,s,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=ai,i=!1){let r=this.planes,s=t.elements,o=s[0],a=s[1],c=s[2],l=s[3],h=s[4],f=s[5],d=s[6],u=s[7],p=s[8],x=s[9],g=s[10],m=s[11],y=s[12],v=s[13],_=s[14],S=s[15];if(r[0].setComponents(l-o,u-h,m-p,S-y).normalize(),r[1].setComponents(l+o,u+h,m+p,S+y).normalize(),r[2].setComponents(l+a,u+f,m+x,S+v).normalize(),r[3].setComponents(l-a,u-f,m-x,S-v).normalize(),i)r[4].setComponents(c,d,g,_).normalize(),r[5].setComponents(l-c,u-d,m-g,S-_).normalize();else if(r[4].setComponents(l-c,u-d,m-g,S-_).normalize(),e===ai)r[5].setComponents(l+c,u+d,m+g,S+_).normalize();else if(e===la)r[5].setComponents(c,d,g,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Jr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Jr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Jr)}intersectsSprite(t){Jr.center.set(0,0,0);let e=t_.distanceTo(t.center);return Jr.radius=.7071067811865476+e,Jr.applyMatrix4(t.matrixWorld),this.intersectsSphere(Jr)}intersectsSphere(t){let e=this.planes,i=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let r=e[i];if(hc.x=r.normal.x>0?t.max.x:t.min.x,hc.y=r.normal.y>0?t.max.y:t.min.y,hc.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(hc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Tc=class extends li{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new wt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},V0=new we,wf=new fa,uc=new $i,fc=new F,_a=class extends he{constructor(t=new ue,e=new Tc){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let i=this.geometry,r=this.matrixWorld,s=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),uc.copy(i.boundingSphere),uc.applyMatrix4(r),uc.radius+=s,t.ray.intersectsSphere(uc)===!1)return;V0.copy(r).invert(),wf.copy(t.ray).applyMatrix4(V0);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=i.index,f=i.attributes.position;if(l!==null){let d=Math.max(0,o.start),u=Math.min(l.count,o.start+o.count);for(let p=d,x=u;p<x;p++){let g=l.getX(p);fc.fromBufferAttribute(f,g),G0(fc,g,c,r,t,e,this)}}else{let d=Math.max(0,o.start),u=Math.min(f.count,o.start+o.count);for(let p=d,x=u;p<x;p++)fc.fromBufferAttribute(f,p),G0(fc,p,c,r,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let r=e[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function G0(n,t,e,i,r,s,o){let a=wf.distanceSqToPoint(n);if(a<e){let c=new F;wf.closestPointToPoint(n,c),c.applyMatrix4(i);let l=r.ray.origin.distanceTo(c);if(l<r.near||l>r.far)return;s.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var ci=class extends xn{constructor(t,e,i,r,s,o,a,c,l){super(t,e,i,r,s,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ma=class extends xn{constructor(t,e,i=Rr,r,s,o,a=wn,c=wn,l,h=oo,f=1){if(h!==oo&&h!==yo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:f};super(d,r,s,o,a,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new lo(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},wa=class extends xn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var Ji=class n extends ue{constructor(t=1,e=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:r},e=Math.max(3,e);let s=[],o=[],a=[],c=[],l=new F,h=new Ot;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let f=0,d=3;f<=e;f++,d+=3){let u=i+f/e*r;l.x=t*Math.cos(u),l.y=t*Math.sin(u),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,c.push(h.x,h.y)}for(let f=1;f<=e;f++)s.push(f,f+1,0);this.setIndex(s),this.setAttribute("position",new Xt(o,3)),this.setAttribute("normal",new Xt(a,3)),this.setAttribute("uv",new Xt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},re=class n extends ue{constructor(t=1,e=1,i=1,r=32,s=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:c};let l=this;r=Math.floor(r),s=Math.floor(s);let h=[],f=[],d=[],u=[],p=0,x=[],g=i/2,m=0;y(),o===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new Xt(f,3)),this.setAttribute("normal",new Xt(d,3)),this.setAttribute("uv",new Xt(u,2));function y(){let _=new F,S=new F,M=0,T=(e-t)/i;for(let E=0;E<=s;E++){let b=[],w=E/s,I=w*(e-t)+t;for(let C=0;C<=r;C++){let z=C/r,U=z*c+a,P=Math.sin(U),O=Math.cos(U);S.x=I*P,S.y=-w*i+g,S.z=I*O,f.push(S.x,S.y,S.z),_.set(P,T,O).normalize(),d.push(_.x,_.y,_.z),u.push(z,1-w),b.push(p++)}x.push(b)}for(let E=0;E<r;E++)for(let b=0;b<s;b++){let w=x[b][E],I=x[b+1][E],C=x[b+1][E+1],z=x[b][E+1];(t>0||b!==0)&&(h.push(w,I,z),M+=3),(e>0||b!==s-1)&&(h.push(I,C,z),M+=3)}l.addGroup(m,M,0),m+=M}function v(_){let S=p,M=new Ot,T=new F,E=0,b=_===!0?t:e,w=_===!0?1:-1;for(let C=1;C<=r;C++)f.push(0,g*w,0),d.push(0,w,0),u.push(.5,.5),p++;let I=p;for(let C=0;C<=r;C++){let U=C/r*c+a,P=Math.cos(U),O=Math.sin(U);T.x=b*O,T.y=g*w,T.z=b*P,f.push(T.x,T.y,T.z),d.push(0,w,0),M.x=P*.5+.5,M.y=O*.5*w+.5,u.push(M.x,M.y),p++}for(let C=0;C<r;C++){let z=S+C,U=I+C;_===!0?h.push(U,U+1,z):h.push(U+1,U,z),E+=3}l.addGroup(m,E,_===!0?1:2),m+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},fo=class n extends re{constructor(t=1,e=1,i=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,t,e,i,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ba=class n extends ue{constructor(t=[],e=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:r};let s=[],o=[];a(r),l(i),h(),this.setAttribute("position",new Xt(s,3)),this.setAttribute("normal",new Xt(s.slice(),3)),this.setAttribute("uv",new Xt(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let v=new F,_=new F,S=new F;for(let M=0;M<e.length;M+=3)u(e[M+0],v),u(e[M+1],_),u(e[M+2],S),c(v,_,S,y)}function c(y,v,_,S){let M=S+1,T=[];for(let E=0;E<=M;E++){T[E]=[];let b=y.clone().lerp(_,E/M),w=v.clone().lerp(_,E/M),I=M-E;for(let C=0;C<=I;C++)C===0&&E===M?T[E][C]=b:T[E][C]=b.clone().lerp(w,C/I)}for(let E=0;E<M;E++)for(let b=0;b<2*(M-E)-1;b++){let w=Math.floor(b/2);b%2===0?(d(T[E][w+1]),d(T[E+1][w]),d(T[E][w])):(d(T[E][w+1]),d(T[E+1][w+1]),d(T[E+1][w]))}}function l(y){let v=new F;for(let _=0;_<s.length;_+=3)v.x=s[_+0],v.y=s[_+1],v.z=s[_+2],v.normalize().multiplyScalar(y),s[_+0]=v.x,s[_+1]=v.y,s[_+2]=v.z}function h(){let y=new F;for(let v=0;v<s.length;v+=3){y.x=s[v+0],y.y=s[v+1],y.z=s[v+2];let _=g(y)/2/Math.PI+.5,S=m(y)/Math.PI+.5;o.push(_,1-S)}p(),f()}function f(){for(let y=0;y<o.length;y+=6){let v=o[y+0],_=o[y+2],S=o[y+4],M=Math.max(v,_,S),T=Math.min(v,_,S);M>.9&&T<.1&&(v<.2&&(o[y+0]+=1),_<.2&&(o[y+2]+=1),S<.2&&(o[y+4]+=1))}}function d(y){s.push(y.x,y.y,y.z)}function u(y,v){let _=y*3;v.x=t[_+0],v.y=t[_+1],v.z=t[_+2]}function p(){let y=new F,v=new F,_=new F,S=new F,M=new Ot,T=new Ot,E=new Ot;for(let b=0,w=0;b<s.length;b+=9,w+=6){y.set(s[b+0],s[b+1],s[b+2]),v.set(s[b+3],s[b+4],s[b+5]),_.set(s[b+6],s[b+7],s[b+8]),M.set(o[w+0],o[w+1]),T.set(o[w+2],o[w+3]),E.set(o[w+4],o[w+5]),S.copy(y).add(v).add(_).divideScalar(3);let I=g(S);x(M,w+0,y,I),x(T,w+2,v,I),x(E,w+4,_,I)}}function x(y,v,_,S){S<0&&y.x===1&&(o[v]=y.x-1),_.x===0&&_.z===0&&(o[v]=S/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function m(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.details)}},Sa=class n extends ba{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,r=1/i,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-i,0,-r,i,0,r,-i,0,r,i,-r,-i,0,-r,i,0,r,-i,0,r,i,0,-i,0,-r,i,0,-r,-i,0,r,i,0,r],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var Ta=class n extends ba{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var Sn=class n extends ue{constructor(t=1,e=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:r};let s=t/2,o=e/2,a=Math.floor(i),c=Math.floor(r),l=a+1,h=c+1,f=t/a,d=e/c,u=[],p=[],x=[],g=[];for(let m=0;m<h;m++){let y=m*d-o;for(let v=0;v<l;v++){let _=v*f-s;p.push(_,-y,0),x.push(0,0,1),g.push(v/a),g.push(1-m/c)}}for(let m=0;m<c;m++)for(let y=0;y<a;y++){let v=y+l*m,_=y+l*(m+1),S=y+1+l*(m+1),M=y+1+l*m;u.push(v,_,M),u.push(_,S,M)}this.setIndex(u),this.setAttribute("position",new Xt(p,3)),this.setAttribute("normal",new Xt(x,3)),this.setAttribute("uv",new Xt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Aa=class n extends ue{constructor(t=.5,e=1,i=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:o},i=Math.max(3,i),r=Math.max(1,r);let a=[],c=[],l=[],h=[],f=t,d=(e-t)/r,u=new F,p=new Ot;for(let x=0;x<=r;x++){for(let g=0;g<=i;g++){let m=s+g/i*o;u.x=f*Math.cos(m),u.y=f*Math.sin(m),c.push(u.x,u.y,u.z),l.push(0,0,1),p.x=(u.x/e+1)/2,p.y=(u.y/e+1)/2,h.push(p.x,p.y)}f+=d}for(let x=0;x<r;x++){let g=x*(i+1);for(let m=0;m<i;m++){let y=m+g,v=y,_=y+i+1,S=y+i+2,M=y+1;a.push(v,_,M),a.push(_,S,M)}}this.setIndex(a),this.setAttribute("position",new Xt(c,3)),this.setAttribute("normal",new Xt(l,3)),this.setAttribute("uv",new Xt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var He=class n extends ue{constructor(t=1,e=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,h=[],f=new F,d=new F,u=[],p=[],x=[],g=[];for(let m=0;m<=i;m++){let y=[],v=m/i,_=0;m===0&&o===0?_=.5/e:m===i&&c===Math.PI&&(_=-.5/e);for(let S=0;S<=e;S++){let M=S/e;f.x=-t*Math.cos(r+M*s)*Math.sin(o+v*a),f.y=t*Math.cos(o+v*a),f.z=t*Math.sin(r+M*s)*Math.sin(o+v*a),p.push(f.x,f.y,f.z),d.copy(f).normalize(),x.push(d.x,d.y,d.z),g.push(M+_,1-v),y.push(l++)}h.push(y)}for(let m=0;m<i;m++)for(let y=0;y<e;y++){let v=h[m][y+1],_=h[m][y],S=h[m+1][y],M=h[m+1][y+1];(m!==0||o>0)&&u.push(v,_,M),(m!==i-1||c<Math.PI)&&u.push(_,S,M)}this.setIndex(u),this.setAttribute("position",new Xt(p,3)),this.setAttribute("normal",new Xt(x,3)),this.setAttribute("uv",new Xt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var te=class extends li{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new wt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new wt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ih,this.normalScale=new Ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Ea=class extends li{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new wt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ih,this.normalScale=new Ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qn,this.combine=Xc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ac=class extends li{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=bm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ec=class extends li{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function dc(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function e_(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var es=class{constructor(t,e,i,r){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,r=e[i],s=e[i-1];n:{t:{let o;e:{i:if(!(t<r)){for(let a=i+2;;){if(r===void 0){if(t<s)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=r,r=e[++i],t<r)break t}o=e.length;break e}if(!(t>=s)){let a=e[1];t<a&&(i=2,s=a);for(let c=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(r=s,s=e[--i-1],t>=s)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(r=e[i],s=e[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,t,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=t*r;for(let o=0;o!==r;++o)e[o]=i[s+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Cc=class extends es{constructor(t,e,i,r){super(t,e,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:yf,endingEnd:yf}}intervalChanged_(t,e,i){let r=this.parameterPositions,s=t-2,o=t+1,a=r[s],c=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case vf:s=t,a=2*e-i;break;case _f:s=r.length-2,a=e+r[s]-r[s+1];break;default:s=t,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case vf:o=t,c=2*i-e;break;case _f:o=1,c=i+r[1]-r[0];break;default:o=t-1,c=e}let l=(i-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-i),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(t,e,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,u=this._weightNext,p=(i-e)/(r-e),x=p*p,g=x*p,m=-d*g+2*d*x-d*p,y=(1+d)*g+(-1.5-2*d)*x+(-.5+d)*p+1,v=(-1-u)*g+(1.5+u)*x+.5*p,_=u*g-u*x;for(let S=0;S!==a;++S)s[S]=m*o[h+S]+y*o[l+S]+v*o[c+S]+_*o[f+S];return s}},Rc=class extends es{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t,e,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(i-e)/(r-e),f=1-h;for(let d=0;d!==a;++d)s[d]=o[l+d]*f+o[c+d]*h;return s}},Ic=class extends es{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t){return this.copySampleValue_(t-1)}},kn=class{constructor(t,e,i,r){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=dc(e,this.TimeBufferType),this.values=dc(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:dc(t.times,Array),values:dc(t.values,Array)};let r=t.getInterpolation();r!==t.DefaultInterpolation&&(i.interpolation=r)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Ic(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Rc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Cc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case oa:e=this.InterpolantFactoryMethodDiscrete;break;case yc:e=this.InterpolantFactoryMethodLinear;break;case pc:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return oa;case this.InterpolantFactoryMethodLinear:return yc;case this.InterpolantFactoryMethodSmooth:return pc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,r=e.length;i!==r;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,r=e.length;i!==r;++i)e[i]*=t}return this}trim(t,e){let i=this.times,r=i.length,s=0,o=r-1;for(;s!==r&&i[s]<t;)++s;for(;o!==-1&&i[o]>e;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,r=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==s;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(r!==void 0&&e_(r))for(let a=0,c=r.length;a!==c;++a){let l=r[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===pc,s=t.length-1,o=1;for(let a=1;a<s;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(r)c=!0;else{let f=a*i,d=f-i,u=f+i;for(let p=0;p!==i;++p){let x=e[f+p];if(x!==e[d+p]||x!==e[u+p]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let f=a*i,d=o*i;for(let u=0;u!==i;++u)e[d+u]=e[f+u]}++o}}if(s>0){t[o]=t[s];for(let a=s*i,c=o*i,l=0;l!==i;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,r=new i(this.name,t,e);return r.createInterpolant=this.createInterpolant,r}};kn.prototype.ValueTypeName="";kn.prototype.TimeBufferType=Float32Array;kn.prototype.ValueBufferType=Float32Array;kn.prototype.DefaultInterpolation=yc;var Tr=class extends kn{constructor(t,e,i){super(t,e,i)}};Tr.prototype.ValueTypeName="bool";Tr.prototype.ValueBufferType=Array;Tr.prototype.DefaultInterpolation=oa;Tr.prototype.InterpolantFactoryMethodLinear=void 0;Tr.prototype.InterpolantFactoryMethodSmooth=void 0;var Pc=class extends kn{constructor(t,e,i,r){super(t,e,i,r)}};Pc.prototype.ValueTypeName="color";var zc=class extends kn{constructor(t,e,i,r){super(t,e,i,r)}};zc.prototype.ValueTypeName="number";var Dc=class extends es{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t,e,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-e)/(r-e),l=t*a;for(let h=l+a;l!==h;l+=4)Ln.slerpFlat(s,0,o,l-a,o,l,c);return s}},Ca=class extends kn{constructor(t,e,i,r){super(t,e,i,r)}InterpolantFactoryMethodLinear(t){return new Dc(this.times,this.values,this.getValueSize(),t)}};Ca.prototype.ValueTypeName="quaternion";Ca.prototype.InterpolantFactoryMethodSmooth=void 0;var Ar=class extends kn{constructor(t,e,i){super(t,e,i)}};Ar.prototype.ValueTypeName="string";Ar.prototype.ValueBufferType=Array;Ar.prototype.DefaultInterpolation=oa;Ar.prototype.InterpolantFactoryMethodLinear=void 0;Ar.prototype.InterpolantFactoryMethodSmooth=void 0;var Lc=class extends kn{constructor(t,e,i,r){super(t,e,i,r)}};Lc.prototype.ValueTypeName="vector";var kc=class{constructor(t,e,i){let r=this,s=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){a++,s===!1&&r.onStart!==void 0&&r.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){let f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,d=l.length;f<d;f+=2){let u=l[f],p=l[f+1];if(u.global&&(u.lastIndex=0),u.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Fm=new kc,Uc=class{constructor(t){this.manager=t!==void 0?t:Fm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(r,s){i.load(t,r,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Uc.DEFAULT_MATERIAL_NAME="__DEFAULT";var ns=class extends he{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new wt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Ra=class extends ns{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(he.DEFAULT_UP),this.updateMatrix(),this.groundColor=new wt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},gf=new we,H0=new F,W0=new F,Ia=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ot(512,512),this.mapType=hi,this.map=null,this.mapPass=null,this.matrix=new we,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new uo,this._frameExtents=new Ot(1,1),this._viewportCount=1,this._viewports=[new ce(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;H0.setFromMatrixPosition(t.matrixWorld),e.position.copy(H0),W0.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(W0),e.updateMatrixWorld(),gf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(gf,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(gf)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},bf=class extends Ia{constructor(){super(new $e(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,i=ca*2*t.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,s=t.distance||e.far;(i!==e.fov||r!==e.aspect||s!==e.far)&&(e.fov=i,e.aspect=r,e.far=s,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}},Pa=class extends ns{constructor(t,e,i=0,r=Math.PI/3,s=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(he.DEFAULT_UP),this.updateMatrix(),this.target=new he,this.distance=i,this.angle=r,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new bf}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},X0=new we,sa=new F,xf=new F,Sf=class extends Ia{constructor(){super(new $e(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ot(4,2),this._viewportCount=6,this._viewports=[new ce(2,1,1,1),new ce(0,1,1,1),new ce(3,1,1,1),new ce(1,1,1,1),new ce(3,0,1,1),new ce(1,0,1,1)],this._cubeDirections=[new F(1,0,0),new F(-1,0,0),new F(0,0,1),new F(0,0,-1),new F(0,1,0),new F(0,-1,0)],this._cubeUps=[new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,0,1),new F(0,0,-1)]}updateMatrices(t,e=0){let i=this.camera,r=this.matrix,s=t.distance||i.far;s!==i.far&&(i.far=s,i.updateProjectionMatrix()),sa.setFromMatrixPosition(t.matrixWorld),i.position.copy(sa),xf.copy(i.position),xf.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(xf),i.updateMatrixWorld(),r.makeTranslation(-sa.x,-sa.y,-sa.z),X0.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(X0,i.coordinateSystem,i.reversedDepth)}},is=class extends ns{constructor(t,e,i=0,r=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new Sf}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},za=class extends ga{constructor(t=-1,e=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-t,o=i+t,a=r+e,c=r-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Tf=class extends Ia{constructor(){super(new za(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},po=class extends ns{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(he.DEFAULT_UP),this.updateMatrix(),this.target=new he,this.shadow=new Tf}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Nc=class extends $e{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Hf="\\[\\]\\.:\\/",n_=new RegExp("["+Hf+"]","g"),Wf="[^"+Hf+"]",i_="[^"+Hf.replace("\\.","")+"]",r_=/((?:WC+[\/:])*)/.source.replace("WC",Wf),s_=/(WCOD+)?/.source.replace("WCOD",i_),o_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Wf),a_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Wf),l_=new RegExp("^"+r_+s_+o_+a_+"$"),c_=["material","materials","bones","map"],Af=class{constructor(t,e,i){let r=i||Ee.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,r)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ee=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(n_,"")}static parseTrackName(t){let e=l_.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);c_.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===e||a.uuid===e)return a;let c=i(a.children);if(c)return c}return null},r=i(t.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)t[e++]=i[r]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,r=e.propertyName,s=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[r];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ee.Composite=Af;Ee.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ee.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ee.prototype.GetterByBindingType=[Ee.prototype._getValue_direct,Ee.prototype._getValue_array,Ee.prototype._getValue_arrayElement,Ee.prototype._getValue_toArray];Ee.prototype.SetterByBindingTypeAndVersioning=[[Ee.prototype._setValue_direct,Ee.prototype._setValue_direct_setNeedsUpdate,Ee.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_array,Ee.prototype._setValue_array_setNeedsUpdate,Ee.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_arrayElement,Ee.prototype._setValue_arrayElement_setNeedsUpdate,Ee.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_fromArray,Ee.prototype._setValue_fromArray_setNeedsUpdate,Ee.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var WE=new Float32Array(1);function Xf(n,t,e,i){let r=h_(i);switch(e){case Uf:return n*t;case jc:return n*t/r.components*r.byteLength;case Qc:return n*t/r.components*r.byteLength;case Ff:return n*t*2/r.components*r.byteLength;case th:return n*t*2/r.components*r.byteLength;case Nf:return n*t*3/r.components*r.byteLength;case Zn:return n*t*4/r.components*r.byteLength;case eh:return n*t*4/r.components*r.byteLength;case Ua:case Na:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Fa:case Oa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ih:case sh:return Math.max(n,16)*Math.max(t,8)/4;case nh:case rh:return Math.max(n,8)*Math.max(t,8)/2;case oh:case ah:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case lh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ch:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case hh:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case uh:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case fh:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case dh:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case ph:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case mh:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case gh:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case xh:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case yh:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case vh:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case _h:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Mh:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case wh:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case bh:case Sh:case Th:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Ah:case Eh:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Ch:case Rh:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function h_(n){switch(n){case hi:case zf:return{byteLength:1,components:1};case mo:case Df:case go:return{byteLength:2,components:1};case Jc:case Kc:return{byteLength:2,components:4};case Rr:case $c:case ui:return{byteLength:4,components:1};case Lf:case kf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function lg(){let n=null,t=!1,e=null,i=null;function r(s,o){e(s,o),i=n.requestAnimationFrame(r)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(r),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){n=s}}}function m_(n){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,f=l.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,l,h),a.onUploadCallback();let u;if(l instanceof Float32Array)u=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)u=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?u=n.HALF_FLOAT:u=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)u=n.SHORT;else if(l instanceof Uint32Array)u=n.UNSIGNED_INT;else if(l instanceof Int32Array)u=n.INT;else if(l instanceof Int8Array)u=n.BYTE;else if(l instanceof Uint8Array)u=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)u=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:u,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,c,l){let h=c.array,f=c.updateRanges;if(n.bindBuffer(l,a),f.length===0)n.bufferSubData(l,0,h);else{f.sort((u,p)=>u.start-p.start);let d=0;for(let u=1;u<f.length;u++){let p=f[d],x=f[u];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++d,f[d]=x)}f.length=d+1;for(let u=0,p=f.length;u<p;u++){let x=f[u];n.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(n.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:r,remove:s,update:o}}var g_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,x_=`#ifdef USE_ALPHAHASH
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
#endif`,y_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,v_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,__=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,M_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,w_=`#ifdef USE_AOMAP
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
#endif`,b_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,S_=`#ifdef USE_BATCHING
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
#endif`,T_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,A_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,E_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,C_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,R_=`#ifdef USE_IRIDESCENCE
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
#endif`,I_=`#ifdef USE_BUMPMAP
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
#endif`,P_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,z_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,D_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,L_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,k_=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,U_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,N_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,F_=`#if defined( USE_COLOR_ALPHA )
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
#endif`,O_=`#define PI 3.141592653589793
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
} // validated`,B_=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,V_=`vec3 transformedNormal = objectNormal;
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
#endif`,G_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,H_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,W_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,X_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,q_="gl_FragColor = linearToOutputTexel( gl_FragColor );",Y_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Z_=`#ifdef USE_ENVMAP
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
#endif`,$_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,J_=`#ifdef USE_ENVMAP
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
#endif`,K_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,j_=`#ifdef USE_ENVMAP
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
#endif`,Q_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,tM=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,eM=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,nM=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,iM=`#ifdef USE_GRADIENTMAP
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
}`,rM=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,sM=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,oM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,aM=`uniform bool receiveShadow;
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
#endif`,lM=`#ifdef USE_ENVMAP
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
#endif`,cM=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,hM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,uM=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,fM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,dM=`PhysicalMaterial material;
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
#endif`,pM=`struct PhysicalMaterial {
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
}`,mM=`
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
#endif`,gM=`#if defined( RE_IndirectDiffuse )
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
#endif`,xM=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,yM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,vM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_M=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,MM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,wM=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,bM=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,SM=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,TM=`#if defined( USE_POINTS_UV )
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
#endif`,AM=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,EM=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,CM=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,RM=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,IM=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,PM=`#ifdef USE_MORPHTARGETS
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
#endif`,zM=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,DM=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,LM=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,kM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,UM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,NM=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,FM=`#ifdef USE_NORMALMAP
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
#endif`,OM=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,BM=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,VM=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,GM=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,HM=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,WM=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,XM=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,qM=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,YM=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ZM=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,$M=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,JM=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,KM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,jM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,QM=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,tw=`float getShadowMask() {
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
}`,ew=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,nw=`#ifdef USE_SKINNING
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
#endif`,iw=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,rw=`#ifdef USE_SKINNING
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
#endif`,sw=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ow=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,aw=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,lw=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,cw=`#ifdef USE_TRANSMISSION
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
#endif`,hw=`#ifdef USE_TRANSMISSION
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
#endif`,uw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pw=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,mw=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,gw=`uniform sampler2D t2D;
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
}`,xw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,yw=`#ifdef ENVMAP_TYPE_CUBE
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
}`,vw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_w=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mw=`#include <common>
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
}`,ww=`#if DEPTH_PACKING == 3200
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
}`,bw=`#define DISTANCE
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
}`,Sw=`#define DISTANCE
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
}`,Tw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Aw=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ew=`uniform float scale;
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
}`,Cw=`uniform vec3 diffuse;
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
}`,Rw=`#include <common>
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
}`,Iw=`uniform vec3 diffuse;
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
}`,Pw=`#define LAMBERT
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
}`,zw=`#define LAMBERT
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
}`,Dw=`#define MATCAP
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
}`,Lw=`#define MATCAP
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
}`,kw=`#define NORMAL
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
}`,Uw=`#define NORMAL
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
}`,Nw=`#define PHONG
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
}`,Fw=`#define PHONG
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
}`,Ow=`#define STANDARD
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
}`,Bw=`#define STANDARD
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
}`,Vw=`#define TOON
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
}`,Gw=`#define TOON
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
}`,Hw=`uniform float size;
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
}`,Ww=`uniform vec3 diffuse;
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
}`,Xw=`#include <common>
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
}`,qw=`uniform vec3 color;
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
}`,Yw=`uniform float rotation;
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
}`,Zw=`uniform vec3 diffuse;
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
}`,Qt={alphahash_fragment:g_,alphahash_pars_fragment:x_,alphamap_fragment:y_,alphamap_pars_fragment:v_,alphatest_fragment:__,alphatest_pars_fragment:M_,aomap_fragment:w_,aomap_pars_fragment:b_,batching_pars_vertex:S_,batching_vertex:T_,begin_vertex:A_,beginnormal_vertex:E_,bsdfs:C_,iridescence_fragment:R_,bumpmap_pars_fragment:I_,clipping_planes_fragment:P_,clipping_planes_pars_fragment:z_,clipping_planes_pars_vertex:D_,clipping_planes_vertex:L_,color_fragment:k_,color_pars_fragment:U_,color_pars_vertex:N_,color_vertex:F_,common:O_,cube_uv_reflection_fragment:B_,defaultnormal_vertex:V_,displacementmap_pars_vertex:G_,displacementmap_vertex:H_,emissivemap_fragment:W_,emissivemap_pars_fragment:X_,colorspace_fragment:q_,colorspace_pars_fragment:Y_,envmap_fragment:Z_,envmap_common_pars_fragment:$_,envmap_pars_fragment:J_,envmap_pars_vertex:K_,envmap_physical_pars_fragment:lM,envmap_vertex:j_,fog_vertex:Q_,fog_pars_vertex:tM,fog_fragment:eM,fog_pars_fragment:nM,gradientmap_pars_fragment:iM,lightmap_pars_fragment:rM,lights_lambert_fragment:sM,lights_lambert_pars_fragment:oM,lights_pars_begin:aM,lights_toon_fragment:cM,lights_toon_pars_fragment:hM,lights_phong_fragment:uM,lights_phong_pars_fragment:fM,lights_physical_fragment:dM,lights_physical_pars_fragment:pM,lights_fragment_begin:mM,lights_fragment_maps:gM,lights_fragment_end:xM,logdepthbuf_fragment:yM,logdepthbuf_pars_fragment:vM,logdepthbuf_pars_vertex:_M,logdepthbuf_vertex:MM,map_fragment:wM,map_pars_fragment:bM,map_particle_fragment:SM,map_particle_pars_fragment:TM,metalnessmap_fragment:AM,metalnessmap_pars_fragment:EM,morphinstance_vertex:CM,morphcolor_vertex:RM,morphnormal_vertex:IM,morphtarget_pars_vertex:PM,morphtarget_vertex:zM,normal_fragment_begin:DM,normal_fragment_maps:LM,normal_pars_fragment:kM,normal_pars_vertex:UM,normal_vertex:NM,normalmap_pars_fragment:FM,clearcoat_normal_fragment_begin:OM,clearcoat_normal_fragment_maps:BM,clearcoat_pars_fragment:VM,iridescence_pars_fragment:GM,opaque_fragment:HM,packing:WM,premultiplied_alpha_fragment:XM,project_vertex:qM,dithering_fragment:YM,dithering_pars_fragment:ZM,roughnessmap_fragment:$M,roughnessmap_pars_fragment:JM,shadowmap_pars_fragment:KM,shadowmap_pars_vertex:jM,shadowmap_vertex:QM,shadowmask_pars_fragment:tw,skinbase_vertex:ew,skinning_pars_vertex:nw,skinning_vertex:iw,skinnormal_vertex:rw,specularmap_fragment:sw,specularmap_pars_fragment:ow,tonemapping_fragment:aw,tonemapping_pars_fragment:lw,transmission_fragment:cw,transmission_pars_fragment:hw,uv_pars_fragment:uw,uv_pars_vertex:fw,uv_vertex:dw,worldpos_vertex:pw,background_vert:mw,background_frag:gw,backgroundCube_vert:xw,backgroundCube_frag:yw,cube_vert:vw,cube_frag:_w,depth_vert:Mw,depth_frag:ww,distanceRGBA_vert:bw,distanceRGBA_frag:Sw,equirect_vert:Tw,equirect_frag:Aw,linedashed_vert:Ew,linedashed_frag:Cw,meshbasic_vert:Rw,meshbasic_frag:Iw,meshlambert_vert:Pw,meshlambert_frag:zw,meshmatcap_vert:Dw,meshmatcap_frag:Lw,meshnormal_vert:kw,meshnormal_frag:Uw,meshphong_vert:Nw,meshphong_frag:Fw,meshphysical_vert:Ow,meshphysical_frag:Bw,meshtoon_vert:Vw,meshtoon_frag:Gw,points_vert:Hw,points_frag:Ww,shadow_vert:Xw,shadow_frag:qw,sprite_vert:Yw,sprite_frag:Zw},ht={common:{diffuse:{value:new wt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Zt}},envmap:{envMap:{value:null},envMapRotation:{value:new Zt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Zt},normalScale:{value:new Ot(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new wt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new wt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0},uvTransform:{value:new Zt}},sprite:{diffuse:{value:new wt(16777215)},opacity:{value:1},center:{value:new Ot(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}}},zi={basic:{uniforms:hn([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.fog]),vertexShader:Qt.meshbasic_vert,fragmentShader:Qt.meshbasic_frag},lambert:{uniforms:hn([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,ht.lights,{emissive:{value:new wt(0)}}]),vertexShader:Qt.meshlambert_vert,fragmentShader:Qt.meshlambert_frag},phong:{uniforms:hn([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,ht.lights,{emissive:{value:new wt(0)},specular:{value:new wt(1118481)},shininess:{value:30}}]),vertexShader:Qt.meshphong_vert,fragmentShader:Qt.meshphong_frag},standard:{uniforms:hn([ht.common,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.roughnessmap,ht.metalnessmap,ht.fog,ht.lights,{emissive:{value:new wt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag},toon:{uniforms:hn([ht.common,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.gradientmap,ht.fog,ht.lights,{emissive:{value:new wt(0)}}]),vertexShader:Qt.meshtoon_vert,fragmentShader:Qt.meshtoon_frag},matcap:{uniforms:hn([ht.common,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,{matcap:{value:null}}]),vertexShader:Qt.meshmatcap_vert,fragmentShader:Qt.meshmatcap_frag},points:{uniforms:hn([ht.points,ht.fog]),vertexShader:Qt.points_vert,fragmentShader:Qt.points_frag},dashed:{uniforms:hn([ht.common,ht.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qt.linedashed_vert,fragmentShader:Qt.linedashed_frag},depth:{uniforms:hn([ht.common,ht.displacementmap]),vertexShader:Qt.depth_vert,fragmentShader:Qt.depth_frag},normal:{uniforms:hn([ht.common,ht.bumpmap,ht.normalmap,ht.displacementmap,{opacity:{value:1}}]),vertexShader:Qt.meshnormal_vert,fragmentShader:Qt.meshnormal_frag},sprite:{uniforms:hn([ht.sprite,ht.fog]),vertexShader:Qt.sprite_vert,fragmentShader:Qt.sprite_frag},background:{uniforms:{uvTransform:{value:new Zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qt.background_vert,fragmentShader:Qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Zt}},vertexShader:Qt.backgroundCube_vert,fragmentShader:Qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qt.cube_vert,fragmentShader:Qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qt.equirect_vert,fragmentShader:Qt.equirect_frag},distanceRGBA:{uniforms:hn([ht.common,ht.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qt.distanceRGBA_vert,fragmentShader:Qt.distanceRGBA_frag},shadow:{uniforms:hn([ht.lights,ht.fog,{color:{value:new wt(0)},opacity:{value:1}}]),vertexShader:Qt.shadow_vert,fragmentShader:Qt.shadow_frag}};zi.physical={uniforms:hn([zi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Zt},clearcoatNormalScale:{value:new Ot(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Zt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Zt},sheen:{value:0},sheenColor:{value:new wt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Zt},transmissionSamplerSize:{value:new Ot},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Zt},attenuationDistance:{value:0},attenuationColor:{value:new wt(0)},specularColor:{value:new wt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Zt},anisotropyVector:{value:new Ot},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Zt}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag};var zh={r:0,b:0,g:0},as=new qn,$w=new we;function Jw(n,t,e,i,r,s,o){let a=new wt(0),c=s===!0?0:1,l,h,f=null,d=0,u=null;function p(v){let _=v.isScene===!0?v.background:null;return _&&_.isTexture&&(_=(v.backgroundBlurriness>0?e:t).get(_)),_}function x(v){let _=!1,S=p(v);S===null?m(a,c):S&&S.isColor&&(m(S,1),_=!0);let M=n.xr.getEnvironmentBlendMode();M==="additive"?i.buffers.color.setClear(0,0,0,1,o):M==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(v,_){let S=p(_);S&&(S.isCubeTexture||S.mapping===Da)?(h===void 0&&(h=new vt(new Ge(1,1,1),new Ve({name:"BackgroundCubeMaterial",uniforms:os(zi.backgroundCube.uniforms),vertexShader:zi.backgroundCube.vertexShader,fragmentShader:zi.backgroundCube.fragmentShader,side:yn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(M,T,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),as.copy(_.backgroundRotation),as.x*=-1,as.y*=-1,as.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(as.y*=-1,as.z*=-1),h.material.uniforms.envMap.value=S,h.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4($w.makeRotationFromEuler(as)),h.material.toneMapped=ae.getTransfer(S.colorSpace)!==ge,(f!==S||d!==S.version||u!==n.toneMapping)&&(h.material.needsUpdate=!0,f=S,d=S.version,u=n.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new vt(new Sn(2,2),new Ve({name:"BackgroundMaterial",uniforms:os(zi.background.uniforms),vertexShader:zi.background.vertexShader,fragmentShader:zi.background.fragmentShader,side:Yi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=ae.getTransfer(S.colorSpace)!==ge,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(f!==S||d!==S.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,f=S,d=S.version,u=n.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function m(v,_){v.getRGB(zh,Gf(n)),i.buffers.color.setClear(zh.r,zh.g,zh.b,_,o)}function y(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,_=1){a.set(v),c=_,m(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,m(a,c)},render:x,addToRenderList:g,dispose:y}}function Kw(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=d(null),s=r,o=!1;function a(w,I,C,z,U){let P=!1,O=f(z,C,I);s!==O&&(s=O,l(s.object)),P=u(w,z,C,U),P&&p(w,z,C,U),U!==null&&t.update(U,n.ELEMENT_ARRAY_BUFFER),(P||o)&&(o=!1,_(w,I,C,z),U!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function c(){return n.createVertexArray()}function l(w){return n.bindVertexArray(w)}function h(w){return n.deleteVertexArray(w)}function f(w,I,C){let z=C.wireframe===!0,U=i[w.id];U===void 0&&(U={},i[w.id]=U);let P=U[I.id];P===void 0&&(P={},U[I.id]=P);let O=P[z];return O===void 0&&(O=d(c()),P[z]=O),O}function d(w){let I=[],C=[],z=[];for(let U=0;U<e;U++)I[U]=0,C[U]=0,z[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:C,attributeDivisors:z,object:w,attributes:{},index:null}}function u(w,I,C,z){let U=s.attributes,P=I.attributes,O=0,G=C.getAttributes();for(let k in G)if(G[k].location>=0){let $=U[k],tt=P[k];if(tt===void 0&&(k==="instanceMatrix"&&w.instanceMatrix&&(tt=w.instanceMatrix),k==="instanceColor"&&w.instanceColor&&(tt=w.instanceColor)),$===void 0||$.attribute!==tt||tt&&$.data!==tt.data)return!0;O++}return s.attributesNum!==O||s.index!==z}function p(w,I,C,z){let U={},P=I.attributes,O=0,G=C.getAttributes();for(let k in G)if(G[k].location>=0){let $=P[k];$===void 0&&(k==="instanceMatrix"&&w.instanceMatrix&&($=w.instanceMatrix),k==="instanceColor"&&w.instanceColor&&($=w.instanceColor));let tt={};tt.attribute=$,$&&$.data&&(tt.data=$.data),U[k]=tt,O++}s.attributes=U,s.attributesNum=O,s.index=z}function x(){let w=s.newAttributes;for(let I=0,C=w.length;I<C;I++)w[I]=0}function g(w){m(w,0)}function m(w,I){let C=s.newAttributes,z=s.enabledAttributes,U=s.attributeDivisors;C[w]=1,z[w]===0&&(n.enableVertexAttribArray(w),z[w]=1),U[w]!==I&&(n.vertexAttribDivisor(w,I),U[w]=I)}function y(){let w=s.newAttributes,I=s.enabledAttributes;for(let C=0,z=I.length;C<z;C++)I[C]!==w[C]&&(n.disableVertexAttribArray(C),I[C]=0)}function v(w,I,C,z,U,P,O){O===!0?n.vertexAttribIPointer(w,I,C,U,P):n.vertexAttribPointer(w,I,C,z,U,P)}function _(w,I,C,z){x();let U=z.attributes,P=C.getAttributes(),O=I.defaultAttributeValues;for(let G in P){let k=P[G];if(k.location>=0){let W=U[G];if(W===void 0&&(G==="instanceMatrix"&&w.instanceMatrix&&(W=w.instanceMatrix),G==="instanceColor"&&w.instanceColor&&(W=w.instanceColor)),W!==void 0){let $=W.normalized,tt=W.itemSize,pt=t.get(W);if(pt===void 0)continue;let Dt=pt.buffer,Kt=pt.type,Lt=pt.bytesPerElement,J=Kt===n.INT||Kt===n.UNSIGNED_INT||W.gpuType===$c;if(W.isInterleavedBufferAttribute){let nt=W.data,gt=nt.stride,Bt=W.offset;if(nt.isInstancedInterleavedBuffer){for(let Pt=0;Pt<k.locationSize;Pt++)m(k.location+Pt,nt.meshPerAttribute);w.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let Pt=0;Pt<k.locationSize;Pt++)g(k.location+Pt);n.bindBuffer(n.ARRAY_BUFFER,Dt);for(let Pt=0;Pt<k.locationSize;Pt++)v(k.location+Pt,tt/k.locationSize,Kt,$,gt*Lt,(Bt+tt/k.locationSize*Pt)*Lt,J)}else{if(W.isInstancedBufferAttribute){for(let nt=0;nt<k.locationSize;nt++)m(k.location+nt,W.meshPerAttribute);w.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let nt=0;nt<k.locationSize;nt++)g(k.location+nt);n.bindBuffer(n.ARRAY_BUFFER,Dt);for(let nt=0;nt<k.locationSize;nt++)v(k.location+nt,tt/k.locationSize,Kt,$,tt*Lt,tt/k.locationSize*nt*Lt,J)}}else if(O!==void 0){let $=O[G];if($!==void 0)switch($.length){case 2:n.vertexAttrib2fv(k.location,$);break;case 3:n.vertexAttrib3fv(k.location,$);break;case 4:n.vertexAttrib4fv(k.location,$);break;default:n.vertexAttrib1fv(k.location,$)}}}}y()}function S(){E();for(let w in i){let I=i[w];for(let C in I){let z=I[C];for(let U in z)h(z[U].object),delete z[U];delete I[C]}delete i[w]}}function M(w){if(i[w.id]===void 0)return;let I=i[w.id];for(let C in I){let z=I[C];for(let U in z)h(z[U].object),delete z[U];delete I[C]}delete i[w.id]}function T(w){for(let I in i){let C=i[I];if(C[w.id]===void 0)continue;let z=C[w.id];for(let U in z)h(z[U].object),delete z[U];delete C[w.id]}}function E(){b(),o=!0,s!==r&&(s=r,l(s.object))}function b(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:E,resetDefaultState:b,dispose:S,releaseStatesOfGeometry:M,releaseStatesOfProgram:T,initAttributes:x,enableAttribute:g,disableUnusedAttributes:y}}function jw(n,t,e){let i;function r(l){i=l}function s(l,h){n.drawArrays(i,l,h),e.update(h,i,1)}function o(l,h,f){f!==0&&(n.drawArraysInstanced(i,l,h,f),e.update(h,i,f))}function a(l,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,f);let u=0;for(let p=0;p<f;p++)u+=h[p];e.update(u,i,1)}function c(l,h,f,d){if(f===0)return;let u=t.get("WEBGL_multi_draw");if(u===null)for(let p=0;p<l.length;p++)o(l[p],h[p],d[p]);else{u.multiDrawArraysInstancedWEBGL(i,l,0,h,0,d,0,f);let p=0;for(let x=0;x<f;x++)p+=h[x]*d[x];e.update(p,i,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Qw(n,t,e,i){let r;function s(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){let T=t.get("EXT_texture_filter_anisotropic");r=n.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(T){return!(T!==Zn&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){let E=T===go&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==hi&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==ui&&!E)}function c(T){if(T==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let f=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),v=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),S=p>0,M=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:u,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:y,maxVaryings:v,maxFragmentUniforms:_,vertexTextures:S,maxSamples:M}}function tb(n){let t=this,e=null,i=0,r=!1,s=!1,o=new Ai,a=new Zt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let u=f.length!==0||d||i!==0||r;return r=d,i=f.length,u},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,d){e=h(f,d,0)},this.setState=function(f,d,u){let p=f.clippingPlanes,x=f.clipIntersection,g=f.clipShadows,m=n.get(f);if(!r||p===null||p.length===0||s&&!g)s?h(null):l();else{let y=s?0:i,v=y*4,_=m.clippingState||null;c.value=_,_=h(p,d,v,u);for(let S=0;S!==v;++S)_[S]=e[S];m.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(f,d,u,p){let x=f!==null?f.length:0,g=null;if(x!==0){if(g=c.value,p!==!0||g===null){let m=u+x*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(g===null||g.length<m)&&(g=new Float32Array(m));for(let v=0,_=u;v!==x;++v,_+=4)o.copy(f[v]).applyMatrix4(y,a),o.normal.toArray(g,_),g[_+3]=o.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function eb(n){let t=new WeakMap;function e(o,a){return a===qc?o.mapping=rs:a===Yc&&(o.mapping=ss),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===qc||a===Yc)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Sc(c.height);return l.fromEquirectangularTexture(n,o),t.set(o,l),o.addEventListener("dispose",r),e(l.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function s(){t=new WeakMap}return{get:i,dispose:s}}var _o=4,Om=[.125,.215,.35,.446,.526,.582],hs=20,qf=new za,Bm=new wt,Yf=null,Zf=0,$f=0,Jf=!1,cs=(1+Math.sqrt(5))/2,vo=1/cs,Vm=[new F(-cs,vo,0),new F(cs,vo,0),new F(-vo,0,cs),new F(vo,0,cs),new F(0,cs,-vo),new F(0,cs,vo),new F(-1,1,-1),new F(1,1,-1),new F(-1,1,1),new F(1,1,1)],nb=new F,kh=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,r=100,s={}){let{size:o=256,position:a=nb}=s;Yf=this._renderer.getRenderTarget(),Zf=this._renderer.getActiveCubeFace(),$f=this._renderer.getActiveMipmapLevel(),Jf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,i,r,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Wm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Hm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Yf,Zf,$f),this._renderer.xr.enabled=Jf,t.scissorTest=!1,Dh(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===rs||t.mapping===ss?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Yf=this._renderer.getRenderTarget(),Zf=this._renderer.getActiveCubeFace(),$f=this._renderer.getActiveMipmapLevel(),Jf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:nn,minFilter:nn,generateMipmaps:!1,type:go,format:Zn,colorSpace:ts,depthBuffer:!1},r=Gm(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Gm(t,e,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ib(s)),this._blurMaterial=rb(s,t,e)}return r}_compileMaterial(t){let e=new vt(this._lodPlanes[0],t);this._renderer.compile(e,qf)}_sceneToCubeUV(t,e,i,r,s){let c=new $e(90,1,e,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,d=f.autoClear,u=f.toneMapping;f.getClearColor(Bm),f.toneMapping=ji,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(r),f.clearDepth(),f.setRenderTarget(null));let x=new Ue({name:"PMREM.Background",side:yn,depthWrite:!1,depthTest:!1}),g=new vt(new Ge,x),m=!1,y=t.background;y?y.isColor&&(x.color.copy(y),t.background=null,m=!0):(x.color.copy(Bm),m=!0);for(let v=0;v<6;v++){let _=v%3;_===0?(c.up.set(0,l[v],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+h[v],s.y,s.z)):_===1?(c.up.set(0,0,l[v]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+h[v],s.z)):(c.up.set(0,l[v],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+h[v]));let S=this._cubeSize;Dh(r,_*S,v>2?S:0,S,S),f.setRenderTarget(r),m&&f.render(g,c),f.render(t,c)}g.geometry.dispose(),g.material.dispose(),f.toneMapping=u,f.autoClear=d,t.background=y}_textureToCubeUV(t,e){let i=this._renderer,r=t.mapping===rs||t.mapping===ss;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Wm()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Hm());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new vt(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;let c=this._cubeSize;Dh(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(o,qf)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Vm[(r-s-1)%Vm.length];this._blur(t,s-1,s,o,a)}e.autoClear=i}_blur(t,e,i,r,s){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,r,"latitudinal",s),this._halfBlur(o,t,i,i,r,"longitudinal",s)}_halfBlur(t,e,i,r,s,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new vt(this._lodPlanes[r],l),d=l.uniforms,u=this._sizeLods[i]-1,p=isFinite(s)?Math.PI/(2*u):2*Math.PI/(2*hs-1),x=s/p,g=isFinite(s)?1+Math.floor(h*x):hs;g>hs&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${hs}`);let m=[],y=0;for(let T=0;T<hs;++T){let E=T/x,b=Math.exp(-E*E/2);m.push(b),T===0?y+=b:T<g&&(y+=2*b)}for(let T=0;T<m.length;T++)m[T]=m[T]/y;d.envMap.value=t.texture,d.samples.value=g,d.weights.value=m,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:v}=this;d.dTheta.value=p,d.mipInt.value=v-i;let _=this._sizeLods[r],S=3*_*(r>v-_o?r-v+_o:0),M=4*(this._cubeSize-_);Dh(e,S,M,3*_,2*_),c.setRenderTarget(e),c.render(f,qf)}};function ib(n){let t=[],e=[],i=[],r=n,s=n-_o+1+Om.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);e.push(a);let c=1/a;o>n-_o?c=Om[o-n+_o-1]:o===0&&(c=0),i.push(c);let l=1/(a-2),h=-l,f=1+l,d=[h,h,f,h,f,f,h,h,f,f,h,f],u=6,p=6,x=3,g=2,m=1,y=new Float32Array(x*p*u),v=new Float32Array(g*p*u),_=new Float32Array(m*p*u);for(let M=0;M<u;M++){let T=M%3*2/3-1,E=M>2?0:-1,b=[T,E,0,T+2/3,E,0,T+2/3,E+1,0,T,E,0,T+2/3,E+1,0,T,E+1,0];y.set(b,x*p*M),v.set(d,g*p*M);let w=[M,M,M,M,M,M];_.set(w,m*p*M)}let S=new ue;S.setAttribute("position",new xe(y,x)),S.setAttribute("uv",new xe(v,g)),S.setAttribute("faceIndex",new xe(_,m)),t.push(S),r>_o&&r--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Gm(n,t,e){let i=new Xn(n,t,e);return i.texture.mapping=Da,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Dh(n,t,e,i,r){n.viewport.set(t,e,i,r),n.scissor.set(t,e,i,r)}function rb(n,t,e){let i=new Float32Array(hs),r=new F(0,1,0);return new Ve({name:"SphericalGaussianBlur",defines:{n:hs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:od(),fragmentShader:`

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
		`,blending:Ki,depthTest:!1,depthWrite:!1})}function Hm(){return new Ve({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:od(),fragmentShader:`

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
		`,blending:Ki,depthTest:!1,depthWrite:!1})}function Wm(){return new Ve({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:od(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ki,depthTest:!1,depthWrite:!1})}function od(){return`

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
	`}function sb(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===qc||c===Yc,h=c===rs||c===ss;if(l||h){let f=t.get(a),d=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new kh(n)),f=l?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{let u=a.image;return l&&u&&u.height>0||h&&u&&r(u)?(e===null&&(e=new kh(n)),f=l?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",s),f.texture):null}}}return a}function r(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function s(a){let c=a.target;c.removeEventListener("dispose",s);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function ob(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return t[i]=r,r}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let r=e(i);return r===null&&ao("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function ab(n,t,e,i){let r={},s=new WeakMap;function o(f){let d=f.target;d.index!==null&&t.remove(d.index);for(let p in d.attributes)t.remove(d.attributes[p]);d.removeEventListener("dispose",o),delete r[d.id];let u=s.get(d);u&&(t.remove(u),s.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(f,d){return r[d.id]===!0||(d.addEventListener("dispose",o),r[d.id]=!0,e.memory.geometries++),d}function c(f){let d=f.attributes;for(let u in d)t.update(d[u],n.ARRAY_BUFFER)}function l(f){let d=[],u=f.index,p=f.attributes.position,x=0;if(u!==null){let y=u.array;x=u.version;for(let v=0,_=y.length;v<_;v+=3){let S=y[v+0],M=y[v+1],T=y[v+2];d.push(S,M,M,T,T,S)}}else if(p!==void 0){let y=p.array;x=p.version;for(let v=0,_=y.length/3-1;v<_;v+=3){let S=v+0,M=v+1,T=v+2;d.push(S,M,M,T,T,S)}}else return;let g=new(Vf(d)?ma:pa)(d,1);g.version=x;let m=s.get(f);m&&t.remove(m),s.set(f,g)}function h(f){let d=s.get(f);if(d){let u=f.index;u!==null&&d.version<u.version&&l(f)}else l(f);return s.get(f)}return{get:a,update:c,getWireframeAttribute:h}}function lb(n,t,e){let i;function r(d){i=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function c(d,u){n.drawElements(i,u,s,d*o),e.update(u,i,1)}function l(d,u,p){p!==0&&(n.drawElementsInstanced(i,u,s,d*o,p),e.update(u,i,p))}function h(d,u,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,s,d,0,p);let g=0;for(let m=0;m<p;m++)g+=u[m];e.update(g,i,1)}function f(d,u,p,x){if(p===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<d.length;m++)l(d[m]/o,u[m],x[m]);else{g.multiDrawElementsInstancedWEBGL(i,u,0,s,d,0,x,0,p);let m=0;for(let y=0;y<p;y++)m+=u[y]*x[y];e.update(m,i,1)}}this.setMode=r,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function cb(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(s/3);break;case n.LINES:e.lines+=a*(s/2);break;case n.LINE_STRIP:e.lines+=a*(s-1);break;case n.LINE_LOOP:e.lines+=a*s;break;case n.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:i}}function hb(n,t,e){let i=new WeakMap,r=new ce;function s(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,d=i.get(a);if(d===void 0||d.count!==f){let b=function(){T.dispose(),i.delete(a),a.removeEventListener("dispose",b)};d!==void 0&&d.texture.dispose();let u=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],v=0;u===!0&&(v=1),p===!0&&(v=2),x===!0&&(v=3);let _=a.attributes.position.count*v,S=1;_>t.maxTextureSize&&(S=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let M=new Float32Array(_*S*4*f),T=new ua(M,_,S,f);T.type=ui,T.needsUpdate=!0;let E=v*4;for(let w=0;w<f;w++){let I=g[w],C=m[w],z=y[w],U=_*S*4*w;for(let P=0;P<I.count;P++){let O=P*E;u===!0&&(r.fromBufferAttribute(I,P),M[U+O+0]=r.x,M[U+O+1]=r.y,M[U+O+2]=r.z,M[U+O+3]=0),p===!0&&(r.fromBufferAttribute(C,P),M[U+O+4]=r.x,M[U+O+5]=r.y,M[U+O+6]=r.z,M[U+O+7]=0),x===!0&&(r.fromBufferAttribute(z,P),M[U+O+8]=r.x,M[U+O+9]=r.y,M[U+O+10]=r.z,M[U+O+11]=z.itemSize===4?r.w:1)}}d={count:f,texture:T,size:new Ot(_,S)},i.set(a,d),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let u=0;for(let x=0;x<l.length;x++)u+=l[x];let p=a.morphTargetsRelative?1:1-u;c.getUniforms().setValue(n,"morphTargetBaseInfluence",p),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:s}}function ub(n,t,e,i){let r=new WeakMap;function s(c){let l=i.render.frame,h=c.geometry,f=t.get(c,h);if(r.get(f)!==l&&(t.update(f),r.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==l&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==l&&(d.update(),r.set(d,l))}return f}function o(){r=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:s,dispose:o}}var cg=new xn,Xm=new Ma(1,1),hg=new ua,ug=new wc,fg=new xa,qm=[],Ym=[],Zm=new Float32Array(16),$m=new Float32Array(9),Jm=new Float32Array(4);function wo(n,t,e){let i=n[0];if(i<=0||i>0)return n;let r=t*e,s=qm[r];if(s===void 0&&(s=new Float32Array(r),qm[r]=s),t!==0){i.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(s,a)}return s}function We(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Xe(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Nh(n,t){let e=Ym[t];e===void 0&&(e=new Int32Array(t),Ym[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function fb(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function db(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(We(e,t))return;n.uniform2fv(this.addr,t),Xe(e,t)}}function pb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(We(e,t))return;n.uniform3fv(this.addr,t),Xe(e,t)}}function mb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(We(e,t))return;n.uniform4fv(this.addr,t),Xe(e,t)}}function gb(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(We(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Xe(e,t)}else{if(We(e,i))return;Jm.set(i),n.uniformMatrix2fv(this.addr,!1,Jm),Xe(e,i)}}function xb(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(We(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Xe(e,t)}else{if(We(e,i))return;$m.set(i),n.uniformMatrix3fv(this.addr,!1,$m),Xe(e,i)}}function yb(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(We(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Xe(e,t)}else{if(We(e,i))return;Zm.set(i),n.uniformMatrix4fv(this.addr,!1,Zm),Xe(e,i)}}function vb(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function _b(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(We(e,t))return;n.uniform2iv(this.addr,t),Xe(e,t)}}function Mb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(We(e,t))return;n.uniform3iv(this.addr,t),Xe(e,t)}}function wb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(We(e,t))return;n.uniform4iv(this.addr,t),Xe(e,t)}}function bb(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Sb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(We(e,t))return;n.uniform2uiv(this.addr,t),Xe(e,t)}}function Tb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(We(e,t))return;n.uniform3uiv(this.addr,t),Xe(e,t)}}function Ab(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(We(e,t))return;n.uniform4uiv(this.addr,t),Xe(e,t)}}function Eb(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(Xm.compareFunction=Of,s=Xm):s=cg,e.setTexture2D(t||s,r)}function Cb(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTexture3D(t||ug,r)}function Rb(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTextureCube(t||fg,r)}function Ib(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTexture2DArray(t||hg,r)}function Pb(n){switch(n){case 5126:return fb;case 35664:return db;case 35665:return pb;case 35666:return mb;case 35674:return gb;case 35675:return xb;case 35676:return yb;case 5124:case 35670:return vb;case 35667:case 35671:return _b;case 35668:case 35672:return Mb;case 35669:case 35673:return wb;case 5125:return bb;case 36294:return Sb;case 36295:return Tb;case 36296:return Ab;case 35678:case 36198:case 36298:case 36306:case 35682:return Eb;case 35679:case 36299:case 36307:return Cb;case 35680:case 36300:case 36308:case 36293:return Rb;case 36289:case 36303:case 36311:case 36292:return Ib}}function zb(n,t){n.uniform1fv(this.addr,t)}function Db(n,t){let e=wo(t,this.size,2);n.uniform2fv(this.addr,e)}function Lb(n,t){let e=wo(t,this.size,3);n.uniform3fv(this.addr,e)}function kb(n,t){let e=wo(t,this.size,4);n.uniform4fv(this.addr,e)}function Ub(n,t){let e=wo(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Nb(n,t){let e=wo(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Fb(n,t){let e=wo(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Ob(n,t){n.uniform1iv(this.addr,t)}function Bb(n,t){n.uniform2iv(this.addr,t)}function Vb(n,t){n.uniform3iv(this.addr,t)}function Gb(n,t){n.uniform4iv(this.addr,t)}function Hb(n,t){n.uniform1uiv(this.addr,t)}function Wb(n,t){n.uniform2uiv(this.addr,t)}function Xb(n,t){n.uniform3uiv(this.addr,t)}function qb(n,t){n.uniform4uiv(this.addr,t)}function Yb(n,t,e){let i=this.cache,r=t.length,s=Nh(e,r);We(i,s)||(n.uniform1iv(this.addr,s),Xe(i,s));for(let o=0;o!==r;++o)e.setTexture2D(t[o]||cg,s[o])}function Zb(n,t,e){let i=this.cache,r=t.length,s=Nh(e,r);We(i,s)||(n.uniform1iv(this.addr,s),Xe(i,s));for(let o=0;o!==r;++o)e.setTexture3D(t[o]||ug,s[o])}function $b(n,t,e){let i=this.cache,r=t.length,s=Nh(e,r);We(i,s)||(n.uniform1iv(this.addr,s),Xe(i,s));for(let o=0;o!==r;++o)e.setTextureCube(t[o]||fg,s[o])}function Jb(n,t,e){let i=this.cache,r=t.length,s=Nh(e,r);We(i,s)||(n.uniform1iv(this.addr,s),Xe(i,s));for(let o=0;o!==r;++o)e.setTexture2DArray(t[o]||hg,s[o])}function Kb(n){switch(n){case 5126:return zb;case 35664:return Db;case 35665:return Lb;case 35666:return kb;case 35674:return Ub;case 35675:return Nb;case 35676:return Fb;case 5124:case 35670:return Ob;case 35667:case 35671:return Bb;case 35668:case 35672:return Vb;case 35669:case 35673:return Gb;case 5125:return Hb;case 36294:return Wb;case 36295:return Xb;case 36296:return qb;case 35678:case 36198:case 36298:case 36306:case 35682:return Yb;case 35679:case 36299:case 36307:return Zb;case 35680:case 36300:case 36308:case 36293:return $b;case 36289:case 36303:case 36311:case 36292:return Jb}}var jf=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Pb(e.type)}},Qf=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Kb(e.type)}},td=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(t,e[a.id],i)}}},Kf=/(\w+)(\])?(\[|\.)?/g;function Km(n,t){n.seq.push(t),n.map[t.id]=t}function jb(n,t,e){let i=n.name,r=i.length;for(Kf.lastIndex=0;;){let s=Kf.exec(i),o=Kf.lastIndex,a=s[1],c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===r){Km(e,l===void 0?new jf(a,n,t):new Qf(a,n,t));break}else{let f=e.map[a];f===void 0&&(f=new td(a),Km(e,f)),e=f}}}var Mo=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let s=t.getActiveUniform(e,r),o=t.getUniformLocation(e,s.name);jb(s,o,this)}}setValue(t,e,i,r){let s=this.map[e];s!==void 0&&s.setValue(t,i,r)}setOptional(t,e,i){let r=e[i];r!==void 0&&this.setValue(t,i,r)}static upload(t,e,i,r){for(let s=0,o=e.length;s!==o;++s){let a=e[s],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,r)}}static seqWithValue(t,e){let i=[];for(let r=0,s=t.length;r!==s;++r){let o=t[r];o.id in e&&i.push(o)}return i}};function jm(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var Qb=37297,tS=0;function eS(n,t){let e=n.split(`
`),i=[],r=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=r;o<s;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var Qm=new Zt;function nS(n){ae._getMatrix(Qm,ae.workingColorSpace,n);let t=`mat3( ${Qm.elements.map(e=>e.toFixed(4))} )`;switch(ae.getTransfer(n)){case aa:return[t,"LinearTransferOETF"];case ge:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function tg(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=(n.getShaderInfoLog(t)||"").trim();if(i&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+eS(n.getShaderSource(t),a)}else return s}function iS(n,t){let e=nS(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function rS(n,t){let e;switch(t){case mm:e="Linear";break;case gm:e="Reinhard";break;case xm:e="Cineon";break;case ym:e="ACESFilmic";break;case _m:e="AgX";break;case Mm:e="Neutral";break;case vm:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Lh=new F;function sS(){ae.getLuminanceCoefficients(Lh);let n=Lh.x.toFixed(4),t=Lh.y.toFixed(4),e=Lh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function oS(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ba).join(`
`)}function aS(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function lS(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(t,r),o=s.name,a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Ba(n){return n!==""}function eg(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function ng(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var cS=/^[ \t]*#include +<([\w\d./]+)>/gm;function ed(n){return n.replace(cS,uS)}var hS=new Map;function uS(n,t){let e=Qt[t];if(e===void 0){let i=hS.get(t);if(i!==void 0)e=Qt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return ed(e)}var fS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ig(n){return n.replace(fS,dS)}function dS(n,t,e,i){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function rg(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function pS(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Cf?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Z0?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Pi&&(t="SHADOWMAP_TYPE_VSM"),t}function mS(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case rs:case ss:t="ENVMAP_TYPE_CUBE";break;case Da:t="ENVMAP_TYPE_CUBE_UV";break}return t}function gS(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===ss&&(t="ENVMAP_MODE_REFRACTION"),t}function xS(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Xc:t="ENVMAP_BLENDING_MULTIPLY";break;case dm:t="ENVMAP_BLENDING_MIX";break;case pm:t="ENVMAP_BLENDING_ADD";break}return t}function yS(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function vS(n,t,e,i){let r=n.getContext(),s=e.defines,o=e.vertexShader,a=e.fragmentShader,c=pS(e),l=mS(e),h=gS(e),f=xS(e),d=yS(e),u=oS(e),p=aS(s),x=r.createProgram(),g,m,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Ba).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Ba).join(`
`),m.length>0&&(m+=`
`)):(g=[rg(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ba).join(`
`),m=[rg(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ji?"#define TONE_MAPPING":"",e.toneMapping!==ji?Qt.tonemapping_pars_fragment:"",e.toneMapping!==ji?rS("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Qt.colorspace_pars_fragment,iS("linearToOutputTexel",e.outputColorSpace),sS(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ba).join(`
`)),o=ed(o),o=eg(o,e),o=ng(o,e),a=ed(a),a=eg(a,e),a=ng(a,e),o=ig(o),a=ig(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,g=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",e.glslVersion===Bf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Bf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=y+g+o,_=y+m+a,S=jm(r,r.VERTEX_SHADER,v),M=jm(r,r.FRAGMENT_SHADER,_);r.attachShader(x,S),r.attachShader(x,M),e.index0AttributeName!==void 0?r.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function T(I){if(n.debug.checkShaderErrors){let C=r.getProgramInfoLog(x)||"",z=r.getShaderInfoLog(S)||"",U=r.getShaderInfoLog(M)||"",P=C.trim(),O=z.trim(),G=U.trim(),k=!0,W=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(k=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,x,S,M);else{let $=tg(r,S,"vertex"),tt=tg(r,M,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+P+`
`+$+`
`+tt)}else P!==""?console.warn("THREE.WebGLProgram: Program Info Log:",P):(O===""||G==="")&&(W=!1);W&&(I.diagnostics={runnable:k,programLog:P,vertexShader:{log:O,prefix:g},fragmentShader:{log:G,prefix:m}})}r.deleteShader(S),r.deleteShader(M),E=new Mo(r,x),b=lS(r,x)}let E;this.getUniforms=function(){return E===void 0&&T(this),E};let b;this.getAttributes=function(){return b===void 0&&T(this),b};let w=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=r.getProgramParameter(x,Qb)),w},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=tS++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=S,this.fragmentShader=M,this}var _S=0,nd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,r=this._getShaderStage(e),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new id(t),e.set(t,i)),i}},id=class{constructor(t){this.id=_S++,this.code=t,this.usedTimes=0}};function MS(n,t,e,i,r,s,o){let a=new da,c=new nd,l=new Set,h=[],f=r.logarithmicDepthBuffer,d=r.vertexTextures,u=r.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return l.add(b),b===0?"uv":`uv${b}`}function g(b,w,I,C,z){let U=C.fog,P=z.geometry,O=b.isMeshStandardMaterial?C.environment:null,G=(b.isMeshStandardMaterial?e:t).get(b.envMap||O),k=G&&G.mapping===Da?G.image.height:null,W=p[b.type];b.precision!==null&&(u=r.getMaxPrecision(b.precision),u!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",u,"instead."));let $=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,tt=$!==void 0?$.length:0,pt=0;P.morphAttributes.position!==void 0&&(pt=1),P.morphAttributes.normal!==void 0&&(pt=2),P.morphAttributes.color!==void 0&&(pt=3);let Dt,Kt,Lt,J;if(W){let de=zi[W];Dt=de.vertexShader,Kt=de.fragmentShader}else Dt=b.vertexShader,Kt=b.fragmentShader,c.update(b),Lt=c.getVertexShaderID(b),J=c.getFragmentShaderID(b);let nt=n.getRenderTarget(),gt=n.state.buffers.depth.getReversed(),Bt=z.isInstancedMesh===!0,Pt=z.isBatchedMesh===!0,se=!!b.map,an=!!b.matcap,N=!!G,Re=!!b.aoMap,Yt=!!b.lightMap,Gt=!!b.bumpMap,bt=!!b.normalMap,Ie=!!b.displacementMap,St=!!b.emissiveMap,jt=!!b.metalnessMap,Ye=!!b.roughnessMap,Ne=b.anisotropy>0,D=b.clearcoat>0,A=b.dispersion>0,X=b.iridescence>0,j=b.sheen>0,it=b.transmission>0,K=Ne&&!!b.anisotropyMap,Ct=D&&!!b.clearcoatMap,lt=D&&!!b.clearcoatNormalMap,Tt=D&&!!b.clearcoatRoughnessMap,At=X&&!!b.iridescenceMap,ot=X&&!!b.iridescenceThicknessMap,dt=j&&!!b.sheenColorMap,Vt=j&&!!b.sheenRoughnessMap,Et=!!b.specularMap,ut=!!b.specularColorMap,$t=!!b.specularIntensityMap,B=it&&!!b.transmissionMap,at=it&&!!b.thicknessMap,ct=!!b.gradientMap,xt=!!b.alphaMap,rt=b.alphaTest>0,et=!!b.alphaHash,_t=!!b.extensions,qt=ji;b.toneMapped&&(nt===null||nt.isXRRenderTarget===!0)&&(qt=n.toneMapping);let be={shaderID:W,shaderType:b.type,shaderName:b.name,vertexShader:Dt,fragmentShader:Kt,defines:b.defines,customVertexShaderID:Lt,customFragmentShaderID:J,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:u,batching:Pt,batchingColor:Pt&&z._colorsTexture!==null,instancing:Bt,instancingColor:Bt&&z.instanceColor!==null,instancingMorph:Bt&&z.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:nt===null?n.outputColorSpace:nt.isXRRenderTarget===!0?nt.texture.colorSpace:ts,alphaToCoverage:!!b.alphaToCoverage,map:se,matcap:an,envMap:N,envMapMode:N&&G.mapping,envMapCubeUVHeight:k,aoMap:Re,lightMap:Yt,bumpMap:Gt,normalMap:bt,displacementMap:d&&Ie,emissiveMap:St,normalMapObjectSpace:bt&&b.normalMapType===Tm,normalMapTangentSpace:bt&&b.normalMapType===Ih,metalnessMap:jt,roughnessMap:Ye,anisotropy:Ne,anisotropyMap:K,clearcoat:D,clearcoatMap:Ct,clearcoatNormalMap:lt,clearcoatRoughnessMap:Tt,dispersion:A,iridescence:X,iridescenceMap:At,iridescenceThicknessMap:ot,sheen:j,sheenColorMap:dt,sheenRoughnessMap:Vt,specularMap:Et,specularColorMap:ut,specularIntensityMap:$t,transmission:it,transmissionMap:B,thicknessMap:at,gradientMap:ct,opaque:b.transparent===!1&&b.blending===jr&&b.alphaToCoverage===!1,alphaMap:xt,alphaTest:rt,alphaHash:et,combine:b.combine,mapUv:se&&x(b.map.channel),aoMapUv:Re&&x(b.aoMap.channel),lightMapUv:Yt&&x(b.lightMap.channel),bumpMapUv:Gt&&x(b.bumpMap.channel),normalMapUv:bt&&x(b.normalMap.channel),displacementMapUv:Ie&&x(b.displacementMap.channel),emissiveMapUv:St&&x(b.emissiveMap.channel),metalnessMapUv:jt&&x(b.metalnessMap.channel),roughnessMapUv:Ye&&x(b.roughnessMap.channel),anisotropyMapUv:K&&x(b.anisotropyMap.channel),clearcoatMapUv:Ct&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:lt&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Tt&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:At&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:ot&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:dt&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:Vt&&x(b.sheenRoughnessMap.channel),specularMapUv:Et&&x(b.specularMap.channel),specularColorMapUv:ut&&x(b.specularColorMap.channel),specularIntensityMapUv:$t&&x(b.specularIntensityMap.channel),transmissionMapUv:B&&x(b.transmissionMap.channel),thicknessMapUv:at&&x(b.thicknessMap.channel),alphaMapUv:xt&&x(b.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(bt||Ne),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!P.attributes.uv&&(se||xt),fog:!!U,useFog:b.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:gt,skinning:z.isSkinnedMesh===!0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:tt,morphTextureStride:pt,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&I.length>0,shadowMapType:n.shadowMap.type,toneMapping:qt,decodeVideoTexture:se&&b.map.isVideoTexture===!0&&ae.getTransfer(b.map.colorSpace)===ge,decodeVideoTextureEmissive:St&&b.emissiveMap.isVideoTexture===!0&&ae.getTransfer(b.emissiveMap.colorSpace)===ge,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Le,flipSided:b.side===yn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:_t&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(_t&&b.extensions.multiDraw===!0||Pt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return be.vertexUv1s=l.has(1),be.vertexUv2s=l.has(2),be.vertexUv3s=l.has(3),l.clear(),be}function m(b){let w=[];if(b.shaderID?w.push(b.shaderID):(w.push(b.customVertexShaderID),w.push(b.customFragmentShaderID)),b.defines!==void 0)for(let I in b.defines)w.push(I),w.push(b.defines[I]);return b.isRawShaderMaterial===!1&&(y(w,b),v(w,b),w.push(n.outputColorSpace)),w.push(b.customProgramCacheKey),w.join()}function y(b,w){b.push(w.precision),b.push(w.outputColorSpace),b.push(w.envMapMode),b.push(w.envMapCubeUVHeight),b.push(w.mapUv),b.push(w.alphaMapUv),b.push(w.lightMapUv),b.push(w.aoMapUv),b.push(w.bumpMapUv),b.push(w.normalMapUv),b.push(w.displacementMapUv),b.push(w.emissiveMapUv),b.push(w.metalnessMapUv),b.push(w.roughnessMapUv),b.push(w.anisotropyMapUv),b.push(w.clearcoatMapUv),b.push(w.clearcoatNormalMapUv),b.push(w.clearcoatRoughnessMapUv),b.push(w.iridescenceMapUv),b.push(w.iridescenceThicknessMapUv),b.push(w.sheenColorMapUv),b.push(w.sheenRoughnessMapUv),b.push(w.specularMapUv),b.push(w.specularColorMapUv),b.push(w.specularIntensityMapUv),b.push(w.transmissionMapUv),b.push(w.thicknessMapUv),b.push(w.combine),b.push(w.fogExp2),b.push(w.sizeAttenuation),b.push(w.morphTargetsCount),b.push(w.morphAttributeCount),b.push(w.numDirLights),b.push(w.numPointLights),b.push(w.numSpotLights),b.push(w.numSpotLightMaps),b.push(w.numHemiLights),b.push(w.numRectAreaLights),b.push(w.numDirLightShadows),b.push(w.numPointLightShadows),b.push(w.numSpotLightShadows),b.push(w.numSpotLightShadowsWithMaps),b.push(w.numLightProbes),b.push(w.shadowMapType),b.push(w.toneMapping),b.push(w.numClippingPlanes),b.push(w.numClipIntersection),b.push(w.depthPacking)}function v(b,w){a.disableAll(),w.supportsVertexTextures&&a.enable(0),w.instancing&&a.enable(1),w.instancingColor&&a.enable(2),w.instancingMorph&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),w.dispersion&&a.enable(20),w.batchingColor&&a.enable(21),w.gradientMap&&a.enable(22),b.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),b.push(a.mask)}function _(b){let w=p[b.type],I;if(w){let C=zi[w];I=Um.clone(C.uniforms)}else I=b.uniforms;return I}function S(b,w){let I;for(let C=0,z=h.length;C<z;C++){let U=h[C];if(U.cacheKey===w){I=U,++I.usedTimes;break}}return I===void 0&&(I=new vS(n,w,b,s),h.push(I)),I}function M(b){if(--b.usedTimes===0){let w=h.indexOf(b);h[w]=h[h.length-1],h.pop(),b.destroy()}}function T(b){c.remove(b)}function E(){c.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:_,acquireProgram:S,releaseProgram:M,releaseShaderCache:T,programs:h,dispose:E}}function wS(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,c){n.get(o)[a]=c}function s(){n=new WeakMap}return{has:t,get:e,remove:i,update:r,dispose:s}}function bS(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function sg(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function og(){let n=[],t=0,e=[],i=[],r=[];function s(){t=0,e.length=0,i.length=0,r.length=0}function o(f,d,u,p,x,g){let m=n[t];return m===void 0?(m={id:f.id,object:f,geometry:d,material:u,groupOrder:p,renderOrder:f.renderOrder,z:x,group:g},n[t]=m):(m.id=f.id,m.object=f,m.geometry=d,m.material=u,m.groupOrder=p,m.renderOrder=f.renderOrder,m.z=x,m.group=g),t++,m}function a(f,d,u,p,x,g){let m=o(f,d,u,p,x,g);u.transmission>0?i.push(m):u.transparent===!0?r.push(m):e.push(m)}function c(f,d,u,p,x,g){let m=o(f,d,u,p,x,g);u.transmission>0?i.unshift(m):u.transparent===!0?r.unshift(m):e.unshift(m)}function l(f,d){e.length>1&&e.sort(f||bS),i.length>1&&i.sort(d||sg),r.length>1&&r.sort(d||sg)}function h(){for(let f=t,d=n.length;f<d;f++){let u=n[f];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:e,transmissive:i,transparent:r,init:s,push:a,unshift:c,finish:h,sort:l}}function SS(){let n=new WeakMap;function t(i,r){let s=n.get(i),o;return s===void 0?(o=new og,n.set(i,[o])):r>=s.length?(o=new og,s.push(o)):o=s[r],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function TS(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new F,color:new wt};break;case"SpotLight":e={position:new F,direction:new F,color:new wt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new wt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new wt,groundColor:new wt};break;case"RectAreaLight":e={color:new wt,position:new F,halfWidth:new F,halfHeight:new F};break}return n[t.id]=e,e}}}function AS(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ot};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ot};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ot,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var ES=0;function CS(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function RS(n){let t=new TS,e=AS(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new F);let r=new F,s=new we,o=new we;function a(l){let h=0,f=0,d=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let u=0,p=0,x=0,g=0,m=0,y=0,v=0,_=0,S=0,M=0,T=0;l.sort(CS);for(let b=0,w=l.length;b<w;b++){let I=l[b],C=I.color,z=I.intensity,U=I.distance,P=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=C.r*z,f+=C.g*z,d+=C.b*z;else if(I.isLightProbe){for(let O=0;O<9;O++)i.probe[O].addScaledVector(I.sh.coefficients[O],z);T++}else if(I.isDirectionalLight){let O=t.get(I);if(O.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let G=I.shadow,k=e.get(I);k.shadowIntensity=G.intensity,k.shadowBias=G.bias,k.shadowNormalBias=G.normalBias,k.shadowRadius=G.radius,k.shadowMapSize=G.mapSize,i.directionalShadow[u]=k,i.directionalShadowMap[u]=P,i.directionalShadowMatrix[u]=I.shadow.matrix,y++}i.directional[u]=O,u++}else if(I.isSpotLight){let O=t.get(I);O.position.setFromMatrixPosition(I.matrixWorld),O.color.copy(C).multiplyScalar(z),O.distance=U,O.coneCos=Math.cos(I.angle),O.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),O.decay=I.decay,i.spot[x]=O;let G=I.shadow;if(I.map&&(i.spotLightMap[S]=I.map,S++,G.updateMatrices(I),I.castShadow&&M++),i.spotLightMatrix[x]=G.matrix,I.castShadow){let k=e.get(I);k.shadowIntensity=G.intensity,k.shadowBias=G.bias,k.shadowNormalBias=G.normalBias,k.shadowRadius=G.radius,k.shadowMapSize=G.mapSize,i.spotShadow[x]=k,i.spotShadowMap[x]=P,_++}x++}else if(I.isRectAreaLight){let O=t.get(I);O.color.copy(C).multiplyScalar(z),O.halfWidth.set(I.width*.5,0,0),O.halfHeight.set(0,I.height*.5,0),i.rectArea[g]=O,g++}else if(I.isPointLight){let O=t.get(I);if(O.color.copy(I.color).multiplyScalar(I.intensity),O.distance=I.distance,O.decay=I.decay,I.castShadow){let G=I.shadow,k=e.get(I);k.shadowIntensity=G.intensity,k.shadowBias=G.bias,k.shadowNormalBias=G.normalBias,k.shadowRadius=G.radius,k.shadowMapSize=G.mapSize,k.shadowCameraNear=G.camera.near,k.shadowCameraFar=G.camera.far,i.pointShadow[p]=k,i.pointShadowMap[p]=P,i.pointShadowMatrix[p]=I.shadow.matrix,v++}i.point[p]=O,p++}else if(I.isHemisphereLight){let O=t.get(I);O.skyColor.copy(I.color).multiplyScalar(z),O.groundColor.copy(I.groundColor).multiplyScalar(z),i.hemi[m]=O,m++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ht.LTC_FLOAT_1,i.rectAreaLTC2=ht.LTC_FLOAT_2):(i.rectAreaLTC1=ht.LTC_HALF_1,i.rectAreaLTC2=ht.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=d;let E=i.hash;(E.directionalLength!==u||E.pointLength!==p||E.spotLength!==x||E.rectAreaLength!==g||E.hemiLength!==m||E.numDirectionalShadows!==y||E.numPointShadows!==v||E.numSpotShadows!==_||E.numSpotMaps!==S||E.numLightProbes!==T)&&(i.directional.length=u,i.spot.length=x,i.rectArea.length=g,i.point.length=p,i.hemi.length=m,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.pointShadow.length=v,i.pointShadowMap.length=v,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=y,i.pointShadowMatrix.length=v,i.spotLightMatrix.length=_+S-M,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=M,i.numLightProbes=T,E.directionalLength=u,E.pointLength=p,E.spotLength=x,E.rectAreaLength=g,E.hemiLength=m,E.numDirectionalShadows=y,E.numPointShadows=v,E.numSpotShadows=_,E.numSpotMaps=S,E.numLightProbes=T,i.version=ES++)}function c(l,h){let f=0,d=0,u=0,p=0,x=0,g=h.matrixWorldInverse;for(let m=0,y=l.length;m<y;m++){let v=l[m];if(v.isDirectionalLight){let _=i.directional[f];_.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(g),f++}else if(v.isSpotLight){let _=i.spot[u];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(g),u++}else if(v.isRectAreaLight){let _=i.rectArea[p];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(g),o.identity(),s.copy(v.matrixWorld),s.premultiply(g),o.extractRotation(s),_.halfWidth.set(v.width*.5,0,0),_.halfHeight.set(0,v.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),p++}else if(v.isPointLight){let _=i.point[d];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(g),d++}else if(v.isHemisphereLight){let _=i.hemi[x];_.direction.setFromMatrixPosition(v.matrixWorld),_.direction.transformDirection(g),x++}}}return{setup:a,setupView:c,state:i}}function ag(n){let t=new RS(n),e=[],i=[];function r(h){l.camera=h,e.length=0,i.length=0}function s(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:o}}function IS(n){let t=new WeakMap;function e(r,s=0){let o=t.get(r),a;return o===void 0?(a=new ag(n),t.set(r,[a])):s>=o.length?(a=new ag(n),o.push(a)):a=o[s],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var PS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,zS=`uniform sampler2D shadow_pass;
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
}`;function DS(n,t,e){let i=new uo,r=new Ot,s=new Ot,o=new ce,a=new Ac({depthPacking:Sm}),c=new Ec,l={},h=e.maxTextureSize,f={[Yi]:yn,[yn]:Yi,[Le]:Le},d=new Ve({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ot},radius:{value:4}},vertexShader:PS,fragmentShader:zS}),u=d.clone();u.defines.HORIZONTAL_PASS=1;let p=new ue;p.setAttribute("position",new xe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new vt(p,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Cf;let m=this.type;this.render=function(M,T,E){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||M.length===0)return;let b=n.getRenderTarget(),w=n.getActiveCubeFace(),I=n.getActiveMipmapLevel(),C=n.state;C.setBlending(Ki),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);let z=m!==Pi&&this.type===Pi,U=m===Pi&&this.type!==Pi;for(let P=0,O=M.length;P<O;P++){let G=M[P],k=G.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",G,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;r.copy(k.mapSize);let W=k.getFrameExtents();if(r.multiply(W),s.copy(k.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/W.x),r.x=s.x*W.x,k.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/W.y),r.y=s.y*W.y,k.mapSize.y=s.y)),k.map===null||z===!0||U===!0){let tt=this.type!==Pi?{minFilter:wn,magFilter:wn}:{};k.map!==null&&k.map.dispose(),k.map=new Xn(r.x,r.y,tt),k.map.texture.name=G.name+".shadowMap",k.camera.updateProjectionMatrix()}n.setRenderTarget(k.map),n.clear();let $=k.getViewportCount();for(let tt=0;tt<$;tt++){let pt=k.getViewport(tt);o.set(s.x*pt.x,s.y*pt.y,s.x*pt.z,s.y*pt.w),C.viewport(o),k.updateMatrices(G,tt),i=k.getFrustum(),_(T,E,k.camera,G,this.type)}k.isPointLightShadow!==!0&&this.type===Pi&&y(k,E),k.needsUpdate=!1}m=this.type,g.needsUpdate=!1,n.setRenderTarget(b,w,I)};function y(M,T){let E=t.update(x);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,u.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,u.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new Xn(r.x,r.y)),d.uniforms.shadow_pass.value=M.map.texture,d.uniforms.resolution.value=M.mapSize,d.uniforms.radius.value=M.radius,n.setRenderTarget(M.mapPass),n.clear(),n.renderBufferDirect(T,null,E,d,x,null),u.uniforms.shadow_pass.value=M.mapPass.texture,u.uniforms.resolution.value=M.mapSize,u.uniforms.radius.value=M.radius,n.setRenderTarget(M.map),n.clear(),n.renderBufferDirect(T,null,E,u,x,null)}function v(M,T,E,b){let w=null,I=E.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(I!==void 0)w=I;else if(w=E.isPointLight===!0?c:a,n.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){let C=w.uuid,z=T.uuid,U=l[C];U===void 0&&(U={},l[C]=U);let P=U[z];P===void 0&&(P=w.clone(),U[z]=P,T.addEventListener("dispose",S)),w=P}if(w.visible=T.visible,w.wireframe=T.wireframe,b===Pi?w.side=T.shadowSide!==null?T.shadowSide:T.side:w.side=T.shadowSide!==null?T.shadowSide:f[T.side],w.alphaMap=T.alphaMap,w.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,w.map=T.map,w.clipShadows=T.clipShadows,w.clippingPlanes=T.clippingPlanes,w.clipIntersection=T.clipIntersection,w.displacementMap=T.displacementMap,w.displacementScale=T.displacementScale,w.displacementBias=T.displacementBias,w.wireframeLinewidth=T.wireframeLinewidth,w.linewidth=T.linewidth,E.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let C=n.properties.get(w);C.light=E}return w}function _(M,T,E,b,w){if(M.visible===!1)return;if(M.layers.test(T.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&w===Pi)&&(!M.frustumCulled||i.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,M.matrixWorld);let z=t.update(M),U=M.material;if(Array.isArray(U)){let P=z.groups;for(let O=0,G=P.length;O<G;O++){let k=P[O],W=U[k.materialIndex];if(W&&W.visible){let $=v(M,W,b,w);M.onBeforeShadow(n,M,T,E,z,$,k),n.renderBufferDirect(E,null,z,$,M,k),M.onAfterShadow(n,M,T,E,z,$,k)}}}else if(U.visible){let P=v(M,U,b,w);M.onBeforeShadow(n,M,T,E,z,P,null),n.renderBufferDirect(E,null,z,P,M,null),M.onAfterShadow(n,M,T,E,z,P,null)}}let C=M.children;for(let z=0,U=C.length;z<U;z++)_(C[z],T,E,b,w)}function S(M){M.target.removeEventListener("dispose",S);for(let E in l){let b=l[E],w=M.target.uuid;w in b&&(b[w].dispose(),delete b[w])}}}var LS={[Fc]:Oc,[Bc]:Hc,[Vc]:Wc,[Qr]:Gc,[Oc]:Fc,[Hc]:Bc,[Wc]:Vc,[Gc]:Qr};function kS(n,t){function e(){let B=!1,at=new ce,ct=null,xt=new ce(0,0,0,0);return{setMask:function(rt){ct!==rt&&!B&&(n.colorMask(rt,rt,rt,rt),ct=rt)},setLocked:function(rt){B=rt},setClear:function(rt,et,_t,qt,be){be===!0&&(rt*=qt,et*=qt,_t*=qt),at.set(rt,et,_t,qt),xt.equals(at)===!1&&(n.clearColor(rt,et,_t,qt),xt.copy(at))},reset:function(){B=!1,ct=null,xt.set(-1,0,0,0)}}}function i(){let B=!1,at=!1,ct=null,xt=null,rt=null;return{setReversed:function(et){if(at!==et){let _t=t.get("EXT_clip_control");et?_t.clipControlEXT(_t.LOWER_LEFT_EXT,_t.ZERO_TO_ONE_EXT):_t.clipControlEXT(_t.LOWER_LEFT_EXT,_t.NEGATIVE_ONE_TO_ONE_EXT),at=et;let qt=rt;rt=null,this.setClear(qt)}},getReversed:function(){return at},setTest:function(et){et?nt(n.DEPTH_TEST):gt(n.DEPTH_TEST)},setMask:function(et){ct!==et&&!B&&(n.depthMask(et),ct=et)},setFunc:function(et){if(at&&(et=LS[et]),xt!==et){switch(et){case Fc:n.depthFunc(n.NEVER);break;case Oc:n.depthFunc(n.ALWAYS);break;case Bc:n.depthFunc(n.LESS);break;case Qr:n.depthFunc(n.LEQUAL);break;case Vc:n.depthFunc(n.EQUAL);break;case Gc:n.depthFunc(n.GEQUAL);break;case Hc:n.depthFunc(n.GREATER);break;case Wc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}xt=et}},setLocked:function(et){B=et},setClear:function(et){rt!==et&&(at&&(et=1-et),n.clearDepth(et),rt=et)},reset:function(){B=!1,ct=null,xt=null,rt=null,at=!1}}}function r(){let B=!1,at=null,ct=null,xt=null,rt=null,et=null,_t=null,qt=null,be=null;return{setTest:function(de){B||(de?nt(n.STENCIL_TEST):gt(n.STENCIL_TEST))},setMask:function(de){at!==de&&!B&&(n.stencilMask(de),at=de)},setFunc:function(de,Fi,wi){(ct!==de||xt!==Fi||rt!==wi)&&(n.stencilFunc(de,Fi,wi),ct=de,xt=Fi,rt=wi)},setOp:function(de,Fi,wi){(et!==de||_t!==Fi||qt!==wi)&&(n.stencilOp(de,Fi,wi),et=de,_t=Fi,qt=wi)},setLocked:function(de){B=de},setClear:function(de){be!==de&&(n.clearStencil(de),be=de)},reset:function(){B=!1,at=null,ct=null,xt=null,rt=null,et=null,_t=null,qt=null,be=null}}}let s=new e,o=new i,a=new r,c=new WeakMap,l=new WeakMap,h={},f={},d=new WeakMap,u=[],p=null,x=!1,g=null,m=null,y=null,v=null,_=null,S=null,M=null,T=new wt(0,0,0),E=0,b=!1,w=null,I=null,C=null,z=null,U=null,P=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,G=0,k=n.getParameter(n.VERSION);k.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(k)[1]),O=G>=1):k.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),O=G>=2);let W=null,$={},tt=n.getParameter(n.SCISSOR_BOX),pt=n.getParameter(n.VIEWPORT),Dt=new ce().fromArray(tt),Kt=new ce().fromArray(pt);function Lt(B,at,ct,xt){let rt=new Uint8Array(4),et=n.createTexture();n.bindTexture(B,et),n.texParameteri(B,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(B,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let _t=0;_t<ct;_t++)B===n.TEXTURE_3D||B===n.TEXTURE_2D_ARRAY?n.texImage3D(at,0,n.RGBA,1,1,xt,0,n.RGBA,n.UNSIGNED_BYTE,rt):n.texImage2D(at+_t,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,rt);return et}let J={};J[n.TEXTURE_2D]=Lt(n.TEXTURE_2D,n.TEXTURE_2D,1),J[n.TEXTURE_CUBE_MAP]=Lt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),J[n.TEXTURE_2D_ARRAY]=Lt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),J[n.TEXTURE_3D]=Lt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),nt(n.DEPTH_TEST),o.setFunc(Qr),Gt(!1),bt(Ef),nt(n.CULL_FACE),Re(Ki);function nt(B){h[B]!==!0&&(n.enable(B),h[B]=!0)}function gt(B){h[B]!==!1&&(n.disable(B),h[B]=!1)}function Bt(B,at){return f[B]!==at?(n.bindFramebuffer(B,at),f[B]=at,B===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=at),B===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=at),!0):!1}function Pt(B,at){let ct=u,xt=!1;if(B){ct=d.get(at),ct===void 0&&(ct=[],d.set(at,ct));let rt=B.textures;if(ct.length!==rt.length||ct[0]!==n.COLOR_ATTACHMENT0){for(let et=0,_t=rt.length;et<_t;et++)ct[et]=n.COLOR_ATTACHMENT0+et;ct.length=rt.length,xt=!0}}else ct[0]!==n.BACK&&(ct[0]=n.BACK,xt=!0);xt&&n.drawBuffers(ct)}function se(B){return p!==B?(n.useProgram(B),p=B,!0):!1}let an={[br]:n.FUNC_ADD,[J0]:n.FUNC_SUBTRACT,[K0]:n.FUNC_REVERSE_SUBTRACT};an[j0]=n.MIN,an[Q0]=n.MAX;let N={[tm]:n.ZERO,[em]:n.ONE,[nm]:n.SRC_COLOR,[mc]:n.SRC_ALPHA,[lm]:n.SRC_ALPHA_SATURATE,[om]:n.DST_COLOR,[rm]:n.DST_ALPHA,[im]:n.ONE_MINUS_SRC_COLOR,[gc]:n.ONE_MINUS_SRC_ALPHA,[am]:n.ONE_MINUS_DST_COLOR,[sm]:n.ONE_MINUS_DST_ALPHA,[cm]:n.CONSTANT_COLOR,[hm]:n.ONE_MINUS_CONSTANT_COLOR,[um]:n.CONSTANT_ALPHA,[fm]:n.ONE_MINUS_CONSTANT_ALPHA};function Re(B,at,ct,xt,rt,et,_t,qt,be,de){if(B===Ki){x===!0&&(gt(n.BLEND),x=!1);return}if(x===!1&&(nt(n.BLEND),x=!0),B!==$0){if(B!==g||de!==b){if((m!==br||_!==br)&&(n.blendEquation(n.FUNC_ADD),m=br,_=br),de)switch(B){case jr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Er:n.blendFunc(n.ONE,n.ONE);break;case Rf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case If:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case jr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Er:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Rf:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case If:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}y=null,v=null,S=null,M=null,T.set(0,0,0),E=0,g=B,b=de}return}rt=rt||at,et=et||ct,_t=_t||xt,(at!==m||rt!==_)&&(n.blendEquationSeparate(an[at],an[rt]),m=at,_=rt),(ct!==y||xt!==v||et!==S||_t!==M)&&(n.blendFuncSeparate(N[ct],N[xt],N[et],N[_t]),y=ct,v=xt,S=et,M=_t),(qt.equals(T)===!1||be!==E)&&(n.blendColor(qt.r,qt.g,qt.b,be),T.copy(qt),E=be),g=B,b=!1}function Yt(B,at){B.side===Le?gt(n.CULL_FACE):nt(n.CULL_FACE);let ct=B.side===yn;at&&(ct=!ct),Gt(ct),B.blending===jr&&B.transparent===!1?Re(Ki):Re(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),o.setFunc(B.depthFunc),o.setTest(B.depthTest),o.setMask(B.depthWrite),s.setMask(B.colorWrite);let xt=B.stencilWrite;a.setTest(xt),xt&&(a.setMask(B.stencilWriteMask),a.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),a.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),St(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?nt(n.SAMPLE_ALPHA_TO_COVERAGE):gt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Gt(B){w!==B&&(B?n.frontFace(n.CW):n.frontFace(n.CCW),w=B)}function bt(B){B!==q0?(nt(n.CULL_FACE),B!==I&&(B===Ef?n.cullFace(n.BACK):B===Y0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):gt(n.CULL_FACE),I=B}function Ie(B){B!==C&&(O&&n.lineWidth(B),C=B)}function St(B,at,ct){B?(nt(n.POLYGON_OFFSET_FILL),(z!==at||U!==ct)&&(n.polygonOffset(at,ct),z=at,U=ct)):gt(n.POLYGON_OFFSET_FILL)}function jt(B){B?nt(n.SCISSOR_TEST):gt(n.SCISSOR_TEST)}function Ye(B){B===void 0&&(B=n.TEXTURE0+P-1),W!==B&&(n.activeTexture(B),W=B)}function Ne(B,at,ct){ct===void 0&&(W===null?ct=n.TEXTURE0+P-1:ct=W);let xt=$[ct];xt===void 0&&(xt={type:void 0,texture:void 0},$[ct]=xt),(xt.type!==B||xt.texture!==at)&&(W!==ct&&(n.activeTexture(ct),W=ct),n.bindTexture(B,at||J[B]),xt.type=B,xt.texture=at)}function D(){let B=$[W];B!==void 0&&B.type!==void 0&&(n.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function A(){try{n.compressedTexImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function X(){try{n.compressedTexImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function j(){try{n.texSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function it(){try{n.texSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function K(){try{n.compressedTexSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ct(){try{n.compressedTexSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function lt(){try{n.texStorage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Tt(){try{n.texStorage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function At(){try{n.texImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ot(){try{n.texImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function dt(B){Dt.equals(B)===!1&&(n.scissor(B.x,B.y,B.z,B.w),Dt.copy(B))}function Vt(B){Kt.equals(B)===!1&&(n.viewport(B.x,B.y,B.z,B.w),Kt.copy(B))}function Et(B,at){let ct=l.get(at);ct===void 0&&(ct=new WeakMap,l.set(at,ct));let xt=ct.get(B);xt===void 0&&(xt=n.getUniformBlockIndex(at,B.name),ct.set(B,xt))}function ut(B,at){let xt=l.get(at).get(B);c.get(at)!==xt&&(n.uniformBlockBinding(at,xt,B.__bindingPointIndex),c.set(at,xt))}function $t(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},W=null,$={},f={},d=new WeakMap,u=[],p=null,x=!1,g=null,m=null,y=null,v=null,_=null,S=null,M=null,T=new wt(0,0,0),E=0,b=!1,w=null,I=null,C=null,z=null,U=null,Dt.set(0,0,n.canvas.width,n.canvas.height),Kt.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:nt,disable:gt,bindFramebuffer:Bt,drawBuffers:Pt,useProgram:se,setBlending:Re,setMaterial:Yt,setFlipSided:Gt,setCullFace:bt,setLineWidth:Ie,setPolygonOffset:St,setScissorTest:jt,activeTexture:Ye,bindTexture:Ne,unbindTexture:D,compressedTexImage2D:A,compressedTexImage3D:X,texImage2D:At,texImage3D:ot,updateUBOMapping:Et,uniformBlockBinding:ut,texStorage2D:lt,texStorage3D:Tt,texSubImage2D:j,texSubImage3D:it,compressedTexSubImage2D:K,compressedTexSubImage3D:Ct,scissor:dt,viewport:Vt,reset:$t}}function US(n,t,e,i,r,s,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ot,h=new WeakMap,f,d=new WeakMap,u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(D,A){return u?new OffscreenCanvas(D,A):ha("canvas")}function x(D,A,X){let j=1,it=Ne(D);if((it.width>X||it.height>X)&&(j=X/Math.max(it.width,it.height)),j<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let K=Math.floor(j*it.width),Ct=Math.floor(j*it.height);f===void 0&&(f=p(K,Ct));let lt=A?p(K,Ct):f;return lt.width=K,lt.height=Ct,lt.getContext("2d").drawImage(D,0,0,K,Ct),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+K+"x"+Ct+")."),lt}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),D;return D}function g(D){return D.generateMipmaps}function m(D){n.generateMipmap(D)}function y(D){return D.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?n.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function v(D,A,X,j,it=!1){if(D!==null){if(n[D]!==void 0)return n[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let K=A;if(A===n.RED&&(X===n.FLOAT&&(K=n.R32F),X===n.HALF_FLOAT&&(K=n.R16F),X===n.UNSIGNED_BYTE&&(K=n.R8)),A===n.RED_INTEGER&&(X===n.UNSIGNED_BYTE&&(K=n.R8UI),X===n.UNSIGNED_SHORT&&(K=n.R16UI),X===n.UNSIGNED_INT&&(K=n.R32UI),X===n.BYTE&&(K=n.R8I),X===n.SHORT&&(K=n.R16I),X===n.INT&&(K=n.R32I)),A===n.RG&&(X===n.FLOAT&&(K=n.RG32F),X===n.HALF_FLOAT&&(K=n.RG16F),X===n.UNSIGNED_BYTE&&(K=n.RG8)),A===n.RG_INTEGER&&(X===n.UNSIGNED_BYTE&&(K=n.RG8UI),X===n.UNSIGNED_SHORT&&(K=n.RG16UI),X===n.UNSIGNED_INT&&(K=n.RG32UI),X===n.BYTE&&(K=n.RG8I),X===n.SHORT&&(K=n.RG16I),X===n.INT&&(K=n.RG32I)),A===n.RGB_INTEGER&&(X===n.UNSIGNED_BYTE&&(K=n.RGB8UI),X===n.UNSIGNED_SHORT&&(K=n.RGB16UI),X===n.UNSIGNED_INT&&(K=n.RGB32UI),X===n.BYTE&&(K=n.RGB8I),X===n.SHORT&&(K=n.RGB16I),X===n.INT&&(K=n.RGB32I)),A===n.RGBA_INTEGER&&(X===n.UNSIGNED_BYTE&&(K=n.RGBA8UI),X===n.UNSIGNED_SHORT&&(K=n.RGBA16UI),X===n.UNSIGNED_INT&&(K=n.RGBA32UI),X===n.BYTE&&(K=n.RGBA8I),X===n.SHORT&&(K=n.RGBA16I),X===n.INT&&(K=n.RGBA32I)),A===n.RGB&&(X===n.UNSIGNED_INT_5_9_9_9_REV&&(K=n.RGB9_E5),X===n.UNSIGNED_INT_10F_11F_11F_REV&&(K=n.R11F_G11F_B10F)),A===n.RGBA){let Ct=it?aa:ae.getTransfer(j);X===n.FLOAT&&(K=n.RGBA32F),X===n.HALF_FLOAT&&(K=n.RGBA16F),X===n.UNSIGNED_BYTE&&(K=Ct===ge?n.SRGB8_ALPHA8:n.RGBA8),X===n.UNSIGNED_SHORT_4_4_4_4&&(K=n.RGBA4),X===n.UNSIGNED_SHORT_5_5_5_1&&(K=n.RGB5_A1)}return(K===n.R16F||K===n.R32F||K===n.RG16F||K===n.RG32F||K===n.RGBA16F||K===n.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function _(D,A){let X;return D?A===null||A===Rr||A===xo?X=n.DEPTH24_STENCIL8:A===ui?X=n.DEPTH32F_STENCIL8:A===mo&&(X=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Rr||A===xo?X=n.DEPTH_COMPONENT24:A===ui?X=n.DEPTH_COMPONENT32F:A===mo&&(X=n.DEPTH_COMPONENT16),X}function S(D,A){return g(D)===!0||D.isFramebufferTexture&&D.minFilter!==wn&&D.minFilter!==nn?Math.log2(Math.max(A.width,A.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?A.mipmaps.length:1}function M(D){let A=D.target;A.removeEventListener("dispose",M),E(A),A.isVideoTexture&&h.delete(A)}function T(D){let A=D.target;A.removeEventListener("dispose",T),w(A)}function E(D){let A=i.get(D);if(A.__webglInit===void 0)return;let X=D.source,j=d.get(X);if(j){let it=j[A.__cacheKey];it.usedTimes--,it.usedTimes===0&&b(D),Object.keys(j).length===0&&d.delete(X)}i.remove(D)}function b(D){let A=i.get(D);n.deleteTexture(A.__webglTexture);let X=D.source,j=d.get(X);delete j[A.__cacheKey],o.memory.textures--}function w(D){let A=i.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),i.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(A.__webglFramebuffer[j]))for(let it=0;it<A.__webglFramebuffer[j].length;it++)n.deleteFramebuffer(A.__webglFramebuffer[j][it]);else n.deleteFramebuffer(A.__webglFramebuffer[j]);A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer[j])}else{if(Array.isArray(A.__webglFramebuffer))for(let j=0;j<A.__webglFramebuffer.length;j++)n.deleteFramebuffer(A.__webglFramebuffer[j]);else n.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&n.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let j=0;j<A.__webglColorRenderbuffer.length;j++)A.__webglColorRenderbuffer[j]&&n.deleteRenderbuffer(A.__webglColorRenderbuffer[j]);A.__webglDepthRenderbuffer&&n.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let X=D.textures;for(let j=0,it=X.length;j<it;j++){let K=i.get(X[j]);K.__webglTexture&&(n.deleteTexture(K.__webglTexture),o.memory.textures--),i.remove(X[j])}i.remove(D)}let I=0;function C(){I=0}function z(){let D=I;return D>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+r.maxTextures),I+=1,D}function U(D){let A=[];return A.push(D.wrapS),A.push(D.wrapT),A.push(D.wrapR||0),A.push(D.magFilter),A.push(D.minFilter),A.push(D.anisotropy),A.push(D.internalFormat),A.push(D.format),A.push(D.type),A.push(D.generateMipmaps),A.push(D.premultiplyAlpha),A.push(D.flipY),A.push(D.unpackAlignment),A.push(D.colorSpace),A.join()}function P(D,A){let X=i.get(D);if(D.isVideoTexture&&jt(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&X.__version!==D.version){let j=D.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J(X,D,A);return}}else D.isExternalTexture&&(X.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,X.__webglTexture,n.TEXTURE0+A)}function O(D,A){let X=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&X.__version!==D.version){J(X,D,A);return}e.bindTexture(n.TEXTURE_2D_ARRAY,X.__webglTexture,n.TEXTURE0+A)}function G(D,A){let X=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&X.__version!==D.version){J(X,D,A);return}e.bindTexture(n.TEXTURE_3D,X.__webglTexture,n.TEXTURE0+A)}function k(D,A){let X=i.get(D);if(D.version>0&&X.__version!==D.version){nt(X,D,A);return}e.bindTexture(n.TEXTURE_CUBE_MAP,X.__webglTexture,n.TEXTURE0+A)}let W={[so]:n.REPEAT,[Mr]:n.CLAMP_TO_EDGE,[xc]:n.MIRRORED_REPEAT},$={[wn]:n.NEAREST,[wm]:n.NEAREST_MIPMAP_NEAREST,[La]:n.NEAREST_MIPMAP_LINEAR,[nn]:n.LINEAR,[Zc]:n.LINEAR_MIPMAP_NEAREST,[Cr]:n.LINEAR_MIPMAP_LINEAR},tt={[Am]:n.NEVER,[zm]:n.ALWAYS,[Em]:n.LESS,[Of]:n.LEQUAL,[Cm]:n.EQUAL,[Pm]:n.GEQUAL,[Rm]:n.GREATER,[Im]:n.NOTEQUAL};function pt(D,A){if(A.type===ui&&t.has("OES_texture_float_linear")===!1&&(A.magFilter===nn||A.magFilter===Zc||A.magFilter===La||A.magFilter===Cr||A.minFilter===nn||A.minFilter===Zc||A.minFilter===La||A.minFilter===Cr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(D,n.TEXTURE_WRAP_S,W[A.wrapS]),n.texParameteri(D,n.TEXTURE_WRAP_T,W[A.wrapT]),(D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY)&&n.texParameteri(D,n.TEXTURE_WRAP_R,W[A.wrapR]),n.texParameteri(D,n.TEXTURE_MAG_FILTER,$[A.magFilter]),n.texParameteri(D,n.TEXTURE_MIN_FILTER,$[A.minFilter]),A.compareFunction&&(n.texParameteri(D,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(D,n.TEXTURE_COMPARE_FUNC,tt[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===wn||A.minFilter!==La&&A.minFilter!==Cr||A.type===ui&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||i.get(A).__currentAnisotropy){let X=t.get("EXT_texture_filter_anisotropic");n.texParameterf(D,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,r.getMaxAnisotropy())),i.get(A).__currentAnisotropy=A.anisotropy}}}function Dt(D,A){let X=!1;D.__webglInit===void 0&&(D.__webglInit=!0,A.addEventListener("dispose",M));let j=A.source,it=d.get(j);it===void 0&&(it={},d.set(j,it));let K=U(A);if(K!==D.__cacheKey){it[K]===void 0&&(it[K]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,X=!0),it[K].usedTimes++;let Ct=it[D.__cacheKey];Ct!==void 0&&(it[D.__cacheKey].usedTimes--,Ct.usedTimes===0&&b(A)),D.__cacheKey=K,D.__webglTexture=it[K].texture}return X}function Kt(D,A,X){return Math.floor(Math.floor(D/X)/A)}function Lt(D,A,X,j){let K=D.updateRanges;if(K.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,A.width,A.height,X,j,A.data);else{K.sort((ot,dt)=>ot.start-dt.start);let Ct=0;for(let ot=1;ot<K.length;ot++){let dt=K[Ct],Vt=K[ot],Et=dt.start+dt.count,ut=Kt(Vt.start,A.width,4),$t=Kt(dt.start,A.width,4);Vt.start<=Et+1&&ut===$t&&Kt(Vt.start+Vt.count-1,A.width,4)===ut?dt.count=Math.max(dt.count,Vt.start+Vt.count-dt.start):(++Ct,K[Ct]=Vt)}K.length=Ct+1;let lt=n.getParameter(n.UNPACK_ROW_LENGTH),Tt=n.getParameter(n.UNPACK_SKIP_PIXELS),At=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,A.width);for(let ot=0,dt=K.length;ot<dt;ot++){let Vt=K[ot],Et=Math.floor(Vt.start/4),ut=Math.ceil(Vt.count/4),$t=Et%A.width,B=Math.floor(Et/A.width),at=ut,ct=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,$t),n.pixelStorei(n.UNPACK_SKIP_ROWS,B),e.texSubImage2D(n.TEXTURE_2D,0,$t,B,at,ct,X,j,A.data)}D.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,lt),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Tt),n.pixelStorei(n.UNPACK_SKIP_ROWS,At)}}function J(D,A,X){let j=n.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(j=n.TEXTURE_2D_ARRAY),A.isData3DTexture&&(j=n.TEXTURE_3D);let it=Dt(D,A),K=A.source;e.bindTexture(j,D.__webglTexture,n.TEXTURE0+X);let Ct=i.get(K);if(K.version!==Ct.__version||it===!0){e.activeTexture(n.TEXTURE0+X);let lt=ae.getPrimaries(ae.workingColorSpace),Tt=A.colorSpace===fi?null:ae.getPrimaries(A.colorSpace),At=A.colorSpace===fi||lt===Tt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,At);let ot=x(A.image,!1,r.maxTextureSize);ot=Ye(A,ot);let dt=s.convert(A.format,A.colorSpace),Vt=s.convert(A.type),Et=v(A.internalFormat,dt,Vt,A.colorSpace,A.isVideoTexture);pt(j,A);let ut,$t=A.mipmaps,B=A.isVideoTexture!==!0,at=Ct.__version===void 0||it===!0,ct=K.dataReady,xt=S(A,ot);if(A.isDepthTexture)Et=_(A.format===yo,A.type),at&&(B?e.texStorage2D(n.TEXTURE_2D,1,Et,ot.width,ot.height):e.texImage2D(n.TEXTURE_2D,0,Et,ot.width,ot.height,0,dt,Vt,null));else if(A.isDataTexture)if($t.length>0){B&&at&&e.texStorage2D(n.TEXTURE_2D,xt,Et,$t[0].width,$t[0].height);for(let rt=0,et=$t.length;rt<et;rt++)ut=$t[rt],B?ct&&e.texSubImage2D(n.TEXTURE_2D,rt,0,0,ut.width,ut.height,dt,Vt,ut.data):e.texImage2D(n.TEXTURE_2D,rt,Et,ut.width,ut.height,0,dt,Vt,ut.data);A.generateMipmaps=!1}else B?(at&&e.texStorage2D(n.TEXTURE_2D,xt,Et,ot.width,ot.height),ct&&Lt(A,ot,dt,Vt)):e.texImage2D(n.TEXTURE_2D,0,Et,ot.width,ot.height,0,dt,Vt,ot.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){B&&at&&e.texStorage3D(n.TEXTURE_2D_ARRAY,xt,Et,$t[0].width,$t[0].height,ot.depth);for(let rt=0,et=$t.length;rt<et;rt++)if(ut=$t[rt],A.format!==Zn)if(dt!==null)if(B){if(ct)if(A.layerUpdates.size>0){let _t=Xf(ut.width,ut.height,A.format,A.type);for(let qt of A.layerUpdates){let be=ut.data.subarray(qt*_t/ut.data.BYTES_PER_ELEMENT,(qt+1)*_t/ut.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,rt,0,0,qt,ut.width,ut.height,1,dt,be)}A.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,rt,0,0,0,ut.width,ut.height,ot.depth,dt,ut.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,rt,Et,ut.width,ut.height,ot.depth,0,ut.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else B?ct&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,rt,0,0,0,ut.width,ut.height,ot.depth,dt,Vt,ut.data):e.texImage3D(n.TEXTURE_2D_ARRAY,rt,Et,ut.width,ut.height,ot.depth,0,dt,Vt,ut.data)}else{B&&at&&e.texStorage2D(n.TEXTURE_2D,xt,Et,$t[0].width,$t[0].height);for(let rt=0,et=$t.length;rt<et;rt++)ut=$t[rt],A.format!==Zn?dt!==null?B?ct&&e.compressedTexSubImage2D(n.TEXTURE_2D,rt,0,0,ut.width,ut.height,dt,ut.data):e.compressedTexImage2D(n.TEXTURE_2D,rt,Et,ut.width,ut.height,0,ut.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):B?ct&&e.texSubImage2D(n.TEXTURE_2D,rt,0,0,ut.width,ut.height,dt,Vt,ut.data):e.texImage2D(n.TEXTURE_2D,rt,Et,ut.width,ut.height,0,dt,Vt,ut.data)}else if(A.isDataArrayTexture)if(B){if(at&&e.texStorage3D(n.TEXTURE_2D_ARRAY,xt,Et,ot.width,ot.height,ot.depth),ct)if(A.layerUpdates.size>0){let rt=Xf(ot.width,ot.height,A.format,A.type);for(let et of A.layerUpdates){let _t=ot.data.subarray(et*rt/ot.data.BYTES_PER_ELEMENT,(et+1)*rt/ot.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,et,ot.width,ot.height,1,dt,Vt,_t)}A.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ot.width,ot.height,ot.depth,dt,Vt,ot.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Et,ot.width,ot.height,ot.depth,0,dt,Vt,ot.data);else if(A.isData3DTexture)B?(at&&e.texStorage3D(n.TEXTURE_3D,xt,Et,ot.width,ot.height,ot.depth),ct&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ot.width,ot.height,ot.depth,dt,Vt,ot.data)):e.texImage3D(n.TEXTURE_3D,0,Et,ot.width,ot.height,ot.depth,0,dt,Vt,ot.data);else if(A.isFramebufferTexture){if(at)if(B)e.texStorage2D(n.TEXTURE_2D,xt,Et,ot.width,ot.height);else{let rt=ot.width,et=ot.height;for(let _t=0;_t<xt;_t++)e.texImage2D(n.TEXTURE_2D,_t,Et,rt,et,0,dt,Vt,null),rt>>=1,et>>=1}}else if($t.length>0){if(B&&at){let rt=Ne($t[0]);e.texStorage2D(n.TEXTURE_2D,xt,Et,rt.width,rt.height)}for(let rt=0,et=$t.length;rt<et;rt++)ut=$t[rt],B?ct&&e.texSubImage2D(n.TEXTURE_2D,rt,0,0,dt,Vt,ut):e.texImage2D(n.TEXTURE_2D,rt,Et,dt,Vt,ut);A.generateMipmaps=!1}else if(B){if(at){let rt=Ne(ot);e.texStorage2D(n.TEXTURE_2D,xt,Et,rt.width,rt.height)}ct&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,dt,Vt,ot)}else e.texImage2D(n.TEXTURE_2D,0,Et,dt,Vt,ot);g(A)&&m(j),Ct.__version=K.version,A.onUpdate&&A.onUpdate(A)}D.__version=A.version}function nt(D,A,X){if(A.image.length!==6)return;let j=Dt(D,A),it=A.source;e.bindTexture(n.TEXTURE_CUBE_MAP,D.__webglTexture,n.TEXTURE0+X);let K=i.get(it);if(it.version!==K.__version||j===!0){e.activeTexture(n.TEXTURE0+X);let Ct=ae.getPrimaries(ae.workingColorSpace),lt=A.colorSpace===fi?null:ae.getPrimaries(A.colorSpace),Tt=A.colorSpace===fi||Ct===lt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Tt);let At=A.isCompressedTexture||A.image[0].isCompressedTexture,ot=A.image[0]&&A.image[0].isDataTexture,dt=[];for(let et=0;et<6;et++)!At&&!ot?dt[et]=x(A.image[et],!0,r.maxCubemapSize):dt[et]=ot?A.image[et].image:A.image[et],dt[et]=Ye(A,dt[et]);let Vt=dt[0],Et=s.convert(A.format,A.colorSpace),ut=s.convert(A.type),$t=v(A.internalFormat,Et,ut,A.colorSpace),B=A.isVideoTexture!==!0,at=K.__version===void 0||j===!0,ct=it.dataReady,xt=S(A,Vt);pt(n.TEXTURE_CUBE_MAP,A);let rt;if(At){B&&at&&e.texStorage2D(n.TEXTURE_CUBE_MAP,xt,$t,Vt.width,Vt.height);for(let et=0;et<6;et++){rt=dt[et].mipmaps;for(let _t=0;_t<rt.length;_t++){let qt=rt[_t];A.format!==Zn?Et!==null?B?ct&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,_t,0,0,qt.width,qt.height,Et,qt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,_t,$t,qt.width,qt.height,0,qt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):B?ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,_t,0,0,qt.width,qt.height,Et,ut,qt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,_t,$t,qt.width,qt.height,0,Et,ut,qt.data)}}}else{if(rt=A.mipmaps,B&&at){rt.length>0&&xt++;let et=Ne(dt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,xt,$t,et.width,et.height)}for(let et=0;et<6;et++)if(ot){B?ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,dt[et].width,dt[et].height,Et,ut,dt[et].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,$t,dt[et].width,dt[et].height,0,Et,ut,dt[et].data);for(let _t=0;_t<rt.length;_t++){let be=rt[_t].image[et].image;B?ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,_t+1,0,0,be.width,be.height,Et,ut,be.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,_t+1,$t,be.width,be.height,0,Et,ut,be.data)}}else{B?ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,Et,ut,dt[et]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,$t,Et,ut,dt[et]);for(let _t=0;_t<rt.length;_t++){let qt=rt[_t];B?ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,_t+1,0,0,Et,ut,qt.image[et]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,_t+1,$t,Et,ut,qt.image[et])}}}g(A)&&m(n.TEXTURE_CUBE_MAP),K.__version=it.version,A.onUpdate&&A.onUpdate(A)}D.__version=A.version}function gt(D,A,X,j,it,K){let Ct=s.convert(X.format,X.colorSpace),lt=s.convert(X.type),Tt=v(X.internalFormat,Ct,lt,X.colorSpace),At=i.get(A),ot=i.get(X);if(ot.__renderTarget=A,!At.__hasExternalTextures){let dt=Math.max(1,A.width>>K),Vt=Math.max(1,A.height>>K);it===n.TEXTURE_3D||it===n.TEXTURE_2D_ARRAY?e.texImage3D(it,K,Tt,dt,Vt,A.depth,0,Ct,lt,null):e.texImage2D(it,K,Tt,dt,Vt,0,Ct,lt,null)}e.bindFramebuffer(n.FRAMEBUFFER,D),St(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,j,it,ot.__webglTexture,0,Ie(A)):(it===n.TEXTURE_2D||it>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,j,it,ot.__webglTexture,K),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Bt(D,A,X){if(n.bindRenderbuffer(n.RENDERBUFFER,D),A.depthBuffer){let j=A.depthTexture,it=j&&j.isDepthTexture?j.type:null,K=_(A.stencilBuffer,it),Ct=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,lt=Ie(A);St(A)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,lt,K,A.width,A.height):X?n.renderbufferStorageMultisample(n.RENDERBUFFER,lt,K,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,K,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ct,n.RENDERBUFFER,D)}else{let j=A.textures;for(let it=0;it<j.length;it++){let K=j[it],Ct=s.convert(K.format,K.colorSpace),lt=s.convert(K.type),Tt=v(K.internalFormat,Ct,lt,K.colorSpace),At=Ie(A);X&&St(A)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,At,Tt,A.width,A.height):St(A)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,At,Tt,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,Tt,A.width,A.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Pt(D,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,D),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let j=i.get(A.depthTexture);j.__renderTarget=A,(!j.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),P(A.depthTexture,0);let it=j.__webglTexture,K=Ie(A);if(A.depthTexture.format===oo)St(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,it,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,it,0);else if(A.depthTexture.format===yo)St(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,it,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,it,0);else throw new Error("Unknown depthTexture format")}function se(D){let A=i.get(D),X=D.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==D.depthTexture){let j=D.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),j){let it=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,j.removeEventListener("dispose",it)};j.addEventListener("dispose",it),A.__depthDisposeCallback=it}A.__boundDepthTexture=j}if(D.depthTexture&&!A.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");let j=D.texture.mipmaps;j&&j.length>0?Pt(A.__webglFramebuffer[0],D):Pt(A.__webglFramebuffer,D)}else if(X){A.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(e.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[j]),A.__webglDepthbuffer[j]===void 0)A.__webglDepthbuffer[j]=n.createRenderbuffer(),Bt(A.__webglDepthbuffer[j],D,!1);else{let it=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,K=A.__webglDepthbuffer[j];n.bindRenderbuffer(n.RENDERBUFFER,K),n.framebufferRenderbuffer(n.FRAMEBUFFER,it,n.RENDERBUFFER,K)}}else{let j=D.texture.mipmaps;if(j&&j.length>0?e.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=n.createRenderbuffer(),Bt(A.__webglDepthbuffer,D,!1);else{let it=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,K=A.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,K),n.framebufferRenderbuffer(n.FRAMEBUFFER,it,n.RENDERBUFFER,K)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function an(D,A,X){let j=i.get(D);A!==void 0&&gt(j.__webglFramebuffer,D,D.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),X!==void 0&&se(D)}function N(D){let A=D.texture,X=i.get(D),j=i.get(A);D.addEventListener("dispose",T);let it=D.textures,K=D.isWebGLCubeRenderTarget===!0,Ct=it.length>1;if(Ct||(j.__webglTexture===void 0&&(j.__webglTexture=n.createTexture()),j.__version=A.version,o.memory.textures++),K){X.__webglFramebuffer=[];for(let lt=0;lt<6;lt++)if(A.mipmaps&&A.mipmaps.length>0){X.__webglFramebuffer[lt]=[];for(let Tt=0;Tt<A.mipmaps.length;Tt++)X.__webglFramebuffer[lt][Tt]=n.createFramebuffer()}else X.__webglFramebuffer[lt]=n.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){X.__webglFramebuffer=[];for(let lt=0;lt<A.mipmaps.length;lt++)X.__webglFramebuffer[lt]=n.createFramebuffer()}else X.__webglFramebuffer=n.createFramebuffer();if(Ct)for(let lt=0,Tt=it.length;lt<Tt;lt++){let At=i.get(it[lt]);At.__webglTexture===void 0&&(At.__webglTexture=n.createTexture(),o.memory.textures++)}if(D.samples>0&&St(D)===!1){X.__webglMultisampledFramebuffer=n.createFramebuffer(),X.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let lt=0;lt<it.length;lt++){let Tt=it[lt];X.__webglColorRenderbuffer[lt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,X.__webglColorRenderbuffer[lt]);let At=s.convert(Tt.format,Tt.colorSpace),ot=s.convert(Tt.type),dt=v(Tt.internalFormat,At,ot,Tt.colorSpace,D.isXRRenderTarget===!0),Vt=Ie(D);n.renderbufferStorageMultisample(n.RENDERBUFFER,Vt,dt,D.width,D.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+lt,n.RENDERBUFFER,X.__webglColorRenderbuffer[lt])}n.bindRenderbuffer(n.RENDERBUFFER,null),D.depthBuffer&&(X.__webglDepthRenderbuffer=n.createRenderbuffer(),Bt(X.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(K){e.bindTexture(n.TEXTURE_CUBE_MAP,j.__webglTexture),pt(n.TEXTURE_CUBE_MAP,A);for(let lt=0;lt<6;lt++)if(A.mipmaps&&A.mipmaps.length>0)for(let Tt=0;Tt<A.mipmaps.length;Tt++)gt(X.__webglFramebuffer[lt][Tt],D,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Tt);else gt(X.__webglFramebuffer[lt],D,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0);g(A)&&m(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ct){for(let lt=0,Tt=it.length;lt<Tt;lt++){let At=it[lt],ot=i.get(At),dt=n.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(dt=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(dt,ot.__webglTexture),pt(dt,At),gt(X.__webglFramebuffer,D,At,n.COLOR_ATTACHMENT0+lt,dt,0),g(At)&&m(dt)}e.unbindTexture()}else{let lt=n.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(lt=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(lt,j.__webglTexture),pt(lt,A),A.mipmaps&&A.mipmaps.length>0)for(let Tt=0;Tt<A.mipmaps.length;Tt++)gt(X.__webglFramebuffer[Tt],D,A,n.COLOR_ATTACHMENT0,lt,Tt);else gt(X.__webglFramebuffer,D,A,n.COLOR_ATTACHMENT0,lt,0);g(A)&&m(lt),e.unbindTexture()}D.depthBuffer&&se(D)}function Re(D){let A=D.textures;for(let X=0,j=A.length;X<j;X++){let it=A[X];if(g(it)){let K=y(D),Ct=i.get(it).__webglTexture;e.bindTexture(K,Ct),m(K),e.unbindTexture()}}}let Yt=[],Gt=[];function bt(D){if(D.samples>0){if(St(D)===!1){let A=D.textures,X=D.width,j=D.height,it=n.COLOR_BUFFER_BIT,K=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ct=i.get(D),lt=A.length>1;if(lt)for(let At=0;At<A.length;At++)e.bindFramebuffer(n.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+At,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Ct.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+At,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer);let Tt=D.texture.mipmaps;Tt&&Tt.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer);for(let At=0;At<A.length;At++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(it|=n.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(it|=n.STENCIL_BUFFER_BIT)),lt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ct.__webglColorRenderbuffer[At]);let ot=i.get(A[At]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ot,0)}n.blitFramebuffer(0,0,X,j,0,0,X,j,it,n.NEAREST),c===!0&&(Yt.length=0,Gt.length=0,Yt.push(n.COLOR_ATTACHMENT0+At),D.depthBuffer&&D.resolveDepthBuffer===!1&&(Yt.push(K),Gt.push(K),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Gt)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Yt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),lt)for(let At=0;At<A.length;At++){e.bindFramebuffer(n.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+At,n.RENDERBUFFER,Ct.__webglColorRenderbuffer[At]);let ot=i.get(A[At]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Ct.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+At,n.TEXTURE_2D,ot,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&c){let A=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[A])}}}function Ie(D){return Math.min(r.maxSamples,D.samples)}function St(D){let A=i.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function jt(D){let A=o.render.frame;h.get(D)!==A&&(h.set(D,A),D.update())}function Ye(D,A){let X=D.colorSpace,j=D.format,it=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||X!==ts&&X!==fi&&(ae.getTransfer(X)===ge?(j!==Zn||it!==hi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),A}function Ne(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(l.width=D.naturalWidth||D.width,l.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(l.width=D.displayWidth,l.height=D.displayHeight):(l.width=D.width,l.height=D.height),l}this.allocateTextureUnit=z,this.resetTextureUnits=C,this.setTexture2D=P,this.setTexture2DArray=O,this.setTexture3D=G,this.setTextureCube=k,this.rebindTextures=an,this.setupRenderTarget=N,this.updateRenderTargetMipmap=Re,this.updateMultisampleRenderTarget=bt,this.setupDepthRenderbuffer=se,this.setupFrameBufferTexture=gt,this.useMultisampledRTT=St}function NS(n,t){function e(i,r=fi){let s,o=ae.getTransfer(r);if(i===hi)return n.UNSIGNED_BYTE;if(i===Jc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Kc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Lf)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===kf)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===zf)return n.BYTE;if(i===Df)return n.SHORT;if(i===mo)return n.UNSIGNED_SHORT;if(i===$c)return n.INT;if(i===Rr)return n.UNSIGNED_INT;if(i===ui)return n.FLOAT;if(i===go)return n.HALF_FLOAT;if(i===Uf)return n.ALPHA;if(i===Nf)return n.RGB;if(i===Zn)return n.RGBA;if(i===oo)return n.DEPTH_COMPONENT;if(i===yo)return n.DEPTH_STENCIL;if(i===jc)return n.RED;if(i===Qc)return n.RED_INTEGER;if(i===Ff)return n.RG;if(i===th)return n.RG_INTEGER;if(i===eh)return n.RGBA_INTEGER;if(i===Ua||i===Na||i===Fa||i===Oa)if(o===ge)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Ua)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Na)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Fa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Oa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Ua)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Na)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Fa)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Oa)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===nh||i===ih||i===rh||i===sh)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===nh)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ih)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===rh)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===sh)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===oh||i===ah||i===lh)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(i===oh||i===ah)return o===ge?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===lh)return o===ge?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===ch||i===hh||i===uh||i===fh||i===dh||i===ph||i===mh||i===gh||i===xh||i===yh||i===vh||i===_h||i===Mh||i===wh)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(i===ch)return o===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===hh)return o===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===uh)return o===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===fh)return o===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===dh)return o===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ph)return o===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===mh)return o===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===gh)return o===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===xh)return o===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===yh)return o===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===vh)return o===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===_h)return o===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Mh)return o===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===wh)return o===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===bh||i===Sh||i===Th)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(i===bh)return o===ge?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Sh)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Th)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ah||i===Eh||i===Ch||i===Rh)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(i===Ah)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Eh)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ch)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Rh)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===xo?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var FS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,OS=`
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

}`,rd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new wa(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Ve({vertexShader:FS,fragmentShader:OS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new vt(new Sn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},sd=class extends Zi{constructor(t,e){super();let i=this,r=null,s=1,o=null,a="local-floor",c=1,l=null,h=null,f=null,d=null,u=null,p=null,x=typeof XRWebGLBinding<"u",g=new rd,m={},y=e.getContextAttributes(),v=null,_=null,S=[],M=[],T=new Ot,E=null,b=new $e;b.viewport=new ce;let w=new $e;w.viewport=new ce;let I=[b,w],C=new Nc,z=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let nt=S[J];return nt===void 0&&(nt=new co,S[J]=nt),nt.getTargetRaySpace()},this.getControllerGrip=function(J){let nt=S[J];return nt===void 0&&(nt=new co,S[J]=nt),nt.getGripSpace()},this.getHand=function(J){let nt=S[J];return nt===void 0&&(nt=new co,S[J]=nt),nt.getHandSpace()};function P(J){let nt=M.indexOf(J.inputSource);if(nt===-1)return;let gt=S[nt];gt!==void 0&&(gt.update(J.inputSource,J.frame,l||o),gt.dispatchEvent({type:J.type,data:J.inputSource}))}function O(){r.removeEventListener("select",P),r.removeEventListener("selectstart",P),r.removeEventListener("selectend",P),r.removeEventListener("squeeze",P),r.removeEventListener("squeezestart",P),r.removeEventListener("squeezeend",P),r.removeEventListener("end",O),r.removeEventListener("inputsourceschange",G);for(let J=0;J<S.length;J++){let nt=M[J];nt!==null&&(M[J]=null,S[J].disconnect(nt))}z=null,U=null,g.reset();for(let J in m)delete m[J];t.setRenderTarget(v),u=null,d=null,f=null,r=null,_=null,Lt.stop(),i.isPresenting=!1,t.setPixelRatio(E),t.setSize(T.width,T.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){s=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(J){l=J},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(r,e)),f},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(J){if(r=J,r!==null){if(v=t.getRenderTarget(),r.addEventListener("select",P),r.addEventListener("selectstart",P),r.addEventListener("selectend",P),r.addEventListener("squeeze",P),r.addEventListener("squeezestart",P),r.addEventListener("squeezeend",P),r.addEventListener("end",O),r.addEventListener("inputsourceschange",G),y.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(T),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let gt=null,Bt=null,Pt=null;y.depth&&(Pt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,gt=y.stencil?yo:oo,Bt=y.stencil?xo:Rr);let se={colorFormat:e.RGBA8,depthFormat:Pt,scaleFactor:s};f=this.getBinding(),d=f.createProjectionLayer(se),r.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),_=new Xn(d.textureWidth,d.textureHeight,{format:Zn,type:hi,depthTexture:new Ma(d.textureWidth,d.textureHeight,Bt,void 0,void 0,void 0,void 0,void 0,void 0,gt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let gt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:s};u=new XRWebGLLayer(r,e,gt),r.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),_=new Xn(u.framebufferWidth,u.framebufferHeight,{format:Zn,type:hi,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await r.requestReferenceSpace(a),Lt.setContext(r),Lt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function G(J){for(let nt=0;nt<J.removed.length;nt++){let gt=J.removed[nt],Bt=M.indexOf(gt);Bt>=0&&(M[Bt]=null,S[Bt].disconnect(gt))}for(let nt=0;nt<J.added.length;nt++){let gt=J.added[nt],Bt=M.indexOf(gt);if(Bt===-1){for(let se=0;se<S.length;se++)if(se>=M.length){M.push(gt),Bt=se;break}else if(M[se]===null){M[se]=gt,Bt=se;break}if(Bt===-1)break}let Pt=S[Bt];Pt&&Pt.connect(gt)}}let k=new F,W=new F;function $(J,nt,gt){k.setFromMatrixPosition(nt.matrixWorld),W.setFromMatrixPosition(gt.matrixWorld);let Bt=k.distanceTo(W),Pt=nt.projectionMatrix.elements,se=gt.projectionMatrix.elements,an=Pt[14]/(Pt[10]-1),N=Pt[14]/(Pt[10]+1),Re=(Pt[9]+1)/Pt[5],Yt=(Pt[9]-1)/Pt[5],Gt=(Pt[8]-1)/Pt[0],bt=(se[8]+1)/se[0],Ie=an*Gt,St=an*bt,jt=Bt/(-Gt+bt),Ye=jt*-Gt;if(nt.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(Ye),J.translateZ(jt),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),Pt[10]===-1)J.projectionMatrix.copy(nt.projectionMatrix),J.projectionMatrixInverse.copy(nt.projectionMatrixInverse);else{let Ne=an+jt,D=N+jt,A=Ie-Ye,X=St+(Bt-Ye),j=Re*N/D*Ne,it=Yt*N/D*Ne;J.projectionMatrix.makePerspective(A,X,j,it,Ne,D),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function tt(J,nt){nt===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(nt.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(r===null)return;let nt=J.near,gt=J.far;g.texture!==null&&(g.depthNear>0&&(nt=g.depthNear),g.depthFar>0&&(gt=g.depthFar)),C.near=w.near=b.near=nt,C.far=w.far=b.far=gt,(z!==C.near||U!==C.far)&&(r.updateRenderState({depthNear:C.near,depthFar:C.far}),z=C.near,U=C.far),C.layers.mask=J.layers.mask|6,b.layers.mask=C.layers.mask&3,w.layers.mask=C.layers.mask&5;let Bt=J.parent,Pt=C.cameras;tt(C,Bt);for(let se=0;se<Pt.length;se++)tt(Pt[se],Bt);Pt.length===2?$(C,b,w):C.projectionMatrix.copy(b.projectionMatrix),pt(J,C,Bt)};function pt(J,nt,gt){gt===null?J.matrix.copy(nt.matrixWorld):(J.matrix.copy(gt.matrixWorld),J.matrix.invert(),J.matrix.multiply(nt.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(nt.projectionMatrix),J.projectionMatrixInverse.copy(nt.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=ca*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(d===null&&u===null))return c},this.setFoveation=function(J){c=J,d!==null&&(d.fixedFoveation=J),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=J)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(C)},this.getCameraTexture=function(J){return m[J]};let Dt=null;function Kt(J,nt){if(h=nt.getViewerPose(l||o),p=nt,h!==null){let gt=h.views;u!==null&&(t.setRenderTargetFramebuffer(_,u.framebuffer),t.setRenderTarget(_));let Bt=!1;gt.length!==C.cameras.length&&(C.cameras.length=0,Bt=!0);for(let N=0;N<gt.length;N++){let Re=gt[N],Yt=null;if(u!==null)Yt=u.getViewport(Re);else{let bt=f.getViewSubImage(d,Re);Yt=bt.viewport,N===0&&(t.setRenderTargetTextures(_,bt.colorTexture,bt.depthStencilTexture),t.setRenderTarget(_))}let Gt=I[N];Gt===void 0&&(Gt=new $e,Gt.layers.enable(N),Gt.viewport=new ce,I[N]=Gt),Gt.matrix.fromArray(Re.transform.matrix),Gt.matrix.decompose(Gt.position,Gt.quaternion,Gt.scale),Gt.projectionMatrix.fromArray(Re.projectionMatrix),Gt.projectionMatrixInverse.copy(Gt.projectionMatrix).invert(),Gt.viewport.set(Yt.x,Yt.y,Yt.width,Yt.height),N===0&&(C.matrix.copy(Gt.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),Bt===!0&&C.cameras.push(Gt)}let Pt=r.enabledFeatures;if(Pt&&Pt.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){f=i.getBinding();let N=f.getDepthInformation(gt[0]);N&&N.isValid&&N.texture&&g.init(N,r.renderState)}if(Pt&&Pt.includes("camera-access")&&x){t.state.unbindTexture(),f=i.getBinding();for(let N=0;N<gt.length;N++){let Re=gt[N].camera;if(Re){let Yt=m[Re];Yt||(Yt=new wa,m[Re]=Yt);let Gt=f.getCameraImage(Re);Yt.sourceTexture=Gt}}}}for(let gt=0;gt<S.length;gt++){let Bt=M[gt],Pt=S[gt];Bt!==null&&Pt!==void 0&&Pt.update(Bt,nt,l||o)}Dt&&Dt(J,nt),nt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:nt}),p=null}let Lt=new lg;Lt.setAnimationLoop(Kt),this.setAnimationLoop=function(J){Dt=J},this.dispose=function(){}}},ls=new qn,BS=new we;function VS(n,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,Gf(n)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function r(g,m,y,v,_){m.isMeshBasicMaterial||m.isMeshLambertMaterial?s(g,m):m.isMeshToonMaterial?(s(g,m),f(g,m)):m.isMeshPhongMaterial?(s(g,m),h(g,m)):m.isMeshStandardMaterial?(s(g,m),d(g,m),m.isMeshPhysicalMaterial&&u(g,m,_)):m.isMeshMatcapMaterial?(s(g,m),p(g,m)):m.isMeshDepthMaterial?s(g,m):m.isMeshDistanceMaterial?(s(g,m),x(g,m)):m.isMeshNormalMaterial?s(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?c(g,m,y,v):m.isSpriteMaterial?l(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===yn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===yn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let y=t.get(m),v=y.envMap,_=y.envMapRotation;v&&(g.envMap.value=v,ls.copy(_),ls.x*=-1,ls.y*=-1,ls.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(ls.y*=-1,ls.z*=-1),g.envMapRotation.value.setFromMatrix4(BS.makeRotationFromEuler(ls)),g.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function c(g,m,y,v){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*y,g.scale.value=v*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function l(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function f(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function u(g,m,y){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===yn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let y=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function GS(n,t,e,i){let r={},s={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,v){let _=v.program;i.uniformBlockBinding(y,_)}function l(y,v){let _=r[y.id];_===void 0&&(p(y),_=h(y),r[y.id]=_,y.addEventListener("dispose",g));let S=v.program;i.updateUBOMapping(y,S);let M=t.render.frame;s[y.id]!==M&&(d(y),s[y.id]=M)}function h(y){let v=f();y.__bindingPointIndex=v;let _=n.createBuffer(),S=y.__size,M=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,_),n.bufferData(n.UNIFORM_BUFFER,S,M),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,v,_),_}function f(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){let v=r[y.id],_=y.uniforms,S=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let M=0,T=_.length;M<T;M++){let E=Array.isArray(_[M])?_[M]:[_[M]];for(let b=0,w=E.length;b<w;b++){let I=E[b];if(u(I,M,b,S)===!0){let C=I.__offset,z=Array.isArray(I.value)?I.value:[I.value],U=0;for(let P=0;P<z.length;P++){let O=z[P],G=x(O);typeof O=="number"||typeof O=="boolean"?(I.__data[0]=O,n.bufferSubData(n.UNIFORM_BUFFER,C+U,I.__data)):O.isMatrix3?(I.__data[0]=O.elements[0],I.__data[1]=O.elements[1],I.__data[2]=O.elements[2],I.__data[3]=0,I.__data[4]=O.elements[3],I.__data[5]=O.elements[4],I.__data[6]=O.elements[5],I.__data[7]=0,I.__data[8]=O.elements[6],I.__data[9]=O.elements[7],I.__data[10]=O.elements[8],I.__data[11]=0):(O.toArray(I.__data,U),U+=G.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,C,I.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(y,v,_,S){let M=y.value,T=v+"_"+_;if(S[T]===void 0)return typeof M=="number"||typeof M=="boolean"?S[T]=M:S[T]=M.clone(),!0;{let E=S[T];if(typeof M=="number"||typeof M=="boolean"){if(E!==M)return S[T]=M,!0}else if(E.equals(M)===!1)return E.copy(M),!0}return!1}function p(y){let v=y.uniforms,_=0,S=16;for(let T=0,E=v.length;T<E;T++){let b=Array.isArray(v[T])?v[T]:[v[T]];for(let w=0,I=b.length;w<I;w++){let C=b[w],z=Array.isArray(C.value)?C.value:[C.value];for(let U=0,P=z.length;U<P;U++){let O=z[U],G=x(O),k=_%S,W=k%G.boundary,$=k+W;_+=W,$!==0&&S-$<G.storage&&(_+=S-$),C.__data=new Float32Array(G.storage/Float32Array.BYTES_PER_ELEMENT),C.__offset=_,_+=G.storage}}}let M=_%S;return M>0&&(_+=S-M),y.__size=_,y.__cache={},this}function x(y){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=48,v.storage=48):y.isMatrix4?(v.boundary=64,v.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),v}function g(y){let v=y.target;v.removeEventListener("dispose",g);let _=o.indexOf(v.__bindingPointIndex);o.splice(_,1),n.deleteBuffer(r[v.id]),delete r[v.id],delete s[v.id]}function m(){for(let y in r)n.deleteBuffer(r[y]);o=[],r={},s={}}return{bind:c,update:l,dispose:m}}var Uh=class{constructor(t={}){let{canvas:e=Dm(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let u;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=i.getContextAttributes().alpha}else u=o;let p=new Uint32Array(4),x=new Int32Array(4),g=null,m=null,y=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ji,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,S=!1;this._outputColorSpace=gn;let M=0,T=0,E=null,b=-1,w=null,I=new ce,C=new ce,z=null,U=new wt(0),P=0,O=e.width,G=e.height,k=1,W=null,$=null,tt=new ce(0,0,O,G),pt=new ce(0,0,O,G),Dt=!1,Kt=new uo,Lt=!1,J=!1,nt=new we,gt=new F,Bt=new ce,Pt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},se=!1;function an(){return E===null?k:1}let N=i;function Re(R,V){return e.getContext(R,V)}try{let R={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",ct,!1),e.addEventListener("webglcontextrestored",xt,!1),e.addEventListener("webglcontextcreationerror",rt,!1),N===null){let V="webgl2";if(N=Re(V,R),N===null)throw Re(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let Yt,Gt,bt,Ie,St,jt,Ye,Ne,D,A,X,j,it,K,Ct,lt,Tt,At,ot,dt,Vt,Et,ut,$t;function B(){Yt=new ob(N),Yt.init(),Et=new NS(N,Yt),Gt=new Qw(N,Yt,t,Et),bt=new kS(N,Yt),Gt.reversedDepthBuffer&&d&&bt.buffers.depth.setReversed(!0),Ie=new cb(N),St=new wS,jt=new US(N,Yt,bt,St,Gt,Et,Ie),Ye=new eb(_),Ne=new sb(_),D=new m_(N),ut=new Kw(N,D),A=new ab(N,D,Ie,ut),X=new ub(N,A,D,Ie),ot=new hb(N,Gt,jt),lt=new tb(St),j=new MS(_,Ye,Ne,Yt,Gt,ut,lt),it=new VS(_,St),K=new SS,Ct=new IS(Yt),At=new Jw(_,Ye,Ne,bt,X,u,c),Tt=new DS(_,X,Gt),$t=new GS(N,Ie,Gt,bt),dt=new jw(N,Yt,Ie),Vt=new lb(N,Yt,Ie),Ie.programs=j.programs,_.capabilities=Gt,_.extensions=Yt,_.properties=St,_.renderLists=K,_.shadowMap=Tt,_.state=bt,_.info=Ie}B();let at=new sd(_,N);this.xr=at,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let R=Yt.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=Yt.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(R){R!==void 0&&(k=R,this.setSize(O,G,!1))},this.getSize=function(R){return R.set(O,G)},this.setSize=function(R,V,q=!0){if(at.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=R,G=V,e.width=Math.floor(R*k),e.height=Math.floor(V*k),q===!0&&(e.style.width=R+"px",e.style.height=V+"px"),this.setViewport(0,0,R,V)},this.getDrawingBufferSize=function(R){return R.set(O*k,G*k).floor()},this.setDrawingBufferSize=function(R,V,q){O=R,G=V,k=q,e.width=Math.floor(R*q),e.height=Math.floor(V*q),this.setViewport(0,0,R,V)},this.getCurrentViewport=function(R){return R.copy(I)},this.getViewport=function(R){return R.copy(tt)},this.setViewport=function(R,V,q,Y){R.isVector4?tt.set(R.x,R.y,R.z,R.w):tt.set(R,V,q,Y),bt.viewport(I.copy(tt).multiplyScalar(k).round())},this.getScissor=function(R){return R.copy(pt)},this.setScissor=function(R,V,q,Y){R.isVector4?pt.set(R.x,R.y,R.z,R.w):pt.set(R,V,q,Y),bt.scissor(C.copy(pt).multiplyScalar(k).round())},this.getScissorTest=function(){return Dt},this.setScissorTest=function(R){bt.setScissorTest(Dt=R)},this.setOpaqueSort=function(R){W=R},this.setTransparentSort=function(R){$=R},this.getClearColor=function(R){return R.copy(At.getClearColor())},this.setClearColor=function(){At.setClearColor(...arguments)},this.getClearAlpha=function(){return At.getClearAlpha()},this.setClearAlpha=function(){At.setClearAlpha(...arguments)},this.clear=function(R=!0,V=!0,q=!0){let Y=0;if(R){let H=!1;if(E!==null){let st=E.texture.format;H=st===eh||st===th||st===Qc}if(H){let st=E.texture.type,ft=st===hi||st===Rr||st===mo||st===xo||st===Jc||st===Kc,yt=At.getClearColor(),mt=At.getClearAlpha(),Ft=yt.r,Ht=yt.g,zt=yt.b;ft?(p[0]=Ft,p[1]=Ht,p[2]=zt,p[3]=mt,N.clearBufferuiv(N.COLOR,0,p)):(x[0]=Ft,x[1]=Ht,x[2]=zt,x[3]=mt,N.clearBufferiv(N.COLOR,0,x))}else Y|=N.COLOR_BUFFER_BIT}V&&(Y|=N.DEPTH_BUFFER_BIT),q&&(Y|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ct,!1),e.removeEventListener("webglcontextrestored",xt,!1),e.removeEventListener("webglcontextcreationerror",rt,!1),At.dispose(),K.dispose(),Ct.dispose(),St.dispose(),Ye.dispose(),Ne.dispose(),X.dispose(),ut.dispose(),$t.dispose(),j.dispose(),at.dispose(),at.removeEventListener("sessionstart",wi),at.removeEventListener("sessionend",Fp),Hr.stop()};function ct(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function xt(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;let R=Ie.autoReset,V=Tt.enabled,q=Tt.autoUpdate,Y=Tt.needsUpdate,H=Tt.type;B(),Ie.autoReset=R,Tt.enabled=V,Tt.autoUpdate=q,Tt.needsUpdate=Y,Tt.type=H}function rt(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function et(R){let V=R.target;V.removeEventListener("dispose",et),_t(V)}function _t(R){qt(R),St.remove(R)}function qt(R){let V=St.get(R).programs;V!==void 0&&(V.forEach(function(q){j.releaseProgram(q)}),R.isShaderMaterial&&j.releaseShaderCache(R))}this.renderBufferDirect=function(R,V,q,Y,H,st){V===null&&(V=Pt);let ft=H.isMesh&&H.matrixWorld.determinant()<0,yt=av(R,V,q,Y,H);bt.setMaterial(Y,ft);let mt=q.index,Ft=1;if(Y.wireframe===!0){if(mt=A.getWireframeAttribute(q),mt===void 0)return;Ft=2}let Ht=q.drawRange,zt=q.attributes.position,ne=Ht.start*Ft,ye=(Ht.start+Ht.count)*Ft;st!==null&&(ne=Math.max(ne,st.start*Ft),ye=Math.min(ye,(st.start+st.count)*Ft)),mt!==null?(ne=Math.max(ne,0),ye=Math.min(ye,mt.count)):zt!=null&&(ne=Math.max(ne,0),ye=Math.min(ye,zt.count));let ke=ye-ne;if(ke<0||ke===1/0)return;ut.setup(H,Y,yt,q,mt);let Ae,Me=dt;if(mt!==null&&(Ae=D.get(mt),Me=Vt,Me.setIndex(Ae)),H.isMesh)Y.wireframe===!0?(bt.setLineWidth(Y.wireframeLinewidth*an()),Me.setMode(N.LINES)):Me.setMode(N.TRIANGLES);else if(H.isLine){let kt=Y.linewidth;kt===void 0&&(kt=1),bt.setLineWidth(kt*an()),H.isLineSegments?Me.setMode(N.LINES):H.isLineLoop?Me.setMode(N.LINE_LOOP):Me.setMode(N.LINE_STRIP)}else H.isPoints?Me.setMode(N.POINTS):H.isSprite&&Me.setMode(N.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)ao("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Me.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(Yt.get("WEBGL_multi_draw"))Me.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let kt=H._multiDrawStarts,ze=H._multiDrawCounts,le=H._multiDrawCount,In=mt?D.get(mt).bytesPerElement:1,Ls=St.get(Y).currentProgram.getUniforms();for(let Pn=0;Pn<le;Pn++)Ls.setValue(N,"_gl_DrawID",Pn),Me.render(kt[Pn]/In,ze[Pn])}else if(H.isInstancedMesh)Me.renderInstances(ne,ke,H.count);else if(q.isInstancedBufferGeometry){let kt=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,ze=Math.min(q.instanceCount,kt);Me.renderInstances(ne,ke,ze)}else Me.render(ne,ke)};function be(R,V,q){R.transparent===!0&&R.side===Le&&R.forceSinglePass===!1?(R.side=yn,R.needsUpdate=!0,Ll(R,V,q),R.side=Yi,R.needsUpdate=!0,Ll(R,V,q),R.side=Le):Ll(R,V,q)}this.compile=function(R,V,q=null){q===null&&(q=R),m=Ct.get(q),m.init(V),v.push(m),q.traverseVisible(function(H){H.isLight&&H.layers.test(V.layers)&&(m.pushLight(H),H.castShadow&&m.pushShadow(H))}),R!==q&&R.traverseVisible(function(H){H.isLight&&H.layers.test(V.layers)&&(m.pushLight(H),H.castShadow&&m.pushShadow(H))}),m.setupLights();let Y=new Set;return R.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let st=H.material;if(st)if(Array.isArray(st))for(let ft=0;ft<st.length;ft++){let yt=st[ft];be(yt,q,H),Y.add(yt)}else be(st,q,H),Y.add(st)}),m=v.pop(),Y},this.compileAsync=function(R,V,q=null){let Y=this.compile(R,V,q);return new Promise(H=>{function st(){if(Y.forEach(function(ft){St.get(ft).currentProgram.isReady()&&Y.delete(ft)}),Y.size===0){H(R);return}setTimeout(st,10)}Yt.get("KHR_parallel_shader_compile")!==null?st():setTimeout(st,10)})};let de=null;function Fi(R){de&&de(R)}function wi(){Hr.stop()}function Fp(){Hr.start()}let Hr=new lg;Hr.setAnimationLoop(Fi),typeof self<"u"&&Hr.setContext(self),this.setAnimationLoop=function(R){de=R,at.setAnimationLoop(R),R===null?Hr.stop():Hr.start()},at.addEventListener("sessionstart",wi),at.addEventListener("sessionend",Fp),this.render=function(R,V){if(V!==void 0&&V.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),at.enabled===!0&&at.isPresenting===!0&&(at.cameraAutoUpdate===!0&&at.updateCamera(V),V=at.getCamera()),R.isScene===!0&&R.onBeforeRender(_,R,V,E),m=Ct.get(R,v.length),m.init(V),v.push(m),nt.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),Kt.setFromProjectionMatrix(nt,ai,V.reversedDepth),J=this.localClippingEnabled,Lt=lt.init(this.clippingPlanes,J),g=K.get(R,y.length),g.init(),y.push(g),at.enabled===!0&&at.isPresenting===!0){let st=_.xr.getDepthSensingMesh();st!==null&&Du(st,V,-1/0,_.sortObjects)}Du(R,V,0,_.sortObjects),g.finish(),_.sortObjects===!0&&g.sort(W,$),se=at.enabled===!1||at.isPresenting===!1||at.hasDepthSensing()===!1,se&&At.addToRenderList(g,R),this.info.render.frame++,Lt===!0&&lt.beginShadows();let q=m.state.shadowsArray;Tt.render(q,R,V),Lt===!0&&lt.endShadows(),this.info.autoReset===!0&&this.info.reset();let Y=g.opaque,H=g.transmissive;if(m.setupLights(),V.isArrayCamera){let st=V.cameras;if(H.length>0)for(let ft=0,yt=st.length;ft<yt;ft++){let mt=st[ft];Bp(Y,H,R,mt)}se&&At.render(R);for(let ft=0,yt=st.length;ft<yt;ft++){let mt=st[ft];Op(g,R,mt,mt.viewport)}}else H.length>0&&Bp(Y,H,R,V),se&&At.render(R),Op(g,R,V);E!==null&&T===0&&(jt.updateMultisampleRenderTarget(E),jt.updateRenderTargetMipmap(E)),R.isScene===!0&&R.onAfterRender(_,R,V),ut.resetDefaultState(),b=-1,w=null,v.pop(),v.length>0?(m=v[v.length-1],Lt===!0&&lt.setGlobalState(_.clippingPlanes,m.state.camera)):m=null,y.pop(),y.length>0?g=y[y.length-1]:g=null};function Du(R,V,q,Y){if(R.visible===!1)return;if(R.layers.test(V.layers)){if(R.isGroup)q=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(V);else if(R.isLight)m.pushLight(R),R.castShadow&&m.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||Kt.intersectsSprite(R)){Y&&Bt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(nt);let ft=X.update(R),yt=R.material;yt.visible&&g.push(R,ft,yt,q,Bt.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||Kt.intersectsObject(R))){let ft=X.update(R),yt=R.material;if(Y&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Bt.copy(R.boundingSphere.center)):(ft.boundingSphere===null&&ft.computeBoundingSphere(),Bt.copy(ft.boundingSphere.center)),Bt.applyMatrix4(R.matrixWorld).applyMatrix4(nt)),Array.isArray(yt)){let mt=ft.groups;for(let Ft=0,Ht=mt.length;Ft<Ht;Ft++){let zt=mt[Ft],ne=yt[zt.materialIndex];ne&&ne.visible&&g.push(R,ft,ne,q,Bt.z,zt)}}else yt.visible&&g.push(R,ft,yt,q,Bt.z,null)}}let st=R.children;for(let ft=0,yt=st.length;ft<yt;ft++)Du(st[ft],V,q,Y)}function Op(R,V,q,Y){let H=R.opaque,st=R.transmissive,ft=R.transparent;m.setupLightsView(q),Lt===!0&&lt.setGlobalState(_.clippingPlanes,q),Y&&bt.viewport(I.copy(Y)),H.length>0&&Dl(H,V,q),st.length>0&&Dl(st,V,q),ft.length>0&&Dl(ft,V,q),bt.buffers.depth.setTest(!0),bt.buffers.depth.setMask(!0),bt.buffers.color.setMask(!0),bt.setPolygonOffset(!1)}function Bp(R,V,q,Y){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[Y.id]===void 0&&(m.state.transmissionRenderTarget[Y.id]=new Xn(1,1,{generateMipmaps:!0,type:Yt.has("EXT_color_buffer_half_float")||Yt.has("EXT_color_buffer_float")?go:hi,minFilter:Cr,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ae.workingColorSpace}));let st=m.state.transmissionRenderTarget[Y.id],ft=Y.viewport||I;st.setSize(ft.z*_.transmissionResolutionScale,ft.w*_.transmissionResolutionScale);let yt=_.getRenderTarget(),mt=_.getActiveCubeFace(),Ft=_.getActiveMipmapLevel();_.setRenderTarget(st),_.getClearColor(U),P=_.getClearAlpha(),P<1&&_.setClearColor(16777215,.5),_.clear(),se&&At.render(q);let Ht=_.toneMapping;_.toneMapping=ji;let zt=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),m.setupLightsView(Y),Lt===!0&&lt.setGlobalState(_.clippingPlanes,Y),Dl(R,q,Y),jt.updateMultisampleRenderTarget(st),jt.updateRenderTargetMipmap(st),Yt.has("WEBGL_multisampled_render_to_texture")===!1){let ne=!1;for(let ye=0,ke=V.length;ye<ke;ye++){let Ae=V[ye],Me=Ae.object,kt=Ae.geometry,ze=Ae.material,le=Ae.group;if(ze.side===Le&&Me.layers.test(Y.layers)){let In=ze.side;ze.side=yn,ze.needsUpdate=!0,Vp(Me,q,Y,kt,ze,le),ze.side=In,ze.needsUpdate=!0,ne=!0}}ne===!0&&(jt.updateMultisampleRenderTarget(st),jt.updateRenderTargetMipmap(st))}_.setRenderTarget(yt,mt,Ft),_.setClearColor(U,P),zt!==void 0&&(Y.viewport=zt),_.toneMapping=Ht}function Dl(R,V,q){let Y=V.isScene===!0?V.overrideMaterial:null;for(let H=0,st=R.length;H<st;H++){let ft=R[H],yt=ft.object,mt=ft.geometry,Ft=ft.group,Ht=ft.material;Ht.allowOverride===!0&&Y!==null&&(Ht=Y),yt.layers.test(q.layers)&&Vp(yt,V,q,mt,Ht,Ft)}}function Vp(R,V,q,Y,H,st){R.onBeforeRender(_,V,q,Y,H,st),R.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),H.onBeforeRender(_,V,q,Y,R,st),H.transparent===!0&&H.side===Le&&H.forceSinglePass===!1?(H.side=yn,H.needsUpdate=!0,_.renderBufferDirect(q,V,Y,H,R,st),H.side=Yi,H.needsUpdate=!0,_.renderBufferDirect(q,V,Y,H,R,st),H.side=Le):_.renderBufferDirect(q,V,Y,H,R,st),R.onAfterRender(_,V,q,Y,H,st)}function Ll(R,V,q){V.isScene!==!0&&(V=Pt);let Y=St.get(R),H=m.state.lights,st=m.state.shadowsArray,ft=H.state.version,yt=j.getParameters(R,H.state,st,V,q),mt=j.getProgramCacheKey(yt),Ft=Y.programs;Y.environment=R.isMeshStandardMaterial?V.environment:null,Y.fog=V.fog,Y.envMap=(R.isMeshStandardMaterial?Ne:Ye).get(R.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&R.envMap===null?V.environmentRotation:R.envMapRotation,Ft===void 0&&(R.addEventListener("dispose",et),Ft=new Map,Y.programs=Ft);let Ht=Ft.get(mt);if(Ht!==void 0){if(Y.currentProgram===Ht&&Y.lightsStateVersion===ft)return Hp(R,yt),Ht}else yt.uniforms=j.getUniforms(R),R.onBeforeCompile(yt,_),Ht=j.acquireProgram(yt,mt),Ft.set(mt,Ht),Y.uniforms=yt.uniforms;let zt=Y.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(zt.clippingPlanes=lt.uniform),Hp(R,yt),Y.needsLights=cv(R),Y.lightsStateVersion=ft,Y.needsLights&&(zt.ambientLightColor.value=H.state.ambient,zt.lightProbe.value=H.state.probe,zt.directionalLights.value=H.state.directional,zt.directionalLightShadows.value=H.state.directionalShadow,zt.spotLights.value=H.state.spot,zt.spotLightShadows.value=H.state.spotShadow,zt.rectAreaLights.value=H.state.rectArea,zt.ltc_1.value=H.state.rectAreaLTC1,zt.ltc_2.value=H.state.rectAreaLTC2,zt.pointLights.value=H.state.point,zt.pointLightShadows.value=H.state.pointShadow,zt.hemisphereLights.value=H.state.hemi,zt.directionalShadowMap.value=H.state.directionalShadowMap,zt.directionalShadowMatrix.value=H.state.directionalShadowMatrix,zt.spotShadowMap.value=H.state.spotShadowMap,zt.spotLightMatrix.value=H.state.spotLightMatrix,zt.spotLightMap.value=H.state.spotLightMap,zt.pointShadowMap.value=H.state.pointShadowMap,zt.pointShadowMatrix.value=H.state.pointShadowMatrix),Y.currentProgram=Ht,Y.uniformsList=null,Ht}function Gp(R){if(R.uniformsList===null){let V=R.currentProgram.getUniforms();R.uniformsList=Mo.seqWithValue(V.seq,R.uniforms)}return R.uniformsList}function Hp(R,V){let q=St.get(R);q.outputColorSpace=V.outputColorSpace,q.batching=V.batching,q.batchingColor=V.batchingColor,q.instancing=V.instancing,q.instancingColor=V.instancingColor,q.instancingMorph=V.instancingMorph,q.skinning=V.skinning,q.morphTargets=V.morphTargets,q.morphNormals=V.morphNormals,q.morphColors=V.morphColors,q.morphTargetsCount=V.morphTargetsCount,q.numClippingPlanes=V.numClippingPlanes,q.numIntersection=V.numClipIntersection,q.vertexAlphas=V.vertexAlphas,q.vertexTangents=V.vertexTangents,q.toneMapping=V.toneMapping}function av(R,V,q,Y,H){V.isScene!==!0&&(V=Pt),jt.resetTextureUnits();let st=V.fog,ft=Y.isMeshStandardMaterial?V.environment:null,yt=E===null?_.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:ts,mt=(Y.isMeshStandardMaterial?Ne:Ye).get(Y.envMap||ft),Ft=Y.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,Ht=!!q.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),zt=!!q.morphAttributes.position,ne=!!q.morphAttributes.normal,ye=!!q.morphAttributes.color,ke=ji;Y.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(ke=_.toneMapping);let Ae=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Me=Ae!==void 0?Ae.length:0,kt=St.get(Y),ze=m.state.lights;if(Lt===!0&&(J===!0||R!==w)){let pn=R===w&&Y.id===b;lt.setState(Y,R,pn)}let le=!1;Y.version===kt.__version?(kt.needsLights&&kt.lightsStateVersion!==ze.state.version||kt.outputColorSpace!==yt||H.isBatchedMesh&&kt.batching===!1||!H.isBatchedMesh&&kt.batching===!0||H.isBatchedMesh&&kt.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&kt.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&kt.instancing===!1||!H.isInstancedMesh&&kt.instancing===!0||H.isSkinnedMesh&&kt.skinning===!1||!H.isSkinnedMesh&&kt.skinning===!0||H.isInstancedMesh&&kt.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&kt.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&kt.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&kt.instancingMorph===!1&&H.morphTexture!==null||kt.envMap!==mt||Y.fog===!0&&kt.fog!==st||kt.numClippingPlanes!==void 0&&(kt.numClippingPlanes!==lt.numPlanes||kt.numIntersection!==lt.numIntersection)||kt.vertexAlphas!==Ft||kt.vertexTangents!==Ht||kt.morphTargets!==zt||kt.morphNormals!==ne||kt.morphColors!==ye||kt.toneMapping!==ke||kt.morphTargetsCount!==Me)&&(le=!0):(le=!0,kt.__version=Y.version);let In=kt.currentProgram;le===!0&&(In=Ll(Y,V,H));let Ls=!1,Pn=!1,Wo=!1,De=In.getUniforms(),Gn=kt.uniforms;if(bt.useProgram(In.program)&&(Ls=!0,Pn=!0,Wo=!0),Y.id!==b&&(b=Y.id,Pn=!0),Ls||w!==R){bt.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),De.setValue(N,"projectionMatrix",R.projectionMatrix),De.setValue(N,"viewMatrix",R.matrixWorldInverse);let _n=De.map.cameraPosition;_n!==void 0&&_n.setValue(N,gt.setFromMatrixPosition(R.matrixWorld)),Gt.logarithmicDepthBuffer&&De.setValue(N,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&De.setValue(N,"isOrthographic",R.isOrthographicCamera===!0),w!==R&&(w=R,Pn=!0,Wo=!0)}if(H.isSkinnedMesh){De.setOptional(N,H,"bindMatrix"),De.setOptional(N,H,"bindMatrixInverse");let pn=H.skeleton;pn&&(pn.boneTexture===null&&pn.computeBoneTexture(),De.setValue(N,"boneTexture",pn.boneTexture,jt))}H.isBatchedMesh&&(De.setOptional(N,H,"batchingTexture"),De.setValue(N,"batchingTexture",H._matricesTexture,jt),De.setOptional(N,H,"batchingIdTexture"),De.setValue(N,"batchingIdTexture",H._indirectTexture,jt),De.setOptional(N,H,"batchingColorTexture"),H._colorsTexture!==null&&De.setValue(N,"batchingColorTexture",H._colorsTexture,jt));let Hn=q.morphAttributes;if((Hn.position!==void 0||Hn.normal!==void 0||Hn.color!==void 0)&&ot.update(H,q,In),(Pn||kt.receiveShadow!==H.receiveShadow)&&(kt.receiveShadow=H.receiveShadow,De.setValue(N,"receiveShadow",H.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(Gn.envMap.value=mt,Gn.flipEnvMap.value=mt.isCubeTexture&&mt.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&V.environment!==null&&(Gn.envMapIntensity.value=V.environmentIntensity),Pn&&(De.setValue(N,"toneMappingExposure",_.toneMappingExposure),kt.needsLights&&lv(Gn,Wo),st&&Y.fog===!0&&it.refreshFogUniforms(Gn,st),it.refreshMaterialUniforms(Gn,Y,k,G,m.state.transmissionRenderTarget[R.id]),Mo.upload(N,Gp(kt),Gn,jt)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(Mo.upload(N,Gp(kt),Gn,jt),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&De.setValue(N,"center",H.center),De.setValue(N,"modelViewMatrix",H.modelViewMatrix),De.setValue(N,"normalMatrix",H.normalMatrix),De.setValue(N,"modelMatrix",H.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){let pn=Y.uniformsGroups;for(let _n=0,Lu=pn.length;_n<Lu;_n++){let Wr=pn[_n];$t.update(Wr,In),$t.bind(Wr,In)}}return In}function lv(R,V){R.ambientLightColor.needsUpdate=V,R.lightProbe.needsUpdate=V,R.directionalLights.needsUpdate=V,R.directionalLightShadows.needsUpdate=V,R.pointLights.needsUpdate=V,R.pointLightShadows.needsUpdate=V,R.spotLights.needsUpdate=V,R.spotLightShadows.needsUpdate=V,R.rectAreaLights.needsUpdate=V,R.hemisphereLights.needsUpdate=V}function cv(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(R,V,q){let Y=St.get(R);Y.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),St.get(R.texture).__webglTexture=V,St.get(R.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:q,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,V){let q=St.get(R);q.__webglFramebuffer=V,q.__useDefaultFramebuffer=V===void 0};let hv=N.createFramebuffer();this.setRenderTarget=function(R,V=0,q=0){E=R,M=V,T=q;let Y=!0,H=null,st=!1,ft=!1;if(R){let mt=St.get(R);if(mt.__useDefaultFramebuffer!==void 0)bt.bindFramebuffer(N.FRAMEBUFFER,null),Y=!1;else if(mt.__webglFramebuffer===void 0)jt.setupRenderTarget(R);else if(mt.__hasExternalTextures)jt.rebindTextures(R,St.get(R.texture).__webglTexture,St.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let zt=R.depthTexture;if(mt.__boundDepthTexture!==zt){if(zt!==null&&St.has(zt)&&(R.width!==zt.image.width||R.height!==zt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");jt.setupDepthRenderbuffer(R)}}let Ft=R.texture;(Ft.isData3DTexture||Ft.isDataArrayTexture||Ft.isCompressedArrayTexture)&&(ft=!0);let Ht=St.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Ht[V])?H=Ht[V][q]:H=Ht[V],st=!0):R.samples>0&&jt.useMultisampledRTT(R)===!1?H=St.get(R).__webglMultisampledFramebuffer:Array.isArray(Ht)?H=Ht[q]:H=Ht,I.copy(R.viewport),C.copy(R.scissor),z=R.scissorTest}else I.copy(tt).multiplyScalar(k).floor(),C.copy(pt).multiplyScalar(k).floor(),z=Dt;if(q!==0&&(H=hv),bt.bindFramebuffer(N.FRAMEBUFFER,H)&&Y&&bt.drawBuffers(R,H),bt.viewport(I),bt.scissor(C),bt.setScissorTest(z),st){let mt=St.get(R.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+V,mt.__webglTexture,q)}else if(ft){let mt=V;for(let Ft=0;Ft<R.textures.length;Ft++){let Ht=St.get(R.textures[Ft]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+Ft,Ht.__webglTexture,q,mt)}}else if(R!==null&&q!==0){let mt=St.get(R.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,mt.__webglTexture,q)}b=-1},this.readRenderTargetPixels=function(R,V,q,Y,H,st,ft,yt=0){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let mt=St.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&ft!==void 0&&(mt=mt[ft]),mt){bt.bindFramebuffer(N.FRAMEBUFFER,mt);try{let Ft=R.textures[yt],Ht=Ft.format,zt=Ft.type;if(!Gt.textureFormatReadable(Ht)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Gt.textureTypeReadable(zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=R.width-Y&&q>=0&&q<=R.height-H&&(R.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+yt),N.readPixels(V,q,Y,H,Et.convert(Ht),Et.convert(zt),st))}finally{let Ft=E!==null?St.get(E).__webglFramebuffer:null;bt.bindFramebuffer(N.FRAMEBUFFER,Ft)}}},this.readRenderTargetPixelsAsync=async function(R,V,q,Y,H,st,ft,yt=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let mt=St.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&ft!==void 0&&(mt=mt[ft]),mt)if(V>=0&&V<=R.width-Y&&q>=0&&q<=R.height-H){bt.bindFramebuffer(N.FRAMEBUFFER,mt);let Ft=R.textures[yt],Ht=Ft.format,zt=Ft.type;if(!Gt.textureFormatReadable(Ht))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Gt.textureTypeReadable(zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ne=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,ne),N.bufferData(N.PIXEL_PACK_BUFFER,st.byteLength,N.STREAM_READ),R.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+yt),N.readPixels(V,q,Y,H,Et.convert(Ht),Et.convert(zt),0);let ye=E!==null?St.get(E).__webglFramebuffer:null;bt.bindFramebuffer(N.FRAMEBUFFER,ye);let ke=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Lm(N,ke,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,ne),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,st),N.deleteBuffer(ne),N.deleteSync(ke),st}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,V=null,q=0){let Y=Math.pow(2,-q),H=Math.floor(R.image.width*Y),st=Math.floor(R.image.height*Y),ft=V!==null?V.x:0,yt=V!==null?V.y:0;jt.setTexture2D(R,0),N.copyTexSubImage2D(N.TEXTURE_2D,q,0,0,ft,yt,H,st),bt.unbindTexture()};let uv=N.createFramebuffer(),fv=N.createFramebuffer();this.copyTextureToTexture=function(R,V,q=null,Y=null,H=0,st=null){st===null&&(H!==0?(ao("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),st=H,H=0):st=0);let ft,yt,mt,Ft,Ht,zt,ne,ye,ke,Ae=R.isCompressedTexture?R.mipmaps[st]:R.image;if(q!==null)ft=q.max.x-q.min.x,yt=q.max.y-q.min.y,mt=q.isBox3?q.max.z-q.min.z:1,Ft=q.min.x,Ht=q.min.y,zt=q.isBox3?q.min.z:0;else{let Hn=Math.pow(2,-H);ft=Math.floor(Ae.width*Hn),yt=Math.floor(Ae.height*Hn),R.isDataArrayTexture?mt=Ae.depth:R.isData3DTexture?mt=Math.floor(Ae.depth*Hn):mt=1,Ft=0,Ht=0,zt=0}Y!==null?(ne=Y.x,ye=Y.y,ke=Y.z):(ne=0,ye=0,ke=0);let Me=Et.convert(V.format),kt=Et.convert(V.type),ze;V.isData3DTexture?(jt.setTexture3D(V,0),ze=N.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(jt.setTexture2DArray(V,0),ze=N.TEXTURE_2D_ARRAY):(jt.setTexture2D(V,0),ze=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,V.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,V.unpackAlignment);let le=N.getParameter(N.UNPACK_ROW_LENGTH),In=N.getParameter(N.UNPACK_IMAGE_HEIGHT),Ls=N.getParameter(N.UNPACK_SKIP_PIXELS),Pn=N.getParameter(N.UNPACK_SKIP_ROWS),Wo=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,Ae.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Ae.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Ft),N.pixelStorei(N.UNPACK_SKIP_ROWS,Ht),N.pixelStorei(N.UNPACK_SKIP_IMAGES,zt);let De=R.isDataArrayTexture||R.isData3DTexture,Gn=V.isDataArrayTexture||V.isData3DTexture;if(R.isDepthTexture){let Hn=St.get(R),pn=St.get(V),_n=St.get(Hn.__renderTarget),Lu=St.get(pn.__renderTarget);bt.bindFramebuffer(N.READ_FRAMEBUFFER,_n.__webglFramebuffer),bt.bindFramebuffer(N.DRAW_FRAMEBUFFER,Lu.__webglFramebuffer);for(let Wr=0;Wr<mt;Wr++)De&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,St.get(R).__webglTexture,H,zt+Wr),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,St.get(V).__webglTexture,st,ke+Wr)),N.blitFramebuffer(Ft,Ht,ft,yt,ne,ye,ft,yt,N.DEPTH_BUFFER_BIT,N.NEAREST);bt.bindFramebuffer(N.READ_FRAMEBUFFER,null),bt.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(H!==0||R.isRenderTargetTexture||St.has(R)){let Hn=St.get(R),pn=St.get(V);bt.bindFramebuffer(N.READ_FRAMEBUFFER,uv),bt.bindFramebuffer(N.DRAW_FRAMEBUFFER,fv);for(let _n=0;_n<mt;_n++)De?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Hn.__webglTexture,H,zt+_n):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Hn.__webglTexture,H),Gn?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,pn.__webglTexture,st,ke+_n):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,pn.__webglTexture,st),H!==0?N.blitFramebuffer(Ft,Ht,ft,yt,ne,ye,ft,yt,N.COLOR_BUFFER_BIT,N.NEAREST):Gn?N.copyTexSubImage3D(ze,st,ne,ye,ke+_n,Ft,Ht,ft,yt):N.copyTexSubImage2D(ze,st,ne,ye,Ft,Ht,ft,yt);bt.bindFramebuffer(N.READ_FRAMEBUFFER,null),bt.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else Gn?R.isDataTexture||R.isData3DTexture?N.texSubImage3D(ze,st,ne,ye,ke,ft,yt,mt,Me,kt,Ae.data):V.isCompressedArrayTexture?N.compressedTexSubImage3D(ze,st,ne,ye,ke,ft,yt,mt,Me,Ae.data):N.texSubImage3D(ze,st,ne,ye,ke,ft,yt,mt,Me,kt,Ae):R.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,st,ne,ye,ft,yt,Me,kt,Ae.data):R.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,st,ne,ye,Ae.width,Ae.height,Me,Ae.data):N.texSubImage2D(N.TEXTURE_2D,st,ne,ye,ft,yt,Me,kt,Ae);N.pixelStorei(N.UNPACK_ROW_LENGTH,le),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,In),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Ls),N.pixelStorei(N.UNPACK_SKIP_ROWS,Pn),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Wo),st===0&&V.generateMipmaps&&N.generateMipmap(ze),bt.unbindTexture()},this.initRenderTarget=function(R){St.get(R).__webglFramebuffer===void 0&&jt.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?jt.setTextureCube(R,0):R.isData3DTexture?jt.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?jt.setTexture2DArray(R,0):jt.setTexture2D(R,0),bt.unbindTexture()},this.resetState=function(){M=0,T=0,E=null,bt.reset(),ut.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ai}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ae._getDrawingBufferColorSpace(t),e.unpackColorSpace=ae._getUnpackColorSpace()}};function $n(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),s={},o={},a=n[0].morphTargetsRelative,c=new ue,l=0;for(let h=0;h<n.length;++h){let f=n[h],d=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let u in f.attributes){if(!i.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+u+'" attribute exists among all geometries, or in none of them.'),null;s[u]===void 0&&(s[u]=[]),s[u].push(f.attributes[u]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let u in f.morphAttributes){if(!r.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[u]===void 0&&(o[u]=[]),o[u].push(f.morphAttributes[u])}if(t){let u;if(e)u=f.index.count;else if(f.attributes.position!==void 0)u=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,u,h),l+=u}}if(e){let h=0,f=[];for(let d=0;d<n.length;++d){let u=n[d].index;for(let p=0;p<u.count;++p)f.push(u.getX(p)+h);h+=n[d].attributes.position.count}c.setIndex(f)}for(let h in s){let f=dg(s[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,f)}for(let h in o){let f=o[h][0].length;if(f===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<f;++d){let u=[];for(let x=0;x<o[h].length;++x)u.push(o[h][x][d]);let p=dg(u);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(p)}}return c}function dg(n){let t,e,i,r=-1,s=0;for(let l=0;l<n.length;++l){let h=n[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=h.gpuType),r!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*e}let o=new t(s),a=new xe(o,e,i),c=0;for(let l=0;l<n.length;++l){let h=n[l];if(h.isInterleavedBufferAttribute){let f=c/e;for(let d=0,u=h.count;d<u;d++)for(let p=0;p<e;p++){let x=h.getComponent(d,p);a.setComponent(d+f,p,x)}}else o.set(h.array,c);c+=h.count*e}return r!==void 0&&(a.gpuType=r),a}var HS={coat:13081186,cream:15721160,toast:9067059},pg=[{coat:7828332,cream:12169893,toast:4867907},{coat:9208435,cream:13287337,toast:5984582},{coat:4999754,cream:9143936,toast:2960429}],mg=2760474,WS=new te({vertexColors:!0,roughness:.95});function Fh(n,t){let e=new wt(t),i=new Float32Array(n.attributes.position.count*3);for(let r=0;r<i.length;r+=3)e.toArray(i,r);return n.setAttribute("color",new xe(i,3)),n}var Jn=(n,t,e,i,r,s,o)=>Fh(new He(1,12,9),n).scale(r,s,o).translate(t,e,i);function ad(n,t,e,i,r=i){let s=new F(...t),o=new F(...e),a=o.clone().sub(s),c=Fh(new re(r,i,a.length(),7),n);return c.applyQuaternion(new Ln().setFromUnitVectors(new F(0,1,0),a.normalize())),c.translate(...s.add(o).multiplyScalar(.5).toArray())}function Va(n,t,e,i,r,s){return Fh(new fo(.02,r,5),n).rotateX(s).rotateZ(-t*5).translate(t,e,i)}function Ga(n,t){let e=new vt($n(t),WS);return e.layers.set(1),n.add(e),e}function Oh(n=null){let{coat:t,cream:e,toast:i}=n===null?HS:pg[n%pg.length],r=new Mt,s=new Mt;r.add(s);let o=[Jn(t,0,.27,.01,.092,.095,.2),Jn(t,0,.285,-.13,.088,.1,.09),Jn(e,0,.245,-.165,.066,.08,.062),Jn(i,0,.325,.04,.065,.048,.13)];for(let g=0;g<16;g++)o.push(Va(g%3?t:i,.07*Math.sin(g*2.4),.35-.018*(g%3),-.14+.022*g,.065,.95));for(let g=0;g<7;g++)o.push(Va(e,.05*Math.sin(g*1.9),.2,-.19+.012*g,.06,Math.PI-.3));Ga(s,o);let a=new Mt;a.position.set(0,.32,.18),s.add(a),Ga(a,[ad(t,[0,0,0],[0,.12,.055],.024,.017),Jn(e,0,.145,.055,.026,.045,.026)]);let c=new Mt;c.position.set(0,.35,-.17),s.add(c);let l=[ad(t,[0,-.06,.03],[0,.05,-.02],.066,.056),Jn(t,0,.09,-.045,.076,.07,.078),Jn(e,0,.064,-.125,.04,.034,.055),Jn(mg,0,.082,n===null?-.18:-.212,.017,.013,.012)];n!==null&&l.push(Jn(t,0,.075,-.155,.033,.03,.062));for(let g of[-1,1])l.push(Jn(n===null?mg:14263866,g*.034,.108,-.108,.012,n===null?.013:.008,.009),Jn(16777215,g*.031,.113,-.116,.003,.003,.002)),n===null&&l.push(Va(e,g*.035,.138,-.105,.045,-.9),Va(e,g*.026,.035,-.135,.06,Math.PI+.35),Va(i,g*.06,.14,-.03,.05,.3));Ga(c,l);let h=[-1,1].map(g=>{let m=new Mt;return m.position.set(g*.055,.142,-.03),c.add(m),Ga(m,[Fh(new fo(.032,.085,6),i).scale(1,1,.45).translate(0,.036,0)]),m}),f=[[-.055,-.12],[.055,-.12],[-.058,.13],[.058,.13]].map(([g,m])=>{let y=new Mt;return y.position.set(g,.22,m),s.add(y),Ga(y,[ad(t,[0,.02,0],[0,-.17,0],.03,.02),Jn(e,0,-.2,-.012,.025,.02,.034)]),y}),d=0,u=0,p=0,x=0;return r.pose=(g,m,y)=>{let v=1-Math.exp(-m*8),_=g.mood==="alert"||g.mood==="uneasy",S=g.mood==="working",M=g.mood==="lying down",T=g.swimming?2.4:g.pace||0;d+=m*(T?5+T*3.1:0),u+=((M?1:0)-u)*(1-Math.exp(-m*3)),p+=((_?1:0)-p)*v,x+=((g.mood==="here"&&Math.sin(y*.6)>.75?.42:0)-x)*v,s.position.y=-.135*u+Math.abs(Math.sin(d))*Math.min(.045,T*.008)+.004*Math.sin(y*2.2),f.forEach((b,w)=>{b.rotation.x=Math.min(.75,T*.17)*Math.sin(d+(w===0||w===3?0:Math.PI))+u*(w<2?1.45:-1.45)}),c.rotation.set(g.mood==="uneasy"?-.25:g.mood==="reporting"?.45:S?-.6+.12*Math.sin(y*6):-.42*u+.1*p+.05*Math.sin(y*.9),0,x),c.position.y=.35-.05*u,h[0].rotation.set(.1-.15*p,0,.35-.3*p),n!==null?h[1].rotation.set(.1-.15*p,0,-.35+.3*p):h[1].rotation.set(-1.5+1.15*p+.12*Math.sin(d),0,-.5+.2*p);let E=g.mood==="happy"?17:_?0:M?3:9;n!==null?a.rotation.set(g.mood==="uneasy"?1.25:2.1,0,.12*Math.sin(d*.5)):a.rotation.set(g.mood==="uneasy"?1.7:u*.9,0,_?0:(g.mood==="happy"?.85:.42)*Math.sin(y*E)),s.rotation.z=g.mood==="happy"?.09*Math.sin(y*17):0},r}function Vh(){let n=null;return{hear(t,e){let i=e-t;n===null||Math.abs(i-n)>5e3?n=i:n=i<n?n+(i-n)*.25:n+Math.min(1,(i-n)*.005)},then:t=>t-(n??0)-800}}function Bh(n=14,t=n){let e=[],i=-1/0,r=-1/0;return{get last(){return e.at(-1)},push(s,o){if(s<=i)return;i=s;let a=e.at(-1),c={t:s,x:o.x,y:o.y??0,z:o.z,yaw:o.yaw??0,d:o};if(!a)return void(e=[c]);let l=Math.hypot(c.x-a.x,c.z-a.z);if(l>45)return void(e=[c]);let h=s-a.t>1200;(h||r>a.t)&&e.push({...a,t:Math.max(h?s-250:0,r,a.t+1)}),c.t=Math.min(s+2500,Math.max(s,e.at(-1).t+1,e.at(-1).t+l/(h?t:n)*1e3)),c.t<=e.at(-1).t&&(c.t=e.at(-1).t+1),e.push(c),e.length>24&&e.shift()},read(s){if(!e.length)return null;for(r=s;e.length>3&&e[2].t<s;)e.shift();let o=e.findIndex(x=>x.t>s);if(o<=0){let x=o===0?e[0]:e.at(-1);return{...x.d,x:x.x,y:x.y,z:x.z,yaw:x.yaw,pace:0}}let a=e[o-1],c=e[o],l=c.t-a.t,h=(s-a.t)/l,f=(x,g,m,y)=>{let v=g&&(m[x]-g[x])/(m.t-g.t),_=y&&(y[x]-m[x])/(y.t-m.t);return g===void 0?_:y===void 0?v:v*_<=0?0:2*v*_/(v+_)},d={...a.d},u=0,p=0;for(let x of["x","y","z"]){let g=f(x,e[o-2],a,c)*l,m=f(x,a,c,e[o+1])*l,y=c[x]-a[x];d[x]=a[x]+g*h+(3*y-2*g-m)*h*h+(g+m-2*y)*h*h*h;let v=(g+2*(3*y-2*g-m)*h+3*(g+m-2*y)*h*h)/l*1e3;x==="x"&&(u=v),x==="z"&&(p=v)}return d.yaw=a.yaw+Math.atan2(Math.sin(c.yaw-a.yaw),Math.cos(c.yaw-a.yaw))*h,d.pace=Math.hypot(u,p),d}}}function Tn(n){let t=Vh(),e=new Map,i=-1/0;return{feed(r,s,o=performance.now()){if(s<i-5e3)e.clear();else if(s<i+100)return;i=s,t.hear(s,o);let a=new Set;for(let c of r){a.add(c.id),e.has(c.id)||e.set(c.id,{track:Bh(n)});let l=e.get(c.id);l.gone&&Object.assign(l,{track:Bh(n),gone:null}),l.track.push(s,c)}for(let[c,l]of e)a.has(c)||(l.gone??=s)},list(r=performance.now()){let s=t.then(r),o=[];for(let[a,c]of e)c.gone&&s>c.gone?e.delete(a):o.push(c.track.read(s));return o}}}function gg(n,t,e){let i=new Map,r=Tn(),s=[],o=0,a=()=>s.find(l=>Math.hypot(l.x-t.x,l.z-t.z)<2.2);function c(l,h){let f=!1,d=new Set;s=r.list();for(let u of s){d.add(u.id);let p=i.get(u.id);p||(p=Oh(),p.position.set(u.x,u.y,u.z),p.rotation.y=u.yaw,i.set(u.id,p),n.add(p)),p.position.x=u.x,p.position.z=u.z,p.position.y=u.swimming?u.y+.03*Math.sin(h*5):e(p.position.x,p.position.z);let x=Math.atan2(Math.sin(u.yaw-p.rotation.y),Math.cos(u.yaw-p.rotation.y));p.rotation.y+=It(x,-1.5,1.5)*(1-Math.exp(-l*8));let g=Math.hypot(p.position.x-t.x,p.position.z-t.z);p.visible=g<160,f||=g<80,p.visible&&p.pose(u,l,h)}for(let[u,p]of i)d.has(u)||(n.remove(p),i.delete(u));o=f?Math.floor(h*4):0}return{update:(l,h=performance.now())=>r.feed(l||[],h),draw:c,near:a,get stamp(){return o}}}var Ir=.32,Ha=new Map,Je=new Map;function us(n,t,e,i=!1){let r=[],s=Math.floor((n-e)/Pe),o=Math.floor((t-e)/Pe),a=Math.floor((n+e)/Pe),c=Math.floor((t+e)/Pe);for(let l=s;l<=a;l++)for(let h=o;h<=c;h++){let f=l+","+h,d=Ha.get(f);d||(d=ks(l,h),Ha.size>=32&&Ha.delete(Ha.keys().next().value),Ha.set(f,d));for(let u of d)Math.abs(u.x-n)<=e&&Math.abs(u.z-t)<=e&&(i||!Je.has(u.id))&&r.push(u)}return r}function Gh(n,t,e,i,r,s){let o=i*i+r*r,a=1,c=null;if(o>1e-14)for(let l of n){let h=l.x-t,f=l.z-e,d=h*i+f*r;if(d<=0)continue;let u=l.radius+s,p=h*r-f*i,x=u*u*o-p*p;if(x<=0)continue;let g=(d-Math.sqrt(x))/o;g<a&&(a=Math.max(0,g),c=l)}return{fraction:a,tree:c}}function xg(n,t,e,i,r,s,o){for(let a of n){let c=a.w+s,l=a.d+s,h=a.x-t,f=a.z-e,d=(h-Math.sign(i)*c)/i,u=(f-Math.sign(r)*l)/r;i&&d>=0&&d<o&&Math.abs(f-r*d)<=l&&(o=d),r&&u>=0&&u<o&&Math.abs(h-i*u)<=c&&(o=u)}return o}function yg(n,t,e,i,r){let s=us(n,t,Math.hypot(e,i)+1);return Gh(s,n,t,e,i,Ir).fraction===1&&xg(r,n,t,e,i,Ir,1)===1}function vg(n,t,e,i,r=[]){let s=Gh(us(n,t,Math.hypot(e,i)+.6),n,t,e,i,.19).fraction;return xg(r,n,t,e,i,.19,s)}function XS(n,t,e,i){let r=n.x,s=n.z,o=t,a=e;for(let c of i){let l=c.w+Ir,h=c.d+Ir;Math.abs(c.x-r)>=l&&Math.abs(c.x-r-o)<l&&Math.abs(c.z-s)<h&&(o=0),Math.abs(c.z-s)>=h&&Math.abs(c.z-s-a)<h&&Math.abs(c.x-r-o)<l&&(a=0)}return[o,a]}function qS(n,t){let e=0;if(!t.airborne&&!t.swimming){let i=Ul(t.x,t.z);if(i>.74){let r=Z(t.x,t.z);r>.75&&r<85&&(e=.16*ve(.74,.96,i))}}for(let i of n){let r=Math.hypot(i.x-t.x,i.z-t.z),s=i.size*.18+.32;if(r>=s)continue;let o=(t.airborne?t.y:Z(t.x,t.z))+1.78-.54*(t.crouch||0),a=i.y+.125*i.size,c=ve(a-.35,a+.35,o);e=Math.max(e,.41*c*(1-ve(i.radius+Ir,s,r)))}return e}function Di(n,t,e,i=[],r=()=>!1){let s=Math.hypot(t,e),o=us(n.x,n.z,s+3.6),a=Math.ceil(s/.2),c=n.x,l=n.z,h=!1,f=0,d=!1,u=!1;for(let p=0;p<a;p++){let x=r(n.x,n.z)?0:qS(o,n);u||=x>0;let g=t*(1-x)/a,m=e*(1-x)/a;for(let y=0;y<3;y++){let{fraction:v,tree:_}=Gh(o,n.x,n.z,g,m,Ir),S=_?Math.max(0,v-1e-6):1,[M,T]=XS(n,g*S,m*S,i);if(M!==g*S||T!==m*S){h=!0,d=!0,Gh(o,n.x,n.z,M,T,Ir).tree||(n.x+=M,n.z+=T,f+=Math.hypot(M,T));break}if(n.x+=g*S,n.z+=m*S,f+=Math.hypot(g,m)*S,!_)break;d=!0;let E=n.x-_.x,b=n.z-_.z,w=(m*E-g*b)*(1-S)/(E*E+b*b);if(g=-b*w,m=E*w,g*g+m*m<1e-14)break}}return!d&&!u&&(n.x=c+t,n.z=l+e,f=s),{distance:f,blocked:d,slowed:u,wall:h}}var Hh=us;function rn(n,t,e=1.8,i=!1){let r=null,s=e;for(let o of us(n,t,e+.5,i)){let a=Math.hypot(o.x-n,o.z-t)-o.radius;a<s&&(s=a,r=o)}return r}function _g(n){let t=us(n.x,n.z,4),e=(i,r)=>t.every(s=>Math.hypot(s.x-i,s.z-r)>=s.radius+Ir);if(e(n.x,n.z))return n;for(let i=.1;i<=3;i+=.1)for(let r=0;r<24;r++){let s=r*Math.PI/12+n.yaw,o=n.x+i*Math.sin(s),a=n.z+i*Math.cos(s);if(e(o,a)&&Z(o,a)>.4)return{...n,x:o,z:a}}return n}function bo(n,t,e,i=1.31,r=1.43){let s=Math.cos(e),o=Math.sin(e);return us(n,t,2.4).every(a=>{let c=a.x-n,l=a.z-t,h=Math.max(0,Math.abs(s*c-o*l)-i),f=Math.max(0,Math.abs(o*c+s*l)-r);return Math.hypot(h,f)>a.radius})}var Kn=5,fs=(n,t)=>{let e=Z(n,t);return e>.7&&e<82};function ld(n,t){let e=y=>[Math.round(y.x/Kn),Math.round(y.z/Kn)],[i,r]=e(n),[s,o]=e(t),a=14,c=Math.min(i,s)-a,l=Math.max(i,s)+a,h=Math.min(r,o)-a,f=Math.max(r,o)+a,d=(y,v)=>y+","+v,u=new Map([[d(i,r),0]]),p=new Map,x=[[0,i,r]],g=new Set;for(;x.length;){let y=0;for(let M=1;M<x.length;M++)x[M][0]<x[y][0]&&(y=M);let[,v,_]=x.splice(y,1)[0],S=d(v,_);if(!g.has(S)){if(g.add(S),v===s&&_===o)break;for(let M=-1;M<=1;M++)for(let T=-1;T<=1;T++){let E=v+M,b=_+T,w=d(E,b);if(!M&&!T||E<c||E>l||b<h||b>f||g.has(w)||!fs(E*Kn,b*Kn))continue;let I=Math.hypot(M,T)*Kn,C=Math.abs(Z(E*Kn,b*Kn)-Z(v*Kn,_*Kn))/I,z=u.get(S)+I*(1+9*C*C);z<(u.get(w)??1/0)&&(u.set(w,z),p.set(w,[v,_]),x.push([z+Math.hypot(E-s,b-o)*Kn,E,b]))}}}let m=[{x:t.x,z:t.z}];for(let y=p.get(d(s,o));y;y=p.get(d(...y)))m.unshift({x:y[0]*Kn,z:y[1]*Kn});return m[0]=m.length>1?{x:n.x,z:n.z}:m[0],YS(m)}function YS(n){for(let t=0;t<3;t++)n=n.map((e,i)=>i&&i<n.length-1?{x:(n[i-1].x+2*e.x+n[i+1].x)/4,z:(n[i-1].z+2*e.z+n[i+1].z)/4}:e);return n.map((t,e)=>{let i=e&&e<n.length-1&&rn(t.x,t.z,.8,!0);if(!i)return t;let r=Math.hypot(t.x-i.x,t.z-i.z)||1,s=i.radius+1;return{x:i.x+(t.x-i.x)/r*s,z:i.z+(t.z-i.z)/r*s}})}var wg={x:-8,z:100},So=[{x:-8,z:206},{x:-38,z:238}],bg=n=>n===void 0?"feed":n<4.5||n>=22?"night":n<10||n>=16?"feed":"bed",ZS,Wh=()=>ZS||=So.map(n=>ld(wg,n)),Sg=[{kind:"doe",room:.85,bold:!0,mark:!0},{kind:"doe",room:1.1,mother:!0},{kind:"buck",room:1.2},{kind:"doe",room:1.4},{kind:"fawn",room:1}],cd=.25,Tg=90,ud=-.4;function Ag(n,t,e=1){let i=n<0?me(38,60,n/ud):me(38,10,n);return e*i*It(.55+.107*t,.55,1.8)}function Xh(n,t,e,i){let r=Math.hypot(e-n,i-t);if(r>Tg||r>45&&en((n+e)/2,(t+i)/2)>.54)return!1;let s=Math.max(0,Z(n,t))+1.4,o=Math.max(0,Z(e,i))+1.4,a=Math.ceil(r/4);for(let c=1;c<a;c++){let l=c/a;if(Z(me(n,e,l),me(t,i,l))>me(s,o,l))return!1}return!0}var $S=(n,t)=>n<8+3*Math.min(t,9);function JS(n,t){let e=n.x;for(;e<n.x+160&&Z(e+.5,t)>0;)e+=.5;for(;Z(e+.02,t)>0;)e+=.02;return{x:e,z:t}}function Eg({home:n=wg,seed:t=947,known:e=[],hour:i}={}){let r={home:n,at:n,part:"feed",bed:0,seed:t>>>0,left:0,alarm:0,walls:[],known:new Map(e.map(([s,o])=>[s,It(Number(o)||0,ud,1)])),seen:new Map};return r.thirst=150+200*Wa(r),r.interest=30+60*Wa(r),r.deer=Sg.map((s,o)=>{let a=n.x+Math.sin(o*2.4)*(4+2*o),c=n.z+Math.cos(o*2.4)*(4+2*o);return{...s,id:o,x:a,z:c,y:Z(a,c),yaw:o*1.7,pace:0,mood:"grazing",goal:null,wait:o*2,heed:10,errand:null,file:null,lying:!1,up:0,rest:0}}),KS(r,i)}function KS(n,t){let e=bg(t);if(n.alarm=0,n.startled=!1,e===n.part&&e==="feed")return n;n.part=e,n.at=e==="bed"?So[n.bed]:n.home;for(let i of n.deer){let r=e==="feed"?{x:n.at.x+Math.sin(i.id*2.4)*(4+2*i.id),z:n.at.z+Math.cos(i.id*2.4)*(4+2*i.id)}:Xa(n.at,i);Object.assign(i,r,{y:Z(r.x,r.z),goal:null,errand:null,file:null,lying:e!=="feed",mood:"grazing",rest:sn(n,120,900),up:0})}return n}function Xa(n,t){let e=Sg.findIndex(i=>i.mother);if(t.kind==="fawn"){let i=Xa(n,{id:e,kind:"doe"});return Mg(i.x,i.z,1.7)}return Mg(n.x,n.z,3.5+1.6*t.id,t.id*1.9)}function Mg(n,t,e,i=0){for(let r=0;r<16;r++){let s=i+(r%2?-1:1)*Math.ceil(r/2)*.4,o={x:n+Math.sin(s)*e,z:t+Math.cos(s)*e};if(fs(o.x,o.z)&&!rn(o.x,o.z,1))return o}return{x:n,z:t}}var jS=[1,4,0,3,2];function hd(n,t,e){n.at=t,e||=ld(n.deer[1],t);for(let i of n.deer){let r=0;e.forEach((s,o)=>{Math.hypot(s.x-i.x,s.z-i.z)<Math.hypot(e[r].x-i.x,e[r].z-i.z)-.01&&(r=o)}),Object.assign(i,{file:{way:e,n:r,delay:jS.indexOf(i.id)*5+sn(n,0,2),time:60},goal:null,errand:null,lying:!1,up:0})}}function QS(n,t){if(t===n.part)return;let e=n.part;n.part=t,t==="bed"?hd(n,So[n.bed],Wh()[n.bed]):e==="bed"&&(hd(n,n.home,Wh()[n.bed].toReversed()),n.thirst=20)}function Wa(n){return n.seed=Math.imul(n.seed,1664525)+1013904223>>>0,n.seed/4294967296}var sn=(n,t,e)=>t+(e-t)*Wa(n),t2=.1;function ds(n,t,e,i,r,s,o=!1){let a=Math.atan2(t,e),c=Z(n.x,n.z),l=o?0:Math.min(4,i),h=(f,d)=>fs(f,d)||o&&Z(f,d)>-.05||Z(f,d)>c&&c<.8;for(let f of[0,.5,-.5,1,-1,1.6,-1.6,2.4,-2.4]){let d=a+f,u=Math.sin(d),p=Math.cos(d);if(!(!h(n.x+u*l,n.z+p*l)&&l)&&h(n.x+u*i*r,n.z+p*i*r)){Di(n,u*i*r,p*i*r,s),n.y=Z(n.x,n.z),n.yaw=Math.atan2(-u,-p),n.pace=i;return}}}function e2(n,t,e){let i=new Set,r=new Map,s=null;for(let o of n.deer)o.sensed=null;for(let o of t){let a=o.id??o.key;i.add(a);let c=n.seen.get(a);c||n.seen.set(a,c={x:o.x,z:o.z,pace:0,rest:0});let l=Math.hypot(o.x-c.x,o.z-c.z);c.pace=l>40?0:c.pace+(l/e-c.pace)*(1-Math.exp(-e/2)),c.x=o.x,c.z=o.z,c.rest=o.seated&&c.pace<.6?c.rest+e:0;let h=me(1,.65,It(c.rest/600));if(o.under)continue;let f=n.known.get(o.key)||0,d=1/0,u=1/0;for(let p of n.deer){let x=Math.hypot(o.x-p.x,o.z-p.z);x>Tg||!$S(x,c.pace)&&!Xh(p.x,p.z,o.x,o.z)||(x<60&&(!p.sensed||x<p.sensed.d)&&(p.sensed={key:o.key,x:o.x,z:o.z,d:x,pace:c.pace,familiar:f}),d=Math.min(d,x),u=Math.min(u,x-Ag(f,c.pace,p.room)*h*(p.lying?.8:1)))}d!==1/0&&(u<0?((!s||u<s.margin)&&(s={...o,margin:u}),r.set(o.key,Math.min(r.get(o.key)??0,c.pace>5?-.15:-.08))):c.pace<.6&&d<75&&!r.has(o.key)&&r.set(o.key,e/480))}if(n.alarm<=0)for(let[o,a]of r)n.known.set(o,It((n.known.get(o)||0)+a,ud,1));for(let o of n.seen.keys())i.has(o)||n.seen.delete(o);return s}function n2(n,t,e){if(t.mood="grazing",t.lying){if((t.rest-=e)>0)return;t.lying=!1,t.up=sn(n,50,110),t.wait=sn(n,8,20)}let i=Xa(n.at,t);if((t.up-=e)>0&&Math.hypot(i.x-t.x,i.z-t.z)<9){if(t.goal){let a=t.goal.x-t.x,c=t.goal.z-t.z;Math.hypot(a,c)<.5||(t.goal.time-=e)<0?t.goal=null:ds(t,a,c,.6,e,n.walls)}else if((t.wait-=e)<0){let a=Wa(n)*Math.PI*2;t.goal={x:i.x+Math.sin(a)*3,z:i.z+Math.cos(a)*3,time:12},t.wait=sn(n,10,25)}return}let r=i.x-t.x,s=i.z-t.z,o=Math.hypot(r,s);if(o>.4&&t.up>-45)return ds(t,r,s,Math.min(.9,o/e),e,n.walls);t.goal=null,t.lying=!0,t.rest=n.part==="night"?sn(n,240,600):sn(n,480,1e3)}function i2(n,t){let e=Wa(n)*Math.PI*2,i=t.kind==="fawn"&&n.deer.find(l=>l.mother),r=n.at.x-t.x,s=n.at.z-t.z,o=Math.hypot(r,s);t.wait=sn(n,6,18);let a,c;if(i)a=i.x+Math.sin(e)*2.5,c=i.z+Math.cos(e)*2.5,t.wait*=.4;else if(o>18){let l=Math.min(14,o)/o;a=t.x+r*l+Math.sin(e)*3,c=t.z+s*l+Math.cos(e)*3,t.wait*=.3}else{let l=sn(n,3,14);a=n.at.x+Math.sin(e)*l,c=n.at.z+Math.cos(e)*l}fs(a,c)&&(t.goal={x:a,z:c,time:30})}function r2(n,t,e,i){n.alarm<=0&&QS(n,bg(i));let r=e2(n,t,e);r?(n.alarm=sn(n,3.5,5),n.from={x:r.x,z:r.z},n.thirst=Math.max(n.thirst,90),n.startled=!0):n.alarm=Math.max(0,n.alarm-e),n.startled&&n.alarm<=0&&(n.startled=!1,n.part==="bed"&&hd(n,So[n.bed=1-n.bed]));let s=n.deer.some(a=>a.file);if(n.alarm<=0&&n.part==="feed"&&!s&&(n.thirst-=e)<0){n.thirst=sn(n,420,780);for(let a of n.deer){let c=JS(n.home,n.home.z+(a.id-2)*3.2);a.errand={...c,delay:sn(n,0,9),drink:sn(n,20,45),time:240},a.goal=null}}n.interest-=e,n.interest<-45&&(n.interest=sn(n,120,360));let o=n.deer.find(a=>a.sensed&&a.heed>0);for(let a of n.deer){if(a.pace=0,a.facing=null,n.alarm>0){a.mood="leaving",a.goal=a.errand=a.file=null,a.lying=!1,a.up=sn(n,40,120),a.wait=sn(n,2,6),ds(a,a.x-n.from.x,a.z-n.from.z,a.kind==="fawn"?9.8:10.4,e,n.walls);continue}let c=a.sensed,l=c||o!==a&&o;if(a.heed=l?a.heed-e*(c?.pace>2&&a.heed>0?.3:1):Math.min(a.heed+e,8+a.id),c?.pace>2&&a.heed<-6&&(a.heed=sn(n,4,9)),l&&a.heed>0){a.mood=c?"watching":"alert",a.facing=c?c.key:null,a.lying||(a.yaw=Math.atan2(a.x-l.x,a.z-l.z));continue}if(a.file){let h=a.file,f=h.way[h.n];if(a.mood="grazing",(h.delay-=e)>0)continue;let d=f.x-a.x,u=f.z-a.z;Math.hypot(d,u)<1.6||(h.time-=e)<0?(h.time=30,++h.n>=h.way.length&&(a.file=null)):ds(a,d,u,a.kind==="fawn"?1.25:1.15,e,n.walls);continue}if(n.part!=="feed"){n2(n,a,e);continue}if(a.lying=!1,a.errand){let h=a.errand,f=h.x-a.x,d=h.z-a.z;if(a.mood="grazing",(h.delay-=e)>0)continue;(h.time-=e)<0?a.errand=null:Math.hypot(f,d)>t2?ds(a,f,d,Math.min(1.2,Math.hypot(f,d)/e),e,n.walls,Math.hypot(f,d)<6):(a.mood="drinking",a.yaw=-Math.PI/2,(h.drink-=e)<0&&(a.errand=null));continue}if(a.bold&&n.interest<0&&c&&c.familiar>.7&&c.pace<.2&&c.d<40){let h=c.x-a.x,f=c.z-a.z;a.facing=c.key,c.d>Ag(c.familiar,0,1.4)+2?(a.mood="approaching",ds(a,h,f,.7,e,n.walls)):(a.mood="watching",a.yaw=Math.atan2(-h,-f));continue}if(a.mood="grazing",a.goal){let h=a.goal.x-a.x,f=a.goal.z-a.z;Math.hypot(h,f)<.8||(a.goal.time-=e)<0?a.goal=null:ds(a,h,f,.8,e,n.walls)}else(a.wait-=e)<0&&i2(n,a)}}function Cg(n,t,e,i){for(n.left=Math.min(10,n.left+Math.max(0,e));n.left>=cd;)r2(n,t,cd,i),n.left-=cd}var Rg=(n,t)=>n.known.delete(t);var Ig=n=>[...n.known].map(([t,e])=>[t,Math.round(e*1e3)/1e3]),Pg=n=>n.deer.map(({id:t,kind:e,mark:i,x:r,z:s,y:o,yaw:a,pace:c,mood:l,lying:h})=>({id:t,kind:e,mark:i,x:r,z:s,y:o,yaw:a,pace:c,mood:l,...h&&{lying:h}}));var s2=[.24,.17,.1];function o2(n){let t=[],e=[],i=[],r=0;for(let s=1;s<n.length;s++){let o=n[s-1],a=n[s],c=Math.hypot(a.x-o.x,a.z-o.z),l=Math.max(1,Math.ceil(c/.8)),h=(a.z-o.z)/(c||1),f=-(a.x-o.x)/(c||1);for(let d=s===1?0:1;d<=l;d++){let u=o.x+(a.x-o.x)*d/l,p=o.z+(a.z-o.z)*d/l,x=Math.min(1,Math.min(r,400)/14),g=(.6+.35*Oe(u*.21,p*.21))*x,m=.22+.1*Oe(u*.6+9,p*.6);r+=c/l;for(let[v,_]of[[-m*2.1,0],[0,g],[m*2.1,0]]){let S=u+h*v,M=p+f*v;t.push(S,Z(S,M)+.06,M),e.push(...s2,_)}let y=t.length/3/3-1;if(y){let v=(y-1)*3;for(let _ of[0,1])i.push(v+_,v+_+1,v+_+3,v+_+1,v+_+4,v+_+3)}}}return[t,e,i]}function a2({x:n,z:t},e){let i=[n,Z(n,t)+.04,t],r=[.42,.37,.2,.5],s=[],o=18;for(let a=0;a<o;a++){let c=a/o*Math.PI*2,l=e*(.85+.25*Oe(n+Math.cos(c)*2,t+Math.sin(c)*2)),h=n+Math.cos(c)*l*1.35,f=t+Math.sin(c)*l;i.push(h,Z(h,f)+.04,f),r.push(.42,.37,.2,0),s.push(0,1+(a+1)%o,1+a)}return[i,r,s]}function zg(n){let t=new te({vertexColors:!0,transparent:!0,depthWrite:!1,roughness:1,polygonOffset:!0,polygonOffsetFactor:-8,polygonOffsetUnits:-8,side:Le}),e=([i,r,s])=>{let o=new ue;o.setAttribute("position",new Xt(i,3)),o.setAttribute("color",new Xt(r,4)),o.setIndex(s),o.computeVertexNormals();let a=new vt(o,t);a.layers.set(1),n.add(a)};for(let i of Wh())e(o2(i));for(let i of So)for(let[r,s]of["doe","doe","buck","doe","fawn"].entries())e(a2(Xa(i,{id:r,kind:s}),s==="fawn"?.42:.68))}var ps=.25,dd=[{x:13,z:15},{x:-9,z:78},{x:16,z:110}],l2=[[-6.5,-3.7],[8.6,-3.7],[1.9,12.6],[-13.5,129],[-9.9,143.5]],c2,h2=()=>c2||=l2.map(([n,t])=>rn(n,t,1.5)).filter(Boolean);function Dg(n,t,e){return n==="squirrel"?t>=6&&t<18.5:t>=5&&t<9.5||t>=16&&t<21.5?!0:e%2===0}var Lg=n=>(n.seed=Math.imul(n.seed,1664525)+1013904223>>>0)/4294967296,Ke=(n,t,e)=>t+(e-t)*Lg(n);function kg({hour:n=12,seed:t=412}={}){let e={seed:t,left:0,walls:[],seen:new Map,hour:n,snacks:[],tossed:0,fires:[],others:[]};return e.animals=[...dd.flatMap((i,r)=>[0,1].map(s=>({kind:"rabbit",home:i,n:s,id:`rabbit-${r}-${s}`}))),...h2().map((i,r)=>({kind:"squirrel",home:i,n:r,id:"squirrel-"+r}))],u2(e,n)}function u2(n,t){n.hour=t;for(let e of n.animals)Object.assign(e,{...Ng(n,e)||e.home,yaw:Ke(n,0,6),pace:0,up:0,mood:"feeding",goal:null,wait:Ke(n,0,8),heed:0,fear:null,after:null,treat:0}),e.hidden=!Dg(e.kind,t,e.n),e.hidden&&Ug(e),e.y=Z(e.x,e.z);return n}var Ug=n=>Object.assign(n,{x:n.home.x,z:n.home.z,pace:0,up:0,goal:null});function Ng(n,t){let[e,i]=t.kind==="rabbit"?[1.5,8]:[1.4,6];for(let r=0;r<8;r++){let s=Ke(n,0,Math.PI*2),o=Ke(n,e,i),a=t.home.x+Math.sin(s)*o,c=t.home.z+Math.cos(s)*o;if(fs(a,c)&&!rn(a,c,.5))return{x:a,z:c}}return null}var f2=300,d2=12;function Fg(n,t){if(t.under||t.swimming||t.airborne)return"Find your feet first";if(n.snacks.length>=d2)return"There are plenty on the ground already";let e=Ke(n,2.2,3),i=Ke(n,-.2,.2);for(let r of[0,.6,-.6,1.2,-1.2,1.9,-1.9,2.6,-2.6,Math.PI]){let s=t.yaw+i+r,o=t.x-Math.sin(s)*e,a=t.z-Math.cos(s)*e;if(!(Z(o,a)<.3||rn(o,a,.35)||n.fires.some(c=>Math.hypot(c.x-o,c.z-a)<1.5)))return n.snacks.push({id:"snack-"+ ++n.tossed,x:o,z:a,left:f2}),"You toss a marshmallow. Now keep still"}return"It would only float away. Find some dry ground"}function p2(n,t,e){let i=null;for(let r of n.snacks){let s=Math.hypot(r.x-t.x,r.z-t.z);s>13||i&&s>=i.d||e.some(o=>o.pace>.5&&Math.hypot(o.x-r.x,o.z-r.z)<9)||n.animals.some(o=>o!==t&&o.after===r.id)||(i={s:r,d:s})}return i?.s??null}function m2(n,t){let e=null;for(let i of t){let r=Math.hypot(i.x-n.x,i.z-n.z);if(r>26)continue;let s=n.kind==="rabbit",o=n.after&&i.pace<.5?.9:i.dog?i.pace>.4?7.5:3:((s?4.4:3.2)+1.05*Math.min(9,i.pace))*i.ease,a=r-o;(!e||a<e.margin)&&(e={...i,d:r,margin:a})}return e}function fd(n,t,e,i,r){let s=e.x-t.x,o=e.z-t.z,a=Math.hypot(s,o);if(a<.05)return a;let c=Math.min(a,i*r),l=t.x,h=t.z;return Di(t,s/a*c,o/a*c,n.walls),t.yaw=Math.atan2(-s,-o),t.pace=Math.hypot(t.x-l,t.z-h)/r,Math.hypot(e.x-t.x,e.z-t.z)}function g2(n,t,e){for(let i of n.animals){i.pace=0;let r=Dg(i.kind,n.hour,i.n),s=m2(i,t);if(i.hidden){if((i.wait-=e)<0&&r&&!(s&&s.margin<3)&&(Object.assign(i,{hidden:!1,mood:"watchful",heed:4,wait:0}),i.kind==="squirrel")){let f=Ke(n,0,Math.PI*2);Object.assign(i,{x:i.home.x+Math.sin(f)*(i.home.radius+.05),z:i.home.z+Math.cos(f)*(i.home.radius+.05),yaw:f,up:5,mood:"coming down",den:i.home}),i.y=Z(i.home.x,i.home.z)+i.up}continue}if(i.kind==="squirrel"&&i.up>0){y2(n,i,s,e);continue}if(i.mood!=="bolting"&&(s&&s.margin<0||!r)&&(i.fear=s&&s.margin<0?s.id:null,i.mood=i.fear?"bolting":"going home",i.goal=i.after=null,i.den=i.fear&&i.kind==="squirrel"?x2(i,s):i.home),i.mood==="bolting"||i.mood==="going home"){let f=i.mood==="bolting"?i.kind==="rabbit"?8.5:7:1.4,d=i.den.radius??0;i.zig=((i.zig||0)+e*7)%(Math.PI*2);let u=Math.hypot(i.den.x-i.x,i.den.z-i.z),p=i.kind==="rabbit"&&i.fear&&u>2.5?Math.sin(i.zig)*1.1:0,x=(i.den.x-i.x)/(u||1),g=(i.den.z-i.z)/(u||1),m=i.fear&&s&&s.d<4.5&&u>1?(4.5-s.d)*1.6:0,y=Math.sign((s?.x-i.x)*g-(s?.z-i.z)*x)||1,v=m&&(s.x-i.x)*x+(s.z-i.z)*g>0?m:0,_={x:i.den.x+g*p,z:i.den.z-x*p};v&&Object.assign(_,{x:i.x+x*1.5-g*y*v,z:i.z+g*1.5+x*y*v}),fd(n,i,_,f,e);let S=Math.hypot(i.den.x-i.x,i.den.z-i.z);if(i.y=Z(i.x,i.z),i.long=(i.long||0)+e,S-d<.55||i.long>15){if(i.long=0,i.kind==="squirrel"){let M=Math.atan2(i.x-i.den.x,i.z-i.den.z);i.x=i.den.x+Math.sin(M)*(d+.05),i.z=i.den.z+Math.cos(M)*(d+.05),i.yaw=M,i.up=.1,i.top=i.fear||i.treat>0?Ke(n,1.9,2.8):6,i.wait=Ke(n,12,26),i.mood="climbing"}else Ug(i),i.hidden=!0,i.wait=i.fear?Ke(n,45,110):Ke(n,20,60);i.kind==="rabbit"&&(i.fear=null)}continue}let o=p2(n,i,t);if(i.after=o?.id??null,o){let f=Math.hypot(o.x-i.x,o.z-i.z);if(i.nerve=(i.nerve??0)-e,f<.3){if(n.snacks=n.snacks.filter(d=>d!==o),i.after=i.goal=null,i.treat=Ke(n,9,16),i.kind==="squirrel"){i.mood="going home",i.den=i.home;continue}}else if(i.nerve>0){i.mood="creeping",fd(n,i,o,1.7,e),i.y=Z(i.x,i.z);continue}else{i.mood="wondering",s&&(i.yaw=Math.atan2(i.x-s.x,i.z-s.z)),i.nerve<-Ke(n,.5,s&&s.d<4?3:1.6)&&(i.nerve=Ke(n,.4,.9));continue}}if(i.treat>0){i.treat-=e,i.mood="eating";continue}if(s&&s.margin<6&&i.heed>-5){if(i.heed-=e,i.heed>0){i.mood="watchful",i.yaw=Math.atan2(i.x-s.x,i.z-s.z);continue}}else(!s||s.margin>=6)&&(i.heed=Math.min(6,i.heed+e));if(i.goal){i.mood="feeding";let f=fd(n,i,i.goal,i.kind==="rabbit"?1.5:2.2,e);i.y=Z(i.x,i.z),(f<.2||(i.goal.time-=e)<0)&&(i.goal=null);continue}if((i.wait-=e)>0||(i.wait=Ke(n,2.5,9),i.mood=Lg(n)<.18?"washing":"feeding",i.mood==="washing"))continue;let a=Ng(n,i);if(!a)continue;let c=a.x-i.x,l=a.z-i.z,h=Math.min(1,Ke(n,.8,2.4)/(Math.hypot(c,l)||1));i.goal={x:i.x+c*h,z:i.z+l*h,time:4}}}function x2(n,t){let e=n.home,i=1/0;for(let r of Hh(n.x,n.z,9)){if(r.radius<.12||r.y<0)continue;let s=Math.hypot(r.x-n.x,r.z-n.z),o=Math.hypot(r.x-t.x,r.z-t.z),a=s+Math.max(0,s+2.5-o)*4-(Math.hypot(r.x-n.home.x,r.z-n.home.z)<.01?2:0);a<i&&(i=a,e=r)}return e}function y2(n,t,e,i){let r=Z(t.den.x,t.den.z);if(t.mood==="climbing"){if(t.up=Math.min(t.top,t.up+2.4*i),t.pace=2.4,t.up>=t.top){if(t.pace=0,t.treat>0)return t.mood="eating";if(!t.fear)return Object.assign(t,{hidden:!0,wait:Ke(n,20,60)},{x:t.home.x,z:t.home.z,up:0});t.mood="scolding"}}else if(t.mood==="eating")(t.treat-=i)<=0&&(t.mood="coming down");else if(t.mood==="scolding")(t.wait-=i)<0&&!(e&&e.margin<2)?t.mood="coming down":e&&(t.fear=e.id);else if(e&&e.margin<0)t.mood="climbing",t.wait=Ke(n,8,16);else if(t.up-=1.1*i,t.pace=1.1,t.up<=0){let s=Math.atan2(t.x-t.den.x,t.z-t.den.z),o=t.den.radius+.4;Object.assign(t,{up:0,x:t.den.x+Math.sin(s)*o,z:t.den.z+Math.cos(s)*o,mood:"feeding",fear:null,wait:1,heed:3})}t.y=me(Z(t.x,t.z),r,It(t.up))+t.up}function Og(n,t,e,i,r=n.hour){for(n.hour=r,n.left=Math.min(10,n.left+Math.max(0,i));n.left>=ps;){let s=new Set,o=[];for(let a of t){s.add(a.id);let c=n.seen.get(a.id);c||n.seen.set(a.id,c={x:a.x,z:a.z,pace:0,rest:0});let l=Math.hypot(a.x-c.x,a.z-c.z);c.pace=l>40?0:c.pace+(l/ps-c.pace)*(1-Math.exp(-ps/1.2)),c.x=a.x,c.z=a.z,c.rest=a.seated&&c.pace<.6?c.rest+ps:0,a.under||o.push({id:a.id,x:a.x,z:a.z,pace:c.pace,ease:me(1,.4,It(c.rest/300))})}for(let a of n.seen.keys())s.has(a)||n.seen.delete(a);for(let a of e)o.push({id:a.id,x:a.x,z:a.z,pace:a.pace,ease:1,dog:!0});n.others=o,n.snacks=n.snacks.filter(a=>(a.left-=ps)>0),g2(n,o,ps),n.left-=ps}}var Bg=n=>n.animals.filter(t=>!t.hidden).map(({id:t,kind:e,x:i,z:r,y:s,yaw:o,pace:a,mood:c,up:l,treat:h})=>({id:t,kind:e,x:i,z:r,y:s,yaw:o,pace:a,mood:c,up:l,...h>0&&{treat:!0}})),Vg=n=>n.snacks.map(({id:t,x:e,z:i})=>({id:t,x:e,z:i}));var v2=new te({vertexColors:!0,roughness:.95});function _2(n,t){let e=new wt(t),i=new Float32Array(n.attributes.position.count*3);for(let r=0;r<i.length;r+=3)e.toArray(i,r);return n.setAttribute("color",new xe(i,3)),n}var fe=(n,t,e,i,r,s,o)=>_2(new He(1,12,9),n).scale(r,s,o).translate(t,e,i);function ms(n,t){let e=new vt($n(t),v2);e.layers.set(1),n.add(e)}var gs=(n,t,e,i)=>{let r=new Mt;return r.position.set(t,e,i),n.add(r),r},Pr=9206370,M2=7168594,pd=15854816,To=1906452,zr=10112806,qh=15325629;function w2(){let n=new Mt,t=gs(n,0,.05,.07);ms(t,[fe(Pr,0,.06,0,.075,.08,.095),fe(Pr,0,.055,-.1,.06,.064,.085),fe(pd,0,.02,-.06,.05,.036,.1),fe(M2,0,.105,-.02,.05,.036,.1),fe(pd,0,.075,.1,.034,.034,.03),fe(Pr,-.05,-.028,-.03,.022,.02,.07),fe(Pr,.05,-.028,-.03,.022,.02,.07)]);let e=gs(t,0,0,-.15);ms(e,[fe(Pr,-.027,-.02,0,.014,.036,.016),fe(Pr,.027,-.02,0,.014,.036,.016)]);let i=gs(t,0,.1,-.17);i.name="head",ms(i,[fe(Pr,0,.012,-.01,.044,.046,.058),fe(pd,0,-.012,-.045,.026,.02,.024),fe(To,0,.002,-.069,.007,.006,.005),fe(To,-.038,.022,-.022,.009,.011,.011),fe(To,.038,.022,-.022,.009,.011,.011)]);let r=gs(i,0,.045,.015);ms(r,[-1,1].flatMap(c=>[fe(Pr,c*.02,.055,0,.014,.062,.009),fe(13213836,c*.02,.055,-.006,.008,.046,.006)])),n.scale.setScalar(1.25);let s=0,o=0,a=0;return n.pose=(c,l,h)=>{let f=c.mood==="bolting",d=1-Math.exp(-l*9);s+=l*(c.pace>.2?f?17:11:0);let u=c.pace>.2?Math.abs(Math.sin(s/2)):0;o+=((["watchful","washing","wondering","eating"].includes(c.mood)?.95:0)-o)*d,a+=((f?1.25:c.mood==="watchful"?-.1:.45)-a)*d,t.position.y=.05+u*(f?.15:.07),t.rotation.x=o+(u?.3*Math.cos(s/2):0),i.rotation.x=-o*.85+(c.mood==="feeding"&&!c.pace?-.45+.05*Math.sin(h*13):0)+(c.mood==="washing"?-.35+.16*Math.sin(h*11):0),r.rotation.x=a+(c.mood==="watchful"?.08*Math.sin(h*2.1):0),e.position.y=c.mood==="washing"?.06+.02*Math.sin(h*11):0},n}function b2(){let n=new Mt,t=gs(n,0,.035,.04);ms(t,[fe(zr,0,.035,0,.042,.046,.065),fe(zr,0,.035,-.07,.034,.036,.055),fe(qh,0,.012,-.04,.027,.022,.07),...[-1,1].flatMap(a=>[fe(zr,a*.034,0,.01,.014,.022,.03),fe(zr,a*.026,-.008,-.09,.009,.024,.011)])]);let e=gs(t,0,.066,-.115);e.name="head",ms(e,[fe(zr,0,0,-.005,.028,.027,.036),fe(qh,0,-.012,-.026,.015,.012,.015),fe(To,0,-.004,-.041,.005,.004,.004),fe(qh,-.022,.008,-.016,.009,.011,.011),fe(qh,.022,.008,-.016,.009,.011,.011),fe(To,-.026,.008,-.018,.007,.008,.008),fe(To,.026,.008,-.018,.007,.008,.008),fe(zr,-.017,.032,.008,.007,.015,.006),fe(zr,.017,.032,.008,.007,.015,.006)]);let i=gs(t,0,.04,.06);ms(i,Array.from({length:18},(a,c)=>{let l=c/17;return fe(l>.8?12085306:l>.5?10902062:zr,0,.03+.17*l,.03+.055*Math.sin(l*3.6),.02+.018*Math.sin(l*2.9),.03,.022+.014*Math.sin(l*2.9))})),n.scale.setScalar(1.45);let r=0,s=0,o=0;return n.pose=(a,c,l)=>{let h=1-Math.exp(-c*9),f=a.up>0;r+=c*(a.pace>.2?19:0);let d=a.pace>.2&&!f?Math.abs(Math.sin(r/2)):0;o+=((f?a.mood==="coming down"?-Math.PI/2:Math.PI/2:0)-o)*h,s+=((!f&&["watchful","washing","wondering"].includes(a.mood)?1.05:0)-s)*h,n.rotation.x=0,t.position.y=.035+d*.05,t.rotation.x=o+s+(d?.35*Math.cos(r/2):0),e.rotation.x=-s*.9+(a.mood==="feeding"&&!a.pace?-.4+.06*Math.sin(l*15):0)+(a.mood==="scolding"?.35:0)+(a.mood==="eating"?.25+.09*Math.sin(l*18):0),e.rotation.y=a.mood==="scolding"?.9*Math.sin(l*.9):0;let u=a.mood==="scolding"?Math.max(0,Math.sin(l*9))**3*(Math.sin(l*1.3)>-.5?1:0):0;i.rotation.x=(f?1.15:a.pace>.2?1.1:.05)-.75*u+.04*Math.sin(l*2)},n}function S2({x:n,z:t}){let e=new Mt,i=new vt(new Ji(.15,18),new Ue({color:854278}));i.rotation.x=-Math.PI/2+.35,i.scale.y=.75,i.position.set(0,.1,0);let r=new te({color:5980976,roughness:1});for(let[s,o,a,c,l]of[[0,-.17,.27,.13,.13],[-.18,-.03,.1,.085,.17],[.18,-.03,.1,.085,.17],[.05,.27,.25,.035,.16]]){let h=new vt(new He(1,10,8),r);h.position.set(s,.02,o),h.scale.set(a,c,l),e.add(h)}return e.add(i),e.position.set(n,Z(n,t),t),e.traverse(s=>s.layers.set(1)),e}var T2=new re(.026,.028,.042,12),A2=new te({color:16774894,roughness:1});function Gg(){let n=new vt(T2,A2);return n.layers.set(1),n}function Hg(n,t,e,i){let r=new Map,s=new Map,o=Tn(),a=[],c=null,l=[],h=0,f=null,d=()=>1;for(let u of dd)n.add(S2(u));return{start(u){u||(c=kg({hour:i()}))},update(u,p,x=performance.now()){u&&o.feed(u,x),p&&(a=p)},get solo(){return c},others:()=>c?.others??[],toss:()=>Fg(c,t),listen(u,p){f??=Bl(u),d=p},get stamp(){return h},draw(u,p){c&&(c.walls=e(),Og(c,[{id:"you",x:t.x,z:t.z,under:t.under,seated:Number.isFinite(t.sit)}],[],u,i()),o.feed(Bg(c),performance.now()-c.left*1e3),a=Vg(c));let x=new Set;l=o.list();let g=!1;for(let y of l){x.add(y.id);let v=r.get(y.id);v||(v=y.kind==="rabbit"?w2():b2(),v.position.set(y.x,y.y,y.z),v.rotation.y=y.yaw,r.set(y.id,v),n.add(v)),v.position.set(y.x,y.up>0?y.y:Z(y.x,y.z),y.z);let _=Math.atan2(Math.sin(y.yaw-v.rotation.y),Math.cos(y.yaw-v.rotation.y));v.rotation.y+=It(_,-1.5,1.5)*(1-Math.exp(-u*10));let S=Math.hypot(v.position.x-t.x,v.position.z-t.z);v.visible=S<75,g||=S<40,v.visible&&v.pose(y,u,p),v.held||(v.held=Gg(),v.held.scale.setScalar(.7),v.held.rotation.z=Math.PI/2,v.held.position.set(0,y.kind==="rabbit"?-.035:-.03,y.kind==="rabbit"?-.075:-.05),v.children[0].children.find(M=>M.name==="head").add(v.held)),v.held.visible=!!y.treat}let m=new Set(a.map(y=>y.id));for(let y of a){let v=s.get(y.id);v||(s.set(y.id,v=Gg()),v.rotation.y=y.x*7,v.rotation.z=y.z%2>1?Math.PI/2:0,v.fall=1,n.add(v)),v.fall=Math.max(0,v.fall-u*2.4);let _=1-v.fall;v.position.set(y.x,Z(y.x,y.z)+.03+(_<.6?1.1*(1-(_/.6)**2):.12*Math.sin((_-.6)/.4*Math.PI)),y.z)}for(let[y,v]of s)m.has(y)||(n.remove(v),s.delete(y));for(let[y,v]of r)x.has(y)||(n.remove(v),v.traverse(_=>_.geometry?.dispose()),r.delete(y));if(f){let[y]=l.filter(_=>_.mood==="scolding").sort((_,S)=>Math.hypot(_.x-t.x,_.z-t.z)-Math.hypot(S.x-t.x,S.z-t.z)),v=y&&Math.hypot(y.x-t.x,y.z-t.z)<45;Os(f,t,v?y:null,.5*d())}h=g?Math.floor(p*8):0}}}function md(n,t){let e=Math.ceil(Math.hypot(t.x-n.x,t.z-n.z)/3);for(let i=1;i<e;i++){let r=i/e;if(Z(me(n.x,t.x,r),me(n.z,t.z,r))>me(n.y,t.y,r))return!1}return!0}var Un={x:6,z:-36},E2=[[5.4,9.2],[16.4,19.2]],yd=n=>E2.some(([t,e])=>n>=t&&n<e),gd=.25,C2=26,R2=22,Yg=n=>(n.seed=Math.imul(n.seed,1664525)+1013904223>>>0)/4294967296,Dr=(n,t,e)=>t+(e-t)*Yg(n),Zg=(n,t)=>Z(n,t)<-.5;function $g({hour:n=12,seed:t=88}={}){let e={seed:t,left:0,mode:"away",t:0,wait:0};return e.ducks=[0,1,2,3,4].map(i=>({id:"duck-"+i,n:i,kind:i===0||i===3?"drake":"hen",x:0,z:0,y:0,yaw:0,pace:0,mood:"paddling",wait:0,goal:null})),I2(e,n)}function I2(n,t){n.wait=0,n.t=0,n.mode=yd(t)?"here":"away";for(let e of n.ducks)Object.assign(e,Yh(n),{y:0,yaw:Dr(n,0,6),pace:0,mood:"paddling",wait:Dr(n,0,6),goal:null});return n}function Yh(n,t=Un,e=13){for(let i=0;i<10;i++){let r=Dr(n,0,Math.PI*2),s=Dr(n,2,e),o=t.x+Math.sin(r)*s,a=t.z+Math.cos(r)*s;if(Zg(o,a)&&Math.hypot(o-Un.x,a-Un.z)<24)return{x:o,z:a}}return{x:Un.x,z:Un.z}}var xd=(n,t,e,i)=>(1-i)*(1-i)*n+2*i*(1-i)*t+i*i*e;function Wg(n,t){let e=(n.n%2?-1:1)*Math.ceil(n.n/2)*1.9*(1-t);return{x:xd(Un.x+190,Un.x-70,n.land.x,t)+e,y:Math.max(0,xd(52,24,0,t)),z:xd(Un.z-270,Un.z-170,n.land.z,t)+e*.6}}var Jg=n=>{let t=Z(n.x,n.z);return t>0?{...n,y:Math.max(n.y,t+Math.min(9,1+t*.6))}:n};function Xg(n,t,e){t=Jg(t);let i=t.x-n.x,r=t.z-n.z;Math.hypot(i,r)>.01&&(n.yaw=Math.atan2(-i,-r)),n.pace=Math.hypot(i,r)/e,Object.assign(n,t)}function qg(n,t){n.mode="going",n.t=0,n.heading=Dr(n,-.7,.7),n.rush=!!t;let e=n.ducks.map(i=>i.n);if(t){let i=s=>Math.hypot(s.x-t.x,s.z-t.z),r=[...n.ducks].sort((s,o)=>i(s)-i(o));n.heading=It(Math.atan2(r[0].x-t.x,t.z-r[0].z),-1.3,1.3),e=n.ducks.map(s=>r.indexOf(s)*.4)}n.ducks.forEach((i,r)=>i.turn=e[r]*.3),n.wait=t?Dr(n,240,420):0;for(let i of n.ducks)Object.assign(i,{mood:"flying",goal:null,from:{x:i.x,z:i.z}})}function P2(n,t,e,i){if(n.t+=e,n.mode==="away"){if(n.wait-=e,yd(i)&&n.wait<=0){n.mode="coming",n.t=0;for(let r of n.ducks)r.land=Yh(n,Un,8),Object.assign(r,Jg(Wg(r,0)),{mood:"flying"})}return}if(n.mode==="coming"){let r=0;for(let s of n.ducks){let o=It((n.t-s.n*.45)/C2);o>=1?(r++,s.mood==="flying"&&Object.assign(s,{mood:"landing",wait:1.6,y:0,x:s.land.x,z:s.land.z,pace:0})):Xg(s,Wg(s,o),e)}r===n.ducks.length&&(n.mode="here");return}if(n.mode==="going"){let r=0;for(let s of n.ducks){let o=Math.max(0,n.t-s.turn),a=(n.rush?6:3)*o+.42*o*o,c=n.heading+(s.n-2)*.03;o>=R2?r++:o>0&&Xg(s,{x:s.from.x+Math.sin(c)*a,z:s.from.z-Math.cos(c)*a,y:Math.max(0,(o-1)*1.1+.09*Math.max(0,o-1)**2)},e)}r===n.ducks.length&&(n.mode="away");return}if(!yd(i))return qg(n,!1);for(let r of n.ducks){r.pace=0,r.y=0;let s=null;for(let a of t){let c=Math.hypot(a.x-r.x,a.z-r.z),l=c-(5+1.1*Math.min(9,a.pace))*(a.dog?1:a.ease);(!s||l<s.margin)&&(s={...a,far:c,margin:l})}if(s&&s.margin<0){if(s.pace>5||s.far<3+1.2*s.pace)return qg(n,s);let a=r.x-s.x,c=r.z-s.z,l=Math.hypot(a,c)||1,h=r.x+a/l*4,f=r.z+c/l*4;r.goal=Zg(h,f)?{x:h,z:f}:Yh(n),r.mood="edging away"}if(r.goal){let a=r.goal.x-r.x,c=r.goal.z-r.z,l=Math.hypot(a,c);if(l<.3)r.goal=null;else{let h=Math.min(l,(r.mood==="edging away"?1.3:.55)*e);r.x+=a/l*h,r.z+=c/l*h,r.yaw=Math.atan2(-a,-c),r.pace=h/e;continue}}if((r.wait-=e)>0)continue;let o=Yg(n);r.mood=o<.45?"paddling":o<.75?"dabbling":o<.88?"preening":"resting",r.wait=r.mood==="dabbling"?Dr(n,3,7):Dr(n,5,14),r.mood==="paddling"&&(r.goal=Yh(n,n.ducks[0]===r?Un:{x:me(n.ducks[0].x,Un.x,.3),z:me(n.ducks[0].z,Un.z,.3)},9))}}function Kg(n,t,e,i){for(n.left=Math.min(10,n.left+Math.max(0,e));n.left>=gd;)P2(n,t,gd,i),n.left-=gd}var jg=n=>n.mode==="away"?[]:n.ducks.map(({id:t,kind:e,x:i,y:r,z:s,yaw:o,pace:a,mood:c})=>({id:t,kind:e,x:i,y:r,z:s,yaw:o,pace:a,mood:c}));var z2=new Aa(.85,1,40).rotateX(-Math.PI/2);function Zh(n){let t=[];return{add(e,i,r,s){let o=new vt(z2,new Ue({color:15267572,transparent:!0,opacity:.5,depthWrite:!1}));o.position.set(e,.03,i),o.renderOrder=2,o.layers.set(1),n.add(o),t.push({m:o,age:0,size:r,life:s})},draw(e){for(let i=t.length-1;i>=0;i--){let r=t[i],s=(r.age+=e)/r.life;s>=1?(n.remove(r.m),r.m.material.dispose(),t.splice(i,1)):(r.m.scale.setScalar(.15+r.size*s),r.m.material.opacity=.42*(1-s))}}}}var D2=new te({vertexColors:!0,roughness:.8});function L2(n,t){let e=new wt(t),i=new Float32Array(n.attributes.position.count*3);for(let r=0;r<i.length;r+=3)e.toArray(i,r);return n.setAttribute("color",new xe(i,3)),n}var An=(n,t,e,i,r,s,o)=>L2(new He(1,14,10),n).scale(r,s,o).translate(t,e,i),vd=(n,t)=>{let e=new vt($n(t),D2);return n.add(e),e},_d=(n,t,e,i)=>{let r=new Mt;return r.position.set(t,e,i),n.add(r),r};function k2(n){let t=new Mt,e=_d(t,0,.03,0),i=n==="drake",r=i?12170925:9071173,s=i?5910306:8215867,o=i?2054716:7295797;vd(e,[An(r,0,.045,.02,.105,.085,.2),An(s,0,.055,-.13,.088,.08,.085),An(i?7168597:6243881,0,.1,.04,.085,.045,.17),An(i?1645084:7032624,0,.075,.2,.05,.045,.06),An(i?15789282:11045474,0,.09,.255,.032,.018,.05)]);let a=_d(e,0,.1,-.17);vd(a,[An(o,0,.07,-.005,.034,.085,.036),...i?[An(16052712,0,.012,0,.041,.012,.043)]:[],An(o,0,.155,-.02,.043,.042,.055),An(i?14202428:12154415,0,.142,-.095,.021,.01,.042),An(986380,-.036,.166,-.04,.008,.009,.009),An(986380,.036,.166,-.04,.008,.009,.009)]);let c=[-1,1].map(u=>{let p=_d(e,u*.07,.1,-.03);return vd(p,[An(r,u*.15,0,.02,.16,.012,.085),An(i?7827551:6572588,u*.34,0,.045,.13,.009,.058),An(3100584,u*.17,.004,.085,.07,.01,.02)]),p});t.scale.setScalar(1.2);let l=0,h=0,f=0,d=0;return t.pose=(u,p,x)=>{let g=Number(u.id.slice(-1)),m=1-Math.exp(-p*6),y=u.mood==="flying",v=y&&u.y<9&&u.falling;l+=p*(v?9:34),h+=((y||u.mood==="landing"?1:0)-h)*m,c.forEach((_,S)=>{let M=S?1:-1;_.visible=h>.03,_.scale.x=Math.max(.05,h),_.rotation.z=M*(v||u.mood==="landing"?.45+.12*Math.sin(l):.15+.75*Math.sin(l+g))*h}),f+=((u.mood==="dabbling"?1:0)-f)*m*.6,d+=((u.mood==="preening"?1:0)-d)*m,e.rotation.x=-1.35*f+(u.mood==="landing"?.45:v?.3:0)+.05*f*Math.sin(x*4+g),e.position.y=.03+(y?0:.012*Math.sin(x*1.7+g*1.3))-.02*f,a.rotation.x=y?-.95*h:u.pace>.2?-.1+.07*Math.sin(x*6+g):u.mood==="resting"?.55:0,a.rotation.y=2.2*d+.15*d*Math.sin(x*9)},t}function Qg(n,t,e){let i=new Map,r=Tn(40),s=Zh(n),o=null,a=[],c=0,l=null,h=null,f=()=>1,d=!1,u=s.add;return{start(p){p||(o=$g({hour:e()}))},update(p,x=performance.now()){p&&r.feed(p,x)},listen(p,x){l??=Bl(p,"sounds/ducks.ogg",11),h=p,f=x},get stamp(){return c},draw(p,x,g){o&&(Kg(o,g(),p,e()),r.feed(jg(o),performance.now()-o.left*1e3));let m=new Set;a=r.list();let y=1/0,v={x:0,y:0,z:0};for(let M of a){m.add(M.id);let T=i.get(M.id);T||(T=k2(M.kind),T.position.set(M.x,M.y,M.z),T.rotation.y=M.yaw,i.set(M.id,T),n.add(T));let E=T.position.y;T.position.set(M.x,M.y,M.z);let b=Math.atan2(Math.sin(M.yaw-T.rotation.y),Math.cos(M.yaw-T.rotation.y));if(T.rotation.y+=It(b,-1.2,1.2)*(1-Math.exp(-p*5)),T.pose({...M,falling:T.position.y<E-.002},p,x),M.mood==="landing"&&T.last!=="landing")for(let w of[1.1,2,3])u(M.x,M.z,w,1.4+w*.5);else M.mood!=="flying"&&M.pace>.3&&x-(T.wake||0)>.9&&(T.wake=x,u(T.position.x,T.position.z,.7,1.8));T.last=M.mood,y=Math.min(y,Math.hypot(T.position.x-t.x,T.position.z-t.z));for(let w of["x","y","z"])v[w]+=T.position[w]/a.length}for(let[M,T]of i)m.has(M)||(n.remove(T),T.traverse(E=>E.geometry?.dispose()),i.delete(M));s.draw(p);let _=a.filter(M=>M.mood==="flying").length>2&&v.y<3&&a.some(M=>M.mood!=="landing"&&M.y<1.5&&M.pace>2);_&&!d&&i.size&&h?.state==="running"&&a.every(M=>M.mood==="flying")&&r0(h,"sounds/ducks-away.ogg",t,v,.9*f(),14),d=a.length?_||d&&a.every(M=>M.mood==="flying"):!1;let S=a.length&&a.every(M=>M.mood!=="flying");l&&Os(l,t,S&&y<160?v:null,.55*f()),c=y<200?Math.floor(x*8):0}}}var on={bluegill:{x:-8,z:-29,reach:9},weeds:{x:-19,z:-32,reach:5},carp:{x:15,z:-33,reach:13},log:{x:-3,z:-46,yaw:.5,length:7},minnows:[{x:5,z:-25,reach:9},{x:-15,z:-26,reach:8}]},ex={minnows:{cruise:.45,dash:4.2,shy:1.6,lift:.9},bluegill:{cruise:.4,dash:4.6,shy:1.4,lift:1.5},bass:{cruise:.35,dash:5.5,shy:1.9,lift:.8},carp:{cruise:.3,dash:4.2,shy:2.3,lift:.22},catfish:{cruise:.28,dash:4,shy:1.6,lift:.2}},Lr=.25,bd=-.3,Sd=n=>(n.seed=Math.imul(n.seed,1664525)+1013904223>>>0)/4294967296,qe=(n,t,e)=>t+(e-t)*Sd(n),U2=n=>n>=5&&n<8.5||n>=16.5&&n<20.5,nx=n=>n>=21||n<5,$h=(n,t)=>Z(n,t)<-1.5;function ix({hour:n=12,seed:t=61}={}){let e={seed:t,left:0,hour:n,seen:new Map,rises:[],rose:0,clock:0},i=(r,s)=>({id:r+"-"+s,kind:r,n:s,x:0,y:0,z:0,vx:0,vy:0,vz:0,yaw:0,pace:0,mood:"drifting",goal:null,wait:0,scare:0});return e.fish=[...[0,1].map(r=>i("minnows",r)),...Array.from({length:12},(r,s)=>i("bluegill",s)),...[0,1].map(r=>i("bass",r)),...[0,1,2].map(r=>i("carp",r)),...[0,1].map(r=>i("catfish",r))],N2(e,n)}var wd=n=>n.kind==="minnows"?on.minnows[n.n]:n.kind==="bass"?on.weeds:n.kind==="catfish"?on.log:on[n.kind],Ao=(n,t)=>Z(n,t),Eo=(n,t,e,i=ex[n.kind].lift)=>Math.min(bd,Ao(t,e)+i);function Ur(n,t,e){for(let i=0;i<12;i++){let r=qe(n,0,Math.PI*2),s=e*Math.sqrt(Sd(n)),o=t.x+Math.sin(r)*s,a=t.z+Math.cos(r)*s;if($h(o,a))return{x:o,z:a}}return{x:t.x,z:t.z}}var rx=n=>{let t=n.n?1:-1,{x:e,z:i,yaw:r}=on.log;return{x:e+Math.sin(r)*t*1.9+.75*Math.cos(r),z:i+Math.cos(r)*t*1.9-.75*Math.sin(r)}};function N2(n,t){n.hour=t,n.school={...Ur(n,on.bluegill,3),goal:null,wait:qe(n,4,12),mood:"feeding"},n.rises=[];for(let e of n.fish){let i=wd(e),r=e.kind==="bluegill"?Ur(n,n.school,1.4):e.kind==="catfish"&&!nx(t)?rx(e):Ur(n,i,e.kind==="minnows"?3:i.reach||4);Object.assign(e,r,{y:Eo(e,r.x,r.z),vx:0,vy:0,vz:0,yaw:qe(n,0,6),pace:0,goal:null,wait:qe(n,2,14),scare:0,burst:0,kiss:0,hunt:qe(n,20,80),turn:qe(n,0,6),out:qe(n,.5,1.5),mood:"drifting"})}return n}function Nn(n,t,e,i,r=1.6){let s=t.x-n.x,o=t.y-n.y,a=t.z-n.z,c=Math.hypot(s,o,a),l=c<.05?0:Math.min(e,c/.7)/c,h=1-Math.exp(-i*r);n.vx+=(s*l-n.vx)*h,n.vy+=(o*l-n.vy)*h,n.vz+=(a*l-n.vz)*h;let f=n.x+n.vx*i,d=n.z+n.vz*i;$h(f,d)||(n.vx*=-.3,n.vz*=-.3,f=n.x,d=n.z,n.goal=null);let u={x:n.x,y:n.y,z:n.z};return n.x=f,n.z=d,n.y=It(n.y+n.vy*i,Ao(f,d)+.12,n.kiss?-.06:bd),n.pace=Math.hypot(n.x-u.x,n.y-u.y,n.z-u.z)/i,Math.hypot(n.vx,n.vz)>.06&&(n.yaw=Math.atan2(-n.vx,-n.vz)),c}function Md(n,t,e){let i=t.x-e.x,r=t.z-e.z,s=(e.vx||0)*r-(e.vz||0)*i>0?-1:1,o=Math.atan2(i||.1,r)+s*1.25*It(((e.pace||0)-1)/2)+qe(n,-.35,.35),a=qe(n,5,8);for(let c of[0,.7,-.7,1.4,-1.4,2.2,-2.2]){let l=t.x+Math.sin(o+c)*a,h=t.z+Math.cos(o+c)*a;if($h(l,h)){t.goal={x:l,z:h,y:me(t.y,Eo(t,l,h),.7)};break}}t.kiss=0,t.mood="darting",t.burst=t.kind==="minnows"?4:0,t.scare=qe(n,7,16)}var tx=4;function F2(n,t,e,i){n.clock+=e,n.rises=n.rises.filter(l=>n.clock-l.at<20);let r=U2(i),s=nx(i),o=n.fish.filter(l=>l.kind==="minnows"),a=t.find(l=>!l.dog&&l.rest>tx&&Math.hypot(l.x-n.school.x,l.z-n.school.z)<14),c=n.school;if(c.wait-=e,a&&!s){let l=c.x-a.x,h=c.z-a.z,f=Math.hypot(l,h)||1;c.goal={x:a.x+l/f*2.3,z:a.z+h/f*2.3},c.y=a.y,c.mood="curious"}else c.mood==="curious"&&Object.assign(c,{goal:null,wait:2,mood:"feeding"}),c.y=null,!c.goal&&c.wait<=0&&!s&&Object.assign(c,{goal:Ur(n,on.bluegill,on.bluegill.reach),mood:"drifting"});if(c.goal){let l=c.goal.x-c.x,h=c.goal.z-c.z,f=Math.hypot(l,h);if(f<.3)c.mood!=="curious"&&Object.assign(c,{goal:null,wait:qe(n,8,26),mood:"feeding"});else{let d=Math.min(f,(c.mood==="curious"?.85:.32)*e),u=c.x+l/f*d,p=c.z+h/f*d;$h(u,p)?Object.assign(c,{x:u,z:p}):c.goal=null}}for(let l of n.fish){let h=ex[l.kind];l.burst=Math.max(0,(l.burst||0)-e);let f=null;for(let d of t){let u=Math.hypot(d.x-l.x,d.y-l.y,d.z-l.z),p=(d.rest>tx?.5:1)*h.shy*(s?.8:1)+.95*Math.min(8,d.pace)+.13*Math.min(8,d.pace)**2+(l.kind==="minnows"?.8:0);u<p&&(!f||u-p<f.margin)&&(f={...d,margin:u-p})}if(f&&l.mood!=="darting"&&(Md(n,l,f),l.kind==="bluegill"))for(let d of n.fish)d.kind==="bluegill"&&d.mood!=="darting"&&Math.hypot(d.x-l.x,d.z-l.z)<1.6&&Md(n,d,f);if(l.mood==="darting"){(!l.goal||Nn(l,l.goal,h.dash,e,7)<.8)&&Object.assign(l,{mood:"hiding",goal:null});continue}if(l.mood==="hiding"){Nn(l,{x:l.x,z:l.z,y:Eo(l,l.x,l.z)},h.cruise,e),(l.scare-=e)<=0&&Object.assign(l,{mood:"drifting",wait:0,goal:null});continue}if(l.wait-=e,l.kind==="bluegill"){if(l.turn+=e*(.1+.04*(l.n%4))*(l.n%2?1:-1),l.kiss>0){(Nn(l,{x:l.x,z:l.z,y:0},.9,e,3)<.12||(l.kiss-=e)<=0)&&(l.y>-.2&&n.rises.push({id:++n.rose,x:l.x,z:l.z,at:n.clock}),Object.assign(l,{kiss:0,wait:qe(n,10,30)})),l.mood="rising";continue}if(r&&l.wait<=0&&Sd(n)<.005){l.kiss=9;continue}let d=l.out*(s?.7:1),u=c.x+Math.sin(l.turn)*d,p=c.z+Math.cos(l.turn)*d,x=c.y===null?Eo(l,u,p,s?.5:h.lift+.35*Math.sin(l.n*2.4)):It(c.y+.4*Math.sin(l.n*2.4),Ao(u,p)+.3,bd),g=Nn(l,{x:u,z:p,y:x},c.mood==="curious"?1.3:h.cruise,e);l.mood=s?"resting":c.mood,c.mood==="curious"&&a&&g<.6&&(l.yaw=Math.atan2(l.x-a.x,l.z-a.z))}else if(l.kind==="minnows"){if(!l.goal&&l.wait<=0){let d=Ur(n,wd(l),wd(l).reach);l.goal={...d,y:Eo(l,d.x,d.z,qe(n,.6,1.9))}}l.goal&&Nn(l,l.goal,h.cruise,e)<.5&&Object.assign(l,{goal:null,wait:qe(n,2,9)}),l.goal||Nn(l,{x:l.x,y:l.y,z:l.z},h.cruise,e),l.mood="drifting"}else if(l.kind==="bass"){l.hunt-=e*(r?1:s?0:.35);let d=o.map(u=>({m:u,far:Math.hypot(u.x-l.x,u.z-l.z)})).sort((u,p)=>u.far-p.far)[0];if(l.mood==="stalking"){let u=Nn(l,d.m,.6,e);u<2.6?l.mood="lunging":u>34&&Object.assign(l,{mood:"cruising",goal:null,hunt:qe(n,60,120)})}else if(l.mood==="lunging")Nn(l,d.m,h.dash,e,8)<1.1&&(Md(n,d.m,l),Object.assign(l,{mood:"cruising",goal:null,wait:0,hunt:qe(n,90,200)}));else if(l.hunt<=0&&d.far<30)l.mood="stalking";else{if(!l.goal&&l.wait<=0){let u=Ur(n,on.weeds,on.weeds.reach);l.goal={...u,y:Eo(l,u.x,u.z)}}l.goal&&Nn(l,l.goal,h.cruise,e)<.4&&Object.assign(l,{goal:null,wait:qe(n,20,60)}),l.mood=l.goal?"cruising":"hanging",l.goal||Nn(l,{x:l.x,y:l.y,z:l.z},h.cruise,e)}}else if(l.kind==="catfish"&&!s){let u=rx(l),p=Nn(l,{...u,y:Ao(u.x,u.z)+.2},h.cruise*1.4,e);l.mood=p<.5?"resting":"going home",p<.5&&(l.yaw=on.log.yaw+(l.n?.25:Math.PI-.25)),l.goal=null}else{if(!l.goal&&l.wait<=0){let u=l.kind==="carp"?Ur(n,on.carp,on.carp.reach):Ur(n,{x:0,z:-37},13);l.goal=u}l.goal?Nn(l,{...l.goal,y:Ao(l.x,l.z)+h.lift+(l.kind==="carp"?.15:0)},h.cruise,e)<.5&&Object.assign(l,{goal:null,wait:l.kind==="carp"?qe(n,8,22):qe(n,2,7)}):Nn(l,{x:l.x,z:l.z,y:Ao(l.x,l.z)+h.lift},h.cruise,e),l.mood=l.goal?l.kind==="carp"?"cruising":"prowling":l.kind==="carp"?"rooting":"prowling"}}}function sx(n,t,e,i=n.hour){for(n.hour=i,n.left=Math.min(10,n.left+Math.max(0,e));n.left>=Lr;){let r=[],s=new Set;for(let o of t){if(Z(o.x,o.z)>-.3||o.y>.3)continue;s.add(o.id);let a=o.dog?-.1:Math.min(-.2,o.y+1),c=n.seen.get(o.id);c||n.seen.set(o.id,c={x:o.x,y:a,z:o.z,pace:0,rest:0});let l=Math.hypot(o.x-c.x,a-c.y,o.z-c.z);c.pace=l>40?0:c.pace+(l/Lr-c.pace)*(1-Math.exp(-Lr/.25)),c.rest=c.pace<.35?c.rest+Lr:0,Object.assign(c,{vx:(o.x-c.x)/Lr,vz:(o.z-c.z)/Lr,x:o.x,y:a,z:o.z}),r.push({id:o.id,dog:o.dog,...c})}for(let o of n.seen.keys())s.has(o)||n.seen.delete(o);F2(n,r,Lr,i),n.left-=Lr}}var kr=n=>Math.round(n*100)/100,ox=n=>({fish:n.fish.map(({id:t,kind:e,x:i,y:r,z:s,yaw:o,pace:a,mood:c,burst:l})=>({id:t,kind:e,x:kr(i),y:kr(r),z:kr(s),yaw:kr(o),pace:kr(a),mood:c,...l>0&&{burst:kr(l)}})),rises:n.rises.map(({id:t,x:e,z:i})=>({id:t,x:kr(e),z:kr(i)}))});var Qi=512,qa=new Uint8Array(Qi*Qi*4);for(let n=0;n<Qi;n++)for(let t=0;t<Qi;t++){let e=(n*Qi+t)*4,i=0;for(let r=4;r<512;r*=2){let s=t*r/Qi,o=n*r/Qi,a=s|0,c=o|0,l=(a+1)%r,h=(c+1)%r,f=s-a,d=o-c;i+=((Rt(a,c)*(1-f)+Rt(l,c)*f)*(1-d)+(Rt(a,h)*(1-f)+Rt(l,h)*f)*d)*Math.pow(4/r,.72)}qa[e]=Math.min(255,i*123),qa[e+1]=Rt(t,n)*255,qa[e+2]=Rt(t+122,n+56)*255,qa[e+3]=255}var xs=new Ii(qa,Qi,Qi);xs.wrapS=xs.wrapT=so;xs.magFilter=nn;xs.minFilter=ka;xs.generateMipmaps=!0;xs.needsUpdate=!0;var Jt={grain:{value:xs},time:{value:0},sun:{value:new F(.55,.287,-.79).normalize()},mirror:{value:null},size:{value:new Ot},cloudDrift:{value:0},night:{value:0},moon:{value:new F(0,1,0)},moonAge:{value:0},moonlight:{value:1},dusk:{value:0},under:{value:0},fires:{value:[0,1,2,3,4].map(()=>new ce(0,-999,0,0))},reaches:{value:[1,1,1,1,1]},beams:{value:[0,1].map(()=>new ce(0,-999,0,0))},beamsTo:{value:[0,1].map(()=>new F(0,0,-1))}},ys=`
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
`,ax=`
varying vec3 wp;
void main(){
 wp=position;
 gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
}`;function Ya(n,t=ax){return new Ve({uniforms:Jt,vertexShader:t,fragmentShader:ys+`varying vec3 wp;
`+n,side:Le})}var Td=Ya(`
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
}`,"varying vec3 wp;void main(){wp=cameraPosition+position;gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);gl_Position.z=gl_Position.w;}");Td.depthWrite=!1;var lx=Ya(`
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
}`,"attribute float cover;varying vec3 wp,norm;varying float forest;void main(){wp=position;norm=normal;forest=cover;gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);}"),cx=Ya(`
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
}`,ax.replace("wp=position","wp=position+vec3(cameraPosition.x,0.,cameraPosition.z)")),Ad=Ya(`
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
 vec4 w=m*vec4(p,1.);wp=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`),hx=Ya(`
varying vec3 tint;varying float up;
void main(){gl_FragColor=vec4(mist(tint*(.75+.75*up),wp),1.);}`,`uniform float time;attribute vec3 tone;varying vec3 wp,tint;varying float up;void main(){
 vec4 w=modelMatrix*instanceMatrix*vec4(position,1.);
 up=position.y;tint=tone;
 float reach=up*up*length(instanceMatrix[1].xyz)*.16;
 w.x+=reach*(sin(time*.7+w.x*.5+w.z*.3+up*1.4)+.6);
 w.z+=reach*cos(time*.55+w.z*.6+up);
 wp=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`);var ee=n=>[(n>>16)/255,(n>>8&255)/255,(n&255)/255],un=(n,t,e)=>n.map((i,r)=>me(i,t[r],It(e)));function vs(){let n=[],t=[],e=[],i=(r,s)=>(n.push(...r),t.push(...s),n.length/3-1);return{point:i,index:e,loft(r,s,o=30,a=18){let c=d=>{let u=1;for(;u<r.length-1&&r[u][0]<d;)u++;let p=r[Math.max(0,u-2)],x=r[u-1],g=r[u],m=r[Math.min(r.length-1,u+1)],y=(d-x[0])/(g[0]-x[0]);return[1,2,3].map(v=>Math.max(.002,.5*(2*x[v]+(g[v]-p[v])*y+(2*p[v]-5*x[v]+4*g[v]-m[v])*y*y+(3*x[v]-p[v]-3*g[v]+m[v])*y*y*y)))},l=r[0][0],h=r.at(-1)[0],f=n.length/3;for(let d=0;d<=o;d++){let u=me(l,h,d/o),[p,x,g]=c(u);for(let m=0;m<a;m++){let y=m/a*Math.PI*2,v=Math.sin(y);i([Math.cos(y)*p,v*(v>0?x:g),u],s(v,u))}}for(let d=0;d<o;d++)for(let u=0;u<a;u++){let p=f+d*a+u,x=f+d*a+(u+1)%a;e.push(p,p+a,x,x,p+a,x+a)}for(let[d,u]of[[0,1],[o,0]]){let p=d?h:l,x=i([0,0,p],s(0,p)),g=f+d*a;for(let m=0;m<a;m++)e.push(x,g+(u?m:(m+1)%a),g+(u?(m+1)%a:m))}return this},fin(r,s,o=s){let a=r.map((c,l)=>i(c,l?o:s));for(let c=1;c<a.length-1;c++)e.push(a[0],a[c],a[c+1]);return this},eye(r,s,o,a,c){for(let l of[-1,1])for(let[h,f,d]of[[a,0,c],[a*.6,a*.12,[.03,.03,.04]]]){let u=Array.from({length:10},(p,x)=>i([l*(r+f),s+h*Math.sin(x/10*Math.PI*2),o+h*Math.cos(x/10*Math.PI*2)],d));for(let p=1;p<9;p++)e.push(u[0],u[p],u[p+1])}return this},done(){let r=new ue;return r.setAttribute("position",new Xt(n,3)),r.setAttribute("tone",new Xt(t,3)),r.setIndex(e),r.computeVertexNormals(),r}}}var di=(n,t,e,i)=>{for(let r of[-1,1])n.fin(t.map(([s,o,a])=>[r*s,o,a]),e,i)},ux={bluegill(){let n=ee(4148528),t=ee(8227410),e=ee(14719548),i=ee(12171658),r=ee(5003834),s=ee(1054780),o=ee(5211816),a=ee(6056517),c=ee(3753262),l=vs().loft([[-.49,.022,.028,.03],[-.44,.042,.06,.055],[-.32,.07,.14,.12],[-.15,.082,.205,.185],[0,.074,.195,.185],[.15,.048,.125,.12],[.27,.024,.06,.056],[.35,.013,.05,.046]],(h,f)=>{let d=h>0?un(t,n,h*1.5):un(t,f<-.05?e:i,-h*2.2);return f>-.18&&h>-.55&&(d=un(d,r,.75*It(Math.sin(f*58)*2-.6))),f<-.26&&h<.05&&(d=un(d,o,.55*It(1-Math.abs(h+.35)*3))),d},44,22);return di(l,Array.from({length:12},(h,f)=>[.089,.035+.036*Math.sin(f/12*Math.PI*2),-.2+.028*Math.cos(f/12*Math.PI*2)]),s),l.fin([[0,.17,-.16],[0,.27,-.1],[0,.285,.02],[0,.3,.12],[0,.22,.21],[0,.1,.19]],a,c),l.fin([[0,-.15,.05],[0,-.27,.1],[0,-.2,.21],[0,-.09,.2]],a,c),l.fin([[0,0,.32],[0,.12,.47],[0,.07,.5],[0,0,.46],[0,-.07,.5],[0,-.12,.47]],a,c),di(l,[[.075,-.05,-.2],[.13,0,-.08],[.15,-.07,-.03],[.1,-.11,-.1]],a,t),di(l,[[.03,-.17,-.12],[.06,-.27,-.04],[.02,-.18,0]],e,a),l.eye(.052,.035,-.385,.03,ee(13212234)).done()},bass(){let n=ee(3360043),t=ee(8360281),e=ee(15132367),i=ee(1845016),r=ee(5596735),s=ee(3556652),o=vs().loft([[-.5,.022,.016,.034],[-.43,.052,.05,.068],[-.3,.074,.093,.098],[-.12,.08,.122,.125],[.05,.07,.108,.115],[.2,.045,.07,.07],[.31,.022,.043,.04],[.38,.013,.045,.042]],(a,c)=>{let l=a>0?un(t,n,a*1.7):un(t,e,-a*2.4),h=.2+.1*Math.sin(c*70)+.06*Math.sin(c*131);return un(l,i,It((h-Math.abs(a-.08))*9)*.85)},48,22);return di(o,[[.026,-.008,-.497],[.058,-.022,-.43],[.074,-.044,-.35],[.07,-.054,-.36],[.056,-.034,-.43]],i),o.fin([[0,.09,-.14],[0,.175,-.09],[0,.17,0],[0,.12,.05],[0,.09,.03]],r,s),o.fin([[0,.085,.06],[0,.185,.1],[0,.17,.18],[0,.06,.21]],r,s),o.fin([[0,-.08,.11],[0,-.16,.16],[0,-.13,.22],[0,-.05,.23]],r,s),o.fin([[0,0,.35],[0,.115,.48],[0,.08,.5],[0,0,.455],[0,-.08,.5],[0,-.11,.48]],r,s),di(o,[[.07,-.04,-.2],[.13,-.03,-.09],[.12,-.08,-.07]],r,t),di(o,[[.03,-.11,-.14],[.06,-.18,-.07],[.02,-.12,-.05]],r,e),o.eye(.056,.025,-.4,.017,ee(12160314)).done()},carp(){let n=ee(5917222),t=ee(11569726),e=ee(14862468),i=ee(8150826),r=ee(9067056),s=ee(5913122),o=vs().loft([[-.5,.018,.012,.022],[-.43,.052,.05,.05],[-.3,.078,.105,.08],[-.12,.09,.152,.105],[.05,.078,.128,.1],[.2,.05,.08,.07],[.31,.025,.05,.042],[.37,.014,.05,.042]],(a,c)=>{let l=a>0?un(t,n,a*1.3):un(t,e,-a*1.8);return c>-.27?un(l,i,.5*It(Math.sin(c*150+Math.round(a*9)%2*Math.PI))):l},60,26);return o.fin([[0,.12,-.12],[0,.24,-.09],[0,.19,.02],[0,.17,.16],[0,.08,.18]],r,s),o.fin([[0,-.07,.15],[0,-.16,.2],[0,-.05,.25]],r,s),o.fin([[0,0,.34],[0,.15,.5],[0,.06,.47],[0,0,.43],[0,-.06,.47],[0,-.14,.5]],r,s),di(o,[[.07,-.06,-.24],[.15,-.09,-.13],[.09,-.1,-.12]],r,s),di(o,[[.04,-.09,-.05],[.09,-.15,.04],[.03,-.09,.04]],r,s),di(o,[[.02,-.02,-.47],[.045,-.06,-.48],[.024,-.026,-.455]],e,n),o.eye(.058,.03,-.4,.013,ee(14070876)).done()},catfish(){let n=ee(3093304),t=ee(6054495),e=ee(13617851),i=ee(4080454),r=vs().loft([[-.49,.065,.022,.026],[-.45,.088,.04,.04],[-.34,.105,.07,.06],[-.2,.088,.09,.08],[0,.066,.085,.078],[.2,.04,.06,.055],[.33,.018,.036,.034],[.39,.01,.034,.032]],(s,o)=>un(s>-.1?un(t,n,s*1.6+.2):un(t,e,(-s-.1)*2.2),n,.35*It(Math.sin(o*43+s*7)*Math.sin(o*91)*2)),40,22);r.fin([[0,.08,-.16],[0,.19,-.1],[0,.085,-.06]],i),r.fin([[0,.05,.2],[0,.1,.27],[0,.04,.28]],i),r.fin([[0,-.06,.02],[0,-.13,.08],[0,-.11,.24],[0,-.03,.29]],i),r.fin([[0,0,.36],[0,.12,.5],[0,0,.44],[0,-.12,.5]],i),di(r,[[.085,-.03,-.26],[.19,-.05,-.15],[.09,-.05,-.16]],i);for(let[s,o,a,c,l,h]of[[.08,0,-.47,.24,-.03,-.33],[.035,.02,-.49,.07,.07,-.53],[.05,-.03,-.45,.1,-.09,-.44],[.025,-.03,-.46,.045,-.09,-.47]])di(r,[[s,o,a],[s,o+.006,a+.006],[c,l,h]],n);return r.eye(.085,.045,-.41,.009,ee(9210486)).done()},minnows(){let n=ee(4872780),t=ee(14871526),e=ee(4608604),i=vs().loft([[-.5,.012,.01,.012],[-.38,.042,.055,.05],[-.15,.052,.085,.08],[.1,.038,.06,.058],[.34,.012,.028,.028]],r=>r>.45?n:Math.abs(r-.2)<.16?e:t,10,12);return i.fin([[0,0,.32],[0,.09,.5],[0,0,.42],[0,-.09,.5]],n,t),i.fin([[0,.07,-.02],[0,.14,.05],[0,.05,.1]],n),i.eye(.036,.018,-.41,.019,t).done()}},fx={bluegill:.24,bass:.62,carp:.78,catfish:.86,minnows:.085},Ed={bluegill:12,bass:2,carp:3,catfish:2,minnows:140},En=(n,t)=>Rt(n*7.13+t*31.7,n*1.91-t*11.3);function O2(){let n=vs(),t=ee(2375722),e=ee(9413448);for(let o=0;o<7;o++){let a=o*2.4,c=.08+.05*(o%3),l=.7+.3*En(o,1),h=.02+.008*(o%2),f=null;for(let d=0;d<=7;d++){let u=d/7,p=Math.sin(a)*(.05+c*u*u*2),x=Math.cos(a)*(.05+c*u*u*2),g=h*Math.sin(Math.PI*(.18+.8*u)),m=un(t,e,u),y=[-1,1].map(v=>n.point([p+v*g*Math.cos(a),u*l,x-v*g*Math.sin(a)],m));f&&n.index.push(f[0],f[1],y[0],y[0],f[1],y[1]),f=y}}let i=[];for(let o=0;i.length<230&&o<900;o++){let a=o%3<2,c=En(o,2)*Math.PI*2,l=Math.sqrt(En(o,3)),h=a?on.weeds.x+Math.sin(c)*l*7:me(-34,32,En(o,4)),f=a?on.weeds.z+Math.cos(c)*l*6:me(-44,-19,En(o,5)),d=-Z(h,f);d<1.6||!a&&En(Math.floor(h/4),Math.floor(f/4))<.62||i.push({x:h,z:f,y:-d-.04,tall:Math.min(d-.5,.7+2.1*En(o,6)),turn:c*3})}let r=new Yn(n.done(),hx,i.length),s=new he;return i.forEach((o,a)=>{s.position.set(o.x,o.y,o.z),s.rotation.y=o.turn,s.scale.set(1.1,o.tall,1.1),s.updateMatrix(),r.setMatrixAt(a,s.matrix)}),r}function B2(){let{x:n,z:t,yaw:e,length:i}=on.log,r=vs(),s=ee(3813158),o=ee(9074780),a=ee(5465658),c=(f,d)=>un(un(s,o,.5+.5*Math.sin(d*9+Math.round(f*6)*2.1)),a,f*1.2-.25);r.loft([[-.5,.05,.05,.05],[-.49,.062,.062,.062],[-.2,.056,.058,.056],[.1,.05,.051,.05],[.4,.04,.041,.04],[.5,.034,.035,.034]],(f,d)=>c(f,d*7),36,16);for(let[f,d,u,p]of[[-.12,1,.13,.1],[.14,-1,.15,.06],[.3,1,.06,.13]])for(let x=0;x<3;x++){let g=x*2.1;r.fin([[d*p,u,f+.03],[.012*Math.cos(g),.03+.012*Math.sin(g),f],[.012*Math.cos(g+2.1),.03+.012*Math.sin(g+2.1),f+.012]],o,s)}let l=new vt(r.done(),Ad),h=f=>Z(n+Math.sin(e)*f*i*.5,t+Math.cos(e)*f*i*.5);return l.scale.setScalar(i),l.rotation.order="YXZ",l.rotation.set(-Math.atan2(h(1)-h(-1),i),e,0),l.position.set(n,(h(1)+h(-1))/2+.42,t),l}function dx(n,t,e){let i=Tn(8),r=Zh(n),s=new Mt,o=new Set,a=new Map,c=new he,l={},h=null,f=[],d=!0,u=0;s.visible=!1,n.add(s);function p(){for(let v of Object.keys(ux)){let _=ux[v](),S=new Yn(_,Ad,Ed[v]);S.instanceMatrix.setUsage(Ph),_.setAttribute("swim",new Sr(new Float32Array(Ed[v]*2),2).setUsage(Ph)),S.frustumCulled=!1,l[v]=S,s.add(S)}let y=O2();y.frustumCulled=!1,s.add(y,B2()),s.traverse(v=>v.layers.set(1))}let x=Array.from({length:Ed.minnows},(y,v)=>({school:"minnows-"+v%2,a:En(v,1)*Math.PI*2,r:.25+1.15*Math.sqrt(En(v,2)),h:En(v,3)*2-1,k:1.6+1.8*En(v,4),phase:En(v,5)*9,x:null,y:0,z:0,yaw:0}));function g(y,v,_,S,M,T,E,b,w,I){c.position.set(_,S,M),c.rotation.set(E,T,0,"YXZ"),c.scale.setScalar(b),c.updateMatrix(),l[y].setMatrixAt(v,c.matrix),l[y].geometry.attributes.swim.setXY(v,w,I)}let m=(y,v)=>Math.atan2(Math.sin(v-y),Math.cos(v-y));return{start(y){y||(h=ix({hour:e()}))},update(y,v=performance.now()){y&&(i.feed(y.fish,v),f=y.rises)},get stamp(){return u},draw(y,v){if(h){sx(h,[{id:"you",x:t.x,y:t.y,z:t.z}],y,e());let M=ox(h);i.feed(M.fish,performance.now()-h.left*1e3),f=M.rises}for(let M of f)if(!o.has(M.id)&&(o.add(M.id),!d&&!t.under))for(let T of[.6,1.3])r.add(M.x,M.z,T,1.6+T);if((f.length||h)&&(d=!1),r.draw(y),s.visible=!!t.under,u=t.under?Math.floor(v*20):0,!t.under)return;l.bass||p();let _=i.list(),S={};for(let M of _){if(M.kind==="minnows"){S[M.id]=M;continue}let T=Number(M.id.split("-")[1]),E=a.get(M.id);E||a.set(M.id,E={yaw:M.yaw,pitch:0,phase:T*1.7,y:M.y,amp:0});let b=1-Math.exp(-y*5),w=y?(M.y-E.y)/y:0;E.y=M.y,E.yaw+=m(E.yaw,M.yaw)*b;let I=M.mood==="rooting"?-.5+.12*Math.sin(v*1.3+T*2):M.mood==="rising"?.8:It(Math.atan2(w,Math.max(.3,M.pace)),-.6,.6);E.pitch+=(I-E.pitch)*b*.6;let C=fx[M.kind]*(.9+.2*En(T,8));E.phase+=y*(1.6+M.pace*4.2/Math.sqrt(C)),E.amp+=(.022+.075*It(M.pace/1.6)-E.amp)*b,g(M.kind,T,M.x,M.y+.015*Math.sin(v*1.1+T),M.z,E.yaw,E.pitch,C,E.phase,E.amp)}x.forEach((M,T)=>{let E=S[M.school];if(!E)return;let b=E.burst>0?1+1.3*It(E.burst/2.5):1,w=M.a+v*.16,I=M.r*b,C=E.x+Math.sin(w)*I+.12*Math.sin(v*.9+M.phase),z=E.z+Math.cos(w)*I+.12*Math.cos(v*.8+M.phase),U=It(E.y+M.h*.42*b+.06*Math.sin(v+M.phase),Z(C,z)+.12,-.1);(M.x===null||Math.hypot(M.x-C,M.z-z)>12)&&Object.assign(M,{x:C,y:U,z,yaw:E.yaw});let P=1-Math.exp(-y*M.k*(E.burst>0?2.4:1)),O=(C-M.x)*P,G=(z-M.z)*P;M.x+=O,M.y+=(U-M.y)*P,M.z+=G;let k=y?Math.hypot(O,G)/y:0,W=k>.55?Math.atan2(-O,-G):E.yaw+.35*Math.sin(M.phase+v*.3);M.yaw+=m(M.yaw,W)*(1-Math.exp(-y*6)),M.phase+=y*2*It(k,0,3),g("minnows",T,M.x,M.y,M.z,M.yaw,0,fx.minnows*(.8+.4*En(T,7)),v*9+M.phase*5,.05+.05*It(k))});for(let M of Object.values(l))M.instanceMatrix.needsUpdate=!0,M.geometry.attributes.swim.needsUpdate=!0}}}var V2=1.9,Cd=45;var lP=6*36e5,Za={x:-5.8,z:-9.6};function $a(n){return!n.some(t=>t.id==="welcome-fire")||n.some(t=>Rd(t))?null:{...Za,y:Z(Za.x,Za.z)}}var Rd=n=>n.id!=="welcome-fire"&&["deck","fire","sign"].includes(n.kind)&&Math.abs(n.x-Za.x)<1.8&&Math.abs(n.z-Za.z)<1.8,px=(n,t)=>!!n&&!t.under&&!t.airborne&&Math.hypot(t.x-n.x,t.z-n.z)<=V2,mx=n=>Math.max(0,Math.min(1,1-(n-1.5)/(Cd-1.5)))**2;var Co=n=>n.title?`\u201C${n.title}\u201D`:"a song";var G2=({song:n,sound:t,away:e,far:i})=>!!n&&t&&!e&&i<Cd;function H2(){let n=new Mt,t=[],e=(o,a,c,l,h,f={})=>{let d=new te({color:a,roughness:.75,...f}),u=new vt(o,d);return t.push(d),u.position.set(c,l,h),n.add(u),u};e(new re(.29,.34,.52,14),4863526,0,.2,0),e(new re(.285,.285,.012,14),11898206,0,.466,0),e(new re(.15,.15,.014,14),10516296,0,.467,0);let i=.6;e(new Ge(.5,.25,.13),10238762,0,i,0),e(new Ge(.51,.03,.135),14272416,0,i+.075,0);for(let o of[-.155,.155]){let a=e(new re(.083,.083,.012,20),13223096,o,i-.03,.066,{metalness:.5,roughness:.4}),c=e(new re(.07,.07,.014,20),1842206,o,i-.03,.068);a.rotation.x=c.rotation.x=Math.PI/2}let r=e(new Ge(.12,.04,.012),3813410,0,i-.005,.064,{emissive:16757596,emissiveIntensity:0});for(let o of[-.035,0,.035])e(new Ge(.022,.016,.014),14272416,o,i-.075,.066);for(let o of[-.2,.2])e(new Ge(.018,.075,.03),2763308,o,i+.155,0);e(new Ge(.418,.02,.034),2763308,0,i+.195,0);let s=e(new re(.004,.005,.42,6),14211288,.27,i+.3,-.03,{metalness:.7,roughness:.3});return s.rotation.z=-.35,{g:n,dial:r}}function W2(n){let t=document.createElement("canvas");t.width=t.height=64;let e=t.getContext("2d");e.fillStyle="#ffdca6",e.font="bold 50px Georgia, serif",e.textAlign="center",e.textBaseline="middle",e.fillText("\u266A",32,34);let i=new ci(t);return[0,1,2].map(()=>{let r=new bn(new Ri({map:i,transparent:!0,depthWrite:!1,opacity:0}));return r.scale.setScalar(.17),r.renderOrder=3,n.add(r),r})}var X2=({protocol:n,hostname:t,host:e,port:i})=>n+"//"+(t==="127.0.0.1"?"localhost"+(i&&":"+i):e);function gx(n,t,{pieces:e,box:i,tube:r,label:s,finished:o,toast:a,loud:c=()=>1}){let{g:l,dial:h}=H2(),f=W2(l);l.visible=!1,n.add(l);let d=null,u={now:null,next:[]},p=0,x=null,g=!1,m=-1,y=null,v=!1,_=0,S=0,M=()=>u.now,T=X2(location),E={offline:"YouTube can\u2019t be reached just now",2:"The radio can\u2019t read that link",5:"That song can\u2019t play in this browser",100:"That video is private or gone. Press E at the radio for the next song",101:"Its owner doesn\u2019t let that one play here. Press E at the radio for the next song",150:"Its owner doesn\u2019t let that one play here. Press E at the radio for the next song"},b=C=>g&&x.contentWindow.postMessage(C,T);function w({id:C}){y=C;let z=()=>y&&M()?.id===y&&b({play:{id:y,video:M().video,since:p},volume:0});if(x)return z();x=document.createElement("iframe"),x.title="YouTube player",x.allow="autoplay; encrypted-media",x.referrerPolicy="strict-origin-when-cross-origin",x.src=T+"/player.html",window.addEventListener("message",({source:U,origin:P,data:O})=>{if(!(U!==x.contentWindow||P!==T||!O?.radio))if(O.open)g=!0,z();else{if(!y||O.id!==y)return;O.state===0?o(y):O.error&&a(E[O.error]||"That song couldn\u2019t play",6)}}),r.append(x)}function I(){y=null,b({stop:!0})}return{near:()=>px(d,t)&&Math.hypot(t.x-d.x,t.z-d.z),get song(){return M()},get next(){return u.next},get stamp(){return S},get away(){return v},tune(C){v=!C},update(C){C&&(C.now?.id!==u.now?.id&&(p=Date.now()-(C.now?.played||0)),u=C)},draw(C,z,U){d=$a(e()),l.visible=!!d;let P=d?Math.hypot(d.x-t.x,d.z-t.z):1/0,O=!!d&&!!M();if(d&&(l.position.set(d.x,d.y,d.z),l.rotation.y=.85),h.material.emissiveIntensity+=((O?1.5+.3*Math.sin(z*5):0)-h.material.emissiveIntensity)*Math.min(1,C*5),f.forEach(($,tt)=>{let pt=(z*.24+tt/3)%1;$.visible=O,$.position.set(.16*Math.sin(pt*5+tt*2),.95+pt*.75,.1),$.material.opacity=.8*Math.sin(pt*Math.PI)}),S=O&&P<60?Math.floor(z*10):0,Date.now()-_<200)return;_=Date.now();let G=G2({song:M(),sound:U,away:v,far:P});G&&y!==M().id?w(M()):!G&&y&&I();let k=G?Math.min(100,Math.round(75*c()*mx(P)*(t.under?.15:1))):-1;G&&k!==m&&b({volume:k}),m=g?k:-1,i.hidden=!G;let W=O?`${Co(M())} \xB7 from ${M().by}${M().words?" \xB7 \u201C"+M().words+"\u201D":""}`:"";s.textContent!==W&&(s.textContent=W)}}}var xx=({what:n,title:t,by:e,from:i,note:r})=>`${n}: \u201C${t}\u201D by ${e} (${i})${r?", "+r:""}`;var Nr=["deck","wall","window","doorway","rail","roof","sign","fire","door","glass","gable"],Kh=["Cedar deck","Timber wall","Window","Doorway","Lantern rail","Gable roof","Signpost","Campfire","Timber door","Window glass","Gable end"],_x=["North","East","South","West"],Ka=[[0,-1],[1,0],[0,1],[-1,0]],Id=192,yx=240,vx=n=>String(n??"").normalize("NFC").replace(/[\p{Cc}\p{Zl}\p{Zp}]+/gu," ").replace(/\p{Cf}/gu,t=>t==="\u200D"?t:"").replace(/\s+/g," ").trim();function Mx(n,t,e,i,r,{hail:s=7,close:o=2.5,ms:a=14e3}={}){let c=q2(t,e,i,s+4);for(let l of n.keys())c.some(h=>h.sign.id===l)||n.delete(l);for(let{sign:l,d:h}of c){if(h>s)break;if(n.has(l.id)||n.set(l.id,r),h<=o||r-n.get(l.id)<a)return l}return null}var q2=(n,t,e,i=12)=>n.filter(r=>r.kind==="sign").map(r=>({sign:r,d:Math.hypot(r.x-t,r.z-e)})).filter(r=>r.d<=i).sort((r,s)=>r.d-s.d),Ro=n=>Math.round(n/3)*3,pi=(n,t,e)=>n.x===t&&n.z===e;function wx(n,t=!1){let e=t?0:3;return{x:Ro(n.x-e*Math.sin(n.yaw)),z:Ro(n.z-e*Math.cos(n.yaw))}}var mi=(n,t,e)=>n.find(i=>i.kind==="deck"&&pi(i,Ro(t),Ro(e)));function _s(n,t,e){return n.some(i=>i.kind==="roof"&&pi(i,Ro(t),Ro(e)))}function bx(n,t,e){return Math.max(Z(t,e),mi(n,t,e)?.y??-1/0)}function Ja(n,t){if(!t)return!1;let e=Math.abs(Math.cos(t.yaw)),i=Math.abs(Math.sin(t.yaw));return Math.abs(n.x-t.x)<1.54+1.31*e+1.43*i&&Math.abs(n.z-t.z)<1.54+1.43*e+1.31*i}function Fn(n){let[t,e]=Ka[n.side];return[n.x+t*1.5,n.z+e*1.5]}var jh={door:"doorway",glass:"window"},Sx=n=>!["deck","roof","sign","fire","door","glass","gable"].includes(n.kind),Pd=(n,t)=>{let[e,i]=Fn(n),[r,s]=Fn(t);return e===r&&i===s},Tx=(n,t)=>n.find(e=>jh[e.kind]===t.kind&&Pd(e,t));function Y2(n){let t=n.filter(e=>e.kind==="roof");return t.flatMap(e=>[e.side,(e.side+2)%4].map(i=>({kind:"end",x:e.x,z:e.z,y:e.y,side:i}))).filter(e=>{let[i,r]=Ka[e.side];return!n.some(s=>s.kind==="gable"&&Pd(s,e))&&!t.some(s=>pi(s,e.x+3*i,e.z+3*r)&&s.y===e.y&&(s.side-e.side)%2===0)})}function Z2(n,t,e){let i=t.kind==="gable"?Y2(n):n.filter(c=>c.kind===jh[t.kind]&&!Tx(n,c)),r=i.find(c=>Pd(t,c));if(r)return r;let s=e.x-1.2*Math.sin(e.yaw||0),o=e.z-1.2*Math.cos(e.yaw||0),a=c=>Math.hypot(Fn(c)[0]-s,Fn(c)[1]-o);return i.filter(c=>a(c)<3).sort((c,l)=>a(c)-a(l))[0]}var Ax=2.4;function zd(n,t,e=!1){let i=null,r=Ax;for(let s of n){if(s.kind!=="door")continue;let[o,a]=Fn(s),c=Math.hypot(o-t.x,a-t.z),l=((t.x-o)*Math.sin(t.yaw)+(t.z-a)*Math.cos(t.yaw))/(c||1);c>r||e&&l<.55||(i=s,r=c)}return i}var $2={deck:0,wall:1.4,window:.45,doorway:2.55,rail:.6,roof:3.4,sign:1.4,fire:.2,door:1.1,glass:1.6,gable:3.05};function Dd(n,t,e=0){let i=null,r=.9;for(let s of n){if(!s.mine)continue;let[o,a]=["deck","roof","sign","fire"].includes(s.kind)?[s.x,s.z]:Fn(s),c=o-t.x,l=s.y+$2[s.kind]-((t.y??Z(t.x,t.z))+1.62),h=a-t.z,f=Math.hypot(c,l,h);if(f>7||f<.01)continue;let d=(-c*Math.sin(t.yaw)*Math.cos(e)+l*Math.sin(e)-h*Math.cos(t.yaw)*Math.cos(e))/f;d<=r||(r=d,i=s)}return i}function Ex(n,t,e=[],i){let r=i?n.find(d=>d.kind==="door"&&d.id===i):zd(n,t);if(!r)return{error:"No door in reach"};let[s,o]=Fn(r),[a,c]=Ka[r.side];if(Math.hypot(s-t.x,o-t.z)>Ax+.8)return{error:"No door in reach"};let l={...r,open:0};if(r.open){if(Jh(l,t))return{error:"Step clear of the door first"};let d=e.find(u=>Jh(l,u));if(d)return{error:`${d.name||"Someone"} is in the doorway`}}let h=(t.x-s)*a+(t.z-o)*c>0,f=r.open?l:{...r,open:h?1:-1};return{list:n.map(d=>d===r?f:d),result:f.open?"Door open":"Door latched"}}function Ld(n){let t=[],e=$a(n);e&&t.push({x:e.x,z:e.z,w:.27,d:.27,bottom:e.y,top:e.y+.75});for(let i of n){if(!Sx(i)&&(i.kind!=="door"||i.open))continue;let[r,s]=Fn(i);for(let[o,a]of i.kind==="doorway"?[[-1.1,.4],[1.1,.4]]:[[0,i.kind==="door"?.7:1.5]]){let c=i.side%2===0;t.push({x:r+(c?o:0),z:s+(c?0:o),w:c?a:.09,d:c?.09:a,bottom:i.y,top:i.y+(i.kind==="rail"?1:2.8)})}}return t}function Jh(n,t){return Ld([n]).some(e=>Math.abs(e.x-t.x)<e.w+.35&&Math.abs(e.z-t.z)<e.d+.35)}function ja(n,t,e,i=[]){let{x:r,z:s,kind:o,side:a}=t;if(!Nr.includes(o)||!Number.isInteger(a)||!Ka[a]||!Number.isSafeInteger(r)||!Number.isSafeInteger(s)||r%3||s%3||Math.hypot(r-e.x,s-e.z)>5.2)return{error:"Choose a nearby grid square"};let c=mi(n,r,s),l={x:r,z:s,kind:o,side:a,y:c?.y??Z(r,s)+.24},h=f=>({piece:l,error:f});if(n.length>=Id)return h("Building limit reached");if(e.swimming||e.airborne)return h("Stand on land or a deck");if($a(n)&&Rd(l))return h("The radio stands here");if(o==="deck"){if(c)return h("Deck already here");if(n.some(x=>x.kind==="sign"&&pi(x,r,s)))return h("A signpost stands here");if(n.some(x=>x.kind==="fire"&&pi(x,r,s)))return h("There is a fire ring here");let f=[];for(let x=-1;x<=1;x++)for(let g=-1;g<=1;g++)f.push(Z(r+1.5*x,s+1.5*g));let d=Math.max(...f),u=Math.min(...f),p=Ka.map(([x,g])=>mi(n,r+3*x,s+3*g)).filter(Boolean);if(l.y=p[0]?.y??d+.24,p.some(x=>Math.abs(x.y-l.y)>.001))return h("Adjacent decks are at different heights");if(!p.length&&u<.05)return h("Start on land, then extend over water");if(d>l.y-.04)return h("Ground rises above the deck");if(l.y-u>5)return h("Too high for the support posts");if(!bo(r,s,0,1.5,1.5))return h("A tree is in the way");if([e,...i].some(x=>Ja(l,x.tent)))return h("Leave room for the tent");if(ur.some(([,x,g])=>Math.abs(x-r)<1.85&&Math.abs(g-s)<1.85))return h("Keep the trailhead clear");if(fr(r,s).some(x=>Math.abs(x.x-r)<1.8&&Math.abs(x.z-s)<1.8))return h("Leave the supply flag clear")}else if(o==="fire"){if(l.y=Z(r,s),c)return h("Not on a wooden deck");if(n.some(f=>pi(f,r,s)))return h("Something stands here");if(l.y<.45)return h("Find dry ground");if(!bo(r,s,0,1.3,1.3))return h("Too close to a tree");if(n.some(f=>f.kind==="fire"&&Math.hypot(f.x-r,f.z-s)<12))return h("Another fire is close by");if([e,...i].some(f=>Ja(l,f.tent)))return h("Too close to a tent");if(fr(r,s).some(f=>Math.hypot(f.x-r,f.z-s)<1.6))return h("Leave the supply flag clear");if([e,...i].some(f=>Math.hypot(f.x-r,f.z-s)<.9))return h("Move away from this spot")}else if(o==="sign"){if(n.some(f=>f.kind==="fire"&&pi(f,r,s)))return h("There is a fire ring here");if(n.some(f=>f.kind==="sign"&&pi(f,r,s)))return h("A signpost stands here");if(!c){if(l.y=Z(r,s),l.y<.35)return h("Find dry ground or a deck");if(!bo(r,s,0,.8,.35))return h("A tree is in the way");if([e,...i].some(f=>Ja(l,f.tent)))return h("Leave room for the tent");if(fr(r,s).some(f=>Math.hypot(f.x-r,f.z-s)<1.2))return h("Leave the supply flag clear")}if([e,...i].some(f=>Math.hypot(f.x-r,f.z-s)<.5))return h("Move away from this spot")}else if(jh[o]||o==="gable"){let f=Z2(n,l,e);if(!f)return{error:{door:"A door hangs in a doorway \xB7 Stand by an empty one",glass:"Glass goes in a window \xB7 Stand by an empty one",gable:"A gable closes the open end of a roof \xB7 Stand near one"}[o]};if(Object.assign(l,{x:f.x,z:f.z,side:f.side,y:f.y}),o==="door"&&(l.open=0,[e,...i].some(d=>Jh(l,d))))return h("Move away from this doorway")}else{if(!c)return h(`${o==="roof"?"A roof stands":"Walls stand"} on a deck \xB7 Press 1 and lay one here`);if(o==="roof"){if(n.some(f=>f.kind==="roof"&&pi(f,r,s)))return h("Roof already here")}else{let[f,d]=Fn(l);if(n.some(u=>Sx(u)&&Fn(u)[0]===f&&Fn(u)[1]===d))return h("Edge occupied \xB7 R to rotate");if([e,...i].some(u=>Jh(l,u)))return h("Move away from this edge")}}return{piece:l}}function Cx(n,t,e,i,r){if(t.undo===!0||t.remove){if(!t.remove&&!t.undoId)return{error:"Say which piece: undo needs your undoId"};let a=t.remove?n.find(l=>l.id===t.remove&&l.owner===r):n.findLast(l=>l.owner===r);if(!a)return{error:t.remove?"Only the one who built it can take it down":"Nothing of yours to undo"};if(!t.remove&&a.id!==t.undoId)return{error:"Plans changed \xB7 check before undoing"};if(t.remove&&Math.hypot(a.x-e.x,a.z-e.z)>8.5)return{error:"Come closer to take it down"};if(a.kind==="roof"&&n.some(l=>l.kind==="gable"&&pi(l,a.x,a.z)))return{error:"A gable rests on this roof"};if(a.kind==="deck"&&n.some(l=>l!==a&&pi(l,a.x,a.z)))return{error:"Another piece depends on this deck"};let c=Object.values(jh).includes(a.kind)&&Tx(n,a);return c?{error:c.kind==="door"?"A door hangs here":"There is glass in this window"}:a.kind==="deck"&&i.some(l=>Math.abs(l.x-a.x)<1.5&&Math.abs(l.z-a.z)<1.5)?{error:"Someone is standing on this deck"}:{list:n.filter(l=>l!==a),result:(t.remove?"Took down the ":"Undid ")+a.kind}}let{piece:s,error:o}=ja(n,t,e,i);if(o)return{error:o};if(s.kind==="sign"){let a=vx(t.text);if(!a)return{error:"A sign needs a few words"};let c=Array.from(a).length;if(c>yx)return{error:`That is ${c} characters. A sign holds ${yx}`};Object.assign(s,{text:a,maker:vx(e.name).slice(0,24)||"Explorer",made:Date.now()})}return{list:[...n,{...s,owner:r,id:crypto.randomUUID?.()??crypto.getRandomValues(new Uint32Array(4)).join("-")}],result:Kh[Nr.indexOf(s.kind)]+" placed"}}function Rx(n,t){return n.map(({owner:e,...i})=>({...i,mine:e===t}))}function Qh(n,t,{gain:e=1,side:i=0}={}){if(!(e>.001)||n.state!=="running")return;let r=n.currentTime,s=n.createGain(),o=n.createStereoPanner();s.gain.value=e,o.pan.value=i,s.connect(o).connect(n.destination);let a=(x,g,m,y)=>{let v=n.createOscillator(),_=n.createGain();v.type="triangle",v.frequency.setValueAtTime(g,x),v.frequency.exponentialRampToValueAtTime(g*.55,x+m),_.gain.setValueAtTime(y,x),_.gain.exponentialRampToValueAtTime(1e-4,x+m),v.connect(_).connect(s),v.start(x),v.stop(x+m)},c=t?.55:.3,l=Math.ceil(n.sampleRate*c),h=n.createBuffer(1,l,n.sampleRate),f=h.getChannelData(0);for(let x=0,g=0;x<l;x++)x<g||(f[x]=.5+Math.random()*.5,g=x+n.sampleRate/(42+50*(x/l)+Math.random()*22));let d=n.createBufferSource(),u=n.createBiquadFilter(),p=n.createGain();d.buffer=h,u.type="bandpass",u.frequency.value=720,u.Q.value=5,p.gain.setValueAtTime(0,r),p.gain.linearRampToValueAtTime(.9,r+.05),p.gain.linearRampToValueAtTime(0,r+c),d.connect(u).connect(p).connect(s),d.start(r+.04),t?(a(r,1900,.035,.12),a(r+.012,260,.06,.2)):(a(r+.34,112,.2,.9),a(r+.345,310,.07,.35),a(r+.43,2100,.04,.14))}function Fr(n,t){if(!n)return 0;let e=n-t;return e>=6*6e4?1:e>0?.3+.7*e/(6*6e4):e>-72e4?.12*(1+e/72e4):0}function Io(n,t){let e=Fr(n,t);if(e<=0)return 0;let i=n-t;return i>0?7+17*Math.sqrt(Math.min(1,i/(75*6e4))):3+33*e}var Ms=n=>n.filter(t=>t.kind==="fire");function Po(n,t,e,i=2.4){let r=null,s=i;for(let o of Ms(n)){let a=Math.hypot(o.x-t,o.z-e);a<=s&&(s=a,r=o)}return r}function Ix(n,t,e){let i=n.get(t)||0;return i<=e?(n.set(t,e+27e5),Fr(i,e)>0?"You blow on the embers and the fire catches":"You light the fire"):i-e>72e5-5*6e4?"The fire has all the wood it needs":(n.set(t,Math.min(e+72e5,i+18e5)),"You add wood to the fire")}var J2=10*6e4;var kd=(n,t)=>{let e=(n||0)-t;return e<=0?0:e>6e4?1:.35+.65*(e/6e4)};function Px(n,t,e,i,r){if(t==="off"||t&&t===n.light&&t==="flashlight"){let s=n.light;return n.light=n.lightUntil=null,s==="torch"?"You put the torch out":s?"Flashlight off":"You carry no light"}if(t==="torch"){if(n.swimming||n.under)return"Not in the water";let s=Po(e,n.x,n.z);return!s||Fr(i.get(s.id),r)<=.13?"Light a torch at a burning fire":(n.light="torch",n.lightUntil=r+J2,"Torch lit \xB7 It burns for ten minutes")}return t!=="flashlight"?"Carry a torch or a flashlight, or say off":(n.light="flashlight",n.lightUntil=null,"Flashlight on")}function zx(n,t){if(n.light!=="torch")return"";let e=n.swimming||n.under;return!e&&kd(n.lightUntil,t)>0?"":(n.light=n.lightUntil=null,e?"The water put your torch out":"Your torch burned out")}var tu=({x:n,y:t,z:e,yaw:i,sit:r,crouch:s=0},o=1.42)=>{let a=Number.isFinite(r)?r:i,c=Number.isFinite(r)?.7:.45*s;return{x:n-.5*Math.sin(a)+.4*Math.cos(a),y:t+o-c,z:e-.5*Math.cos(a)-.4*Math.sin(a)}};var K2=new te({color:2304043,roughness:.5,metalness:.4}),j2=new Ue({color:16774098}),Q2=new re(.024,.032,.2,10),tT=new Ji(.03,12);function Dx(n){let t=new Map,e=new Pa(16773590,0,48,.34,.55,1.1),i=new F;n.add(e,e.target);let r="";return{get stamp(){return r},draw(s,o,a=0,c=0){let l=s.filter(d=>d.light==="flashlight");for(let[d,u]of t)l.some(p=>p.id===d)||(n.remove(u),t.delete(d));let h=Math.max(Jt.night.value,Jt.dusk.value*.8,.08);l.sort((d,u)=>Math.hypot(d.x-o.x,d.z-o.z)-Math.hypot(u.x-o.x,u.z-o.z)),l.forEach(d=>{if(!t.has(d.id)){let x=new Mt,g=new vt(Q2,K2),m=new vt(tT,j2);g.rotation.x=Math.PI/2,m.position.z=-.101,m.rotation.y=Math.PI,x.add(g,m),x.rotation.order="YXZ",n.add(x),t.set(d.id,x)}let u=t.get(d.id),p=tu(d,1.3);u.position.set(p.x,p.y,p.z),u.rotation.set(d.look||0,Number.isFinite(d.sit)?d.sit:d.yaw,0)});let f=1;for(let d of[0,1]){let u=l[d];if(!u){Jt.beams.value[d].set(0,-999,0,0);continue}let p=t.get(u.id);i.set(0,0,-1).applyEuler(p.rotation);let x=u.id==="me"?1-a*(.45+.55*Math.max(0,Math.sin(c*23)*Math.sin(c*7.3)>.25?1:Math.sin(c*3.1))):1;d||(f=x),Jt.beams.value[d].set(p.position.x,p.position.y,p.position.z,h*x),Jt.beamsTo.value[d].copy(i),d||(e.position.copy(p.position),e.target.position.copy(p.position).addScaledVector(i,5))}e.intensity=l.length?22*h*f:0,r=(a>0&&l.length?Math.floor(c*30):"")+l.map(d=>[d.id,d.x.toFixed(2),d.z.toFixed(2),d.yaw.toFixed(3),(d.look||0).toFixed(3)].join()).join(";")}}}var Li=64,Lx=new Uint8Array(Li*Li*4);for(let n=0;n<Li;n++)for(let t=0;t<Li;t++){let e=Math.min(1,Math.hypot(t-(Li-1)/2,n-(Li-1)/2)/(Li/2)),i=(1-e)**2*.75+(1-e)**9*.25;Lx.set([255,255,255,255*i],4*(t+Li*n))}var Nd=new Ii(Lx,Li,Li);Nd.magFilter=nn;Nd.needsUpdate=!0;var Qa=new Ri({map:Nd,color:16755021,transparent:!0,opacity:0,depthWrite:!1,blending:Er});function tl(n){let t=Qa.clone();return t.color.set(n),t.visible=!0,t}var kx=new Set,eT=({night:n,dusk:t})=>Math.min(1,Math.max(n,(t-.35)*.9,0));function el(n,t,e,i,r){let s=new bn(Qa);return s.position.set(t,e,i),s.scale.setScalar(r),s.renderOrder=3,n.add(s),s}var nT=n=>It((n-7)/9)*(1-It((n-45)/45)),Ud=7,Ux=0;function zo(n,t,e,i,r,s=()=>Ux,o=1){let a=Qa.clone(),c=new bn(a),l=new F;a.visible=!0;let h=-1e9,f=!1;return c.position.set(t,e,i),c.scale.setScalar(r),c.renderOrder=4,c.layers.set(1),c.onBeforeRender=(d,u,p)=>{l.setFromMatrixPosition(c.matrixWorld);let x=p.position.distanceTo(l),g=s()*nT(x/o);if(g<=0||p.position.y<=0){a.opacity=0;return}let m=performance.now();m-h>250&&(h=m,f=md(p.position,l)),a.opacity=f?.5*g:0,l.sub(p.position).multiplyScalar(Ud/x).add(p.position),c.matrixWorld.makeScale(r*Ud/x,r*Ud/x,1).setPosition(l)},n.add(c),c}var Nx=n=>kx.add(n);function Fx(n){let t=eT(n);Ux=t,Qa.opacity=.85*t,Qa.visible=t>.01;for(let e of kx)e.emissiveIntensity=.5*t}var iT=5,rT=n=>n*.6,sT=n=>Bu(n)==="new moon"&&(n.hour>=20||n.hour<4.7),oT=4,aT=14,lT=4.6,Fd=5.4,cT=3.2,hT=8.2,uT=3.4,Ox=1.3,fT=25,dT=n=>(n.seed=Math.imul(n.seed,1664525)+1013904223>>>0)/4294967296,On=(n,t,e)=>t+(e-t)*dT(n),Hx=({seed:n=31}={})=>({seed:n,left:0,list:[],next:0,wait:8,caught:[],times:0,sparing:new Map});function Od(n,t){if(n.light!=="flashlight")return!1;let e=t.x-n.x,i=t.z-n.z,r=Math.hypot(e,i);return r>36?!1:r<.6?!0:(-e*Math.sin(n.yaw)-i*Math.cos(n.yaw))/r>.955&&Math.abs((n.look||0)-Math.atan2((t.y??0)+.6-(n.y??0)-1.3,r))<.42}var Bx=(n,t)=>n.some(e=>{let i=t.x-e.x,r=t.z-e.z,s=Math.hypot(i,r)||1;return s<40&&(-i*Math.sin(e.yaw)-r*Math.cos(e.yaw))/s>.35});function Bd(n,t){if(t.gentle)return 0;let e=9;for(let i of n)i.eyes==="yellow"&&(e=Math.min(e,Math.hypot(i.x-t.x,i.z-t.z)));return Math.max(0,Math.min(1,(9-e)/3))}var Wx=(n,t,e)=>t.light==="torch"?3e3*e*Bd(n,t):0,Do=5,pT=2.5;function Xx(n){return n.cooties=Math.min(Do,(n.cooties||0)+1),n.washed=0,n.cooties>=Do}function qx(n,t,e){return n.cooties?e?(n.washed=(n.washed||0)+t,n.washed<pT?"":(n.cooties=n.washed=0,"All clean. No more cooties")):(n.washed=0,n.thirst=Math.max(0,n.thirst-.07*n.cooties*t),n.hunger=Math.max(0,n.hunger-.07*n.cooties*t),""):""}var Lo=(n,t,e=0)=>n.find(i=>Math.hypot(t.x-i.x,t.z-i.z)<i.r+e),Vd=(n,t,e)=>Z(t,e)>.8&&!_s(n.pieces,t,e);function mT(n,t,e){for(let i=0;i<12;i++){let r=On(n,0,Math.PI*2),s=On(n,21,33),o={x:t.x+Math.sin(r)*s,z:t.z+Math.cos(r)*s};if(!Vd(n,o.x,o.z)||Lo(e,o,2))continue;let a=n.next++;n.list.push({id:"oogle-"+a,n:a,...o,yaw:0,pace:0,held:0,mood:"creeping",after:t.id,turn:r,size:On(n,.75,1.35),eyes:a%3===1?"red":"yellow",goal:null,stay:0,seen:0,fuse:null,rest:On(n,4,9)});return}}function gT(n,t,e,i){let[r,s]=t.eyes==="yellow"&&e.light==="flashlight"?[5,9]:[6.5,13],o=null;for(let a=0;a<8;a++){let c=Math.atan2(t.x-e.x,t.z-e.z)+On(n,-1.5,1.5),l=On(n,r,s),h={x:e.x+Math.sin(c)*l,z:e.z+Math.cos(c)*l,tree:!1},f=Lo(i,h,.9);if(f){let u=h.x-f.x,p=h.z-f.z,x=Math.hypot(u,p)||1,g=f.r+On(n,.9,3);h={x:f.x+u/x*g,z:f.z+p/x*g,tree:!1}}let[d]=Hh(h.x,h.z,3).sort((u,p)=>Math.hypot(u.x-h.x,u.z-h.z)-Math.hypot(p.x-h.x,p.z-h.z));if(d){let u=Math.atan2(d.x-e.x,d.z-e.z),p=d.radius+.55;h={x:d.x+Math.sin(u)*p,z:d.z+Math.cos(u)*p,tree:!0}}if(!(!Vd(n,h.x,h.z)||Lo(i,h,.5))&&(o=h,h.tree))break}return o}var xT=(n,t,e)=>!t.light&&!t.gentle&&Z(t.x,t.z)>.1&&!Lo(e,t)&&!_s(n.pieces,t.x,t.z);function Vx(n,t,e,i){n.caught.push({n:++n.times,who:e.id,how:i,eyes:t.eyes,at:n.clock}),n.sparing.set(e.id,n.clock+fT);for(let r of n.list)if(Math.hypot(r.x-e.x,r.z-e.z)<14){let s=Math.atan2(r.x-e.x,r.z-e.z)+On(n,-.5,.5);Object.assign(r,{goal:{x:r.x+Math.sin(s)*14,z:r.z+Math.cos(s)*14},mood:"fleeing",stay:3.2,fuse:null,rest:On(n,6,16)})}}function yT(n,t,e,i){if(n.wait-=i,n.clock=(n.clock||0)+i,n.caught=n.caught.filter(r=>n.clock-r.at<6),n.list=n.list.filter(r=>{let s=t.find(o=>o.id===r.after);return s&&Math.hypot(s.x-r.x,s.z-r.z)<60}),n.wait<=0&&n.list.length<aT){n.wait=On(n,9,22);let[r]=t.map(s=>({p:s,n:n.list.filter(o=>Math.hypot(o.x-s.x,o.z-s.z)<40).length})).filter(s=>s.n<oT).sort((s,o)=>s.n-o.n);r&&mT(n,r.p,e)}for(let r of n.list){let s=t.filter(p=>!p.gentle&&Math.hypot(p.x-r.x,p.z-r.z)<30),o=(s.length?s:t).reduce((p,x)=>Math.hypot(x.x-r.x,x.z-r.z)<Math.hypot(p.x-r.x,p.z-r.z)?x:p),a=Math.hypot(o.x-r.x,o.z-r.z);r.after=o.id,r.pace=0,r.rest-=i,r.yaw=Math.atan2(r.x-o.x,r.z-o.z);let c=Lo(e,r,.4);if(c){let p=r.x-c.x,x=r.z-c.z,g=Math.hypot(p,x)||1;nl(n,r,{x:c.x+(p||1)/g*(c.r+2),z:c.z+x/g*(c.r+2)},uT,i),Object.assign(r,{mood:"shrinking",goal:null,fuse:null});continue}if(t.some(p=>Od(p,{...r,y:Z(r.x,r.z)}))&&(r.held=.5),r.held>0){r.held-=i,Object.assign(r,{mood:"frozen",goal:null,stay:0,fuse:null});continue}if(r.mood==="fleeing"){if(r.stay-=i,r.stay>0&&Math.hypot(r.goal.x-r.x,r.goal.z-r.z)>.5){nl(n,r,r.goal,Fd,i,e);continue}Object.assign(r,{mood:"creeping",goal:null})}let l=Bx(t,r),h=r.rest<=0&&!o.gentle&&!((n.sparing.get(o.id)||0)>n.clock),f=h&&xT(n,o,e),d=h&&!f&&r.eyes==="yellow"&&o.light==="flashlight"&&!Bx([o],r);if(f||d){if(a<Ox){Vx(n,r,o,f?"pounce":"snatch");continue}if(a>7.5&&r.fuse===null){nl(n,r,o,Fd,i,e),r.mood="running";continue}if(r.fuse??=On(n,1,2.4),r.fuse-=i,r.fuse>0){r.mood="crouching";continue}if(nl(n,r,o,hT,i,e),r.mood="pouncing",Math.hypot(o.x-r.x,o.z-r.z)<Ox){Vx(n,r,o,f?"pounce":"snatch");continue}r.fuse<-3&&Object.assign(r,{fuse:null,rest:On(n,4,8),goal:null});continue}if(r.fuse=null,r.seen=l?r.seen+i:0,r.goal||Object.assign(r,{goal:gT(n,r,o,e),stay:On(n,2,6)}),!r.goal){r.mood="staring";continue}if(Math.hypot(r.goal.x-r.x,r.goal.z-r.z)>.4){let p=r.x,x=r.z;nl(n,r,r.goal,a>24?cT:r.eyes==="red"&&!l?Fd:lT,i,e),r.mood="darting",Math.hypot(r.x-p,r.z-x)<.1&&(r.stay-=i)<0&&(r.goal=null);continue}r.stay-=i,r.mood=r.seen>1.1?"hiding":"staring",(r.stay<=0||r.seen>4.5)&&(r.goal=null)}}function nl(n,t,e,i,r,s=[]){let o=e.x-t.x,a=e.z-t.z,c=Math.hypot(o,a);if(c<.01)return;let l=Math.min(c,i*r),h=t.x,f=t.z;Di(t,o/c*l,a/c*l,n.walls),(!Vd(n,t.x,t.z)||Lo(s,t,.4))&&Object.assign(t,{x:h,z:f});let d=Math.hypot(t.x-h,t.z-f);t.pace=d/r}function vT(n,t,e,i,r,{pieces:s=[],walls:o=[]}={}){if(!sT(r)){n.list=[],n.caught=[],n.wait=8;return}n.pieces=s,n.walls=o;let a=t.filter(l=>!l.swimming),c=[...e.map(l=>({x:l.x,z:l.z,r:rT(l.reach)})),...t.filter(l=>l.light==="torch").map(l=>({x:l.x,z:l.z,r:iT}))];if(!a.length)return void(n.list=[]);for(n.left+=Math.min(i,2);n.left>=.25;)n.left-=.25,yT(n,a,c,.25)}var Gx="me";function Yx(n,t,e,i,r,{busy:s=!1,...o}={}){return vT(n,[{id:Gx,x:t.x,z:t.z,y:t.y,yaw:t.yaw,look:t.look,light:t.light,gentle:t.gentle||s,swimming:t.swimming||t.under}],e,i,r,o),_T(n,Gx)}var eu=n=>Math.round(n*100)/100,_T=(n,t)=>n.caught.filter(e=>e.who===t).map(({n:e,how:i,eyes:r})=>({n:e,how:i,eyes:r})),Zx=n=>n.list.map(t=>({id:t.id,n:t.n,x:eu(t.x),z:eu(t.z),yaw:eu(t.yaw),size:eu(t.size),eyes:t.eyes,mood:t.mood}));var MT=new te({color:461066,roughness:.16,metalness:.25}),wT=new Ue({color:16769597}),bT=new Ue({color:16722450}),ST=new Ue({color:329220}),Gd=new He(1,18,14),nu={yellow:tl(16765498),red:tl(16726556)};nu.yellow.opacity=.2;nu.red.opacity=.26;function TT({n,size:t,eyes:e}){let i=new Mt,r=new Mt,s=[];i.add(r);let o=(h,f,d,u,p,x)=>{let g=new vt(Gd,MT);return g.position.set(h,f,d),g.scale.set(u,p,x),r.add(g),g};o(0,.42,0,.42,.5,.38),o(.03,.8,.02,.27,.3,.25),o(0,.05,.05,.64,.07,.58);let a=[o(-.33,.4,-.12,.09,.17,.09),o(.34,.33,.1,.1,.2,.1)],c=e==="red",l=(h,f,d)=>{let u=new Mt,p=new vt(Gd,c?bT:wT),x=new vt(Gd,ST),g=new bn(nu[e]||nu.yellow);p.scale.set(d*(c?1.12:.86),d*(c?.66:1.22),d*.5),x.position.z=-d*.4,u.rotation.z=c?h<0?-.42:.42:0,u.r=d,g.scale.setScalar(d*5),g.renderOrder=3,u.add(p,x,g),u.position.set(h,f,-.27),r.add(u),s.push(u),u.pupil=x};return l(-.135,.8,.125),l(.135,.82,.112),n%6===2&&l(.02,.56,.075),i.scale.setScalar(t),i.tall=1,i.pose=(h,f,d)=>{let u=f*1.7+n*2.1,p=d||h.mood==="frozen",x=p?1:{hiding:.3,crouching:.55+.05*Math.sin(f*22),darting:.8,running:.85,fleeing:.75,pouncing:1.45}[h.mood]??1;if(i.tall+=(x-i.tall)*.16,!p){let g=1/Math.sqrt(i.tall);r.scale.set(g*(1+.05*Math.sin(u)),i.tall*(1+.07*Math.sin(u*1.3+1)),g*(1+.05*Math.cos(u))),r.position.y=h.mood==="pouncing"?Math.min(.7,r.position.y+.07):r.position.y*.8,r.rotation.x=h.mood==="pouncing"?-.5:h.mood==="running"||h.mood==="darting"?-.22:0,r.rotation.z=.07*Math.sin(u*.7),a.forEach((m,y)=>m.position.y=.42-.3*((f*.13+y*.5+n*.37)%1))}s.forEach((g,m)=>{let y=(f*.23+n*.31+m*.013)%1;g.scale.y=p?1.25:y<.03?.08:1;let v=g.r*(p?.4:1);g.pupil.scale.set(v*(c?.17:.4),v*(c?.62:.5),g.r*.3)})},i}function $x(n,t,e,{world:i,caught:r}){let s=Tn(10),o=new Map,a=null,c=0,l=[],h=null,f=()=>1,d=0;function u(m){let y=h.currentTime,v=h.createOscillator(),_=h.createGain(),S=h.createStereoPanner(),M=Math.hypot(m.x-t.x,m.z-t.z),T=70+60*Math.random(),E=.3*f()/(1+(M/4)**2);E<.002||(S.pan.value=.8*((m.x-t.x)*Math.cos(t.yaw)-(m.z-t.z)*Math.sin(t.yaw))/Math.max(1.5,M),v.frequency.setValueAtTime(T,y),v.frequency.exponentialRampToValueAtTime(T*2.6,y+.13),_.gain.setValueAtTime(0,y),_.gain.linearRampToValueAtTime(E,y+.02),_.gain.exponentialRampToValueAtTime(1e-4,y+.17),v.connect(_).connect(S).connect(h.destination),v.start(y),v.stop(y+.2))}let p=document.createElement("div");p.id="got",p.innerHTML="<i></i><i></i>",document.body.append(p);function x(){if(h?.state!=="running")return;let m=h.currentTime,y=h.createOscillator(),v=h.createGain();y.frequency.setValueAtTime(52,m),y.frequency.exponentialRampToValueAtTime(210,m+.16),y.frequency.exponentialRampToValueAtTime(45,m+.5),v.gain.setValueAtTime(0,m),v.gain.linearRampToValueAtTime(.75*f(),m+.03),v.gain.exponentialRampToValueAtTime(1e-4,m+.62),y.connect(v).connect(h.destination),y.start(m),y.stop(m+.65)}let g=null;return{start(m){m||(a=Hx({seed:Date.now()>>>0}))},listen(m,y){h=m,f=y},got(m=[]){let y=m.at(-1)?.n??0,v=g!==null&&y>g?m.at(-1):null;return g=Math.max(g??0,y),v?(x(),v.how==="pounce"&&(p.className="",p.offsetWidth,p.className=v.eyes),v.how):null},update(m,y=performance.now()){s.feed(m||[],y)},get stamp(){return c},get list(){return l},hunger:()=>Bd(l,t),draw(m,y,v=0){if(a){let{flames:S,time:M,...T}=i();r(Yx(a,{...t,look:v},S,m,M,T)),s.feed(Zx(a),performance.now()-a.left*1e3)}let _=new Set;l=s.list();for(let S of l){_.add(S.id);let M=o.get(S.id),T=!M;T&&(M=TT(S),o.set(S.id,M),n.add(M));let E=!T&&Od({...t,look:v},M.position);(T||!E||Math.hypot(S.x-M.position.x,S.z-M.position.z)>1.5)&&M.position.set(S.x,e(S.x,S.z),S.z),M.rotation.y=S.yaw,M.pose(S,y,E)}for(let[S,M]of o)_.has(S)||(n.remove(M),o.delete(S));if(h?.state==="running"&&o.size&&y>d){d=y+1.2+4*Math.random();let S=[...o.values()];u(S[Math.floor(Math.random()*S.length)].position)}c=o.size?Math.floor(y*12):0}}}var AT=150,ET=82,Hd=(n,t,e,i,r)=>Ms(n).some(s=>{let o=Io(t.get(s.id),r);return o>0&&Math.hypot(s.x-e,s.z-i)<Math.max(3,o*.6)});function CT({ground:n,wet:t,night:e=0,fire:i,roof:r,torch:s}){let o=(c,l)=>c+(l-c)*e;if(t)return-o(.28,.5);if(i)return 2.2;let a=n>AT?o(.12,.3):n>ET?o(0,.12):0;return a>0?-a*(r?.25:1)*(s?.55:1):r?.6:.25}function Jx(n,t,e){let i=n.warmth??100;return n.hardy?(n.warmth=100,""):(n.warmth=Math.max(0,Math.min(100,i+CT(e)*t)),n.warmth<=0?"frozen":i>20&&n.warmth<=20?"You\u2019re freezing \xB7 Get to a fire":i>50&&n.warmth<=50?"You\u2019re getting cold \xB7 A fire would help":"")}var iu=100,Kx=8;function RT(n){return[[n.air<=0,12,"You ran out of air","You need air!"],[!n.hardy&&n.warmth<=0,3,"You got too cold","The cold is hurting you \xB7 Find a fire"],[n.cooties>=Do,3,"Too many cooties","The cooties are hurting you \xB7 Run for the water"],[n.thirst<=0,2,"You had nothing to drink","You\u2019re parched, and it hurts \xB7 Find water"],[n.hunger<=0,1.2,"You had nothing to eat","You\u2019re starving, and it hurts \xB7 Find food"]].filter(([t])=>t)}function ru(n,t,e){return t>0?(n.health=Math.max(0,(n.health??iu)-t),n.sore=Kx,n.hurtBy=e,n.health<=0):!1}var jx=n=>Math.max(0,(n-15)*7);function Qx(n,t,{fire:e=!1,roof:i=!1}={}){let r=n.health??iu,s=RT(n);if(n.health=r,n.sore=Math.max(0,(n.sore||0)-t),s.length?(n.health=Math.max(0,r-s.reduce((a,[,c])=>a+c,0)*t),n.sore=Kx):!n.sore&&n.thirst>20&&n.hunger>20&&(n.health=Math.min(iu,r+(e?2:i?1.2:.6)*t)),n.health<=0)return{died:s[0]?.[2]??n.hurtBy??"You were badly hurt"};if(r>25&&n.health<=25)return{say:"You\u2019re badly hurt \xB7 Get somewhere safe"};let o=n.trouble;return n.trouble=s[0]?.[2]??"",s.length&&n.trouble!==o?{say:s[0][3]}:{}}var ty=()=>({health:iu,thirst:100,hunger:100,warmth:100,cooties:0,washed:0,sore:0,trouble:"",flask:0,sit:null});function ey(n,t,e,i=!1){let r=[];if(i)return{says:r,died:""};n.light==="torch"&&(n.lightUntil-=Wx(e.thieves,n,t));let s=qx(n,t,e.wet);s&&r.push([s,3]);let o=Jx(n,t,{...e,torch:n.light==="torch"});o&&o!=="frozen"&&r.push([o,4]);let{say:a,died:c}=Qx(n,t,e);return a&&r.push([a,4]),{says:r,died:c||""}}var ny=18e6/24e3,PT=460,zT=600,Wd=520,Xd=1500,DT=.1,LT=.3,pe=(n,t)=>Math.hypot(n.x-t.x,n.z-t.z),ou=(n,t)=>Math.atan2(-n,-t),iy=(n,t=3e3)=>{let e=new Map;return(i,r)=>{let s=i+","+r;return e.has(s)||(e.size>=t&&e.clear(),e.set(s,n(i,r))),e.get(s)}},ry=(n,t)=>Math.hypot(Z(n+3,t)-Z(n-3,t),Z(n,t+3)-Z(n,t-3))/6;function au(n,t,e,i,r,s){let o=null,a=0;for(let c=0;c<r;c++){let l=Rt(c+i,17)*Math.PI*2,h=Math.sqrt(Rt(c+i,29))*e,f={x:n+Math.sin(l)*h,z:t+Math.cos(l)*h},d=s(f.x,f.z);d>a&&([o,a]=[f,d])}return o}var kT=(n,t)=>{let e=Z(n,t);return e>1.5&&e<125&&ry(n,t)<.35?1.6-en(n,t):-1},sy=(n,t)=>{let e=Z(n,t);return e>2&&e<112&&ry(n,t)<.5&&en(n,t)>.52?en(n,t):-1},oy=(n,t)=>{let e=Math.ceil(pe(n,t)/12);for(let i=0;i<=e;i++)if(Z(n.x+(t.x-n.x)*i/e,n.z+(t.z-n.z)*i/e)<.05)return!1;return!0};function UT(n,t,e){for(let i=10;i<=e;i+=10)for(let r=0,s=Math.ceil(i/2.5);r<s;r++){let o=r/s*Math.PI*2,a={x:n+Math.sin(o)*i,z:t+Math.cos(o)*i},c=Z(a.x,a.z);if(c>.05&&c<.7&&oy({x:n,z:t},a))return a}return null}var NT=iy((n,t)=>{if(Rt(n*73+5,t*131+9)>LT)return null;let e=(n+.25+.5*Rt(n,t*7+1))*Wd,i=(t+.25+.5*Rt(n*7+1,t))*Wd,r=n*7349+t*9151|0;if(Math.hypot(e,i)<520)return null;let s=au(e,i,170,r,26,kT);if(!s)return null;let o=au(s.x,s.z,230,r+400,30,(c,l)=>oy(s,{x:c,z:l})?sy(c,l):-1),a=o&&UT(s.x,s.z,340);return a?{key:`elk:${n},${t}`,kind:"elk",salt:r,graze:s,bed:o,drink:a,early:(Rt(r,41)-.5)*4,gut:.8+.5*Rt(r,43),count:6+Math.floor(Rt(r,3)*8)}:null}),FT=iy((n,t)=>{if(Rt(n*211+3,t*97+21)>.8)return null;let e=(n+.3+.4*Rt(n,t*5+2))*Xd,i=(t+.3+.4*Rt(n*5+2,t))*Xd,r=n*6131+t*3571+77|0;if(Math.hypot(e,i)<1e3)return null;let s=au(e,i,260,r,30,sy);if(!s)return null;let o=[];for(let a=0;a<6;a++){let c=a/6*Math.PI*2+Rt(r,a),l=330+260*Rt(r,a+9),h=au(s.x+Math.sin(c)*l,s.z+Math.cos(c)*l,90,r+50*a,14,(f,d)=>Z(f,d)>1.5&&Z(f,d)<170?1+Rt(f|0,d|0):-1);h&&o.push(h)}return o.length>2?{key:`wolf:${n},${t}`,kind:"wolf",salt:r,den:s,round:o,early:(Rt(r,41)-.5)*3,gut:.8+.5*Rt(r,43),count:3+Math.floor(Rt(r,3)*3)}:null}),Or=(n,t,e)=>t<e?n>=t&&n<e:n>=t||n<e;function OT(n,t){let e=(t+n.home.early+24)%24;if(n.home.kind==="wolf")return n.hunger<28||n.tired>30&&Or(e,9,17)&&n.hunger<80||n.tired>92?"rest":"roam";let i={graze:n.hunger+(Or(e,4.5,9)||Or(e,16,20)?24:0),drink:n.thirst*1.15+(Or(e,18,20.5)||Or(e,5,6.5)?12:0),rest:n.tired+(Or(e,10.5,15)?26:0)+(Or(e,21,4)?34:0)};return n.doing&&(i[n.doing]+=16),Object.entries(i).sort((r,s)=>s[1]-r[1])[0][0]}var BT=n=>n.home.kind==="wolf"?n.doing==="rest"?n.home.den:n.home.round[n.leg%n.home.round.length]:{graze:n.home.graze,drink:n.home.drink,rest:n.home.bed}[n.doing],VT=n=>n.home.kind==="wolf"?1.9:1.15;function qd(n,t,e){let i=OT(n,e);i!==n.doing&&(n.doing=i);let r=BT(n),s=pe(n,r),o=Math.min(s,VT(n)*t*ny);s>.01&&(n.x+=(r.x-n.x)/s*o,n.z+=(r.z-n.z)/s*o),n.there=s-o<4;let a=n.home.kind==="wolf",c=n.there?n.doing:"walk";a?(n.there&&n.doing==="roam"&&n.leg++,n.hunger+=3*n.home.gut*t,n.tired+=(c==="rest"?-13:4.5)*t,n.asleep&&n.hunger>62&&Rt(n.home.salt+Math.floor(n.total*10),5)<.02&&(n.hunger=4)):(n.hunger+=(c==="graze"?-15:6.5*n.home.gut)*t,n.thirst+=(c==="drink"?-260:c==="walk"?8:5.5)*t,n.tired+=(c==="rest"?-14:6)*t);for(let l of["hunger","thirst","tired"])n[l]=It(n[l],0,100);n.total+=t}var ay=({day:n,hour:t})=>n*24+t;function GT(n,t){let e=ay(t),i=(Math.floor(e/24)-1)*24,r=n.salt+i,s=n.graze??n.den,o={home:n,asleep:!0,x:s.x,z:s.z,total:i,leg:Math.floor(Rt(r,1)*6),hunger:Rt(r,2)*60,thirst:Rt(r,3)*50,tired:Rt(r,4)*50,doing:null,there:!1};return ly(o,e),o}function ly(n,t){for(;n.total<t-1e-6;)qd(n,Math.min(DT,t-n.total),n.total%24)}var cy=({seed:n=1}={})=>({seed:n,groups:new Map,next:1,left:0,bites:[],times:0,scent:0,resting:new Map}),bs=n=>(n.seed=Math.imul(n.seed,1664525)+1013904223>>>0,n.seed/4294967296);function HT(n,t){if(t.asleep=!1,t.members){for(let e of t.members)Object.assign(e,lu(t,e),{pace:0,mood:"calm",stamina:100,yaw:bs(n)*6.28});return}t.members=Array.from({length:t.home.count},(e,i)=>{let r=t.home.kind==="wolf",s=r?"wolf":i===0?"bull":i>t.home.count-3?"calf":"cow",o={id:1e5+n.next++,kind:s,n:i,a:i*2.4+Rt(t.home.salt,i),r:(r?2.2:3.4)*Math.sqrt(i+.6),hp:100,stamina:100,old:!r&&i===1,pace:0,mood:"calm",yaw:bs(n)*6.28,size:.92+.16*Rt(t.home.salt+i,8),rest:0};return Object.assign(o,lu(t,o))})}var lu=(n,t)=>({x:n.x+Math.sin(t.a)*t.r,z:n.z+Math.cos(t.a)*t.r});function WT(n,t){for(let[e,i,r]of[[Wd,NT,520],[Xd,FT,1100]])for(let s=Math.floor((n.x-r)/e);s<=Math.floor((n.x+r)/e);s++)for(let o=Math.floor((n.z-r)/e);o<=Math.floor((n.z+r)/e);o++){let a=i(s,o);a&&t.set(a.key,a)}}function ws(n,t,e,i,r){let s=t.x-n.x,o=t.z-n.z,a=Math.hypot(s,o);if(a<.05)return void(n.pace=0);let c=Math.min(a,e*i),l=n.snag>0?n.lean:0;n.snag=Math.max(0,(n.snag||0)-i);for(let h of[l,0,.7,-.7,1.4,-1.4,2.2,-2.2]){let f=Math.atan2(s,o)+h*(n.n%2?1:-1),d=Math.sin(f)*c,u=Math.cos(f)*c;if(Z(n.x+d,n.z+u)<(n.mood==="leaving"?-.8:.02))continue;let p={x:n.x,z:n.z};Di(n,d,u,r);let x=pe(n,p);if(x<c*.35&&h!==-2.2){Object.assign(n,p);continue}h&&h!==l&&Object.assign(n,{snag:.8,lean:h}),n.pace=x/i,x>.02&&(n.yaw=ou(n.x-p.x,n.z-p.z));return}n.pace=0}var rl=n=>({x:n.reduce((t,e)=>t+e.x,0)/n.length,z:n.reduce((t,e)=>t+e.z,0)/n.length}),XT=n=>n.under?0:n.seated?13:n.crouch>.5?17:n.pace>5?62:n.pace>.3?40:30;function qT(n,t,e,i,r,s,o,a){let c=rl(t.members),l=null,h=1/0,f=null,d=(u,p)=>{let x=1/0;for(let g of t.members)x=Math.min(x,pe(g,u));x<p&&x<h?[l,h]=[u,x]:x<p*1.8&&Xh(c.x,c.z,u.x,u.z)&&(f=u)};t.ran=t.flee?(t.ran||0)+r:Math.max(0,(t.ran||0)-r*.5);for(let u of e)d(u,XT(u)*(t.ran>14&&!(u.pace>.3)?.3:1));for(let u of i)d(u,u.hunting?62:20);if(l&&(t.flee={from:{x:l.x,z:l.z},left:5}),t.flee){t.flee.left-=r;let u=Math.atan2(c.x-t.flee.from.x,c.z-t.flee.from.z);for(let p of t.members){let x=Math.atan2(p.x-t.flee.from.x,p.z-t.flee.from.z),g=pe(p,t.flee.from)<48,m=g?x:u+.45*Math.sin(x-u),y=g?0:.5,v=(p.stamina>20?11:p.stamina>2?8:5)*(p.kind==="calf"?.94:p.old?.93:1)*(.7+.3*(p.hp/100));p.stamina=Math.max(0,p.stamina-3.4*r),p.mood="leaving",p.lying=!1,ws(p,{x:p.x+Math.sin(m)*30+(c.x-p.x)*y,z:p.z+Math.cos(m)*30+(c.z-p.z)*y},v,r,a)}Object.assign(t,rl(t.members)),t.tired=Math.min(100,t.tired+.4*r),t.thirst=Math.min(100,t.thirst+.3*r),t.flee.left<=0&&(t.flee=null),t.total+=s;return}f?t.total+=s:qd(t,s,o);for(let u of t.members){u.stamina=Math.min(100,u.stamina+3*r),u.hp=Math.min(100,u.hp+.05*r);let p=lu(t,u),x=pe(u,p);if(f){u.pace=0,u.mood="watching",u.yaw=ou(f.x-u.x,f.z-u.z);continue}t.there&&t.doing==="graze"&&(u.rest-=r)<0&&(u.rest=6+bs(n)*16,u.a+=(bs(n)-.5)*.9,u.r=It(u.r+(bs(n)-.5)*4,1.5,17)),x>(t.there?1.2:3)?(ws(u,p,t.there?1:Math.min(3.2,1.25+x*.12),r,a),u.lying=!1,u.mood="walking"):(u.pace=0,u.lying=t.there&&t.doing==="rest"&&u.n%6!==5,u.mood=t.there?t.doing==="drink"?"drinking":t.doing==="graze"||u.lying?"grazing":"alert":"walking")}}var su=n=>!n.gentle&&!n.safe&&!n.under&&!n.swimming;function YT(n,t,e,i,r,s,o,a){let c=rl(t.members),l=Or(o,19.5,5);t.weary=Math.max(0,(t.weary||0)-r);for(let u of t.members)u.hp=Math.min(100,u.hp+.1*r);if(t.spooked>0){t.spooked-=r,t.hunt=null;let u=Math.atan2(c.x-t.fled.x,c.z-t.fled.z);for(let p of t.members)p.mood="uneasy",p.lying=!1,pe(p,t.fled)<150?ws(p,{x:p.x+Math.sin(u+(p.n-1)*.2)*30,z:p.z+Math.cos(u+(p.n-1)*.2)*30},10,r,a):p.pace=0;Object.assign(t,rl(t.members)),t.total+=s;return}let h=e.filter(u=>!u.under&&pe(u,c)<130).sort((u,p)=>pe(u,c)-pe(p,c)),f=h.find(u=>su(u)&&pe(u,c)<85);if(t.hunt?.who&&!e.some(u=>u.id===t.hunt.who&&pe(u,c)<140&&su(u))&&(t.hunt=null),t.hunt?.elk&&(t.hunt.elk.hp<=0||pe(t.hunt.elk,c)>190||e.some(u=>pe(u,t.hunt.elk)<55))&&(t.hunt=null),t.hunt&&(t.hunt.left-=r)<0&&(t.hunt=null,t.weary=100),!t.hunt&&!t.weary){let u=l?52:74;if(f&&t.hunger>u)t.hunt={who:f.id,left:80,lunge:9};else if(t.hunger>48){let p=null,x=150;for(let g of i)for(let m of g.members){let y=pe(m,c)+m.hp*.25+m.stamina*.2-(m.kind==="calf"||m.old?12:0);y<x&&!e.some(v=>pe(v,m)<70)&&([p,x]=[m,y])}p&&(t.hunt={elk:p,left:48})}}if(t.hunt){let u=t.hunt.who&&e.find(x=>x.id===t.hunt.who),p=u||t.hunt.elk;if(u){let x=e.filter(m=>m!==u&&pe(m,u)<14).length,g=u.light==="torch"?9:6.5;if(t.hunt.lunge-=r/(1+x*.8),t.hunt.lunge<=0&&u.light!=="torch"&&!t.members.some(m=>m.lunging)){let m=t.members.reduce((y,v)=>pe(y,u)<pe(v,u)?y:v);pe(m,u)<14&&(m.lunging=2.4),t.hunt.lunge=3.6+bs(n)*2.6}for(let m of t.members){if(m.mood="uneasy",m.lying=!1,m.lunging>0){m.lunging-=r,ws(m,u,12,r,a),pe(m,u)<1.5&&(n.bites.push({n:++n.times,who:u.id,amount:13,left:8}),m.lunging=0),m.lunging<=0&&(m.lunging=0);continue}let y=m.a+(t.hunt.turn=(t.hunt.turn||0)+r*.02),v={x:u.x+Math.sin(y)*g,z:u.z+Math.cos(y)*g},_=pe(m,v);_>.8?ws(m,v,_>12?11:_>4?8:3,r,a):(m.pace=0,m.yaw=ou(u.x-m.x,u.z-m.z))}}else for(let x of t.members){x.lying=!1,x.mood="alert",x.stamina=Math.max(0,x.stamina-2*r);let g={x:p.x+Math.sin(x.a)*1.2,z:p.z+Math.cos(x.a)*1.2};if(ws(x,g,x.stamina>5?9.15:5,r,a),(x.rest-=r)<0&&pe(x,p)<2){if(x.rest=1.2,p.kind==="calf"&&i.flatMap(y=>y.members).find(y=>y.kind==="cow"&&pe(y,p)<10)&&bs(n)<.62){x.rest=5,x.stamina=Math.max(0,x.stamina-35);continue}p.hp-=24,p.stamina=Math.max(0,p.stamina-15),p.hp<=0&&(t.hunger=3,t.fed={x:p.x,z:p.z,left:90})}}Object.assign(t,rl(t.members)),t.total+=s,t.hunger=Math.min(100,t.hunger+3*s);return}for(let u of t.members)u.lunging=0,u.stamina=Math.min(100,u.stamina+4*r);if(t.fed&&(t.fed.left-=r)>0)t.total+=s;else if(h.some(su)&&t.hunger>34&&!t.weary){let u=h.find(su),p=pe(t,u),x=38;if(t.fed=null,t.following=u.id,Math.abs(p-x)>5){let g=Math.min(Math.abs(p-x),(p>60?6:3)*r)*Math.sign(x-p);t.x+=(t.x-u.x)/(p||1)*g,t.z+=(t.z-u.z)/(p||1)*g}t.there=!1,t.total+=s,t.hunger=Math.min(100,t.hunger+3*s)}else t.fed=t.following=null,qd(t,s,o);let d=t.fed||t.there&&t.doing==="rest";for(let u of t.members){let p=lu(t,u),x=pe(u,p);if(x>1.5)ws(u,p,Math.min(9,2+x*.35),r,a),u.lying=!1,u.mood="calm";else{u.pace=0,u.lying=!!d,u.mood=d?"lying down":t.following?"alert":"calm";let g=t.following&&h.find(m=>m.id===t.following);g&&(u.yaw=ou(g.x-u.x,g.z-u.z))}}}function hy(n,t,e,i,{walls:r=[]}={}){n.left+=Math.min(e,2);for(let s of n.bites)s.left-=e;if(n.bites=n.bites.filter(s=>s.left>0),n.scent-=e,n.scent<=0){n.scent=1.5;let s=ay(i),o=new Map;for(let a of t)WT(a,o);for(let[a,c]of o){let l=n.groups.get(a);l&&!l.asleep||(!l||s-l.total>24||s<l.total?l={...GT(c,i),members:l?.members}:ly(l,s),t.some(h=>pe(h,l)<PT)?(n.groups.set(a,l),HT(n,l)):l.members&&n.groups.set(a,l))}for(let a of n.groups.values())!a.asleep&&!t.some(c=>pe(c,a)<zT)&&Object.assign(a,{asleep:!0,hunt:null,flee:null,spooked:0,fed:null,total:s});if(n.groups.size>300)for(let[a,c]of n.groups)c.asleep&&n.groups.delete(a)}for(;n.left>=.25;){n.left-=.25;let s=.25/ny,o=[...n.groups.values()].filter(h=>!h.asleep&&h.members.length),a=o.filter(h=>h.home.kind==="wolf"),c=o.filter(h=>h.home.kind==="elk"),l=a.flatMap(h=>h.members.map(f=>({x:f.x,z:f.z,hunting:!!h.hunt?.elk})));for(let h of c)qT(n,h,t,l,.25,s,i.hour,r);for(let h of a)YT(n,h,t,c,.25,s,i.hour,r);for(let h of c)h.members=h.members.filter(f=>f.hp>0)}}var ZT=11;function uy(n,t){let e=0;for(let i of n.groups.values()){if(i.asleep||i.home.kind!=="wolf")continue;let r=i.members.filter(s=>{let o=pe(s,t),a=Math.atan2(-(s.x-t.x),-(s.z-t.z))-t.yaw;return o<ZT&&(o<1.5||Math.cos(a)>.75)});r.length&&(e+=r.length,Object.assign(i,{spooked:110,fled:{x:t.x,z:t.z},hunt:null,weary:330}))}return e}var il=n=>Math.round(n*100)/100,fy=(n,t)=>n.bites.filter(e=>e.who===t).map(({n:e,amount:i})=>({n:e,amount:i})),$T=n=>[...n.groups.values()].filter(t=>!t.asleep).flatMap(t=>t.members.map(e=>({g:t,m:e}))),dy=(n,t,e=520)=>$T(n).filter(({m:i})=>pe(i,t)<e).map(({m:i})=>({id:i.id,kind:i.kind,x:il(i.x),z:il(i.z),y:0,yaw:il(i.yaw),pace:il(i.pace),mood:i.mood,size:il(i.size),...i.lying&&{lying:!0}}));var py=9398855,Yd=13481361,cu=3877408,hu=15327179,tr=13218959,JT=new te({vertexColors:!0,roughness:.92});function Zd(n,t){let e=new wt(t),i=n.attributes.position.count,r=new Float32Array(i*3);for(let s=0;s<i;s++)e.toArray(r,s*3);return n.setAttribute("color",new xe(r,3)),n}var Bn=(n,t,e,i,r,s,o)=>Zd(new He(1,14,10),n).scale(r,s,o).translate(t,e,i),my=(n,t,e,i,r,s)=>Zd(new He(1,10,8),n).scale(e,i,r).rotateZ(-t*.95).translate(t*.155,.6,s);function Vn(n,t,e,i,r=i){let s=new F(...t),o=new F(...e),a=o.clone().sub(s),c=Zd(new re(r,i,a.length(),7),n);return c.applyQuaternion(new Ln().setFromUnitVectors(new F(0,1,0),a.normalize())),c.translate(...s.add(o).multiplyScalar(.5).toArray())}function uu(n,t){let e=new vt($n(t),JT);e.layers.set(1),n.add(e)}function fu({kind:n,mark:t,elk:e}){let i=e?11111011:py,r=e?4928292:py,s=new Mt,o=new Mt;s.add(o);let a=[Bn(i,0,.88,.02,.2,.225,.5),Bn(r,0,.92,-.32,.175,.23,.24),Bn(i,0,.91,.36,.195,.23,.23),Bn(Yd,0,.77,.02,.15,.13,.4),Bn(hu,0,.93,.51,.115,.15,.09)];if(t&&a.push(Bn(hu,.158,.99,-.3,.03,.055,.045)),n==="fawn")for(let g=0;g<14;g++)a.push(Bn(hu,(g%2?1:-1)*.183,.92+.05*Math.sin(g*2.1),-.28+.045*g,.022,.022,.024));uu(o,a);let c=new Mt;c.position.set(0,1.02,.55),o.add(c),uu(c,[Vn(hu,[0,0,0],[0,-.13,.03],.022),Bn(cu,0,-.17,.035,.024,.045,.024)]);let l=new Mt;l.position.set(0,1,-.42),o.add(l);let h=[Vn(r,[0,-.08,.06],[0,.42,-.2],e?.15:.125,e?.09:.075),Bn(r,0,.48,-.26,.082,.092,.125),Bn(Yd,0,.44,-.39,.052,.054,.1),Bn(cu,0,.45,-.482,.033,.028,.022)];for(let g of[-1,1])h.push(Bn(cu,g*.073,.5,-.31,.014,.018,.02),my(i,g,.046,.125,.02,-.19),my(Yd,g,.03,.095,.014,-.203)),n==="buck"&&h.push(Vn(tr,[g*.045,.55,-.22],[g*.2,.78,-.17],.017,.014),Vn(tr,[g*.2,.78,-.17],[g*.18,.99,-.26],.014,.006),Vn(tr,[g*.2,.78,-.17],[g*.33,.95,-.1],.014,.01),Vn(tr,[g*.33,.95,-.1],[g*.32,1.08,-.2],.01,.005),Vn(tr,[g*.33,.95,-.1],[g*.42,1.06,-.02],.01,.005)),n==="buck"&&e&&h.push(Vn(tr,[g*.33,.95,-.1],[g*.4,1.2,.14],.016,.01),Vn(tr,[g*.4,1.2,.14],[g*.34,1.42,.12],.01,.004),Vn(tr,[g*.4,1.2,.14],[g*.46,1.34,.34],.01,.004),Vn(tr,[g*.12,.66,-.2],[g*.15,.8,-.42],.012,.004));uu(l,h);let f=new he;f.name="nose",f.position.set(0,.45,-.482),l.add(f);let d=[];for(let[g,m]of[[-.1,-.34],[.1,-.34],[-.11,.38],[.11,.38]]){let y=new Mt,v=m>0?1:0;y.position.set(g,.82,m),o.add(y),uu(y,[Vn(e?r:i,[0,.06,0],[0,-.38,v*.07],v?.085:.062,.032),Vn(i,[0,-.38,v*.07],[0,-.76,v*.02],.03,.02),Bn(cu,0,-.785,v*.02-.012,.029,.035,.042)]),d.push(y)}s.scale.setScalar((n==="fawn"?.58:n==="buck"?1.12:1)*(e?1.42:1));let u=0,p=0,x=null;return s.pose=(g,m,y)=>{let v=g.pace||0,_=g.mood==="leaving"&&v>3;p+=m*(_?9:v*5.2),x=x===null?g.lying?1:0:x+((g.lying?1:0)-x)*(1-Math.exp(-m*1.6));let S=!g.lying&&(g.mood==="drinking"||g.mood==="grazing"&&v<.1),M=S&&Math.sin(y*.37+g.id*2.3)>.86,T=S&&!M?-2.05+.05*Math.sin(y*5+g.id):_?-.12:g.mood==="watching"||g.mood==="alert"?.12:-.35;u+=(T-u)*(1-Math.exp(-m*3.2)),l.rotation.x=u;let E=Math.max(0,Math.min(1,(-u-.5)/1.5)),b=g.mood==="drinking"?.33:.27;if(l.position.set(0,1-b*E,-.42-.07*E),g.lying&&g.mood==="grazing"&&(l.rotation.x+=.02*Math.sin(y*7+g.id)*(Math.sin(y*.5+g.id)>-.7?1:0)),c.rotation.x=_?-1.5:.18*Math.max(0,Math.sin(y*2.7+g.id*4))**12,_){let w=Math.abs(Math.sin(p/2));x=0,d.forEach(I=>I.scale.y=1),o.position.y=.52*w,o.rotation.x=.13*Math.cos(p),d.forEach((I,C)=>I.rotation.x=(C<2?1:-1)*.32*w)}else{o.position.y=0,o.rotation.x=0;let w=Math.min(1,v)*.34;if(d.forEach((I,C)=>I.rotation.x=w*Math.sin(p+[0,Math.PI,Math.PI*1.5,Math.PI/2][C])),x>.001){let I=Math.min(1,x*1.5),C=Math.max(0,x*1.5-.5);o.position.y=-.31*(I+C),o.rotation.x=-.35*(I-C),d.forEach((z,U)=>{let P=U<2?I:C;z.rotation.x+=(U<2?-1.35:1.35)*P,z.scale.y=1-.55*P})}else d.forEach(I=>I.scale.y=1)}},s}var KT={bull:"buck",cow:"doe",calf:"fawn"};function gy(n,t,{walls:e,time:i,safe:r}){let s=Tn(16),o=new Map,a=[],c=document.createElement("canvas");c.width=c.height=64;let l=c.getContext("2d"),h=l.createRadialGradient(32,32,0,32,32,32);h.addColorStop(0,"#ffffffff"),h.addColorStop(.45,"#ffffff66"),h.addColorStop(1,"#ffffff00"),l.fillStyle=h,l.fillRect(0,0,64,64);let f=new ci(c),d=null,u=[],p=null,x=null,g=()=>0,m=0,y=null,v=0,_=!1;function S(T){let E=g()/(1+(T/6)**2);if(!x||x.state!=="running"||E<.002)return;let b=x.currentTime,w=x.createOscillator(),I=x.createOscillator(),C=x.createGain(),z=x.createBiquadFilter(),U=x.createGain(),P=1.3+Math.random()*.9;w.type="sawtooth",w.frequency.setValueAtTime(62+Math.random()*14,b),w.frequency.linearRampToValueAtTime(48,b+P),I.frequency.value=23+Math.random()*6,C.gain.value=26,I.connect(C).connect(w.frequency),z.type="lowpass",z.frequency.value=420,U.gain.setValueAtTime(1e-4,b),U.gain.exponentialRampToValueAtTime(.5*E,b+.25),U.gain.exponentialRampToValueAtTime(1e-4,b+P),w.connect(z).connect(U).connect(x.destination);for(let O of[w,I])O.start(b),O.stop(b+P)}let M=T=>{let E=T.kind==="wolf"?Oh(T.id):fu({kind:KT[T.kind],elk:!0});return E.scale.multiplyScalar((T.kind==="wolf"?2.3:1)*(T.size||1)),T.kind==="wolf"&&E.scale.multiply(new F(.82,1.1,1.08)),E.position.set(T.x,Z(T.x,T.z),T.z),E.rotation.y=T.yaw,n.add(E),E};return{get hunting(){return _},get stamp(){return v},start(T){T||(d=cy({seed:Date.now()>>>0}))},listen(T,E){x=T,g=E},update(T,E,b){d||(s.feed(T||[],b),u=E||[])},bitten(){let T=u.at(-1)?.n??0,E=p===null?[]:u.filter(b=>b.n>p);return p=Math.max(p??0,T),E.reduce((b,w)=>b+w.amount,0)},spray(){let T=new Mt;for(let E=0;E<34;E++){let b=new bn(new Ri({map:f,color:E%3?14256718:15773818,transparent:!0,opacity:.4,depthWrite:!1}));b.userData={out:1.2+E*.28,side:(Math.random()-.5)*(.3+E*.17),up:(Math.random()-.35)*(.3+E*.05),big:.5+E*.06},T.add(b)}return T.position.set(t.x,(t.y??Z(t.x,t.z))+1.2,t.z),T.rotation.y=t.yaw,T.userData.age=0,n.add(T),a.push(T),d?uy(d,t):0},draw(T,E){if(d){let C=y&&T>0?Math.hypot(t.x-y.x,t.z-y.z)/T:0;y={x:t.x,z:t.z},hy(d,[{id:"me",x:t.x,z:t.z,under:t.under,swimming:t.swimming,seated:Number.isFinite(t.sit),crouch:t.crouch,pace:C,gentle:t.gentle,light:t.light,safe:r()}],T,i(),{walls:e()}),s.feed(dy(d,t),performance.now()-d.left*1e3),u=fy(d,"me")}let b=new Set,w=1/0,I=!1;for(let C of s.list()){b.add(C.id);let z=o.get(C.id);z||o.set(C.id,z=M(C)),z.position.set(C.x,Z(C.x,C.z),C.z);let U=Math.atan2(Math.sin(C.yaw-z.rotation.y),Math.cos(C.yaw-z.rotation.y));z.rotation.y+=It(U,-1.4,1.4)*(1-Math.exp(-T*6));let P=Math.hypot(C.x-t.x,C.z-t.z);z.visible=P<480,I||=z.visible,C.kind==="wolf"&&C.mood==="uneasy"&&(w=Math.min(w,P)),z.visible&&z.pose({...C,id:C.id%97},T,E)}for(let[C,z]of o)b.has(C)||(n.remove(z),z.traverse(U=>U.geometry?.dispose()),o.delete(C));v=a.length?"puff"+Math.floor(E*12):I?Math.floor(E*4):0,_=w<60,w<22&&E>m&&(m=E+1.6+Math.random()*2,S(w));for(let C of[...a]){let z=C.userData.age+=T,U=Math.min(1,z/.5);for(let P of C.children){let O=P.userData;P.position.set(O.side*U,O.up*U,-O.out*U),P.scale.setScalar(O.big*(.4+U+z*.5)),P.material.opacity=.4*Math.max(0,1-z/2.6)}if(!(z<2.6)){n.remove(C);for(let P of C.children)P.material.dispose();a.splice(a.indexOf(C),1)}}}}}function xy(n){let t=n.spray??5;return n.under||t<1?"":(n.spray=t-1,t-1?`Bear spray \xB7 ${t-1} left`:"That was the last of your spray \xB7 Orange supply boxes have more")}var yy="Your spray is empty \xB7 Orange supply boxes have more";var jT={wood:'<path d="M6 22 34 10a7 7 0 0 1 6 13L13 36a7 7 0 0 1-7-14Z" fill="#8a5a34"/><ellipse cx="10" cy="29" rx="5.5" ry="7.2" transform="rotate(-24 10 29)" fill="#d9b27a"/><ellipse cx="10" cy="29" rx="2.6" ry="3.6" transform="rotate(-24 10 29)" fill="none" stroke="#a87c48"/>',stone:'<path d="M6 30 11 17 22 10 35 15 41 28 34 37 14 38Z" fill="#8f938f"/><path d="M11 17 22 10 35 15 24 21Z" fill="#b4b8b2"/><path d="M24 21 35 15 41 28 34 37Z" fill="#767b78"/>',flask:'<path d="M19 6h10v6c6 2 9 7 9 14v11a4 4 0 0 1-4 4H14a4 4 0 0 1-4-4V26c0-7 3-12 9-14Z" fill="#4f7f86"/><path d="M18 5h12v5H18Z" fill="#2c4146"/><path d="M14 27h20v9H14Z" fill="#a6e4ff"/>',spray:'<path d="M16 16h16v26a3 3 0 0 1-3 3H19a3 3 0 0 1-3-3Z" fill="#d9542b"/><path d="M18 10h12v6H18Z" fill="#2b2b2b"/><path d="M30 6v6H20V8Z" fill="#444"/><path d="M16 25h16v8H16Z" fill="#ffe5af"/>',glass:'<path d="M8 40 13 12h9l2 28ZM40 40 35 12h-9l-2 28Z" fill="#3b4247"/><path d="M20 18h8v8h-8Z" fill="#22282b"/><ellipse cx="16" cy="40" rx="8" ry="4" fill="#8fc7d8"/><ellipse cx="32" cy="40" rx="8" ry="4" fill="#8fc7d8"/>',flashlight:'<path d="M6 18h20l8-6v24l-8-6H6Z" fill="#53585c"/><path d="M34 12h5v24h-5Z" fill="#ffe59a"/><path d="M13 16h7v3h-7Z" fill="#c5413a"/>',torch:'<path d="m21 20 6 0-1 24h-4Z" fill="#7a5232"/><path d="M24 3c2 6 9 8 8 15a8 8 0 0 1-16 0c0-4 3-5 4-9 2 1 3 3 3 5 2-3 2-7 1-11Z" fill="#ff9a38"/>'};function vy(n,t,e,i){return[{kind:"flask",name:"Canteen",count:`${t.flask}/${e}`,note:"F to drink"},i&&{kind:"spray",name:"Bear spray",count:`${t.spray}/${i}`,note:"R to spray"},{kind:"flashlight",name:"Flashlight",count:"",note:"L to switch on"},t.light==="torch"&&{kind:"torch",name:"Torch",count:"",note:"Burning"},{kind:"glass",name:"Binoculars",count:"",note:"Hold Z"},n.wood>0&&{kind:"wood",name:"Wood",count:n.wood,note:"From firs"},n.stone>0&&{kind:"stone",name:"Stone",count:n.stone,note:"From the ground"}].filter(Boolean)}function _y(n,t){n.replaceChildren(...Array.from({length:18},(e,i)=>{let r=document.createElement("div"),s=t[i];if(!s)return r;r.className="held",r.title=s.name+" \xB7 "+s.note,r.innerHTML=`<svg viewBox="0 0 48 48" aria-hidden="true">${jT[s.kind]}</svg>`;let o=document.createElement("small"),a=document.createElement("b");return o.textContent=s.name,a.textContent=s.count,r.append(o,a),r}))}var fn=new Set,QT=(n,t)=>Math.round(n*100)+","+Math.round(t*100);function $d(n,t,e,i=140){let r=[],s=n*Pe,o=t*Pe;for(let a=0;a<i;a++){let c=s+e()*96,l=o+e()*96,h=.1+Math.pow(e(),5)*1.7,f=Z(c,l);if(f<-1||Math.hypot(c,l)<4||f>2&&f<58&&a%3)continue;let d={id:QT(c,l),x:c,y:f-.1*h,z:l,w:h,tall:h*(.45+e()*.59),deep:h*(.52+e()*.5),turn:e()*6};(h<.3||Math.hypot(c+3,l+8)>5)&&r.push(d)}return r}var tA=n=>n.w<=.42,ko=new Map,My=140,wy=n=>{My=n,ko.clear()};function eA(n,t){let e=n+","+t,i=ko.get(e);if(!i){let r=Si(n+658,t);ks(n,t,r),i=$d(n,t,r,My).filter(tA),ko.size>=16&&ko.delete(ko.keys().next().value),ko.set(e,i)}return i}function Jd(n,t,e){let i=[];for(let r=Math.floor((n-e)/Pe);r<=Math.floor((n+e)/Pe);r++)for(let s=Math.floor((t-e)/Pe);s<=Math.floor((t+e)/Pe);s++)for(let o of eA(r,s)){let a=Math.hypot(o.x-n,o.z-t);a<=e&&!fn.has(o.id)&&o.y>-.3&&i.push({...o,d:a,yields:o.w<.16?1:o.w<.28?2:3})}return i.sort((r,s)=>r.d-s.d)}var nA=10*3600*1e3,du=200,Ty=1.3,by=2*3600*1e3,Ay=1.7,iA=350,Kd=()=>({wood:0,stone:0}),pu=n=>!!n&&n.wood+n.stone>0,Sy=n=>Math.max(2,Math.min(5,Math.ceil(n.size/3.6))),rA=n=>Math.round(n.size*.6),sA=n=>Math.max(2,Math.min(4,Math.round(n.size/4)));function oA(n,t,e){let i=Math.atan2(n.x-t.x,n.z-t.z),r=sA(n),s=[];for(let o=0;o<r;o++){let a=1.7+o*2.1,c=n.x+Math.sin(i)*a,l=n.z+Math.cos(i)*a,h=Z(c,l)<.2;s.push({id:n.id+"/"+o,tree:n.id,x:h?n.x+.9*Math.cos(o*2):c,z:h?n.z+.9*Math.sin(o*2):l,turn:i+(Rt(o,Math.round(n.x*10))-.5)*.35,r:.11+n.radius*.45*(1-o/(r+2)),wood:Math.ceil(rA(n)/r),at:e})}return s}var Ey=n=>!!n.planted||Math.hypot(n.x,n.z)<45||Math.hypot(n.x+11,n.z-136)<14;function jd(n={}){let t={packs:new Map(n.packs||[]),lost:n.lost||[],logs:n.logs||[],swung:new Map,next:n.next||1,revision:1};Je.clear(),fn.clear();for(let[e,i]of n.felled||[])Je.set(e,i);for(let e of n.taken||[])fn.add(e);return t}var Cy=n=>({packs:[...n.packs].filter(([,t])=>pu(t)),lost:n.lost,logs:n.logs,next:n.next,felled:[...Je],taken:[...fn]}),Uo=(n,t)=>n.packs.get(t)||Kd(),aA=n=>n.split(",").map(t=>t/100);function Ry(n,t,e=()=>!1){for(let[i,r]of Je)t-r>=nA&&!e(...aA(i))&&(Je.delete(i),n.revision++);n.logs.some(i=>t-i.at>by)&&(n.logs=n.logs.filter(i=>t-i.at<=by),n.revision++)}function sl(n,t,e,i){let r={...Uo(n,t)},s=Math.min(i,du-r[e]);return r[e]+=s,n.packs.set(t,r),s}var Iy=(n,t,e)=>n.lost.find(i=>i.who===t&&Math.hypot(i.x-e.x,i.z-e.z)<2.4),Py=(n,t)=>{let e=null,i=1.6;for(let r of n.logs){let s=Math.hypot(r.x-t.x,r.z-t.z);s<i&&([e,i]=[r,s])}return e};function zy(n,t,e){if(e.under||e.swimming||e.airborne)return null;let i=Iy(n,t,e);if(i)return{what:"recover",pack:i};let r=Py(n,e);if(r)return{what:"log",log:r};let[s]=Jd(e.x,e.z,1.5);if(s)return{what:"stone",stone:s};let o=rn(e.x,e.z,Ty);return o&&!Ey(o)?{what:"chop",tree:o}:null}function Dy(n,t,e,i,r){if(i==="drop"){let s=Uo(n,t);return pu(s)?(n.lost.push({id:"pack-"+n.next++,who:t,x:e.x,z:e.z,...s}),n.packs.delete(t),n.revision++,"Your pack is where you fell"):""}if(e.under||e.swimming||e.airborne)return"Find your feet first";if(i==="recover"){let s=Iy(n,t,e);return s?(n.lost=n.lost.filter(o=>o!==s),sl(n,t,"wood",s.wood),sl(n,t,"stone",s.stone),n.revision++,`You have your pack back \xB7 ${s.wood} wood, ${s.stone} stone`):"Your pack isn\u2019t here"}if(i==="log"){let s=Py(n,e);return s?Uo(n,t).wood>=du?"You can\u2019t carry any more wood":(n.logs=n.logs.filter(o=>o!==s),n.revision++,`You shoulder a log \xB7 ${sl(n,t,"wood",s.wood)} wood`):"No log in reach"}if(i==="stone"){let[s]=Jd(e.x,e.z,1.5);return s?Uo(n,t).stone>=du?"You can\u2019t carry any more stone":(fn.add(s.id),n.revision++,`You pick up a stone \xB7 ${sl(n,t,"stone",s.yields)} stone`):"No loose stone in reach"}if(i==="chop"){let s=rn(e.x,e.z,Ty);if(!s)return"Stand beside a fir";if(Ey(s))return"These firs shelter everyone at First Light \xB7 Cut farther out";if(Uo(n,t).wood>=du)return"You can\u2019t carry any more wood";let o=n.swung.get(s.id)||{n:0,by:new Map};return r-(o.by.get(t)??-1e9)<iA?"":(o.by.set(t,r),o.n++,n.swung.size>500&&n.swung.clear(),n.swung.set(s.id,o),sl(n,t,"wood",1),n.revision++,o.n<Sy(s)?`${o.n+1===Sy(s)?"It\u2019s starting to lean":"Chop"} \xB7 1 wood`:(n.swung.delete(s.id),Je.set(s.id,r),n.logs=[...n.logs,...oA(s,e,r)].slice(-600),"Timber!"))}return"Gather what?"}var Qd=(n,t,e=Date.now())=>({logs:n.logs.map(({at:i,wood:r,...s})=>({...s,age:e-i})),revision:n.revision,felled:[...Je.keys()],taken:[...fn],pack:Uo(n,t),lost:n.lost.filter(i=>i.who===t).map(({who:i,...r})=>r)});var tp=[{radius:42,count:164,light:66},{radius:17,count:620,light:209}];function lA(n,t){let e=new Map,i=Math.floor(n/12),r=Math.floor(t/12);for(let[s,o]of tp.entries()){let a=o.radius+12,c=Math.ceil(a/12);for(let l=-c;l<=c;l++)for(let h=-c;h<=c;h++){let f=Math.hypot(Math.max(0,Math.abs(l)-1),Math.max(0,Math.abs(h)-1))*12;if(f>a)continue;let d=i+l,u=r+h;e.set([d,u,s].join(","),{i:d,j:u,layer:s,margin:f-o.radius})}}return e}function Ly(n,t){let e=new Map,i="",r=[];return(s,o,a=!1)=>{let c=Math.floor(s/12)+","+Math.floor(o/12);if(i!==c){i=c;let h=lA(s,o);for(let[f,d]of e)h.has(f)||(t(d),e.delete(f));r=[...h].filter(([f])=>!e.has(f)).sort((f,d)=>d[1].margin-f[1].margin)}let l=performance.now();for(;r.length&&(a||performance.now()-l<1.8);){let[h,f]=r.pop();e.set(h,n(f))}for(let h of e.values()){let f=h.userData?.patch;f&&(h.visible=Math.hypot(s-f.x,o-f.z)<f.radius)}return!r.length}}function ky(n,t,e,i){let r=i+3,s=new Float64Array(r*r),o=[],a=[];for(let c=0;c<r;c++)for(let l=0;l<r;l++)s[c*r+l]=Z(n+(l-1)*e,t+(c-1)*e);for(let c=1;c<=i+1;c++)for(let l=1;l<=i+1;l++){let h=c*r+l,f=s[h-1]-s[h+1],d=s[h-r]-s[h+r],u=Math.hypot(f,2*e,d);o.push(s[h]),a.push(f/u,2*e/u,d/u)}return{ys:o,normals:a}}function cA(){let n=document.createElement("canvas");n.width=384,n.height=768;let t=n.getContext("2d",{willReadFrequently:!0}),e=Si(14,20);t.fillStyle="#635046",t.beginPath(),t.moveTo(186,768),t.lineTo(192,6),t.lineTo(199,768),t.fill();function i(s,o,a,c,l,h,f){let d=Math.cos(c)*a,u=Math.sin(c)*a;if(t.lineWidth=l,t.strokeStyle="rgb("+f*.65+","+f+","+f*.77+")",t.beginPath(),t.moveTo(s,o),t.lineTo(s+d,o+u),t.stroke(),!!h)for(let p=0;p<11;p++){let x=e()*.94;i(s+d*x,o+u*x,a*(.12+e()*.25)*(1.15-x*.8),c+(p%2?1:-1)*(.25+e()*.81),l*.52,h-1,f*(.8+e()*.5))}}for(let s=0;s<210;s++){let o=s/210,a=16+652*o,c=s%2?-1:1,l=(9+145*Math.pow(o,.79))*(.36+.8*e()),h=e()*.55+.3*o-.25;i(192,a,l,c<0?Math.PI-h:h,3.25+e()*3,2,75+75*e()+40*(1-o))}let r=new ci(n);return r.colorSpace=fi,r}var np=new Ve({uniforms:{...Jt,tree:{value:cA()}},side:Le,vertexShader:`varying vec2 v;varying vec3 wp;varying float k; attribute float shade;
 void main(){v=uv;wp=(modelMatrix*vec4(position,1.)).xyz;k=shade;gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);}`,fragmentShader:ys+`varying vec2 v;varying vec3 wp;varying float k;uniform sampler2D tree;
 void main(){vec4 a=texture2D(tree,v);if(a.a<.32||distance(cameraPosition,wp)<1.7)discard;
 vec3 c=mix(vec3(.05,.108,.103),vec3(.25,.392,.174),k)*(.46+a.g*1.14)*(.63+.58*v.y);
 c+=vec3(.19,.13,.038)*smoothstep(.52,1.,v.x)*v.y*k;
 if(v.y<.12)c=vec3(.24,.17,.12);
 gl_FragColor=vec4(mist(c,wp),1.);}`}),ep=new Ve({uniforms:Jt,vertexShader:`varying vec2 v; varying vec3 wp,n;
  void main(){
    v=uv;
    wp=(modelMatrix*instanceMatrix*vec4(position,1.)).xyz;
    n=normalize(mat3(modelMatrix)*mat3(instanceMatrix)*vec3(normal.x,0.,normal.z));
    gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
  }`,fragmentShader:ys+`
  varying vec2 v; varying vec3 wp,n;
  void main(){
    vec2 p=vec2(v.x,wp.y*.048);
    float fissure=cloud(p*1.5+cloud(p*.64)*.08);
    float grainLight=.62+.42*fissure+.24*grit(p*vec2(2.,8.));
    float light=.74+.47*max(mix(dot(normalize(n),sun),dot(normalize(n),moon)*moonlight,night),0.);
    vec3 wood=mix(vec3(.115,.074,.051),vec3(.35,.255,.173),smoothstep(.28,.75,fissure));
    gl_FragColor=vec4(mist(wood*grainLight*light,wp),1.);
  }`}),ol=new he;function Ts(n,t,e){if(t===np){let r=[],s=[],o=[],a=[];for(let[l,h,f,d,u,p,x,g]of e){let m=Math.cos(x)*d*.5,y=-Math.sin(x)*d*.5,v=r.length/3;r.push(l-m,h,f-y,l+m,h,f+y,l+m,h+u,f+y,l-m,h+u,f-y),s.push(0,0,1,0,1,1,0,1),o.push(g,g,g,g),a.push(v,v+1,v+2,v,v+2,v+3)}n.dispose();let c=new ue;for(let[l,h,f]of[["position",r,3],["uv",s,2],["shade",o,1]])c.setAttribute(l,new Xt(h,f));return c.setIndex(a),new vt(c,t)}let i=new Yn(n,t,e.length);return t===Uy&&i.layers.set(1),e.forEach(([r,s,o,a,c,l,h,f],d)=>{ol.position.set(r,s,o),ol.rotation.set(0,h,0),ol.scale.set(a,c,l),ol.updateMatrix(),i.setMatrixAt(d,ol.matrix)}),i.computeBoundingSphere(),i}var Uy=new te({color:8550507,flatShading:!0,roughness:1}),hA=new Ea({color:13215083}),E5=new Ue({color:1710351,transparent:!0,opacity:.28,depthWrite:!1});function Ny({size:n,angle:t,shade:e,radius:i}){let r=new Mt;r.add(Ts(new re(.12,1.05,.88,10,1,!0).translate(0,.44,0),ep,[[0,0,0,i,n,i,t]]),Ts(new Sn(1,1).translate(0,.5,0),np,[0,1].map(s=>[0,0,0,n*.54,n,n,t+s*1.57,e])));for(let s of r.children)s.frustumCulled=!1;return r}function al(n){n.traverse(t=>{t.geometry?.dispose(),t.isInstancedMesh&&t.dispose()}),n.removeFromParent()}var ll=!1;function uA(n,t,e){let i=(ll?[32,20,12,8,4]:[64,32,20,12,6])[e],r=Pe/i,s=n*Pe,o=t*Pe,a=new Mt,c=new ue,l=[],h=[],f=[],{ys:d,normals:u}=ky(s,o,r,i);for(let v=0;v<=i;v++)for(let _=0;_<=i;_++){let S=s+_*r,M=o+v*r,T=d[v*(i+1)+_];if(l.push(S,T,M),f.push(en(S,M)),_<i&&v<i){let E=v*(i+1)+_;h.push(E,E+i+1,E+1,E+1,E+i+1,E+i+2)}}for(let v of[_=>_,_=>i*(i+1)+_,_=>_*(i+1),_=>_*(i+1)+i])for(let _=0;_<=i;_++){let S=v(_),M=l.length/3;l.push(l[3*S],l[3*S+1]-[.55,1.8,6,21,35][e],l[3*S+2]),f.push(f[S]),u.push(u[3*S],u[3*S+1],u[3*S+2]),_&&h.push(v(_-1),M-1,S,S,M-1,M)}if(c.setAttribute("position",new Xt(l,3)),c.setAttribute("cover",new Xt(f,1)),c.setIndex(h),c.setAttribute("normal",new Xt(u,3)),a.add(new vt(c,lx)),e>2)return a;let p=[],x=[],g=[],m=[],y=Si(n+658,t);for(let{id:v,x:_,y:S,z:M,size:T,angle:E,shade:b,planted:w,radius:I}of ks(n,t,y,e===2?250:395)){if(Je.has(v)){e<2&&m.push([_,S,M,I*1.15,1,I*1.15,E]);continue}for(let C=0;C<2;C++)p.push([_,S,M,T*(w?.53:.54),T,T,E+C*(w?1.5:1.57),b]);e===0&&g.push([_,S,M,I,T,I,E])}if(g.length&&a.add(Ts(new re(.12,1.05,.88,10,1,!0).translate(0,.44,0),ep,g)),m.length&&a.add(Ts(new re(.86,1.12,.98,10,1,!0).translate(0,.49,0),ep,m),Ts(new re(.86,.86,.02,10).translate(0,.98,0),hA,m)),p.length&&a.add(Ts(new Sn(1,1).translate(0,.5,0),np,p)),e<2){for(let v of $d(n,t,y,ll?36:140))fn.has(v.id)||x.push([v.x,v.y,v.z,v.w,v.tall,v.deep,v.turn]);x.length&&a.add(Ts(new Sa(1,0),Uy,x))}return a}var fA=new Ve({uniforms:Jt,side:Le,vertexShader:`attribute vec3 color,root;varying vec3 tint,wp;uniform float time;void main(){
 float dist=distance(root.xz,cameraPosition.xz);
 float visible=1.-smoothstep(uv.x*.48,uv.x,dist);
 wp=mix(root,position,visible);
 tint=color;wp.x+=visible*.068*uv.y*sin(1.55*time+wp.x*.7+wp.z*.34);
 gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);}`,fragmentShader:ys+"varying vec3 tint,wp;void main(){gl_FragColor=vec4(mist(tint,wp),1.);}"});function dA({i:n,j:t,layer:e}){let i=n*12,r=t*12,s=tp[e],o=[],a,c,l,h,f=[],d=[],u=[],p=Si(n*2+e,t+367),x=new ue;function g(y,v,_,S,M){f.push(y,v,_),d.push(...S),u.push(h,M),o.push(a,c,l)}for(let y=0;y<(ll?s.light:s.count);y++){let v=i+p()*12,_=r+p()*12,S=Z(v,_),M=Ul(v,_);if(S<.75||S>85||M<.19)continue;a=v,l=_,c=S-.13,h=s.radius*(.8+.2*p());let T=en(v,_),E=(.23+p()*.58)*(.25+M),b=p()*.29+.6,w=It(1.46-T),I=[.27*w,.29,.08],C=[(.46+.32*M)*w*b,(.53+.32*M)*b,.16+.15*M],z=p()<.15,U=p(),P=U<.4?[.86,.67,1]:U<.69?[1,.78,.18]:[1,.98,.86];for(let O=0;O<6;O++){let G=v+p()*.37-.18,k=_+p()*.37-.18,W=E*(.35+p()*.86),$=p()*6.28,tt=.018+p()*.033,pt=Math.sin($)*tt,Dt=Math.cos($)*tt;if(g(G-pt,S-.12,k-Dt,I,0),g(G+pt,S-.12,k+Dt,I,0),g(G+Dt*3,S+W,k-pt*3,C,1),z&&O===1)for(let Kt=0;Kt<5;Kt++){let Lt=Kt*1.256,J=Lt+1.05,nt=.06;g(G+Dt*3,S+W,k-pt*3,[1,.68,.1],1),g(G+Dt*3+nt*Math.cos(Lt),S+W+.044,k-pt*3+nt*Math.sin(Lt),P,1),g(G+Dt*3+nt*Math.cos(J),S+W+.029,k-pt*3+nt*Math.sin(J),P,1)}}}for(let[y,v,_]of[["position",f,3],["root",o,3],["color",d,3],["uv",u,2]])x.setAttribute(y,new Xt(v,_));let m=new vt(x,fA);return m.layers.set(1),m.userData.patch={x:i+12/2,z:r+12/2,radius:s.radius+12*.71+5},m}function Fy(n,t=!1){ll=t,wy(ll?36:140);let e=new Map,i=Ly(a=>{let c=dA(a);return n.add(c),c},al),r="",s=[],o=(a,c,l=!1)=>{let h=Math.floor(a/96),f=Math.floor(c/96);if(r!==h+","+f){r=h+","+f,s=[];for(let u=-10;u<=10;u++)for(let p=-10;p<=10;p++){let x=Math.hypot(u,p);if(x>10.4)continue;let g=x<2?0:x<3?1:x<4.5?2:x<8?3:4,m=h+u+","+(f+p);e.get(m)?.l!==g&&s.push({i:h+u,j:f+p,key:m,l:g,d:x})}s.sort((u,p)=>p.d-u.d);for(let[u,p]of e)Math.hypot(p.i-h,p.j-f)>10.5&&(al(p.obj),e.delete(u))}let d=performance.now();for(;s.length&&(l||performance.now()-d<5);){let u=s.pop(),p=e.get(u.key);p&&al(p.obj),u.obj=uA(u.i,u.j,u.l),n.add(u.obj),e.set(u.key,u)}return i(a,c,l)&&!s.length};return o.touch=(a,c)=>{let l=e.get(a+","+c);l&&l.l<3&&!s.some(h=>h.key===l.key)&&s.push({...l})},o}var cl="me",ip=1700,pA=n=>Math.min(1,n/ip)**2.6*Math.PI/2;function Oy(n,t,{stream:e,near:i,post:r,say:s}){let o="farwater.gathered.1:"+t,a=new Map,c=new Map,l=new Map,h=new te({color:5915185,roughness:1}),f=new te({color:13215083,roughness:.9}),d=new te({color:8016434,roughness:.9}),u=new te({color:14203274,roughness:.9}),p=jd(),x=!1,g=Kd(),m=0,y=!1;function v(){let w=new Mt,I=(C,z,U,P,O,G,k)=>{let W=new vt(new Ge(z,U,P),C);W.position.set(O,G,k),w.add(W)};return I(d,.46,.56,.3,0,.28,0),I(d,.5,.16,.34,0,.58,0),I(d,.34,.24,.1,0,.2,.19),I(u,.05,.5,.36,-.13,.32,0),I(u,.05,.5,.36,.13,.32,0),w.rotation.x=-.25,n.add(w),w}function _({x:w,z:I,turn:C,r:z}){let U=new vt(new re(z*.9,z,Ay,9).rotateX(Math.PI/2),[h,f,f]),P=O=>Z(w+Math.sin(C)*O,I+Math.cos(C)*O);return U.position.set(w,(P(.7)+P(-.7))/2+z*.8,I),U.rotation.order="YXZ",U.rotation.set(-Math.atan2(P(.7)-P(-.7),1.4),C,0),n.add(U),U}function S(w){p.logs=w.map(({age:C,...z})=>({...z,at:Date.now()-C}));let I=new Set(w.map(C=>C.id));for(let[C,z]of c)I.has(C)||(n.remove(z),z.geometry.dispose(),c.delete(C));for(let C of p.logs){if(c.has(C.id))continue;let z=_(C);if(c.set(C.id,z),ip-(Date.now()-C.at)<=0||(z.visible=!1,l.has(C.tree)))continue;let[P,O]=C.tree.split(",").map(tt=>tt/100),G=rn(P,O,.5,!0);if(!G)continue;let k=Ny(G),W=new Mt;W.add(k),W.position.set(G.x,G.y+.5,G.z),k.position.y=-.5;let $=Math.atan2(C.x-G.x,C.z-G.z);l.set(C.tree,{pivot:W,at:C.at,axis:new F(Math.cos($),0,-Math.sin($))}),n.add(W)}}let M=w=>{let[I,C]=w.split(",").map(z=>z/100);e.touch(Math.floor(I/Pe),Math.floor(C/Pe))};function T(w,I,C,z){let U=new Set(I);for(let P of[...w.keys()])U.has(P)||(z(P),M(P));for(let P of U)w.has(P)||(C(P),M(P))}function E(w){if(!w)return;m=w.revision,g=w.pack,T(Je,w.felled,C=>Je.set(C,Date.now()),C=>Je.delete(C)),T(fn,w.taken,C=>fn.add(C),C=>fn.delete(C)),p.lost=w.lost.map(C=>({...C,who:cl})),S(w.logs);let I=new Set(p.lost.map(C=>C.id));for(let[C,z]of a)I.has(C)||(n.remove(z),z.traverse(U=>U.geometry?.dispose()),a.delete(C));for(let C of p.lost)if(!a.has(C.id)){let z=v();z.position.set(C.x,Math.max(i.floor(C.x,C.z),Z(C.x,C.z)),C.z),a.set(C.id,z)}}function b(w,I){let C=[new Map(Je),new Set(fn)],z=Dy(p,cl,I,w,Date.now());for(let P of Je.keys())C[0].has(P)||M(P);for(let P of fn)C[1].has(P)||M(P);let U=new Map(p.logs.map(P=>[P.id,P.wood]));E(Qd(p,cl));for(let P of p.logs)P.wood=U.get(P.id);try{localStorage.setItem(o,JSON.stringify(Cy(p)))}catch{}return z}return{start(w){if(x=!w,!x)return;try{p=jd(JSON.parse(localStorage.getItem(o))||{}),Ry(p,Date.now(),i.built)}catch{}for(let C of[...Je.keys(),...fn])M(C);let I=new Map(p.logs.map(C=>[C.id,C.wood]));E(Qd(p,cl));for(let C of p.logs)C.wood=I.get(C.id)},update:w=>x||E(w),async act(w,I){if(y&&w!=="drop")return;if(x)return s(w,b(w,I));let C={...I,what:w};y=!0;try{let{result:z,gathered:U}=await r(C);E(U),s(w,z)}catch{s("","Check the room connection and try again")}finally{y=!1}},within(w){let I=zy(p,cl,w);return I?.log&&!c.get(I.log.id)?.visible?null:I},draw(w=Date.now()){let I=[];for(let[C,z]of l)if(z.pivot.quaternion.setFromAxisAngle(z.axis,pA(w-z.at)),!(w-z.at<ip)){n.remove(z.pivot),al(z.pivot),l.delete(C);for(let U of p.logs)U.tree===C&&(c.get(U.id).visible=!0);I.push(z.pivot.position)}return I},get pack(){return g},get stamp(){return l.size?"fall"+Math.floor(Date.now()/80):m},get laden(){return pu(g)},get revision(){return m}}}var Vy=2400*1e3,mA={lake:600,summit:300},Gy=400,gA="sounds/first-sight.mp3",By=n=>(Array.isArray(n)?n:[]).filter(t=>Array.isArray(t)&&t.length===2&&t.every(Number.isFinite)).slice(-Gy),xA=n=>({lake:By(n?.lake),summit:By(n?.summit),welcomed:n?.welcomed===!0,last:null,since:null,quiet:0}),yA=({lake:n,summit:t,welcomed:e})=>({lake:n,summit:t,welcomed:e}),vA=(n,t)=>{let e=Z(n,t);if(e>1.6||e<-.4)return!1;let i=0;for(let r of[15,30,45])for(let s=0;s<8;s++)Z(n+r*Math.sin(s*Math.PI/4),t+r*Math.cos(s*Math.PI/4))<-.5&&i++;return i>=7},_A=(n,t)=>{let e=Z(n,t);if(e<110)return!1;for(let i of[18,45])for(let r=0;r<8;r++)if(Z(n+i*Math.sin(r*Math.PI/4),t+i*Math.cos(r*Math.PI/4))>e+.5)return!1;return!0},MA=(n,t,e)=>Math.min(1/0,...n.map(i=>Math.hypot(i[0]-t,i[1]-e)));function wA(n,{x:t,z:e},{day:i,hour:r},s,o=!1){let a=n.last&&Math.hypot(t-n.last.x,e-n.last.z)<60,c="";for(let[h,f]of[["lake",vA],["summit",_A]]){if(!f(t,e))continue;let d=MA(n[h],t,e);a&&d>mA[h]&&(c||=h),d>100&&(n[h]=[...n[h],[Math.round(t),Math.round(e)]].slice(-Gy))}let l=i*24+r;return a||(n.since=l),n.since??=l,n.last&&n.last.total<i*24+6&&l>=i*24+6&&l-n.last.total<1&&n.since<i*24+4&&(c||="sunrise"),n.last={x:t,z:e,total:l},!c||o||s<n.quiet?"":(n.quiet=s+Vy,c)}function Hy({storage:n,key:t,loud:e}){let i=null;try{i=JSON.parse(n.getItem(t))}catch{}let r=xA(i),s=null,o=null,a=0;function c(f){if(!o)return;let{gain:d,source:u}=o,p=s.currentTime;o=null,d.gain.cancelScheduledValues(p),d.gain.setTargetAtTime(0,p,f/4),u.stop(p+f)}async function l(){let f=o={};try{let d=await fetch(gA);if(!d.ok)throw Error();let u=await s.decodeAudioData(await d.arrayBuffer());if(o!==f)return;let p=s.createBufferSource(),x=s.createGain();p.buffer=u,x.gain.value=e(),p.connect(x).connect(s.destination),p.onended=()=>o?.source===p&&(o=null),p.start(),Object.assign(f,{source:p,gain:x})}catch{o===f&&(o=null)}}let h=()=>{try{n.setItem(t,JSON.stringify(yA(r)))}catch{}};return{listen:f=>s=f,welcome(){r.welcomed||!e()||(r.welcomed=!0,r.quiet=Date.now()+Vy,h(),l())},toggle(){return o?(o.source?c(1.5):o=null,!1):s?.state!=="running"?!1:(l(),!0)},get playing(){return!!o?.source},draw(f,d,u,{hush:p=!1,away:x=!1}={}){if(o?.source?p?c(3):o.gain.gain.setTargetAtTime(e(),s.currentTime,.2):o&&p&&(o=null),u<a||x)return;a=u+1;let g=r.lake.length+r.summit.length,m=s?.state==="running"&&e()>0;wA(r,f,d,Date.now(),p||!m||!!o)&&l(),r.lake.length+r.summit.length!==g&&h()}}}var hl=n=>String(n).padStart(2,"0");function Wy(n,t,e=new Date){let i=String(n||"Farwater").replace(/[^\p{L}\p{N} '-]/gu," ").replace(/\s+/g," ").trim().slice(0,40)||"Farwater";return`${`${e.getFullYear()}-${hl(e.getMonth()+1)}-${hl(e.getDate())} ${hl(e.getHours())}.${hl(e.getMinutes())}.${hl(e.getSeconds())}`} ${i} (${Math.round(t.x)}, ${Math.round(t.z)}).png`}function Xy(n,t,e){n.toBlob(i=>{if(!i)return e(!1);let r=document.createElement("a"),s=URL.createObjectURL(i);r.href=s,r.download=t,r.click(),setTimeout(()=>URL.revokeObjectURL(s),1e4),e(!0)},"image/png")}var qy=n=>Object.assign(n,{thirst:100,flask:4});function rp(n){let t=n.flask??4;return n.under?"Not down here":t<1?"Your canteen is empty \xB7 Fill it at any water":n.thirst>92?"You\u2019re not thirsty yet":(n.flask=t-1,n.thirst=Math.min(100,n.thirst+30),n.flask?`You drink from your canteen \xB7 ${n.flask} left`:"You drink the last of your canteen")}function Yy({text:n,maker:t,made:e}){let s=document.createElement("canvas"),o=s.getContext?.("2d");if(!o)return null;s.width=768,s.height=448,o.fillStyle="#c9955c",o.fillRect(0,0,768,448);for(let p=6;p<448;p+=9)o.fillStyle=`rgba(70,38,18,${.05+.05*Math.abs(Math.sin(p*1.7))})`,o.fillRect(0,p,768,3);o.fillStyle="#2c170c",o.textAlign="center",o.textBaseline="middle";let a=[],c=92;for(;c>=26;c-=3){o.font=`600 ${c}px Georgia, serif`,a=[""];for(let p of n.split(" ")){let x=(a.at(-1)+" "+p).trim();o.measureText(x).width<=698||!a.at(-1)?a[a.length-1]=x:a.push(p)}if(a.length*c*1.18<338&&a.every(p=>o.measureText(p).width<=728))break}let l=388/2-(a.length-1)*c*1.18/2;a.forEach((p,x)=>o.fillText(p,768/2,l+x*c*1.18,728)),o.font="italic 27px Georgia, serif",o.globalAlpha=.75,o.fillText(`${t} \xB7 ${new Date(e).toLocaleDateString([],{year:"numeric",month:"long",day:"numeric"})}`,768/2,412,708);let h=new ci(s);h.colorSpace=gn,h.anisotropy=8;let f=new te({map:h,roughness:.9}),d=new Sn(1.5,.875),u=new Mt;for(let p of[0,1]){let x=new vt(d,f);x.position.set(0,1.42,p?-.056:.056),x.rotation.y=p*Math.PI,u.add(x)}return u.dispose=()=>{h.dispose(),f.dispose(),d.dispose()},u}var sp=new Ge,bA=Si(49,22),Zy=new Uint8Array(16384*4);for(let n=0;n<128;n++)for(let t=0;t<128;t++){let e=213+14*Math.sin(n*2.4+1.3*Math.sin(t*Math.PI/64+n*.09))+bA()*27;Zy.set([e,e,e,255],4*(t+128*n))}var fl=new Ii(Zy,128,128);fl.magFilter=nn;fl.minFilter=ka;fl.generateMipmaps=!0;fl.needsUpdate=!0;var SA=new te({map:fl,roughness:.86}),$y=n=>new Ue({color:n?8519641:16744549,transparent:!0,opacity:.52,depthWrite:!1}),Jy=$y(!0),Ky=$y(!1),jn=6632735,dn=10048557,gi=3421233,As=12879691,ul=new he,TA=new te({color:12180696,transparent:!0,opacity:.09,roughness:.12,metalness:.15,side:Le,depthWrite:!1}),op=(n,t)=>(n.position.set(t.x,t.y,t.z),n.rotation.y=-t.side*Math.PI/2,n);function AA(n,t,e){let i=new vt(sp,t?e?Jy:Ky:TA),r=op(new Mt,n);return i.position.set(0,1.59,-1.5),i.scale.set(1.98,1.27,.018),t&&i.layers.set(1),r.add(i),r.dispose=()=>{},r}function ap(n,t=!1,e=!0){if(n.kind==="glass")return AA(n,t,e);let i=[],r=Si(n.x+11,n.z+13);function s(c,l,h,f,d,u,p=dn,x=0){i.push({x:c,y:l,z:h,w:f,h:d,d:u,color:p,angle:x})}let o=()=>new wt([11760451,13142357,11363129,13538141,12351561][Math.floor(r()*5)]);if(n.kind==="deck"){for(let c=0;c<14;c++)s(0,-.055,(c-6.5)*3/14,2.994,.11,.204,o());for(let c of[-1,1]){s(0,-.23,c*1.39,2.99,.24,.19,jn),s(c*1.39,-.23,0,.19,.24,2.59,jn);for(let l of[-1,1]){let h=c*1.21,f=l*1.21,d=-n.side*Math.PI/2,u=Math.cos(d),p=Math.sin(d),x=Math.max(.37,n.y-Z(n.x+h*u+f*p,n.z+f*u-h*p)+.4);s(h,-.1-x/2,f,.235,x,.235,dn),s(h,-.39,f,.258,.088,.258,gi),s(h,-.004,f,.075,.014,.075,gi),x>1&&s(c*.94,-.55,l*1.22,.93,.105,.12,jn,-c*.8)}}}else if(n.kind==="fire"){for(let c=0;c<11;c++){let l=c/11*Math.PI*2,h=.17+.07*r();s(.62*Math.sin(l),.05,.62*Math.cos(l),h*1.15,h,h,[7828332,9078139,6644575][c%3],l*2.3)}s(0,.03,0,.95,.03,.95,2761503);for(let c of[-1,1])s(.13*c,.24,.02*c,.085,.56,.085,jn,.62*c),s(0,.1,.16*c,.7,.095,.095,c>0?jn:dn,.06*c);s(.02,.2,0,.1,.09,.66,4860443)}else if(n.kind==="sign")s(0,.82,0,.13,2.2,.075,jn),s(0,1.42,0,1.62,.98,.1,dn),s(0,1.95,0,1.78,.075,.2,As),s(0,.06,0,.2,.16,.16,gi);else if(n.kind==="roof"){for(let c of[-1,1]){for(let l of[-1,1])s(1.395*c,1.42,1.395*l,.155,2.84,.155,jn),s(1.16*c,2.47,1.39*l,.79,.105,.118,dn,.81*c),s(.715*c,3.21,1.39*l,1.7,.15,.14,As,-.5*c);s(0,2.75,c*1.39,2.95,.18,.17,jn),s(0,3.18,c*1.39,.12,.8,.12,dn),s(c*1.39,2.8,0,.17,.2,2.96,jn),s(.75*c,3.24,0,1.71,.135,2.99,3624784,-.5*c);for(let l=-4;l<=4;l++)s(.75*c,3.315,l*.36,1.715,.044,.04,2374720,-.5*c);s(1.49*c,2.83,0,.115,.18,3,As)}s(0,3.698,0,.18,.12,3,gi)}else if(n.kind==="gable"){for(let c=0;c<12;c++){let l=(c-5.5)*.2367,h=3.163-(Math.abs(l)-.75)*.5463+.07;s(l,(2.76+h)/2,-1.5,.232,h-2.76,.07,o())}s(0,2.86,-1.5,2.84,.1,.12,dn),s(0,3.2,-1.5,.12,.62,.12,dn);for(let c of[-1,1])s(.752*c,3.232,-1.55,1.73,.2,.07,As,-.5*c);s(0,3.6,-1.56,.2,.24,.08,jn)}else if(n.kind==="door"){for(let c=0;c<5;c++)s(.142+c*.274,1.115,0,.268,2.19,.058,o());for(let c of[-1,1])s(.69,.3,c*.045,1.3,.15,.035,dn),s(.69,1.93,c*.045,1.3,.15,.035,dn),s(.69,1.115,c*.043,1.86,.13,.03,dn,.88),s(.27,.3,c*.067,.56,.05,.014,gi),s(.27,1.93,c*.067,.56,.05,.014,gi),s(1.26,1.06,c*.062,.07,.24,.03,gi),s(1.26,1.06,c*.1,.04,.15,.05,As)}else{let l=n.kind==="rail",h=n.kind==="doorway",f=n.kind==="window",d=l?1:2.82;for(let u of[-1,1])s(u*1.416,d*.5,-1.5,.17,d,.17,jn),s(u*1.416,.145,-1.5,.185,.23,.185,gi);if(s(0,d-.065,-1.5,3,.13,.205,As),l){s(0,.21,-1.5,2.83,.115,.105,dn);for(let u of[-1,1])s(0,.57,-1.5+u*.035,2.76,.081,.065,dn,.245*u);s(1.416,1.06,-1.5,.29,.12,.29,gi),s(1.416,1.255,-1.5,.205,.28,.205,16760662),s(1.416,1.43,-1.5,.285,.07,.285,gi);for(let u of[-1,1])for(let p of[-1,1])s(1.416+u*.1,1.255,-1.5+p*.1,.022,.28,.022,gi)}else{for(let u=0;u<12;u++){let p=.1125+u*.225;if(h&&u<10||f&&u>=4&&u<10){let x=h?.7:.99;for(let g of[-1,1])s(g*(1.335+x)/2,p,-1.5,1.335-x,.217,.1,o())}else s(0,p,-1.5,2.67,.217,.1,o())}if(f||h){let u=h?0:.9,p=h?.7:.99;for(let x of[-1,1])s(x*(p+.035),(2.25+u)/2,-1.5,.1,2.25-u,.185,jn);s(0,2.29,-1.5,2*p+.25,.14,.2,dn),f&&(s(0,.9,-1.5,2.31,.12,.3,As),s(0,1.55,-1.5,.058,1.32,.07,dn),s(0,1.92,-1.5,2,.052,.068,dn))}}}let a=new Yn(sp,t?e?Jy:Ky:SA,i.length);if(i.forEach(({x:c,y:l,z:h,w:f,h:d,d:u,color:p,angle:x},g)=>{ul.position.set(c,l,h),ul.rotation.set(0,0,x),ul.scale.set(f,d,u),ul.updateMatrix(),a.setMatrixAt(g,ul.matrix),t||a.setColorAt(g,new wt(p))}),!t&&n.kind==="rail"){let c=new vt(sp,CA);c.position.set(1.416,1.255,-1.5),c.scale.set(.207,.274,.207),a.add(c),el(a,1.416,1.255,-1.5,2.6),zo(a,1.416,1.6,-1.5,3.5)}if(!t&&n.kind==="sign"){let c=Yy(n);c&&(a.add(c),a.addEventListener("dispose",c.dispose))}return t&&a.layers.set(1),n.kind==="door"?EA(a,n):op(a,n)}function EA(n,t){let e=op(new Mt,t),i=s=>-(s||0)*1.75,r=i(t.open);return n.position.set(-.69,0,-1.5),n.rotation.y=r,e.add(n),e.hang=s=>{let o=r!==i(s);return r=i(s),o},e.turn=s=>{let o=r-n.rotation.y;n.rotation.y=Math.abs(o)<.004?r:n.rotation.y+o*(1-Math.exp(-s*7))},e.dispose=()=>n.dispose(),e}var CA=new Ue({color:16766846});var jy="welcome",RA=Date.parse("2026-12-22T21:50:00-07:00"),IA=[{kind:"deck",x:0,z:-9,side:0},{kind:"rail",x:0,z:-9,side:0},{kind:"roof",x:0,z:-9,side:0},{kind:"fire",x:-3,z:-9,side:0},{kind:"sign",x:0,z:-6,side:0,maker:"Wren",made:RA,text:"You are welcomed and loved. Pitch your tent wherever the ground is kind; that is where you will wake. Crown Peak is north, across the water. Some peaks you save for company."}],PA=IA.reduce((n,t)=>{let{piece:e,error:i}=ja(n,t,{x:t.x,z:t.z+3,yaw:0});if(i)throw Error("Welcome camp: "+i);return[...n,{...t,...e,owner:jy,id:"welcome-"+t.kind}]},[]);function Qy(n){let t=(a,c,l)=>n.some(h=>(!a||h.kind===a)&&h.x===c&&h.z===l),e=!t(null,0,-9),i=!t("sign",0,-6),r=!n.some(a=>Math.hypot(a.x+3,a.z+9)<(a.kind==="fire"?12:1)),s=PA.filter(a=>a.kind==="sign"?i:a.kind==="fire"?r:e),o=mi(n,0,-6);return[...s.map(a=>a.kind==="sign"&&o?{...a,y:o.y}:a),...n]}var lp=n=>n.filter(t=>t.owner!==jy);var je=n=>document.getElementById(n),mu="1234567890-",zA=["M2 15 13 9 30 15 19 22Z M2 15v4l17 7 11-7v-4M7 12l17 7M13 10l16 6","M4 5h24v22H4Z M4 11h24M4 16h24M4 21h24M8 5v22M24 5v22","M4 5h24v22H4Z M8 10h16v11H8Z M16 10v11M8 15h16","M4 27V5h24v22h-7V11H11v16Z M4 9h24","M3 27V11m25 16V11M2 12h28M3 24h25M4 13l23 10M4 23l23-10M23 11V5h5v6M22 5h7","M2 15 16 4 30 15M6 12v15M26 12v15M5 14h22M16 4v10M6 21l7-7M26 21l-7-7","M4 5h24v12H4Z M16 17v11 M8 9h16 M8 13h10","M16 4c1 6 7 8 7 14a7 7 0 0 1-14 0c0-4 3-5 4-9 2 2 2 4 2 6 2-2 2-7 1-11Z M5 28h22 M8 25l16 3 M24 25 8 28","M8 28V4h16v24M4 28h24M13 4v24M18.5 4v24M8 9h16M8 23h16M21 17v-2","M4 5h24v22H4Z M16 5v22M4 16h24M7 13l5-5M19 24l6-6","M3 23 16 8 29 23Z M9 16v7M13 12v11M19 12v11M23 16v7M3 27h26"];function t1(n,t,e,i,r,s=()=>{},o=()=>0){let a="farwater.structures.1",c="farwater.builder.1:"+e,l=localStorage.getItem(c);l||(l=crypto.getRandomValues(new Uint32Array(4)).join("-"),localStorage.setItem(c,l));let h=[],f=[],d=null,u="loading",p=!1,x=!1,g=0,m=0,y=!1,v=!1,_,S="",M=0,T=new Map,E=()=>Qy(JSON.parse(localStorage.getItem(a)||"[]"));function b(k){if(k){d=k.revision,h=k.pieces,f=Ld(h);for(let[W,$]of T)h.some(tt=>tt.id===W)||(n.remove($),$.dispose(),T.delete(W));for(let W of h)if(T.has(W.id))T.get(W.id).hang?.(W.open)&&s(W);else{let $=ap(W);n.add($),T.set(W.id,$)}M++,S=""}}function w(){b({pieces:Rx(E(),l)})}window.addEventListener("storage",k=>{u==="local"&&k.key===a&&w()});function I(){let k=Nr[g]==="sign"?{text:je("words").value}:{};return{...wx(t,y),kind:Nr[g],side:m,...k}}function C(){_&&(n.remove(_),_.dispose(),_=null),S="",M++}function z(){if(!x)return;let k=v&&Dd(h,t,o()),{piece:W,error:$}=v?{piece:k,error:"x"}:ja(h,I(),t,i()),tt=[W?.x,W?.z,m,g,$,y,p,u,v&&(k?.id??"none")].join(":");if(S!==tt){C(),S=tt,W&&!/already here|Edge occupied/.test($||"")&&(_=ap(W,!0,!$),n.add(_)),je("buildHint").textContent=p?"Saving\u2026":v?k?"F takes down this "+Kh[Nr.indexOf(k.kind)].toLowerCase():"Look at something you built":$||"Ready to place",je("buildHint").classList.toggle("blocked",!!$),je("buildInfo").textContent=(y?"At feet":"Ahead")+"   /   "+_x[m]+"   /   "+h.length+" of "+Id,je("words").hidden=v||Nr[g]!=="sign",je("takeDown").setAttribute("aria-pressed",v);for(let[pt,Dt]of Array.from(je("cuts").children).entries())Dt.setAttribute("aria-pressed",!v&&pt===g)}}function U(k=!x){x=k,je("ui").hidden=!1,je("ui").classList.toggle("building",x),je("workshop").hidden=!x,v=!1,x?z():C()}async function P(k=!1){if(!x||p)return;if(u==="loading")return r("Connecting to the world\u2026",2);let W=k?{undo:!0,undoId:h.findLast($=>$.mine)?.id}:v?{remove:Dd(h,t,o())?.id}:I();if(!(v&&!k&&!W.remove)){p=!0;try{let $;if(u==="host"){let tt=await fetch("/trail/build",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({...t,builder:l,command:W})});if(!tt.ok)throw Error();$=await tt.json(),b($.site)}else{let tt=()=>{let pt=Cx(E(),W,t,i(),l);return pt.list&&localStorage.setItem(a,JSON.stringify(lp(pt.list))),w(),pt};$=navigator.locks?await navigator.locks.request(a,tt):tt()}r($.error||$.result,1.6),!k&&!v&&!$.error&&(je("words").value="")}catch{r(u==="host"?"Check the room connection before retrying":"Unable to save \xB7 Check browser storage")}finally{p=!1,z()}}}async function O({id:k}){try{let W;if(u==="host"){let $=await fetch("/trail/door",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({...t,builder:l,door:k})});if(!$.ok)throw Error();let tt=await $.json();b(tt.site),W=tt.result}else{let $=()=>{let tt=Ex(E(),t,i(),k);return tt.list&&localStorage.setItem(a,JSON.stringify(lp(tt.list))),w(),tt.error??tt.result};W=navigator.locks?await navigator.locks.request(a,$):$()}r(W,1.2)}catch{r("Check the room connection and try again",2)}}function G(k){if(k==="b")return U(),!0;if(!x)return!1;if(k==="escape")return U(!1),!1;if(k==="x")v=!v;else if(k==="r")m=(m+1)%4;else if(k==="q")y=!y;else if(k==="f")!v&&Nr[g]==="sign"&&!je("words").value?.trim()?je("words").focus?.():P();else if(k==="z")P(!0);else if(mu.includes(k))g=mu.indexOf(k),v=!1;else return!1;return z(),!0}je("buildButton").onclick=()=>U(),je("words").onkeydown=k=>{k.stopPropagation(),!(k.key!=="Enter"&&k.key!=="Escape")&&(k.preventDefault(),je("words").blur(),k.key==="Enter"&&P())},Kh.forEach((k,W)=>{let $=document.createElement("button");$.innerHTML="<b>"+mu[W]+'</b><svg viewBox="0 0 32 32"><path d="'+zA[W]+'"/></svg>'+k,$.onclick=()=>G(mu[W]),je("cuts").append($)});for(let k of je("workshop").querySelectorAll("[data-key]"))k.onclick=()=>G(k.dataset.key);return{draw:z,useDoor:O,door:()=>zd(h,t,!0),turn:k=>{for(let W of T.values())W.turn?.(k)},keyDown:G,close:()=>U(!1),builder:l,start(k){u=k?"host":"local",k||w()},update(k){p||b(k)},get revision(){return d},get stamp(){return M},get walls(){return f},get pieces(){return h},floor:(k,W)=>bx(h,k,W),onDeck:(k,W)=>mi(h,k,W),fits:k=>!h.some(W=>W.kind==="deck"&&Ja(W,k))}}function e1(n,t,e,i,r){let s="farwater.wildlife.1:"+e,o=new Map,a=null,c=[],l=0,h=0,f=Tn();function d(g,m=performance.now()){g&&f.feed(g,m)}function u(g){if(g)return;let m=[];try{m=JSON.parse(localStorage.getItem(s))||[]}catch{}a=Eg({known:m,hour:r()})}async function p(g){if(a)return Rg(a,"you"),localStorage.removeItem(s),!0;try{return(await fetch("/trail/forget",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({builder:g})})).ok}catch{return!1}}function x(g,m){if(a&&(a.walls=i(),Cg(a,[{key:"you",x:t.x,z:t.z,under:t.under,seated:Number.isFinite(t.sit)}],g,r()),f.feed(Pg(a),performance.now()-a.left*1e3),m-l>5)){l=m;try{localStorage.setItem(s,JSON.stringify(Ig(a)))}catch{}}let y=!1;c=f.list();for(let v of c){let _=o.get(v.id);_||(_=fu(v),_.position.set(v.x,v.y,v.z),_.rotation.y=v.yaw,o.set(v.id,_),n.add(_)),_.position.x=v.x,_.position.z=v.z,_.position.y=Z(_.position.x,_.position.z);let S=Math.atan2(Math.sin(v.yaw-_.rotation.y),Math.cos(v.yaw-_.rotation.y));_.rotation.y+=It(S,-1,1)*(1-Math.exp(-g*5));let M=Math.hypot(_.position.x-t.x,_.position.z-t.z);_.visible=M<280,y||=M<120,_.visible&&_.pose(v,g,m)}h=y?Math.floor(m*4):0}return{update:d,start:u,draw:x,forget:p,get stamp(){return h}}}var gu={berries:{feeds:9,name:"huckleberries"},mushroom:{feeds:8,name:"golden mushroom"},root:{feeds:12,name:"biscuitroot"}},cp=2400*1e3,hp=1.9,Fo=56,DA=(()=>{let n=[];for(let t=-20;t<300;t++){let e=bi(t)-bi(t-1),i=bi(t+1)-bi(t);e*i<0&&n.push({z:t,side:e>0?-1:1})}return n})(),LA=(n,t)=>{let e=Z(n,t);return e>.75&&e<80&&!rn(n,t,.55,!0)&&ur.every(i=>Math.hypot(i[1]-n,i[2]-t)>4)&&fr(n,t).every(i=>Math.hypot(i.x-n,i.z-t)>2.5)};function dl(n,t,e,i,r,s){let o=[];for(let a=0;o.length<r&&a<r*5;a++){let c=Rt(n*31+a,71)*Math.PI*2,l=Math.sqrt(Rt(n*17+a,137))*s,h=e+Math.sin(c)*l,f=i+Math.cos(c)*l;!LA(h,f)||o.some(d=>Math.hypot(d.x-h,d.z-f)<.9)||o.push({id:`${t}:${n}:${a}`,kind:t,x:h,z:f,y:Z(h,f),turn:c,size:.8+.45*Rt(a,n)})}return o}var kA=DA.map(({z:n,side:t},e)=>{let i=bi(n);for(;Math.abs(i-bi(n))<40&&Z(i,n)<1.3;)i+=t*.5;return dl(9e5+e,"berries",i+t*2.5,n,9,4.5)}),No=new Map;function UA(n,t){let e=n+","+t;if(No.has(e))return No.get(e);let i=(n&1023)<<10|t&1023,r=(n+.2+.6*Rt(n,t+4001))*Fo,s=(t+.2+.6*Rt(n+4001,t))*Fo,o=Rt(n+77,t+991),a=en(r,s),c=Z(r,s),l=[];return c>.75&&c<80&&(a>.62&&o<.62?l=dl(i,"mushroom",r,s,6,3.4):c<7&&o<.6?l=dl(i,"root",r,s,5,5):a>.42&&a<=.62&&o<.5?l=dl(i,"berries",r,s,7,4):a<=.42&&o<.3&&(l=dl(i,o<.15?"root":"berries",r,s,5,4.5))),No.size>400&&No.delete(No.keys().next().value),No.set(e,l),l}function up(n,t,e){let i=[],r=s=>{for(let o of s){let a=Math.hypot(o.x-n,o.z-t);a<=e&&i.push({...o,d:a})}};for(let s of kA)r(s);for(let s=Math.floor((n-e-6)/Fo);s<=Math.floor((n+e+6)/Fo);s++)for(let o=Math.floor((t-e-6)/Fo);o<=Math.floor((t+e+6)/Fo);o++)r(UA(s,o));return i.sort((s,o)=>s.d-o.d)}function xu(n,t){for(let[e,i]of n)t-i>=cp&&n.delete(e);return n}var fp=(n,t,e,i,r)=>(xu(n,r),up(t,e,i).filter(s=>!n.has(s.id)));function n1(n,t,e,i,r){let s=fp(n,t,e,hp,i).find(o=>!r||o.id===r);return s?(n.set(s.id,i),s):null}var NA=new te({vertexColors:!0,roughness:.9,side:Le});function o1(n,t){let e=new wt(t),i=new Float32Array(n.attributes.position.count*3);for(let r=0;r<i.length;r+=3)e.toArray(i,r);return n.setAttribute("color",new xe(i,3)),n}var yu=(n,t,e,i,r,s=r,o=r)=>o1(new Ta(1,r>.03?1:0),n).scale(r,s,o).translate(t,e,i),vu=(n,t,e,i,r,s=0)=>o1(new re(r*.7,r,i,6),n).toNonIndexed().rotateZ(s).translate(t,i/2,e),Oo=n=>[Math.sin(n*2.4),Math.cos(n*2.4)];function a1(n,t,e,i,r,s){let o=[],a=[],c=[],l=new wt(r),h=new wt(s),f=new wt,d=new F,u=new F,p=new F,x=new F;for(let m=0;m<n;m++){let y=(m+.5)/n,[v,_]=Oo(m),S=Math.sqrt(1-(1-y)**2)*t*(.72+.4*Math.abs(Math.sin(m*7.3))),M=e*(1-y*.86)*(.8+.3*Math.abs(Math.sin(m*3.7)));x.set(v*S,M,_*S),u.set(v+.5*Math.sin(m*5.1),.35+.6*Math.sin(m*1.9),_+.5*Math.cos(m*4.3)).normalize(),p.set(-u.z,.25*Math.sin(m),u.x).normalize(),d.crossVectors(p,u).normalize();let T=i*(.8+.45*Math.abs(Math.sin(m*2.9))),E=T*.36,b=x.clone().addScaledVector(u,T),w=x.clone().addScaledVector(u,T*.45).addScaledVector(p,E).addScaledVector(d,E*.35),I=x.clone().addScaledVector(u,T*.45).addScaledVector(p,-E).addScaledVector(d,E*.35);f.copy(l).lerp(h,Math.min(1,M/e*.75+.35*Math.abs(Math.sin(m*11.7))));let C=new F(v*.55,1,_*.55).normalize();for(let z of[x,I,b,x,b,w])o.push(z.x,z.y,z.z),a.push(C.x,C.y,C.z),c.push(f.r,f.g,f.b)}let g=new ue;return g.setAttribute("position",new Xt(o,3)),g.setAttribute("normal",new Xt(a,3)),g.setAttribute("uv",new Xt(new Float32Array(o.length/3*2),2)),g.setAttribute("color",new Xt(c,3)),g}function i1(n){let t=[a1(150,.42,.46,.115,3099170,8822858)];for(let e=0;e<7;e++){let[i,r]=Oo(e);t.push(vu(5979946,i*.1,r*.1,.34,.011,-i*.5))}if(n)for(let e=0;e<26;e++){let[i,r]=Oo(e*1.7+.3),s=(e+.5)/26,o=.14+.31*Math.sqrt(s);t.push(yu([3811939,4930173,2892624,8007509][e%4],i*o,.43-.27*s,r*o,.021))}return $n(t)}function r1(n){let t=[];for(let[e,i,r]of[[0,0,.17],[.13,.06,.12],[-.07,.12,.09]])t.push(vu(15326400,e,i,n?r:.03,.026)),n&&t.push(yu(14260789,e,r,i,.075,.042),yu(15779960,e,r-.012,i,.06,.03));return $n(t)}function s1(n){let t=[];for(let e=0;e<6;e++){let[i,r]=Oo(e);n&&t.push(vu(7177552,i*.05,r*.05,.16,.009,-i*.6))}if(t.push(a1(n?46:14,.24,n?.2:.07,.12,5074485,10139752)),n)for(let e=0;e<4;e++){let[i,r]=Oo(e);t.push(vu(8362583,i*.06,r*.06,.34+.05*e,.012));for(let s=0;s<5;s++){let[o,a]=Oo(s);t.push(yu(15851658,i*.06+o*.05,.35+.05*e,r*.06+a*.05,.026,.016))}}return $n(t)}var FA={berries:[i1(!1),i1(!0)],mushroom:[r1(!1),r1(!0)],root:[s1(!1),s1(!0)]},pl=new he;function l1(n,t=85){let e=new Map,i="",r=0;for(let[s,o]of Object.entries(FA))o.forEach((a,c)=>{let l=new Yn(a,NA,160);l.count=0,l.frustumCulled=!1,l.layers.set(1),n.add(l),e.set(s+c,l)});return{draw(s,o,a,c){xu(a,c);let l=[Math.round(s/9),Math.round(o/9),a.size,[...a.keys()].at(-1)].join();if(l!==i){i=l,r++;for(let h of e.values())h.count=0;for(let h of up(s,o,t)){let f=e.get(h.kind+(a.has(h.id)?0:1));f.count>=160||(pl.position.set(h.x,h.y-.02,h.z),pl.rotation.set(0,h.turn,0),pl.scale.setScalar(h.size*(h.kind==="berries"?1.25:1.1)),pl.updateMatrix(),f.setMatrixAt(f.count++,pl.matrix))}for(let h of e.values())h.instanceMatrix.needsUpdate=!0}},get stamp(){return r}}}function c1(n){let t="farwater.picked.1:"+n,e=new Map,i=!1;return{picked:e,start(r){if(i=!r,!!i)try{for(let[s,o]of JSON.parse(localStorage.getItem(t))||[])Date.now()-o<cp&&e.set(s,o)}catch{}},save(){if(i)try{localStorage.setItem(t,JSON.stringify([...xu(e,Date.now())]))}catch{}},update(r){if(!(!r||i)){for(let s of e.keys())r.includes(s)||e.delete(s);for(let s of r)e.has(s)||e.set(s,Date.now())}},get solo(){return i}}}var h1=new Sn(1.6,1.7).translate(0,.85,0),OA=`
 vec3 c=(modelMatrix*vec4(0.,0.,0.,1.)).xyz;
 vec3 look=normalize(vec3(cameraPosition.x-c.x,0.,cameraPosition.z-c.z));
 vec3 side=vec3(look.z,0.,-look.x);`;function BA(n,t,e=1){return new Ve({uniforms:{...Jt,heat:n,seed:{value:t},size:{value:e}},transparent:!0,depthWrite:!1,blending:Er,vertexShader:`uniform float heat,size;varying vec2 v;void main(){v=uv;${OA}
 vec3 p=c+size*(side*position.x*(.55+.45*heat)+vec3(0.,position.y*(.3+.7*heat),0.)+look*.08);
 gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,fragmentShader:ys+`uniform float heat,seed;varying vec2 v;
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
 }`})}function VA(n,t=1){let e=t<1?9:34,i=new ue,r=new Float32Array(e*3);for(let a=0;a<r.length;a++)r[a]=Math.sin(a*127.1)*43758.5453%1;i.setAttribute("position",new xe(r,3));let s=new Ve({uniforms:{time:Jt.time,heat:n,size:{value:t}},transparent:!0,depthWrite:!1,blending:Er,vertexShader:`uniform float time,heat,size;varying float k;void main(){
 vec3 s=abs(position);float life=fract(time*(.16+.2*s.x)+s.y*7.);
 vec3 p=(modelMatrix*vec4(0.,0.,0.,1.)).xyz;
 p.y+=size*(.35+life*(1.3+2.2*s.z)*(.4+.6*heat));
 float a=s.x*40.+life*(2.+3.*s.z);
 p.x+=size*sin(a)*(.1+.34*life);p.z+=size*cos(a*1.3)*(.1+.34*life);
 k=(1.-life)*smoothstep(0.,.08,life)*step(.4,heat+s.z*.5)*step(.13,heat);
 vec4 q=viewMatrix*vec4(p,1.);gl_Position=projectionMatrix*q;gl_PointSize=clamp(17./-q.z,1.2,5.);}`,fragmentShader:"varying float k;void main(){float r=length(gl_PointCoord-.5);if(r>.5||k<.02)discard;gl_FragColor=vec4(vec3(1.,.56,.17)*k*1.5,1.);}"}),o=new _a(i,s);return o.frustumCulled=!1,o}function u1(n){let t=new Map,e=[0,1].map(()=>{let c=new is(16747325,0,20,1.6);return n.add(c),c}),i=null,r=()=>1;function s(c,l=1){let h={value:0},f=new Mt;f.position.set(c.x,c.y+.1,c.z);for(let p=0;p<2;p++){let x=new vt(h1,BA(h,.37+p*.41,l));x.frustumCulled=!1,x.renderOrder=3,x.scale.setScalar(1),f.add(x)}f.add(VA(h,l));let d=tl(16747066),u=new bn(d);return u.position.y=.6,u.scale.setScalar(6.5),u.renderOrder=3,f.add(u),zo(f,0,1.4,0,10,()=>h.value*Math.max(Jt.night.value,Jt.dusk.value*.8),2.6),n.add(f),{group:f,heat:h,mat:d,a:c}}function o(c){let l=s({id:c,x:0,y:0,z:0},.27),h=new vt(new re(.02,.026,.62,7),new te({color:5977633,roughness:.9}));return l.group.scale.setScalar(.34),h.scale.setScalar(1/.34),h.position.y=-.8,l.group.add(h),Object.assign(l,{torch:!0})}function a(c){let l=t.get(c);n.remove(l.group),l.group.traverse(h=>{h.geometry!==h1&&h.geometry?.dispose?.(),h.material?.dispose?.()}),t.delete(c)}return{listen(c,l=()=>1){i??=t0(c),r=l},draw(c,l,h,f,d,u=[]){let p=new Set;for(let y of Ms(c)){let v=Fr(l.get(y.id),f);if(v<=0)continue;p.add(y.id),t.has(y.id)||t.set(y.id,s(y));let _=t.get(y.id);_.heat.value+=(v-_.heat.value)*.04,_.far=Math.hypot(y.x-h.x,y.z-h.z),_.reach=Io(l.get(y.id),f),_.flicker=_.heat.value*(.86+.09*Math.sin(d*9.1+y.x)+.07*Math.sin(d*15.7+y.z)+.05*Math.sin(d*27.3));let S=Math.max(Jt.night.value,Jt.dusk.value*.8,.16);_.mat.opacity=.42*_.flicker*S}for(let y of u){if(y.light!=="torch")continue;let v="torch:"+y.id,_=tu(y,1.5);p.add(v),t.has(v)||t.set(v,o(v));let S=t.get(v),M=y.lightUntil?kd(y.lightUntil,f):1;S.heat.value=M,Object.assign(S.a,{x:_.x,y:_.y-.45,z:_.z}),S.group.position.set(_.x,_.y,_.z),S.far=Math.hypot(_.x-h.x,_.z-h.z),S.reach=6+7*M,S.flicker=.62*M*(.84+.1*Math.sin(d*11.3+_.x*.1)+.09*Math.sin(d*19.1)+.06*Math.sin(d*31.7)),S.mat.opacity=.3*S.flicker*Math.max(Jt.night.value,Jt.dusk.value*.8,.16)}for(let y of[...t.keys()])p.has(y)||a(y);let x=[...t.values()].sort((y,v)=>y.far-v.far),g=Math.max(Jt.night.value,Jt.dusk.value*.8,.12);Jt.fires.value.forEach((y,v)=>{let _=x[v];_?(y.set(_.a.x,_.a.y+.55,_.a.z,_.flicker*g),Jt.reaches.value[v]=_.reach):y.set(0,-999,0,0)}),e.forEach((y,v)=>{let _=x[v];y.intensity=_?17*_.flicker*g:0,_&&(y.position.set(_.a.x,_.a.y+.85,_.a.z),y.distance=_.reach+1)});let m=x[0];return i&&Os(i,h,m&&{x:m.a.x,y:m.a.y,z:m.a.z},m?Math.min(1,m.heat.value*1.2)*r():0),x.length?Math.floor(d*12):0}}}var dp="farwater.preferences.1",ml={all:"Everything",wind:"Wind",streams:"Water",animals:"Animals",hearth:"Fire",radio:"Radio",music:"Music",voices:"Friends\u2019 voices"},GA={wind:25,streams:25,hearth:25,music:60},xi=(n,t)=>(n.sound.all*n.sound[t]/1e4)**1.6;function _u(n={},t=!0){let e=(i,r,s,o)=>Number.isFinite(i)?Math.max(r,Math.min(i,s)):o;return{fov:e(n?.fov,45,100,62),sensitivity:e(n?.sensitivity,20,250,100),resolution:e(n?.resolution,50,100,100),sound:Object.fromEntries(Object.keys(ml).map(i=>[i,e(n?.sound?.[i],0,150,GA[i]??100)])),invert:n?.invert===!0,asked:n?.asked===!0,gentle:!(n?.asked===!0&&n?.gentle===!1),hardy:n?.hardy===!0,high:typeof n?.high=="boolean"?n.high:t}}function f1(n,t,e){let i=e.sensitivity/100;return[-n*.005*i,t*.004*i*(e.invert?1:-1)]}function d1(n,t,e,i,r){let s=r.high&&!i?Math.min(2560/n,Math.sqrt(3686400/(n*t))):(r.high?1640:i?808:980)/n;return Math.min(e,s,r.high?2:1)*(r.resolution/100)}function p1(n,t,e){let i=n.ownerDocument,r=!0,s=!1,o=null;function a(){s&&(r=!1),s=!1,o=null,i.pointerLockElement===n&&i.exitPointerLock()}function c(){if(!i.pointerLockElement){r=!1,s=!0;try{n.requestPointerLock?.()?.catch(()=>{})}catch{}e("Mouse look \xB7 Esc releases the cursor")}}return i.addEventListener("pointerlockchange",()=>{i.pointerLockElement!==n?(s&&e("Click the landscape to resume mouse look"),s=!1):s||i.exitPointerLock()}),i.addEventListener("mousemove",l=>{s&&(i.pointerLockElement===n||l.target===n)&&t(l.movementX,l.movementY)}),n.addEventListener("pointerdown",l=>{if(l.pointerType==="mouse"){l.button===0&&c();return}o||(n.setPointerCapture(l.pointerId),o=l)}),n.addEventListener("lostpointercapture",l=>{l.pointerId===o?.pointerId&&(o=null)}),n.addEventListener("pointermove",l=>{l.pointerId===o?.pointerId&&(t(l.clientX-o.clientX,l.clientY-o.clientY),o=l)}),{release:a,key(l){l==="escape"&&a(),r&&/^[wasd]$/.test(l)&&c()}}}function m1(n){let t=n.x-2.5*Math.sin(n.yaw),e=n.z-2.5*Math.cos(n.yaw),i=Z(t,e),r=0;for(let s=0;s<8;s++)r=Math.max(r,Math.abs(Z(t+1.6*Math.cos(s*.785),e+1.6*Math.sin(s*.785))-i));return i<.67||Z(n.x,n.z)<.4||r>.58?null:bo(t,e,n.yaw)?{x:t,z:e,yaw:n.yaw}:null}function g1(n){return n?_g({x:n.x+Math.sin(n.yaw)*2.5,z:n.z+Math.cos(n.yaw)*2.5,yaw:n.yaw}):{x:0,z:0,yaw:0}}function x1(n,t){if(Xp(n,t))return!0;for(let e=0;e<6;e++)if(Z(n+Math.sin(e*1.047)*2,t+Math.cos(e*1.047)*2)<.08)return!0;return!1}function y1(n,t=[],e=[]){if(n.swimming||n.airborne)return null;let i={x:n.x,z:n.z,sit:n.yaw,against:!1},r=Po(t,n.x,n.z,3.4);if(r){let d=n.x-r.x,u=n.z-r.z||(n.x===r.x?1:0),p=Math.hypot(d,u),x=It(p,1.55,2.2),g=r.x+d/p*x,m=r.z+u/p*x;if(mi(t,g,m)||Z(g,m)>.1)return{x:g,z:m,sit:Math.atan2(d,u),against:!1,fire:!0}}if(mi(t,n.x,n.z))return i;if(Z(n.x,n.z)<.1)return null;let s=rn(n.x,n.z);if(!s)return i;let o=n.x-s.x,a=n.z-s.z,c=Math.hypot(o,a)||1,l=s.radius+.46,h=s.x+o/c*l,f=s.z+a/c*l;return Z(h,f)<.1||mi(t,h,f)||!yg(n.x,n.z,h-n.x,f-n.z,e)?i:{x:h,z:f,sit:Math.atan2(-o,-a),against:!0}}var HA=.05;function v1(n,t,e){return Number.isFinite(n.sit)&&(t*=HA),n.thirst-=t*(e?.094:.04),n.hunger-=t*(e?.069:.032),n.thirst=Math.max(0,n.thirst),n.hunger=Math.max(0,n.hunger),n.thirst<=0||n.hunger<=0}var pp=new Map;function Cs(n,t,e,i,r,s){pp.has(e)||pp.set(e,new te({color:e,roughness:.87}));let o=new vt(t,pp.get(e));return o.position.set(i,r,s),n.add(o),o}function Cn(n,t,e,i,r,s,o,a){let c=Cs(n,new He(1,16,12),t,e,i,r);return c.scale.set(s,o,a),c}function Qn(n,t,e,i,r,s,o,a){return Cs(n,new Ge(s,o,a),t,e,i,r)}function Mu(n,t,e,i,r){let s=new F(...e),o=new F(...i),a=Cs(n,new re(r,r,s.distanceTo(o),7),t,...s.clone().lerp(o,.5).toArray());return a.quaternion.setFromUnitVectors(new F(0,1,0),o.sub(s).normalize()),a}function mp(n,t){let e=new vt(new Ji(t,30),new Ue({transparent:!0,opacity:.36,color:1314566,depthWrite:!1}));return e.rotation.x=-Math.PI/2,e.position.y=.038,n.add(e),e}var Es=4795425,gl=1911346,WA=15054711;function gp(n=13065509){let t=new Mt,e=new Mt,i=[],r=[];t.add(e);let s=mp(t,.36);Cn(e,n,0,1.13,0,.278,.42,.19),Cn(e,n,0,1.39,.06,.26,.134,.204),Cn(e,11630933,0,1.59,-.035,.15,.195,.145),Cn(e,Es,0,1.61,.007,.16,.183,.151),Cn(e,gl,0,1.71,0,.178,.149,.169),Cs(e,new re(.18,.18,.073,22),2900041,0,1.676,0),Cn(e,9322537,0,1.428,0,.191,.075,.174);for(let c of[-1,1]){let l=new Mt,h=new Mt;l.position.set(.122*c,.88,0),h.position.set(.261*c,1.34,0),e.add(h,l),i.push(l),r.push(h),Cn(l,gl,0,-.192,0,.122,.299,.133),Cn(l,gl,0,-.568,0,.094,.263,.103),Cn(l,Es,0,-.759,0,.104,.128,.122),Cn(l,3745566,0,-.797,-.054,.107,.081,.17),Qn(l,1383200,0,-.85,-.045,.19,.038,.275),Cn(h,n,.043*c,-.247,0,.105,.334,.117),Cn(h,gl,.046*c,-.573,-.012,.071,.121,.081),Cn(e,Es,.17*c,1.34,0,.05,.118,.205)}Qn(e,5065012,0,1.16,.218,.397,.473,.22),Cn(e,7827792,0,1.353,.24,.222,.104,.149),Qn(e,7496770,0,1.096,.335,.32,.207,.084);let o=Cs(e,new re(.074,.074,.52,16),11049076,0,.938,.239);o.rotation.z=Math.PI/2;for(let c of[-1,1]){Qn(e,Es,c*.115,1.205,.38,.036,.316,.019),Qn(e,WA,c*.115,1.226,.393,.05,.042,.014);let l=Cs(e,new re(.078,.078,.034,16),Es,c*.141,.938,.239);l.rotation.z=Math.PI/2}t.stride=(c,l,h={},f=0)=>{a(c,l,h,f),h.light&&!h.swimming&&(r[1].rotation.x=h.light==="torch"?1.5:1.25,r[1].rotation.z=0)};let a=(c,l,h,f)=>{let d=h.swimming,u=h.crouch||0;if(s.visible=!d&&!h.airborne,Number.isFinite(h.sit)){e.scale.y=1,e.rotation.set(.1,0,0),e.position.y=-.71+.006*Math.sin(f*1.6),i.forEach((p,x)=>{p.rotation.x=x?1.32:1.46,r[x].rotation.x=.62,r[x].rotation.z=0});return}if(e.scale.y=1-.31*u,e.rotation.x=d?-.78*l:h.airborne?-.15:-.21*u,d){let p=f*4.8;e.position.y=(1-Math.cos(e.rotation.x))*1.54+.03*Math.sin(p),e.rotation.z=.11*Math.cos(p),i.forEach((x,g)=>{let m=p+g*Math.PI;x.rotation.x=.32*Math.sin(m*1.5),r[g].rotation.x=1.5+1.28*Math.sin(m),r[g].rotation.z=(g?1:-1)*(.45+.32*Math.cos(m))});return}if(r.forEach(p=>p.rotation.z=0),h.airborne){e.position.y=.04,e.rotation.z=0,i[0].rotation.x=.76,i[1].rotation.x=-.32,r[0].rotation.x=-.5,r[1].rotation.x=.96;return}i.forEach((p,x)=>{p.rotation.x=l*(x?1:-1)*.51*Math.sin(c),r[x].rotation.x=-p.rotation.x*.8}),e.position.y=.042*l*Math.abs(Math.sin(c)),e.rotation.z=.021*Math.sin(c*.58)};return t}function xp(){let n=new Mt;mp(n,1.22);let t=13926950,e=16243360;for(let r of[-1,1]){let s=Qn(n,t,.63*r,.74,0,.045,2.12,2.86);s.rotation.z=r*.66,s.material.emissive.set(12871194),Nx(s.material);for(let o of[-1,1])Mu(n,Es,[r*1.31,-.17,o*1.41],[0,1.65,o*1.41],.035),Mu(n,e,[0,1.61,o*1.41],[r*1.68,0,o*1.79],.014)}Mu(n,gl,[0,1.6,-1.6],[0,1.6,1.6],.052);for(let r of[-1,1]){let s=new ue;s.setAttribute("position",new Xt([-1.27,-.15,r*1.36,1.27,-.15,r*1.36,0,1.63,r*1.36],3)),s.computeVertexNormals();let o=Cs(n,s,r===1?4666409:9785383,0,0,0);o.material.side=Le}Qn(n,16767875,1.39,.21,1.49,.157,.29,.157);let i=new is(16751160,2,3);return i.position.set(1.4,.46,1.5),n.add(i),el(n,1.39,.3,1.49,1.5),el(n,0,.9,0,5),zo(n,0,2.2,0,7),n}function _1(){let n=new Mt;mp(n,.49),Qn(n,11233596,0,.274,0,.74,.53,.62);for(let t of[-1,1])Qn(n,16044692,.24*t,.278,0,.072,.55,.64);return Mu(n,Es,[.25,0,0],[.25,1.62,0],.018),Qn(n,16741947,.46,1.47,0,.42,.24,.02),Qn(n,16773327,.465,1.47,0,.135,.038,.024),Qn(n,16773327,.465,1.47,0,.038,.135,.024),n}function M1({box:n,log:t,form:e,line:i,view:r,say:s,hold:o}){let a=!1;function c(){if(a)return i.focus();a=!0,o(),n.classList.add("open"),i.focus(),t.scrollTop=t.scrollHeight}function l(){a&&(a=!1,i.value="",i.blur(),n.classList.remove("open"),t.scrollTop=t.scrollHeight)}e.onsubmit=d=>{d.preventDefault();let u=i.value.trim();u&&s(u),l()},i.addEventListener("keydown",d=>{d.stopPropagation(),d.repeat&&!i.value&&d.key.toLowerCase()==="t"&&d.preventDefault(),d.key==="Escape"&&l()}),i.addEventListener("blur",l);let h=r.ownerDocument;h.addEventListener("pointerlockchange",()=>{h.pointerLockElement!==r&&l()});function f(d,u,p="Human"){let x=h.createElement("p"),g=h.createElement("b");for(g.className=p.toLowerCase(),g.textContent=d+(p==="Agent"?" \xB7 AI":""),x.append(g," "+u),t.append(x);t.children.length>100;)t.firstChild.remove();t.scrollTop=t.scrollHeight,setTimeout(()=>x.classList.add("read"),12e3)}return{open:c,close:l,add:f,get active(){return a}}}var yp=n=>n&&Number.isFinite(n.x)&&Number.isFinite(n.z)&&Math.max(Math.abs(n.x),Math.abs(n.z))<1e7?n:null,vp=(n,t)=>typeof n=="string"&&n.replace(/[\u0000-\u001f\u007f]/g," ").trim().slice(0,24)||"Waypoint "+(t+1);function b1(n){return Array.from({length:3},(t,e)=>{let i=yp(Array.isArray(n)?n[e]:null);return i&&{x:i.x,z:i.z,name:vp(i.name,e)}})}function S1(n){let t=yp(n);return t&&{x:t.x,z:t.z}}function T1(n,t,e,i){let r=n.findIndex(s=>!s);return r>=0&&yp({x:t,z:e})&&(n[r]={x:t,z:e,name:vp(i,r)}),r}var A1=(n,t,e)=>{n[t]&&(n[t].name=vp(e,t))},wu=n=>n<1e3?Math.round(n)+" m":(n/1e3).toFixed(1)+" km";function w1(n,t){let e=t.x-n.x,i=n.z-t.z,r=Math.hypot(e,i),s=(Math.atan2(e,i)+n.yaw)*(180/Math.PI),o=((s+180)%360+360)%360-180;return{distance:r,off:o,at:Math.max(-1,Math.min(1,o/60)),beyond:Math.abs(o)>60}}function E1(n,t,e){let i=[...t.map((r,s)=>r&&{id:String(s+1),name:r.name,...w1(n,r)}),e&&{id:"\u2620",name:"Where you died",...w1(n,e)}].filter(Boolean);for(let r of i)for(r.row=0;i.some(s=>s!==r&&s.row===r.row&&Math.abs(s.at-r.at)<.24);)r.row++;return i}function C1(n,t,e,i,r=2,s=16){let o=e/2+(t.x-n.x)/r,a=i/2+(t.z-n.z)/r,c=Math.max(s,Math.min(e-s,o)),l=Math.max(s,Math.min(i-s,a));return{x:c,y:l,off:c!==o||l!==a}}var R1=(n,t,e,i,r,s=2)=>({x:n.x+(t-i/2)*s,z:n.z+(e-r/2)*s});var Q=n=>document.getElementById(n),Te=(n,t)=>Q(n).textContent=t,Vr=(new URLSearchParams(location.search).get("profile")||"").trim().slice(0,24),L1="farwater.1"+(Vr?"."+Vr:""),cr=window.localStorage,k1="farwater.dawn.1",xl=Number(cr.getItem(k1));(!Number.isSafeInteger(xl)||xl<=0)&&(xl=Math.round(Date.now()-Nl({day:5,hour:7.25})),cr.setItem(k1,String(xl)));var ei=Jp(xl),El=JSON.parse(cr.getItem(L1)||"{}"),L={name:El.name||Vr||"Explorer",x:0,z:0,yaw:0,tent:El.tent||null,kind:"Human",id:crypto.randomUUID?.()||Array.from(crypto.getRandomValues(new Uint32Array(4))).join("-")},nr=b1(El.marks),ir=S1(El.fall),Su=El.eaten||{},Qe=.07,Tu=!1,I1=0,vn=0,_p=0,U1=0,_i=!1,Bo=0;L.thirst=100;L.hunger=100;L.health=100;L.flask=4;L.spray=5;L.sit=null;var bu=0;function Gr(){cr.setItem(L1,JSON.stringify({name:L.name,tent:L.tent,eaten:Su,marks:nr,fall:ir}))}var Ce=new ya,oe=new $e(62,1,.055,2400),ti=oe.clone();function qA(){try{return new Uh({antialias:!1,powerPreference:"high-performance"})}catch(n){throw Te("progress","WebGL 2 required \xB7 Enable hardware acceleration and reload"),n}}var vi=qA();vi.domElement.id="view";document.body.prepend(vi.domElement);var N1=Q("view"),Cp=new Xn(800,450),F1=vi.getContext(),P1=F1.getExtension("WEBGL_debug_renderer_info"),Go=!P1||/swiftshader|llvmpipe|software/i.test(F1.getParameter(P1.UNMASKED_RENDERER_WEBGL)),Rp=innerWidth>750&&!Go,Nt=_u({},Rp);try{Nt=_u(JSON.parse(cr.getItem(dp)),Rp)}catch{}var Ps=Nt.high;for(let n in ml){let t=document.createElement("label"),e=document.createElement("output"),i=document.createElement("input");e.id="vol-"+n+"-value",Object.assign(i,{id:"vol-"+n,type:"range",min:0,max:150,step:5}),t.htmlFor=i.id,t.append(ml[n]+" ",e),i.oninput=()=>hr({...Nt,sound:{...Nt.sound,[n]:Number(i.value)}}),Q("volumes").append(t,i)}function O1(){for(let n of["fov","sensitivity","resolution"])Q(n).value=Nt[n],Q(n+"Value").textContent=Nt[n]+(n==="fov"?"\xB0":"%");for(let n in ml)Q("vol-"+n).value=Nt.sound[n],Q("vol-"+n+"-value").textContent=Nt.sound[n]?Nt.sound[n]+"%":"Off";Q("invert").checked=Nt.invert,Q("gentle").checked=Nt.gentle,L.gentle=Nt.gentle,Q("hardy").checked=Nt.hardy,L.hardy=Nt.hardy,Q("quality").textContent="Graphics \xB7 "+(Ps?"High":"Light")}function hr(n){let t=Nt.high!==n.high||Nt.resolution!==n.resolution;Nt=n,Ps=Nt.high,O1(),t?Ip():oe.fov!==Nt.fov&&(oe.fov=Nt.fov,oe.updateProjectionMatrix(),ti.fov=oe.fov,ti.updateProjectionMatrix());try{cr.setItem(dp,JSON.stringify(Nt))}catch{Wt("Settings apply for this visit only")}}for(let n of["fov","sensitivity","resolution"])Q(n).oninput=t=>hr({...Nt,[n]:Number(t.target.value)});Q("gentle").onchange=n=>hr({...Nt,gentle:n.target.checked});Q("hardy").onchange=n=>hr({...Nt,hardy:n.target.checked});Q("invert").onchange=n=>hr({...Nt,invert:n.target.checked});Q("forget").onclick=async()=>{let n=await Il.forget(Ut.builder);Se.close(),Wt(n?"The animals no longer know you":"That did not go through \xB7 Try again",3)};Q("defaults").onclick=()=>hr(_u({asked:!0},Rp));O1();function Ip(){let n=innerWidth,t=innerHeight;oe.fov=Nt.fov,oe.aspect=n/t,oe.updateProjectionMatrix(),ti.copy(oe),ti.layers.set(0),vi.setPixelRatio(d1(n,t,devicePixelRatio,Go,Nt)),vi.setSize(n,t),vi.getDrawingBufferSize(Jt.size.value),Cp.setSize(Math.round(Jt.size.value.x*.58),Math.round(Jt.size.value.y*.58)),Te("quality","Graphics \xB7 "+(Ps?"High":"Light"))}window.onresize=Ip;Ip();var Pp=new vt(new He(1200,32,20),Td);Pp.frustumCulled=!1;Pp.renderOrder=-10;Ce.add(Pp);var Cl=new vt(new Sn(3800,3800).rotateX(-Math.PI/2),cx);Cl.frustumCulled=!1;Cl.renderOrder=2;Ce.add(Cl);Jt.mirror.value=Cp.texture;var Ml=new po(16768938,2.1);Ml.position.copy(Jt.sun.value);var wp=new Ra(16775410,12042206,1.62),bp=new po(11783935,0);Ce.add(wp,Ml,bp);oe.layers.enable(1);var zp=Fy(Ce,Go||innerWidth<750),yl=gp(),Dp=xp();Ce.add(yl,Dp);var or=!1,Vo=1,vl=new Map,_l=[],wl,Sp,Au="",lr={},Ui=[0,0];function Wt(n,t=4){U1=performance.now()+t*1e3,Te("notice",n)}function Lp(n,t){n.visible=!!t,t&&(n.position.set(t.x,Z(t.x,t.z),t.z),n.rotation.y=t.yaw)}function B1(n,t,e=0){Object.assign(L,{x:n,z:t,yaw:e,sit:null}),Hu(L,Z(n,t)),or=!1,Qe=.07,Vo=1,zp(n,t,!0),Bo=0,Au=""}function kp(n=!1){let t=L.tent;n&&Object.assign(L,ty());let e=g1(t);B1(e.x,e.z,e.yaw)}function YA(n){ir={x:L.x,z:L.z},Gr();let t=Rn.laden;t&&Rn.act("drop",L),kp(!0),Wt(n+" \xB7 You woke at "+(L.tent?"your tent":"First Light")+(t?" \xB7 Your pack is where you fell":""),6)}var Ut=t1(Ce,L,Vr,()=>Array.from(Mi.values(),n=>n.data),Wt,n=>{if(!_i||!tn)return;let[t,e]=Fn(n),i=Math.hypot(t-L.x,e-L.z);if(i>45)return;let r=((t-L.x)*Math.cos(L.yaw)-(e-L.z)*Math.sin(L.yaw))/Math.max(1.5,i);Qh(tn,n.open,{gain:.6*(Nt.sound.all/100)**1.6/(1+(i/4)**2),side:.7*r})},()=>Qe),Il=e1(Ce,L,Vr,()=>Ut.walls,()=>ei.read().hour);zg(Ce);var ar=Hg(Ce,L,()=>Ut.walls,()=>ei.read().hour),Pl=Qg(Ce,L,()=>ei.read().hour),Pu=dx(Ce,L,()=>ei.read().hour),zs=gg(Ce,L,(n,t)=>Ut.floor(n,t)),rr=$x(Ce,L,(n,t)=>Ut.floor(n,t),{world:()=>({time:ei.read(),pieces:Ut.pieces,walls:Ut.walls,busy:Se.open,flames:Ms(Ut.pieces).map(n=>({x:n.x,z:n.z,reach:Io(ii.get(n.id),Date.now())})).filter(n=>n.reach>0)}),caught:$1}),Br=gy(Ce,L,{walls:()=>Ut.walls,time:()=>ei.read(),safe:()=>Hd(Ut.pieces,ii,L.x,L.z,Date.now())||!!_s(Ut.pieces,L.x,L.z)}),Rl=Hy({storage:cr,key:"farwater.moments.1:"+Vr,loud:()=>.9*xi(Nt,"music")}),ni=gx(Ce,L,{pieces:()=>Ut.pieces,box:Q("player"),tube:Q("tube"),label:Q("songLine"),finished:n=>zu({ended:n}),toast:Wt,loud:()=>xi(Nt,"radio")}),Rn=Oy(Ce,Vr,{stream:zp,near:{floor:(n,t)=>Ut.floor(n,t),built:(n,t)=>Ut.pieces.some(e=>Math.hypot(e.x-n,e.z-t)<2.8)||L.tent&&Math.hypot(L.tent.x-n,L.tent.z-t)<2.8},post:async n=>{let t=await fetch("/trail/gather",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({...n,builder:Ut.builder})});if(!t.ok)throw Error();return t.json()},say:(n,t)=>{t&&n!=="drop"&&Wt(t,2),t&&n==="chop"&&_i&&tn&&Qh(tn,!1,{gain:.8*(Nt.sound.all/100)**1.6})}}),V1=l1(Ce,Ps?85:45),ki=c1(Vr),Rs=null,bl=null,Sl=null,Ni=null,G1=0,ii=new Map,H1=u1(Ce),W1=Dx(Ce),X1="farwater.fires.1";try{for(let[n,t]of JSON.parse(cr.getItem(X1))||[])ii.set(n,t)}catch{}function q1(n){if(n){ii.clear();for(let[t,e]of n)ii.set(t,Date.now()+e)}}Lp(Dp,L.tent);kp();function Y1(){if(L.airborne||L.swimming)return Wt("Stand on dry ground to pitch your tent");let n=m1(L);if(!n)return Wt("Find flat, dry ground clear of trunks");if(!Ut.fits(n))return Wt("Leave room for the deck");L.tent=n,Lp(Dp,L.tent),Gr(),Tp(),Wt("Camp saved \xB7 You\u2019ll return here next time")}function Eu(){let n=Math.round(L.x/68)+":"+Math.round(L.z/68);if(n!==Au||Date.now()-(Eu.time||0)>5e3){Eu.time=Date.now(),Au=n,_l=fr(L.x,L.z).filter(t=>!Su[t.id]||Date.now()-Su[t.id]>12e4);for(let[t,e]of vl)_l.find(i=>i.id===t)||(Ce.remove(e),vl.delete(t));for(let t of _l)if(!vl.has(t.id)){let e=_1();e.position.set(t.x,t.y,t.z),Ce.add(e),vl.set(t.id,e)}}wl=null;for(let t of _l)Math.hypot(t.x-L.x,t.z-L.z)<3&&(wl=t);Sl=L.under||L.airborne?null:fp(ki.picked,L.x,L.z,hp,Date.now())[0],Ni=L.under||L.airborne?null:Po(Ut.pieces,L.x,L.z),bl=L.under||L.airborne?null:Ut.door(),Sp=!L.under&&!L.airborne&&x1(L.x,L.z),Rs=Rn.within(L),performance.now()>U1&&Te("notice",L.under?"":Rs?.what==="recover"?"E  \xB7  Pick up your pack":bl?"E  \xB7  "+(bl.open?"Close the door":"Open the door"):wl?"E  \xB7  Eat provisions":Sl?"E  \xB7  Eat "+gu[Sl.kind].name:j1()?"E  \xB7  Radio"+(ni.song?" \xB7 "+Co(ni.song):""):Ni?"E  \xB7  "+(ii.get(Ni.id)>Date.now()?"Add wood"+(L.light==="torch"?"":"   \xB7   L  \xB7  Light a torch"):"Light the fire"):Sp?"E  \xB7  Drink, and fill your canteen":zs.near()?"E  \xB7  Pet "+(zs.near().name||"the dog"):Rs?"E  \xB7  "+({stone:"Pick up a stone",log:"Pick up a log"}[Rs.what]??"Chop this fir"):$A())}var ZA=new Map;function $A(){let n=Mx(ZA,Ut.pieces,L.x,L.z,performance.now());if(!n)return"";let{text:t,maker:e,made:i}=n;return`\u201C${t}\u201D  \u2014 ${e}, ${new Date(i).toLocaleDateString([],{month:"long",day:"numeric",year:"numeric"})}`}var Z1=0,Mp=0;function JA(){if(Date.now()<Z1)return Wt("Click. Click. Nothing",1.2);let n=Date.now(),t=Ni&&Fr(ii.get(Ni.id),n)>.13;Wt(Px(L,L.light==="torch"?t?"torch":"off":t?"torch":"flashlight",Ut.pieces,ii,n),2)}function $1(n){let t=rr.got(n);if(t==="snatch")L.light=L.lightUntil=null,Z1=Date.now()+4e3,Wt("Something drank your light",3);else if(t){let e=Xx(L);ru(L,8),Wt(e?"Covered in cooties! Run for the water!":`Cooties! ${L.cooties} of ${Do} \xB7 Wash them off in the lake`,4)}}async function KA({id:n}){if(ki.solo){Wt(Ix(ii,n,Date.now()),2),cr.setItem(X1,JSON.stringify([...ii]));return}try{let t=await fetch("/trail/tend",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({...L,builder:Ut.builder})});if(!t.ok)throw Error();let{result:e,fires:i}=await t.json();q1(i),Wt(e,2)}catch{Wt("Check the room connection and try again",2)}}async function jA({id:n,kind:t}){let e=t;if(ki.solo)e=n1(ki.picked,L.x,L.z,Date.now(),n)?.kind;else try{let i=await fetch("/trail/pick",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({...L,builder:Ut.builder,plant:n})});if(!i.ok)throw Error();let{plant:r,picked:s}=await i.json();ki.update(s),e=r}catch{return Wt("Check the room connection and try again",2)}if(!e)return Wt("Someone picked it first",2);L.hunger=Math.min(100,L.hunger+gu[e].feeds),ki.save(),Wt("You ate "+gu[e].name,2)}function J1(){L.under||L.airborne||(Eu(),Rs?.what==="recover"?Rn.act("recover",L):bl?Ut.useDoor(bl):wl?(L.hunger=100,L.spray=5,Su[wl.id]=Date.now(),Gr(),Au="",Wt("Provisions collected \xB7 Food, and a full can of bear spray",2)):Sl?jA(Sl):j1()?tE():Ni?KA(Ni):Sp?(qy(L),Wt("Fresh water \xB7 Your canteen is full",2)):zs.near()?K1():Rs?Rn.act(Rs.what,L):Wt("Look for berries, an orange flag or the water\u2019s edge",3))}Q("thanks").ontoggle=async()=>{if(!(!Q("thanks").open||Q("creditList").children.length))try{let n=await(await fetch("sounds/credits.json")).json();Q("creditList").append(...[...n.map(xx),"Radio: whoever each song is by, through YouTube\u2019s own player","Wind, water, owls and the fire: made in code for Farwater"].map(t=>Object.assign(document.createElement("li"),{textContent:t})))}catch{Q("thanks").open=!1}};async function QA(){let n=zs.near(),t=n&&Math.cos(Math.atan2(L.x-n.x,L.z-n.z)-L.yaw);if(n&&t>.6)return K1("snack");if(ar.solo)return Wt(ar.toss(),3);try{let e=await fetch("/trail/toss",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({...L,builder:Ut.builder})}),{result:i,snacks:r}=await e.json();ar.update(null,r),Wt(i,3)}catch{}}async function K1(n="pet"){try{let t=await fetch("/trail/"+n,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({...L,builder:Ut.builder})});Wt((await t.json()).result,3)}catch{}}function j1(){let n=ni.near();return n!==!1&&!ki.solo&&(!Ni||n<Math.hypot(Ni.x-L.x,Ni.z-L.z))}function Cu(n=""){let{song:t,next:e,away:i}=ni;Te("playing",t?`${Co(t)}, from ${t.by}${t.words?": \u201C"+t.words+"\u201D":""}`:"The radio is quiet."),Te("waiting",e.length?"Next: "+e.map(r=>`${Co(r)} (${r.by})`).join(" \xB7 "):""),Te("radioNote",n||(t&&!_i?"Your sound is off. Close this and click the speaker at the top right to listen.":"")),Te("tuneOut",i?"Listen again":"Not for me"),Q("skipSong").hidden=Q("radioOff").hidden=Q("tuneOut").hidden=!t}function tE(){Ds("radio","Radio by the fire"),Cu(),Q("song").focus()}async function zu(n){try{let t=await fetch("/trail/radio",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({...L,builder:Ut.builder,...n})});if(!t.ok)throw Error();let{result:e,radio:i}=await t.json();return ni.update(i),n.ended||Cu(e),e}catch{n.ended||Cu("Check the room connection and try again")}}Q("tuneForm").onsubmit=async n=>{n.preventDefault();let t=Q("song").value.trim();if(!t)return;Q("putOn").disabled=!0;let e=await zu({link:t.slice(0,300),words:Q("why").value});Q("putOn").disabled=!1,/^You put on| is (next|number)/.test(e||"")&&(Q("song").value=Q("why").value="",ni.tune(!0),_i||Q("sound").click(),Se.close(),Wt(e,4))};Q("skipSong").onclick=()=>zu({tune:"next"});Q("radioOff").onclick=()=>zu({tune:"off"});Q("tuneOut").onclick=()=>{ni.tune(ni.away),Cu()};function Q1(){if(Number.isFinite(L.sit)){L.sit=null;return}let n=y1(L,Ut.pieces,Ut.walls);if(!n)return Wt("Find dry ground to sit");Object.assign(L,{x:n.x,z:n.z,yaw:n.sit,sit:n.sit}),Wt(n.fire?"Settled by the fire \xB7 Move to stand":n.against?"Settled against the fir \xB7 Move to stand":"Seated \xB7 Move to stand",3)}Q("rest").onclick=Q1;function tv(){Tu=!Tu}Q("camera").onclick=tv;Q("camp").onclick=Y1;Q("act").onclick=J1;async function eE(){if(L.under)return;let n=xy(L);if(!n)return Wt(yy,3);Wt(n,3);let t=Br.spray();try{Al&&(t=(await(await fetch("/trail/spray",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({...L,builder:Ut.builder})})).json()).hit)}catch{}t&&Wt("They turn and run! \xB7 "+n,4)}var Tl=!1,er=0,nE=8;Q("photo").onclick=()=>Tl=!0;Q("sip").onclick=()=>Wt(rp(L),3);var Se=Q("sheet"),Up=p1(N1,(n,t)=>{let e=oe.fov/Nt.fov,[i,r]=f1(n*e,t*e,Nt);L.yaw+=i,Qe=It(Qe+r,-1.13,1.18)},n=>Wt(n,2));Q("another").onclick=()=>{let n=Q("newname").value.trim();if(!n)return;let t=new URL(location.href);t.searchParams.set("profile",n),window.open(t,"_blank","noopener")};function Ds(n,t){zl.close(),Ut.close(),Up.release(),or=!1,lr={},Ui=[0,0],Se.classList.toggle("adjust",n==="options");for(let e of["social","map","guide","options","radio","pack","choice"])Q(e+"Page").hidden=e!==n;Te("title",t),Se.open||Se.showModal(),Se.scrollTop=0,n==="options"&&Te("playSong",Rl.playing?"Stop the music":"Play the music"),n==="pack"&&_y(Q("slots"),vy(Rn.pack,L,4,5)),n==="map"&&(Ru(),Iu())}Q("help").onclick=Q("guide").onclick=()=>Ds("guide","Field guide");Q("mapBtn").onclick=()=>Ds("map","Basin map");Q("people").onclick=()=>Ds("social","Explorers");Q("close").onclick=()=>Se.close();Q("peaceful").onclick=()=>Se.close();Q("adventure").onclick=()=>{hr({...Nt,asked:!0,gentle:!1}),Se.close()};Se.addEventListener("close",()=>{Nt.asked||hr({...Nt,asked:!0})});Q("back").onclick=()=>{kp(),Se.close()};Q("playSong").onclick=()=>{if(!_i)return Wt("Turn your sound on first, top right",3);if(xi(Nt,"music")===0)return Wt("Music is turned down to nothing",3);Te("playSong",Rl.toggle()?"Stop the music":"Play the music")};Q("quality").onclick=()=>hr({...Nt,high:!Ps});Q("options").onclick=()=>Ds("options","Settings");Q("done").onclick=()=>Se.close();var Is=0,z1="",iE=new wt(16768938),rE=new wt(16754024),sE=new wt(16775410),oE=new wt(10009343);function aE(){let n=ei.read(),{x:t,y:e,z:i,night:r,dusk:s,drift:o,moon:a}=jp(n,Is);Jt.cloudDrift.value=o,Jt.sun.value.set(t,e,i).normalize(),Jt.night.value=r,Jt.dusk.value=s,Ml.position.copy(Jt.sun.value),Ml.color.copy(iE).lerp(rE,s),Ml.intensity=(2.1-1.15*s)*(1-r),Jt.moon.value.set(a.x,a.y,a.z).normalize(),Jt.moonAge.value=a.age,Jt.moonlight.value=a.light,bp.position.copy(Jt.moon.value),bp.intensity=.52*r*a.light,wp.color.copy(sE).lerp(oE,r),wp.intensity=1.62-(1.18+.37*(1-a.light))*r-.23*s,Fx({night:r,dusk:s});let c=$p(n)+[""," \xB7 Evening preview"," \xB7 Morning preview"][Is];return c!==z1&&(Te("worldTime",c),z1=c),Is+"/"+Math.floor(n.hour*600)}Q("light").onclick=()=>{Is=(Is+1)%3,Te("light",["Evening light","Morning light","Live sky"][Is]),Wt(["Live sky","Evening preview \xB7 Only you","Morning preview \xB7 Only you"][Is],3),Se.close()};var tn,ev;Q("sound").onclick=()=>{tn||(tn=new AudioContext,H1.listen(tn,()=>xi(Nt,"hearth")),ar.listen(tn,()=>xi(Nt,"animals")),Pl.listen(tn,()=>xi(Nt,"animals")),rr.listen(tn,()=>xi(Nt,"animals")),Br.listen(tn,()=>xi(Nt,"animals")),ev=x0(tn,n=>xi(Nt,n)),Ho.listen(tn),Rl.listen(tn)),_i=!_i,_i?tn.resume().then(Rl.welcome):tn.suspend(),Q("audioIcon").setAttribute("d","M3 9H7L13 4V20L7 15H3Z"+(_i?"M17 8Q21 12 17 16M20 5Q26 12 20 19":"M17 9L22 14M17 14L22 9"))};window.addEventListener("keydown",n=>{if(Se.open&&!Q("packPage").hidden&&n.key.toLowerCase()==="i")return Se.close();if(Se.open||n.metaKey||n.altKey||n.ctrlKey&&n.key!=="Control")return;let t=n.key.toLowerCase();if(t===" "&&(n.preventDefault(),n.repeat||(or=!0)),t==="h"&&(Q("ui").hidden=!Q("ui").hidden),t==="escape"&&(Q("ui").hidden=!1),!n.repeat){if(Up.key(t),Ut.keyDown(t)){n.preventDefault();return}if(t==="k"&&tv(),t==="v"&&Ho.press(),t==="t"||t==="enter"){n.preventDefault(),zl.open();return}t==="p"&&Y1(),t==="x"&&Q1(),t==="e"&&J1(),t==="j"&&(Tl=!0),t==="r"&&eE(),t==="f"&&Wt(rp(L),3),t==="g"&&QA(),t==="l"&&JA(),t==="m"&&Q("mapBtn").click(),t==="i"&&Ds("pack","What you carry"),t==="o"&&Q("options").click(),t==="?"&&Q("help").click()}lr[t]=!0});window.addEventListener("beforeunload",n=>{lr.control&&(n.preventDefault(),n.returnValue="")});window.onkeyup=n=>{delete lr[n.key.toLowerCase()],n.key.toLowerCase()==="v"&&Ho.release()};window.onblur=()=>{Ho.release(),Up.release(),or=!1,lr={},Ui=[0,0]};for(let[n,t]of[["lift"," "],["dive","c"]]){let e=Q(n);e.onpointerdown=i=>{i.preventDefault(),e.setPointerCapture(i.pointerId),lr[t]=!0,t===" "&&(or=!0)},e.onlostpointercapture=()=>delete lr[t],e.oncontextmenu=i=>i.preventDefault()}var sr=Q("pad");sr.onpointerdown=n=>{sr.setPointerCapture(n.pointerId),sr.onpointermove(n)};sr.onpointermove=n=>{if(!sr.hasPointerCapture(n.pointerId))return;let t=sr.getBoundingClientRect(),e=n.clientX-t.left-51,i=n.clientY-t.top-51,r=Math.max(35,Math.hypot(e,i));Ui=[e/r,-i/r],sr.firstChild.style.transform="translate("+35*Ui[0]+"px,"+-35*Ui[1]+"px)"};sr.onlostpointercapture=()=>{Ui=[0,0],sr.firstChild.style.transform=""};for(let[n,t,e,i]of ur){let r=document.createElement("button");r.textContent=n,r.onclick=()=>{B1(t,e,i),Se.close(),Wt(n,2)},Q("places").append(r)}function Ru(){let n=Q("atlas").getContext("2d"),t=L.x/2,e=L.z/2,i=n.createImageData(520,420);for(let o=0;o<420;o++)for(let a=0;a<520;a++){let c=(a-260+t)*2,l=(o-210+e)*2,h=Z(c,l),f=It((Z(c+3,l)-h)*.11+.9,.58,1.26),d=h<=0?[55,121,144]:h>152?[226,232,221]:h>74?[159,147,126]:Oe(c*.008+31,l*.008)>.54?[76,110,75]:[155,162,98];h>0&&h%20<1.1&&(f*=.8);let u=(o*520+a)*4;for(let p=0;p<3;p++)i.data[u+p]=d[p]*f;i.data[u+3]=255}n.putImageData(i,0,0),n.shadowColor="black",n.shadowBlur=4,n.font="bold 14px system-ui";function r(o,a,c,l="#fff"){n.fillStyle=l,n.fillText(c,o/2-t+255,a/2-e+215)}for(let[o,a,c]of ur)o==="Loch Sentinel"?r(-400,190,o):r(a+15,c-25,o);for(let o of _l)r(o.x,o.z,"\u25C6","#ff9a38");for(let{data:o}of Mi.values())r(o.x,o.z,o.name,"#abfbff");n.font="22px sans-serif";for(let o of Ut.pieces)o.kind==="deck"&&r(o.x,o.z,"\u25AA","#acedda");L.tent&&r(L.tent.x,L.tent.z,"\u25B2","#ffda72");let s=(o,a,c)=>{let l=C1(L,o,520,420);n.textAlign="center",n.fillStyle=c,n.font="bold 20px system-ui",n.fillText(a,l.x,l.y+7),n.font="bold 13px system-ui",o.name&&n.fillText(o.name,Math.max(60,Math.min(460,l.x)),l.y>380?l.y-14:l.y+24),n.textAlign="left",n.font="22px sans-serif"};nr.forEach((o,a)=>o&&s(o,"\u2460\u2461\u2462"[a],"#ffe27a")),ir&&s(ir,"\u2620","#fff"),r(L.x,L.z,"\u25CF"),n.fillStyle="white",n.fillText("\u2191 N",15,31)}var lE=(n,t,e)=>{for(;n.children.length<t;)n.append(e());for(;n.children.length>t;)n.lastChild.remove();return[...n.children]};function Iu(){let n=Q("marks");n.replaceChildren(),nr.forEach((e,i)=>{if(!e)return;let r=document.createElement("div"),s=document.createElement("input"),o=document.createElement("button");s.value=e.name,s.maxLength=24,s.setAttribute("aria-label","Name of waypoint "+(i+1)),s.onchange=()=>{A1(nr,i,s.value),Gr(),Ru(),Iu()},o.textContent="Remove",o.onclick=()=>{nr[i]=null,Gr(),Ru(),Iu()},r.append("\u2460\u2461\u2462"[i]+" ",s," "+wu(Math.hypot(e.x-L.x,e.z-L.z))+" ",o),n.append(r)});let t=nr.filter(e=>!e).length;Te("markHint",t?"Click the map to save a place. "+t+" of 3 left.":"All three are in use. Remove one to save another."),Q("markHere").disabled=!t}function nv(n,t){T1(nr,n,t)<0||(Gr(),Ru(),Iu())}Q("atlas").onclick=n=>{let t=Q("atlas").getBoundingClientRect(),e=R1(L,(n.clientX-t.left)*520/t.width,(n.clientY-t.top)*420/t.height,520,420);nv(e.x,e.z)};Q("markHere").onclick=()=>nv(L.x,L.z);function cE(){let n=E1(L,nr,ir),t=lE(Q("pointers"),n.length,()=>document.createElement("span"));n.forEach((e,i)=>{let r=t[i];r.style.left=50+e.at*46+"%",r.style.top=e.row*40+"px",r.className=(e.id==="\u2620"?"skull":"")+(e.beyond?" beyond":"");let s=(e.beyond&&e.off<0?"\u2039 ":"")+(e.id==="\u2620"?"\u2620":"\u2460\u2461\u2462"[e.id-1])+(e.beyond&&e.off>0?" \u203A":"");r.firstChild||r.append(document.createElement("b"),document.createElement("i"));let[o,a]=r.children;o.textContent!==s&&(o.textContent=s),a.textContent!==wu(e.distance)&&(a.textContent=wu(e.distance)),r.title=e.name})}function Tp(){ir&&Math.hypot(ir.x-L.x,ir.z-L.z)<4&&(ir=null,Gr(),Wt("This is where you died",3));let{x:n,z:t,yaw:e}=L,i=Z(n,t),r=(Math.round(-e*180/Math.PI)%360+360)%360,s=ur.slice().sort((a,c)=>Math.hypot(n-a[1],t-a[2])-Math.hypot(n-c[1],t-c[2]))[0];Te("region",kl(n,t)?"Loch Sentinel":Math.hypot(n-s[1],t-s[2])>300?"Backcountry":s[0]),Te("bio",Uu(n,t)+"  \xB7  "+Math.round(1840+Math.max(i,0)).toLocaleString()+" m"),Te("bearing",["N","NE","E","SE","S","SW","W","NW"][Math.round(r/45)%8]+"   "+String(r).padStart(3,"0")+"\xB0"),Te("status",(Rn.laden?"Wood "+Rn.pack.wood+"   Stone "+Rn.pack.stone+`
`:"")+(L.tent?"\u25B3  Camp   "+Math.round(Math.hypot(L.tent.x-n,L.tent.z-t))+" m":"No camp yet")),Q("health").value=L.health,Q("water").value=L.thirst;let o="\u25CF".repeat(L.flask)+"\u25CB".repeat(4-L.flask);Q("flask").textContent!==o&&Te("flask",o),Q("food").value=L.hunger,Q("warm").hidden=!(L.warmth<99),Q("warmth").value=L.warmth,Q("frost").style.opacity=Math.max(0,Math.min(1,(35-L.warmth)/35)),Eu()}var iv=Vh(),Mi=new Map,Np=new BroadcastChannel("farwater1"),Al=!1,D1=new Set;function rv(n){if(n.id===L.id)return;let t=Mi.get(n.id);if(!t){let s=gp(n.kind==="Agent"?2125682:5527962),o=xp(),a=document.createElement("span");a.append(document.createElement("b"),document.createElement("q")),Q("labels").append(a),Ce.add(s,o),t={avatar:s,s:o,tag:a,clock:n.moved===void 0?Vh():iv,track:Bh(14,n.kind==="Agent"?5.6:14),walked:0},Mi.set(n.id,t),s.position.set(n.x,0,n.z)}t.data=n;let e=n.moved??performance.now();n.moved===void 0&&t.clock.hear(e,performance.now()),t.track.push(e,n),t.at=performance.now();let[i,r]=t.tag.children;i.textContent=n.name+(n.kind==="Agent"?" \xB7 AI":"")+(n.resting?n.following?" \xB7 lost in thought":" \xB7 resting":""),r.textContent&&performance.now()>t.quiet&&(r.textContent=""),Lp(t.s,n.tent),n.say&&Date.now()-n.say.when<15e3&&!D1.has(n.say.id)&&(D1.add(n.say.id),zl.add(n.name,n.say.text,n.kind),r.textContent=n.say.text,n.say.voiced&&Ho.heard({id:n.id,at:()=>t.data},n.say.id),t.quiet=performance.now()+9e3)}Np.onmessage=n=>rv(n.data);Q("nickname").value=L.name;Q("nickname").onchange=()=>{L.name=Q("nickname").value.trim()||"Explorer",Gr()};var zl=M1({box:Q("talk"),log:Q("log"),form:Q("chat"),line:Q("line"),view:N1,hold(){Q("ui").hidden=!1,or=!1,lr={},Ui=[0,0]},say:sv});Q("speak").onclick=()=>zl.open();var Ho=v0({say:sv,toast:Wt,mark:n=>Te("mic",n),loud:()=>xi(Nt,"voices")});function sv(n){L.say={text:n,when:Date.now(),id:crypto.randomUUID?.()||Array.from(crypto.getRandomValues(new Uint32Array(4))).join("-")},zl.add(L.name,n,"self"),Np.postMessage(L)}async function ov(){try{let n=performance.now(),t=await fetch("/trail/sync",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({...L,builder:Ut.builder,revision:Ut.revision,gathered:Rn.revision})});if(!t.ok)throw Error();let{players:e,site:i,picked:r,fires:s,gathered:o,wildlife:a,dogs:c,moved:l,small:h,snacks:f,ducks:d,fish:u,oogles:p,caught:x,beasts:g,bites:m,radio:y,elapsedMs:v}=await t.json();ei.sample(v,n),iv.hear(l,performance.now()),e.forEach(rv),Ut.update(i),Il.update(a,l),zs.update(c,l),ar.update(h,f,l),Pl.update(d,l),Pu.update(u,l),rr.update(p,l),Br.update(g,m,l),$1(x),ki.update(r),Rn.update(o),q1(s),ni.update(y),Al=!0}catch{Al=!1}setTimeout(ov,Al?260:4500)}async function hE(){let n=await Wp(location.protocol,ei);Ut.start(n),Il.start(n),ar.start(n),Pl.start(n),Pu.start(n),Br.start(n),rr.start(n),ki.start(n),Rn.start(n),n&&ov()}hE();setInterval(()=>{Np.postMessage(L);for(let[t,e]of Mi)performance.now()-e.at>5500&&(Ce.remove(e.s,e.avatar),e.tag.remove(),Mi.delete(t));let n=[...Mi.values()].map(t=>t.data.name+" ("+t.data.kind+")");Te("count",n.length+1),Te("roster",[L.name+" (you)",...n].join(" \xB7 ")),Te("mode",Al?"Connected to the shared trail host":"Local trail \xB7 Open another tab here to meet. Separate devices need the shared host.")},220);function uE(n){let t=z=>lr[z]?1:0;L.yaw+=(t("arrowleft")-t("arrowright"))*n*1.55;let e=t("w")-t("s")+t("arrowup")-t("arrowdown")+Ui[1],i=t("d")-t("a")+Ui[0],r=Math.hypot(e,i),s=Math.sin(L.yaw),o=Math.cos(L.yaw),a=Ut.floor(L.x,L.z),c=0,l=t("c")||t("control");if((r>.01||or)&&!Se.open&&(L.sit=null),r>.01&&!Se.open){let z=(i*o-e*s)/r,U=(-i*s-e*o)/r,P=Z(L.x+z,L.z+U)-a,O=n*(a<-.75?3.9:l?1.85:t("shift")||Math.hypot(...Ui)>.94?9:4.2)*Math.min(1,r)/Math.hypot(1,L.swimming||L.airborne?0:P),{distance:G}=Di(L,O*z,O*U,Ut.walls,Ut.onDeck);c=O>0?Math.min(1,r)*G/O:0,I1+=G*2.56,a=Ut.floor(L.x,L.z)}if(!Se.open&&(o0(L,a,n,{jump:or,up:t(" "),down:l,crouch:l}),or=!1,v1(L,n,c),L.landed)){let z=jx(L.landed);z&&Wt("That was a long way down",3),ru(L,z),L.landed=0}Ut.draw(),cE();for(let z of Rn.draw()){let U=Math.hypot(z.x-L.x,z.z-L.z);if(_i&&tn&&U<160)for(let P of[0,90,210])setTimeout(()=>Qh(tn,!1,{gain:1.6*(Nt.sound.all/100)**1.6/(1+(U/14)**2)}),P)}Ut.turn(n),Il.draw(n,vn),ar.draw(n,vn),Pl.draw(n,vn,ar.others),Pu.draw(n,vn),zs.draw(n,vn),rr.draw(n,vn,Qe),Br.draw(n,vn);let h=Br.bitten();h&&!Se.open&&(ru(L,h,"Wolves got you"),Wt("A wolf bit you! \xB7 Fire, a roof, water, or R for your spray",3)),V1.draw(L.x,L.z,ki.picked,Date.now());let f=zx(L,Date.now());f&&Wt(f,3);let{says:d,died:u}=ey(L,n,{ground:Z(L.x,L.z),wet:L.swimming||Ut.floor(L.x,L.z)<-.35,night:Fl(ei.read().hour).night,fire:Hd(Ut.pieces,ii,L.x,L.z,Date.now()),roof:_s(Ut.pieces,L.x,L.z),thieves:rr.list},Se.open);for(let[z,U]of d)Wt(z,U);L.cooties!==Mp&&(Mp=L.cooties,Q("goo").style.opacity=(Mp||0)*.2),u&&YA(u),Q("pain").style.opacity=Math.max(L.sore>7.4?.7:0,Math.min(1,(40-L.health)/40)),L.look=Qe;let p=[{id:"me",x:L.x,y:L.y,z:L.z,yaw:L.yaw,sit:L.sit,crouch:L.crouch,look:Qe,light:L.light,lightUntil:L.lightUntil},...[...Mi].map(([z,U])=>({id:z,x:U.avatar.position.x,y:U.avatar.position.y,z:U.avatar.position.z,yaw:U.avatar.rotation.y,sit:null,crouch:U.data.crouch,look:U.data.look,light:U.data.light}))];G1=H1.draw(Ut.pieces,ii,L,Date.now(),vn,p),W1.draw(p,L,rr.hunger(),vn),ev?.draw(L,ei.read()),ni.draw(n,vn,_i),Rl.draw(L,ei.read(),vn,{hush:Br.hunting||rr.list.length>0||!!ni.song,away:Se.open||L.under}),Ho.draw(L);let x=zp(L.x,L.z),g=Math.max(0,-L.y-Ti),m=Q("airPanel");if(m.hidden=!(L.swimming||L.air<Yo),!m.hidden){Q("oxygen").value=L.air;let z=L.air<9&&L.under;m.classList.toggle("urgent",z);let U=L.under?(z?"Low air \xB7 ":"")+"Air "+Math.ceil(L.air)+" s \xB7 "+g.toFixed(1)+" m \xB7 Hold Space / Rise":L.air<Yo?"Breathing \xB7 "+Math.ceil(L.air)+" s":"Swimming \xB7 C to dive \xB7 Space to rise";Q("airText").textContent!==U&&Te("airText",U)}Q("lift").textContent!==(L.swimming?"Rise":"Jump")&&(Te("lift",L.swimming?"Rise":"Jump"),Te("dive",L.swimming?"Dive":"Duck")),Jt.under.value=L.under?1:0;let y=L.y;yl.position.set(L.x,y,L.z);let v=Number.isFinite(L.sit);yl.rotation.y=v?L.sit:L.yaw,bu+=((v?.72:0)-bu)*(1-Math.exp(-n*5)),yl.stride(I1,c,L,vn);let _=t("z")&&!Se.open&&!L.under;er+=((_?1:0)-er)*(1-Math.exp(-n*11)),er<.004&&(er=0);let S=Nt.fov*(nE/Nt.fov)**er;Math.abs(oe.fov-S)>.01&&(oe.fov=ti.fov=S,oe.updateProjectionMatrix(),ti.updateProjectionMatrix()),Q("glasses").style.opacity=er,Q("ui").style.opacity=er?1-er:"";let M=Tu||er>.03||L.under||_s(Ut.pieces,L.x,L.z),T=4.35*Math.cos(Qe),E=M?1:vg(L.x,L.z,T*s,T*o,Ut.walls);Vo=Math.min(E,Vo+(1-Vo)*(1-Math.exp(-n*7)));let b=M?0:4.35*Vo,w=1-ve(.65,2.6,b);if(yl.visible=!M&&b>.85,y-=Math.max(L.crouch*.54,bu),oe.position.set(L.x+b*s*Math.cos(Qe),L.under?Math.min(-.07,y+Ti):Math.max(.09,y+(M?Ti:2.08)-b*Math.sin(Qe)),L.z+b*o*Math.cos(Qe)),!M){for(let U=1;U<=9;U++){let P=b*U/9,O=L.x+P*s*Math.cos(Qe),G=L.z+P*o*Math.cos(Qe);if(Z(O,G)+.42-(y+2.08-P*Math.sin(Qe))>.36&&U>2){oe.position.x=O,oe.position.z=G;break}}let z=Math.hypot(oe.position.x-L.x,oe.position.z-L.z);oe.position.y=Math.max(.44,Ut.floor(oe.position.x,oe.position.z)+.44,y+2.08-w*(2.08-Ti)-z*Math.tan(Qe))}oe.rotation.order="YXZ";let I=Math.hypot(oe.position.x-L.x,oe.position.z-L.z),C=M?Qe:Math.atan2(y+1.25-oe.position.y,I)+Math.atan2(.83,b);M||(C-=.15*(1-ve(2.8,3.4,I)),C+=(Qe-C)*w),oe.rotation.set(C,L.yaw,0),oe.updateMatrixWorld();for(let z of Mi.values()){let{avatar:U,tag:P}=z,O=z.track.read(z.clock.then(performance.now())),G=1-Math.exp(-n*14);U.position.x=O.x,U.position.z=O.z;let k=Z(U.position.x,U.position.z),W=Number.isFinite(z.data.y)?Math.max(k,O.y):Math.max(-1.31,k);U.position.y+=(W-U.position.y)*G;let $=Number.isFinite(O.sit)?O.sit:O.yaw;U.rotation.y+=Math.atan2(Math.sin($-U.rotation.y),Math.cos($-U.rotation.y))*G,z.walked+=O.pace*n*2.56,U.stride(z.walked,Math.min(1,O.pace/2.2),{...O,light:z.data.light},vn);let tt=U.position.clone();tt.y+=2.13,tt.project(oe),P.hidden=Math.abs(tt.z)>1||U.position.distanceTo(oe.position)>80,P.style.left=(tt.x+1)*50+"%",P.style.top=(1-tt.y)*50+"%"}return x}function yi(n){let t=_p?Math.min(.1,(n-_p)*.001):0;_p=n,vn+=t,Jt.time.value=vn;let e=uE(t),i=[L.x,L.z,L.yaw,Math.round(Vo*1e3),L.y,Math.round(L.crouch*100),Math.round(bu*50),e,Qe,Tu,L.tent?.x,L.tent?.z,aE(),innerWidth,innerHeight,Ps,Nt.resolution,oe.fov,Mi.size,vl.size,Ut.stamp,Il.stamp,ar.stamp,Pl.stamp,Pu.stamp,zs.stamp,ni.stamp,V1.stamp,W1.stamp,rr.stamp,Br.stamp,Rn.stamp,G1].join("|");if(Go&&!Tl&&i===yi.sig&&Bo>=1&&(!Mi.size||n-yi.at<460)){n-(yi.lastHud||0)>300&&(Tp(),yi.lastHud=n),requestAnimationFrame(yi);return}if(yi.at=n,yi.sig=i,(Bo%6===0||Go)&&Tp(),!L.under&&(Ps||Go||Se.open||Bo%2===0||Math.abs(L.yaw-(yi.lastYaw||0))>.05)){yi.lastYaw=L.yaw;let r=oe.getWorldDirection(new F);r.y*=-1,ti.position.copy(oe.position),ti.position.y*=-1,ti.up.set(0,-1,0),ti.lookAt(r.add(ti.position)),Cl.visible=!1,vi.setRenderTarget(Cp),vi.render(Ce,ti),vi.setRenderTarget(null),Cl.visible=!0}if(vi.render(Ce,oe),Tl){Tl=!1;let[r]=nr.filter(s=>s&&Math.hypot(s.x-L.x,s.z-L.z)<60);Xy(vi.domElement,Wy(r?.name??Q("region").textContent,L),s=>{Wt(s?"Photo saved to your Downloads":"That photo didn\u2019t come out",3),Q("flash").classList.remove("on"),Q("flash").offsetWidth,s&&Q("flash").classList.add("on")})}Bo++,Bo===1&&(Q("load").style.display="none",Nt.asked||Ds("choice","How would you like to explore?")),requestAnimationFrame(yi)}requestAnimationFrame(yi);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
