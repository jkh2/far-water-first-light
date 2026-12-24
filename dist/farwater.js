(()=>{async function Gf(n,t,e=fetch){if(n!=="http:"&&n!=="https:")return!1;try{let i=performance.now(),r=await e("/trail/info");if(!r.ok)return!1;let s=await r.json();return s?.farwater!==!0?!1:(t.sample(s.elapsedMs,i),!0)}catch{return!1}}var $t=(n,t=0,e=1)=>Math.max(t,Math.min(e,n)),Ce=(n,t,e)=>n+(t-n)*e,ch=n=>n*n*(3-2*n),ye=(n,t,e)=>ch($t((e-n)/(t-n)));function pe(n,t){let e=Math.imul(n,1597334677)^Math.imul(t,3812015801)^947;return e=Math.imul(e^e>>>16,2146121005),e=Math.imul(e^e>>>15,2221713035),((e^e>>>16)>>>0)/4294967296}function De(n,t){let e=Math.floor(n),i=Math.floor(t),r=ch(n-e),s=ch(t-i);return Ce(Ce(pe(e,i),pe(e+1,i),r),Ce(pe(e,i+1),pe(e+1,i+1),r),s)}var Yn=n=>46+Math.sin(n*.049)*11+Math.sin(n*.017)*28;function ar(n,t){return 1-Math.abs(De(n,t)*2-1)}function Q(n,t){let e=n+De(t*.005,n*.005)*80-40,i=t+De(n*.006,t*.006)*60-30,r=Math.sqrt(n*n*.68+(t+155)**2),s=r-142+26*(De(n*.012,t*.012)-.5)+6*(De(n*.04,t*.04)-.5),o=De(n*.009,t*.009),a=De(t*.028,n*.028),c=De(n*.106,t*.106),l=s*.218+(o-.5)*ye(0,55,s)*18+1.7*(a-.5)+.44*(c-.5),u=6+(De(e*.0022,i*.0022+31)-.29)*120+20*(o-.5)+4*(a-.5)+.6*(c-.5),d=ar(e*.0027+1,i*.0027),f=ar(e*.0067,i*.0067),g=ar(e*.017,i*.017),x=Math.max(0,1-Math.hypot(e+114,(i+633)*1.05)/278,.82-Math.hypot(e+232,i+588)/235,.73-Math.hypot(e-25,i+575)/206,.69-Math.hypot(e-132,i+685)/211,.91-Math.hypot(e-387,i+479)/300,.88-Math.hypot(e+496,i+324)/295,.76-Math.hypot(e-403,i-168)/300),m=Math.max(x,ye(.48,.9,De(i*.0015,e*.0015))*ye(330,780,r)*.84),p=m*(138+150*d+87*f+53*g+28*ar(e*.052,i*.052)+5*ar(n*.12,t*.12)),v=Ce(l,u,ye(186,330,r))+p*.91,M=ye(160,258,r)*(1-ye(254,370,r));if(v+=M*(20+19*o+14*a+4*c)*(1-ye(-120,0,t)),v+=m*23*(ar((n+o*24)*.07,t*.014)-.45),t<-245&&t>-500&&(v+=ye(-245,-332,t)*(1-ye(-330,-500,t))*(10+32*ar(e*.007,i*.004))),t>-90&&t<450){let _=Math.abs(n-Yn(t))+(a-.5)*3;v=Ce(v,Math.min(v,-1.12+.3*_+.008*_*_+.4*(c-.5)),(1-ye(310,450,t))*ye(-90,-26,t)*(1-ye(14,42,_)))}return v}var Hf=(n,t)=>Q(n,t)<.68;function lh(n,t){let e=Q(n,t);return e>150?"High snowfields":e>82?"Alpine ridge":e<0?"Open water":e<2?"Water\u2019s edge":De(n*.008+31,t*.008)>.54?"Fir forest":n>180?"Golden steppe":"Wildflower meadow"}var Di=[["First Light",0,0,0],["Willow Run",63,70,-.42],["West Bluff",-212,-106,1.23],["Crown Peak",-93,-625,3.15],["Sunlit Pass",336,-318,-1.15],["South Wood",-75,185,0],["Loch Sentinel",-117,129,1.93]],Pa=(n,t)=>n>-1480&&n<-100&&t>-290&&t<760&&Math.sqrt(n*n*.68+(t+155)**2)>250&&Q(n,t)<0;function Li(n,t){let e=Math.round(n/68),i=Math.round(t/68),r=[];for(let s=e-2;s<=e+2;s++)for(let o=i-2;o<=i+2;o++){let a=s*68+36*pe(s,o)-18,c=o*68+36*pe(o,s+26)-18;!s&&!o&&(a=-5,c=-5);let l=Q(a,c);l>.5&&r.push({id:s+":"+o,x:a,z:c,y:l,d:Math.hypot(a-n,c-t)})}return r.sort((s,o)=>s.d-o.d)}var an=96,Da=(n,t)=>De(n*.25,t*.25),Ui=(n,t)=>{let e=pe(n,t)*2147483647|0;return()=>(e=Math.imul(e,1664525)+1013904223>>>0)/4294967296},mn=(n,t)=>De(n*.008+31,t*.008);function La(n,t,e=Ui(n+658,t),i=395){let r=[],s=n*an,o=t*an;function a(c,l,h,u,d,f,g=!1){r.push({x:c,y:l,z:h,size:u,angle:d,shade:f,planted:g,radius:.045+u*.013})}for(let c=0;c<i;c++){let l=s+e()*an,h=o+e()*an,u=e(),d=e(),f=e()*Math.PI,g=e(),x=mn(l,h);if(u>Math.max(h<-240?.48:.11,(x-.29)*1.8)||Math.abs(l)<5+Math.max(0,-h)*.67&&h>-58&&h<12)continue;let m=Q(l,h);if(m<1.3||m>108+g*23||Math.hypot(l-63,h-70)<6)continue;let p=5+d*10+3*x;a(l,m-.59,h,p,f,g)}if(n===0&&t===-1||n===-1&&t===-1)for(let[c,l,h]of[[-6.5,-3.7,12],[-8.4,-4.8,8],[7.2,-4.4,11],[8.6,-3.7,14],[6.9,-6.3,6.3],[-9.3,-6.6,15]])Math.floor(c/an)===n&&a(c,Q(c,l)-.32,l,h,0,.55,!0);return r}var zg=["north","northeast","east","southeast","south","southwest","west","northwest"];function Qs(n,t){return(Math.atan2(n,-t)*180/Math.PI+360)%360}var to=n=>zg[Math.round(n/45)%8];function Wf(n,t){return t>-26&&t<310&&Math.abs(n-Yn(t))<14}var Xf=(n,t)=>Pa(n,t)?{name:"Loch Sentinel"}:{};function qf(n,t,e=40){if(Q(n,t)<0)return{distance:0,bearing:null,toward:"here",flowing:Wf(n,t),...Xf(n,t)};for(let i=2;i<=e;i+=2){let r=Math.max(16,Math.ceil(i*1.6)),s=null;for(let o=0;o<r;o++){let a=o/r*Math.PI*2,c=Math.sin(a)*i,l=-Math.cos(a)*i;if(Q(n+c,t+l)<0){let h=Qs(c,l);s||(s={distance:i,bearing:Math.round(h),toward:to(h),flowing:Wf(n+c,t+l),...Xf(n+c,t+l)})}}if(s)return s}return null}function hh(n){let t=7.25+Math.max(0,n)*24/18e6,e=1+Math.floor(t/24),i=t%24,r=i<5?"night":i<7?"dawn":i<11?"morning":i<14?"midday":i<17?"afternoon":i<19?"dusk":"night";return{day:e,hour:i,phase:r}}var Yf=({day:n,hour:t})=>((n-1)*24+t-7.25)*18e6/24;function Zf({day:n,hour:t,phase:e}){let i=Math.floor(t*60+1e-8)%1440,r=s=>String(s).padStart(2,"0");return`Day ${n} \xB7 ${r(Math.floor(i/60))}:${r(i%60)} \xB7 ${e}`}function $f(n,t=Date.now,e=()=>performance.now()){let i;return{sample(r,s){if(!Number.isFinite(r)||r<0)return;let o=e(),a=Math.max(0,o-s);if(i!==void 0&&a>2e3)return;let c=o-r-a/2;(i===void 0||Math.abs(c-i)>250)&&(i=c)},read(){return hh(i===void 0?t()-n:e()-i)}}}function Og(n){let t=(n-6)*Math.PI/12,e=Math.sin(t),i=r=>(r=Math.min(1,Math.max(0,r)),r*r*(3-2*r));return{x:Math.cos(t),y:.95*e,z:1.1*e-.88,dusk:1-i(Math.abs(e)/.44),night:1-i((e+.26)/.33)}}function Bg({day:n,hour:t}){return((n-1)*24+t-7.25)*18e6/24e3*95e-5%10}function Jf(n,t=0){let e=t===1?17.5:t===2?7.25:n.hour;return{...Og(e),drift:Bg(n)}}var no=1e3,Jr={wolf:{name:"a wolf howling",slot:480*no,chance:.6,reach:2400,shy:260,long:9,hours:[18.5,6.75]},pack:{name:"wolves howling together",reach:2400,shy:260,long:28,hours:[18.5,6.75]},owl:{name:"an owl calling",slot:80*no,chance:.12,reach:480,shy:14,long:4,hours:[19,5.5],cell:170,share:.75},thrush:{name:"a thrush singing",slot:42*no,chance:.55,reach:170,shy:8,long:10,hours:[4.75,8.5,16.5,19.25],cell:110,share:.6}},eo=[[-620,-420],[620,-520],[520,420],[-250,700],[-900,-300]],kg=(n,t)=>{for(let e=0;e<n.length;e+=2){let[i,r]=[n[e],n[e+1]];if(i<r?t>=i&&t<r:t>=i||t<r)return!0}return!1},uh=["wolf","owl","thrush"],cn=(n,t,e,i)=>pe(t*31+i,uh.indexOf(n)*7919+e);function Vg(n,t,e){let{cell:i,share:r}=Jr[n],s=uh.indexOf(n)*101;if(pe(t+s,e-s)>r)return null;for(let o=0;o<6;o++){let a=(t+.1+.8*pe(t*13+o,e+57))*i,c=(e+.1+.8*pe(t+91,e*13+o+s))*i,l=Q(a,c);if(l>1.3&&l<105&&mn(a,c)>.52)return{x:a,y:l+7,z:c,who:(t&1023)<<10|e&1023}}return null}var $r=new Map;function Gg(n,t,e){let{cell:i,reach:r}=Jr[n],s=[];for(let o=Math.floor((t-r)/i);o<=Math.floor((t+r)/i);o++)for(let a=Math.floor((e-r)/i);a<=Math.floor((e+r)/i);a++){let c=n+o+","+a;$r.has(c)||($r.size>4e3&&$r.clear(),$r.set(c,Vg(n,o,a))),$r.get(c)&&s.push($r.get(c))}return s}function*Hg(n){let{slot:t,chance:e}=Jr.wolf;if(cn("wolf",n,0,0)>e)return;let i=n*t+cn("wolf",n,0,1)*t*.75,r=Math.floor(cn("wolf",n,0,2)*eo.length),s=1+Math.floor(cn("wolf",n,0,3)*3.4);for(let o=0;o<s;o++){let[a,c]=eo[r],l=(cn("wolf",n,o,4)-.5)*90,h=(cn("wolf",n,o,5)-.5)*90;yield{at:i,x:a+l,y:Q(a+l,c+h)+1,z:c+h,id:`wolf:${n}:${o}`},i+=(10+9*cn("wolf",n,o,6))*no,cn("wolf",n,o,7)<.45&&(r=(r+1+Math.floor(cn("wolf",n,o,8)*(eo.length-1)))%eo.length)}if(cn("wolf",n,0,10)<.3){let[o,a]=eo[r];yield{at:i+4*no,x:o,y:Q(o,a)+1,z:a,id:`wolf:${n}:pack`,kind:"pack"}}}function Wg(n,t){let{reach:e,shy:i}=Jr[n];return t>=e||t<i?0:(1-t/e)**1.4}function Kf(n,t,e,i){let r=[];function s(o,a,c){if(a.at<=n||a.at>t||a.at<0||!kg(Jr[o].hours,hh(a.at).hour))return;let l=Math.hypot(a.x-e,a.z-i),h=Wg(o,l);h>.03&&r.push({...a,kind:o,d:l,loud:h,seed:c})}for(let o of uh){let{slot:a,chance:c}=Jr[o];for(let l=Math.max(0,Math.floor(n/a)-1);l<=Math.floor(t/a);l++)if(o==="wolf")for(let h of Hg(l))s(h.kind||o,h,cn("wolf",l,1,9));else for(let h of Gg(o,e,i))cn(o,l,h.who,0)>c||s(o,{at:(l+.85*cn(o,l,h.who,1))*a,x:h.x,y:h.y,z:h.z,id:`${o}:${l}:${h.who}`},cn(o,l,h.who,2))}return r.sort((o,a)=>o.at-a.at)}function fh(n,t,e){let i=n.createBuffer(1,Math.floor(n.sampleRate*t),n.sampleRate);return e(i.getChannelData(0),n.sampleRate),i}function Kr(n,t){let e=t.x-n.x,i=t.z-n.z,r=Math.cos(n.yaw),s=Math.sin(n.yaw);return{x:e*r-i*s,y:(t.y??0)-(n.y??0),z:e*s+i*r}}function jf(n){let t=n.createPanner(),e=n.createGain();t.panningModel="HRTF",t.distanceModel="inverse",t.refDistance=1.8,t.rolloffFactor=1.3,e.gain.value=0;let i=fh(n,11,(s,o)=>{for(let a=0;a<90;a++){let c=Math.floor(Math.random()*(s.length-o*.06)),l=.12+.75*Math.random()**4,h=o*(.0015+.009*Math.random());for(let u=0;u<h*6;u++)s[c+u]+=(Math.random()*2-1)*l*Math.exp(-u/h)}}),r=fh(n,7,s=>{let o=0;for(let a=0;a<s.length;a++)o+=(Math.random()*2-1-o)*.022,s[a]=o*(1.7+.5*Math.sin(a/s.length*Math.PI*6))});for(let[s,o]of[[i,.8],[r,.75]]){let a=n.createBufferSource(),c=n.createGain();a.buffer=s,a.loop=!0,c.gain.value=o,a.connect(c).connect(e),a.start()}return e.connect(t).connect(n.destination),{out:t,gain:e,audio:n}}function Na(n,t="sounds/squirrel.ogg",e=2.5){let i=n.createPanner(),r=n.createGain();return i.panningModel="HRTF",i.distanceModel="inverse",i.refDistance=e,i.rolloffFactor=1.2,r.gain.value=0,r.connect(i).connect(n.destination),fetch(t).then(s=>s.ok?s.arrayBuffer():Promise.reject(s.status)).then(s=>n.decodeAudioData(s)).then(s=>{let o=n.createBufferSource();o.buffer=fh(n,qg(s.duration),a=>Yg(a,s)),o.loop=!0,o.connect(r),o.start()}).catch(()=>{}),{out:i,gain:r,audio:n}}var Xg=[{rate:1,rest:1.1},{rate:1.05,rest:.6},{rate:.96,rest:2.2},{rate:1.02,rest:1.6}],Qf=n=>n>8?[{rate:1,rest:.8}]:Xg,qg=n=>Qf(n).reduce((t,{rate:e,rest:i})=>t+n/e+i,0);function Yg(n,t){let e=0,i=t.getChannelData(0),r=t.sampleRate;for(let{rate:s,rest:o}of Qf(i.length/r)){let a=Math.floor((i.length-1)/s),c=r*.03;for(let l=0;l<a&&e+l<n.length;l++){let h=l*s,u=Math.floor(h),d=Math.min(1,l/c,(a-l)/c);n[e+l]=(i[u]+(i[u+1]-i[u])*(h-u))*d}e+=a+Math.floor(o*r)}}var Ua=new Map;async function td(n,t,e,i,r,s=6){try{Ua.has(t)||Ua.set(t,fetch(t).then(h=>h.ok?h.arrayBuffer():Promise.reject(h.status)).then(h=>n.decodeAudioData(h)));let o=n.createBufferSource(),a=n.createGain(),c=n.createPanner(),l=Kr(e,i);o.buffer=await Ua.get(t),c.panningModel="HRTF",c.distanceModel="inverse",c.refDistance=s,c.rolloffFactor=1.2,c.positionX.value=l.x,c.positionY.value=l.y,c.positionZ.value=l.z,a.gain.value=r,o.connect(a).connect(c).connect(n.destination),o.onended=()=>c.disconnect(),o.start()}catch{Ua.delete(t)}}function jr({out:n,gain:t,audio:e},i,r,s){let o=e.currentTime;if(t.gain.setTargetAtTime(r?s*(i.under?.12:.9):0,o,.25),!r)return;let a=Kr(i,r);n.positionX.setTargetAtTime(a.x,o,.06),n.positionY.setTargetAtTime(a.y,o,.06),n.positionZ.setTargetAtTime(a.z,o,.06)}var ed=n=>ye(4.8,6,n)*(1-ye(18,19.4,n))*(1-.5*ye(8,11,n));var Fa=Math.PI*2,id=n=>n*n*(3-2*n);function nd(n,t){if(t<=n[0][0])return n[0][1];for(let e=1;e<n.length;e++)if(t<n[e][0]){let[i,r]=n[e-1],[s,o]=n[e];return r+(o-r)*id((t-i)/(s-i))}return n.at(-1)[1]}function io(n,t,e,{seconds:i,pitch:r,loud:s,tones:o,throat:a,waver:c=0,speed:l=5,breath:h=0,rough:u=0,wander:d=6e-4},f){let g=Math.floor(i*t),x=Math.floor(e*t),m=f()*Fa,p=o.slice(),v=0,M=0,_=0,E=0,b=0;for(let T=0;T<g&&x+T<n.length;T++){let C=T/t;M+=(f()-.5)*d-M*4e-4,b+=(f()*2-1-b)*.004;let y=nd(r,C)*(1+c*Math.sin(Fa*l*C+m)+M+b*u*.12);if(v+=Fa*y/t,a&&T%64===0)for(let R=0;R<o.length;R++){p[R]=0;for(let[P,F,L]of a)p[R]+=o[R]*L*Math.exp(-(((y*(R+1)-P)/F)**2))}let w=0;for(let R=0;R<o.length;R++)y*(R+1)<t*.46&&(w+=p[R]*Math.sin(v*(R+1)+b*u*(R+1)*4));_+=(f()*2-1-_)*.25,E+=(_-E)*.2,n[x+T]+=(w*(1+b*u*5)+(_-E*.5)*h)*nd(s,C)}}var za=(n,t)=>new Float32Array(Math.floor(n*t));function Qr(n,t=.9){let e=0;for(let i of n)e=Math.max(e,Math.abs(i));if(e)for(let i=0;i<n.length;i++)n[i]*=t/e;return n}function rd(n,t){let e=560*(.86+.28*t()),i=.4+.2*t(),r=2.7+1.5*t(),s=i+r,o=s+1.4+.5*t(),a=[[0,e*.5],[i,e]],c=za(o+.1,n);for(let l=i+.5;l<s;l+=.35+.5*t())a.push([l,e*(1+(t()-.5)*.1-.05*(l-i)/r)]);return a.push([s,e*.93],[o,e*.45]),io(c,n,0,{seconds:o,pitch:a,loud:[[0,0],[i*.5,.4],[i+.3,.9],[i+r*.5,1],[s,.7],[o,0]],tones:[1,.55,.35,.16,.07],throat:[[430,300,1],[980,380,.6],[1900,600,.35]],waver:.003,speed:4.5,breath:.05,rough:.35,wander:.002},t),Qr(c)}function sd(n,t){let e=300+60*t(),i=za(4,n);for(let[r,s,o,a]of[[0,.34,1,.75],[.62,.13,1.02,.6],[.82,.42,1.06,1],[1.85,.44,1,.9],[2.85,.5,.98,.85]])io(i,n,r,{seconds:s,pitch:[[0,e*o*.93],[s*.3,e*o],[s,e*o*.92]],loud:[[0,0],[s*.22,a],[s*.65,a*.8],[s,0]],tones:[1,.1,.03],breath:.1},t);return Qr(i)}function od(n,t){let e=za(10,n),i=0;for(let r=0;r<3;r++){let s=[1950,2650,2250,3e3][Math.floor(t()*4)]*(.96+.08*t()),o=.42+.2*t();io(e,n,i,{seconds:o,pitch:[[0,s*.99],[.06,s],[o,s*.995]],loud:[[0,0],[.09,.7],[o*.7,.8],[o,0]],tones:[1,.04],breath:.02},t);let a=i+o-.02,c=[1.5,1.26,1.68,1.34,1.89,1.41],l=5+Math.floor(t()*4);for(let h=0;h<l;h++){let u=s*c[Math.floor(t()*6)],d=u*(t()<.5?1.16:.84),f=.07+.13*t(),g=(.35+.5*t())*(1-h/(l+2));io(e,n,a,{seconds:f,pitch:[[0,u],[f*.45,d],[f,u*1.02]],loud:[[0,0],[f*.35,g],[f,0]],tones:[1,.05],waver:.012,speed:27+14*t(),breath:.02},t),t()<.6&&io(e,n,a+.015,{seconds:f,pitch:[[0,d*1.26],[f,u*1.31]],loud:[[0,0],[f*.5,g*.4],[f,0]],tones:[1]},t),a+=f*(.75+.5*t())}i+=2.7+.8*t()}return Qr(e)}function ad(n,t,e){let i=Math.floor(t*.8),r=Math.floor(n*t),s=new Float32Array(r+i);e(s,t);for(let o=0;o<i;o++){let a=o/i;s[o]=s[o]*Math.sqrt(a)+s[r+o]*Math.sqrt(1-a)}return Qr(s.slice(0,r),.8)}var cd=(n,t)=>ad(11,n,e=>{let i=0,r=0;for(let s=0;s<e.length;s++)i+=(t()*2-1-i)*.16,r+=(i-r)*.03,e[s]=(i-r)*(.34+.07*Math.sin(s/n*1.9)+.05*Math.sin(s/n*5.3));for(let s=0;s<e.length/n*46;s++){let o=Math.floor(t()*(e.length-n*.12)),a=320+1250*t()**1.8,c=n*(.006+.02*t()),l=.03+.2*t()**3,h=(.15+.5*t())/(c*5),u=0;for(let d=0;d<c*5;d++)u+=Fa*a*(1+h*d)/n,e[o+d]+=Math.sin(u)*l*Math.min(1,d/(n*.0015))*Math.exp(-d/c)}}),ld=(n,t)=>ad(17,n,e=>{let i=0;for(;i<e.length/n-1;){let r=.4+.6*t(),s=1.5+.9*t(),o=0,a=0;for(let c=0;c<s*n;c++){let l=Math.floor(i*n)+c;if(l>=e.length)break;let h=c/(s*n),u=h<.3?id(h/.3):(1-(h-.3)/.7)**2;o+=(t()*2-1-o)*(.05+.16*u),a+=(o-a)*.02,e[l]+=(o-a)*u*r}i+=1.5+1.7*t()}});function dh(n,t,e=3.2){let i=za(e,n),r=0;for(let o=0;o<i.length;o++){let a=o/n;r+=(t()*2-1-r)*(.5*Math.exp(-a*1.6)+.05)*(22050/n),i[o]=r*Math.exp(-a*2.1)*Math.min(1,a/.03)}for(let o=0;o<7;o++){let a=Math.floor((.22+1.9*t())*n),c=1.1*Math.exp(-a/n);for(let l=0;l<n*.03&&a+l<i.length;l++)i[a+l]+=(t()*2-1)*c*Math.exp(-l/(n*.008))}let s=0;for(let o of i)s+=o*o;for(let o=0;o<i.length;o++)i[o]/=Math.sqrt(s);return i}var Oa=22050,hd={wolf:rd,owl:sd,thrush:od},ud=[["wolf","wolf-denali.mp3",0,4.4],["wolf","wolf-denali.mp3",0,8.38],["pack","wolves-fws.ogg",0,28.3],["thrush","thrush-yosemite.ogg",0,99]],Zg={wolf:{gain:.17,echo:.4,dulls:900},pack:{gain:.2,echo:.3,dulls:900},owl:{gain:.36,echo:.22,dulls:260},thrush:{gain:.26,echo:.3,dulls:240}};function fd(n,t=()=>1){let e=n.createBiquadFilter(),i=n.createGain(),r=n.createConvolver(),s=Math.random;e.type="lowpass",e.frequency.value=2e4,i.connect(e).connect(n.destination);let o=(y,w=Oa)=>{let R=n.createBuffer(y.length,y[0].length,w);return y.forEach((P,F)=>R.copyToChannel(P,F)),R},a=Object.fromEntries(["wind","streams","animals"].map(y=>[y,n.createGain()]));for(let y in a)a[y].connect(i);r.normalize=!1;let c=n.sampleRate;r.buffer=o([dh(c,s),dh(c,s)],c),r.connect(a.animals);let l=()=>{let y=n.createPanner();return y.panningModel="HRTF",y.rolloffFactor=0,y};function h(y,w,R,P=.06){let F=Kr(w,R),L=Math.hypot(F.x,F.y,F.z)||1,B=n.currentTime;y.positionX.setTargetAtTime(F.x/L,B,P),y.positionY.setTargetAtTime(F.y/L,B,P),y.positionZ.setTargetAtTime(F.z/L,B,P)}function u(y,w){let R=n.createBufferSource(),P=n.createGain();return R.buffer=o([y]),R.loop=!0,P.gain.value=0,R.connect(P).connect(w),R.start(0,s()*R.buffer.duration),P}let d=new Float32Array(Oa*9);for(let y=0;y<d.length;y++)d[y]=s()-.5;let f=[{type:"lowpass",hz:300,sway:.4,every:9.2},{type:"bandpass",hz:1150,sway:.35,every:6.1}].map(({type:y,hz:w,sway:R,every:P})=>{let F=n.createBiquadFilter(),L=n.createOscillator(),B=n.createGain();return F.type=y,F.frequency.value=w,F.Q.value=.5,L.frequency.value=1/P,B.gain.value=w*R,L.connect(B).connect(F.frequency),L.start(),F.connect(a.wind),u(d,F)}),g=[{flowing:!0,make:cd,reach:38,gain:.5},{flowing:!1,make:ld,reach:16,gain:.3}].map(y=>{let w=l();return w.connect(a.streams),{...y,p:w,level:u(y.make(Oa,s),w)}}),x=null;fetch("sounds/forest-day.ogg").then(y=>y.ok?y.arrayBuffer():Promise.reject(y.status)).then(y=>n.decodeAudioData(y)).then(y=>{let w=n.createBufferSource();x=n.createGain(),x.gain.value=0,w.buffer=y,w.loop=!0,w.connect(x).connect(a.animals),w.start(0,s()*y.duration)}).catch(()=>{});let m={wolf:[],owl:[],thrush:[],pack:[]},p=[1,2,3].flatMap(()=>Object.keys(hd));function v(){let y=p.shift();y&&(m[y].push(o([hd[y](Oa,s)])),setTimeout(v,120))}v();function M(y,w,R){let P=y.sampleRate,F=Math.floor(w*P),L=Math.min(y.length-F,Math.floor(R*P)),B=new Float32Array(L),z=P*.12;for(let q=0;q<y.numberOfChannels;q++){let H=y.getChannelData(q);for(let tt=0;tt<L;tt++)B[tt]+=H[F+tt]}Qr(B);for(let q=0;q<L;q++)B[q]*=Math.min(1,q/z,(L-1-q)/(z*3));return o([B],P)}let _={wolf:[],thrush:[],pack:[]};for(let y of new Set(ud.map(w=>w[1])))fetch("sounds/"+y).then(w=>w.ok?w.arrayBuffer():Promise.reject(w.status)).then(w=>n.decodeAudioData(w)).then(w=>{for(let[R,P,F,L]of ud)P===y&&_[R].push(M(w,F,L))}).catch(()=>{});let E=new Set;function b(y,w){let R=_[y.kind]?.length?_[y.kind]:m[y.kind].length?m[y.kind]:y.kind==="pack"?m.wolf:[];if(!R.length)return;let{gain:P,echo:F,dulls:L}=Zg[y.kind],B=n.createBufferSource(),z=n.createBiquadFilter(),q=n.createGain(),H=n.createGain(),tt=l();B.buffer=R[Math.floor(y.at%1009/1009*R.length)],B.playbackRate.value=.94+.12*((y.seed*7+y.at%977/977)%1),z.type="lowpass",z.frequency.value=Math.max(900,9e3/(1+y.d/L)),q.gain.value=P*y.loud,H.gain.value=P*y.loud*F*(.5+Math.min(1,y.d/900)),B.connect(z),z.connect(q).connect(tt).connect(a.animals),z.connect(H).connect(r);let at={p:tt,at:y};E.add(at),h(tt,w,y,.001),B.onended=()=>{E.delete(at),tt.disconnect(),H.disconnect()},B.start()}let T=null,C=0;return{calling:E,real:_,draw(y,w){for(let{p:q,at:H}of E)h(q,y,H);let R=n.currentTime;for(let q in a)a[q].gain.setTargetAtTime(t(q),R,.08);if(R<C||n.state!=="running")return;C=R+.25,e.frequency.setTargetAtTime(y.under?420:2e4,R,.12),i.gain.setTargetAtTime(y.under?.5:1,R,.12);let P=Q(y.x,y.z),F=P>1?ye(.42,.62,mn(y.x,y.z)):0,L=ye(30,130,P);f[0].gain.setTargetAtTime(.12+.2*L,R,1.5),f[1].gain.setTargetAtTime(.012+.075*F+.06*L,R,1.5),x?.gain.setTargetAtTime(.75*ed(w.hour)*(.12+.88*F)*(1-L),R,2);let B=qf(y.x,y.z);for(let q of g){let H=B&&B.flowing===q.flowing?Math.max(0,1-B.distance/q.reach):0;if(q.level.gain.setTargetAtTime(q.gain*H**1.7,R,.4),H){let tt=(B.bearing??0)*Math.PI/180,at=Math.max(B.distance,.01);h(q.p,y,{x:y.x+Math.sin(tt)*at,y:(y.y??0)-1,z:y.z-Math.cos(tt)*at},.3)}}let z=Yf(w);if((T===null||z<T-1e3||z-T>4e3)&&(T=z-250),z>T){for(let q of Kf(T,z,y.x,y.z))b(q,y);T=z}}}}var $g=60,Jg=n=>Math.max(0,Math.min(1,3.2/Math.max(n,3.2)))*Math.max(0,Math.min(1,($g-n)/15)),ro=16e3;function Kg(n,t=ro){let e=new DataView(new ArrayBuffer(44+n.length*2)),i=(r,s)=>[...s].forEach((o,a)=>e.setUint8(r+a,o.charCodeAt(0)));return i(0,"RIFF"),e.setUint32(4,36+n.length*2,!0),i(8,"WAVEfmt "),e.setUint32(16,16,!0),e.setUint16(20,1,!0),e.setUint16(22,1,!0),e.setUint32(24,t,!0),e.setUint32(28,t*2,!0),e.setUint16(32,2,!0),e.setUint16(34,16,!0),i(36,"data"),e.setUint32(40,n.length*2,!0),n.forEach((r,s)=>e.setInt16(44+s*2,Math.max(-1,Math.min(1,r))*32767,!0)),e.buffer}function jg(n,t=ro){if(n.length<t*.3)return!1;let e=Math.floor(t/20),i=0;for(let r=0;r+e<=n.length;r+=e){let s=0;for(let o=r;o<r+e;o++)s+=n[o]**2;Math.sqrt(s/e)>.008&&i++}return i>=4}function dd(n,t=ro){let e=0,i=0;for(let r of n)e=Math.max(e,Math.abs(r)),i+=r*r;return{seconds:n.length/t,loud:Math.sqrt(i/(n.length||1)),peak:e}}function Qg(n){let{peak:t}=dd(n),e=t>.001?Math.min(20,.85/t):1;return e>1.05?n.map(i=>i*e):n}async function tx(n,{limit:t=4e3,every:e=40,enough:i=3,sleep:r=s=>new Promise(o=>setTimeout(o,s))}={}){let s=0;for(let o=0;o<t;o+=e){if(s=n().some(a=>a!==0)?s+1:0,s>=i)return!0;await r(e)}return!1}function pd({say:n,toast:t,mark:e,loud:i=()=>1}){let r=new Map,s=new Map,o,a;function c(_,E){if(!o)return;let b=(s.get(_.id)||Promise.resolve()).then(()=>l(_,E)).catch(()=>{});s.set(_.id,b)}async function l(_,E){let b=await fetch("/trail/voice/"+encodeURIComponent(E));if(!b.ok)return;let T=await o.decodeAudioData(await b.arrayBuffer());if(o.state!=="running")return;let C=o.createBufferSource(),y=o.createGain(),w=o.createPanner();w.panningModel="HRTF",w.rolloffFactor=0,y.gain.value=0,C.buffer=T,C.connect(y).connect(w).connect(o.destination);let R={speaker:_,gain:y,side:w};r.set(E,R),h(R,.001),await new Promise(P=>{C.onended=P,C.start()}),r.delete(E),w.disconnect()}function h({speaker:_,gain:E,side:b},T=.08){if(!a)return;let C=_.at(),y=Kr(a,C),w=Math.hypot(y.x,y.y,y.z)||1,R=o.currentTime;E.gain.setTargetAtTime(1.1*i()*Jg(w)*(a.under?.25:1),R,T),b.positionX.setTargetAtTime(y.x/w,R,T),b.positionY.setTargetAtTime(y.y/w,R,T),b.positionZ.setTargetAtTime(y.z/w,R,T)}let u;function d(_,E){let b=o?.state==="running"?o:u||=new AudioContext,T=b.createOscillator(),C=b.createGain(),y=b.currentTime;T.frequency.setValueAtTime(_,y),T.frequency.linearRampToValueAtTime(E,y+.07),C.gain.setValueAtTime(0,y),C.gain.linearRampToValueAtTime(.09,y+.008),C.gain.linearRampToValueAtTime(0,y+.08),T.connect(C).connect(b.destination),T.start(y),T.stop(y+.09)}let f=!1,g=!1,x="",m=null;async function p(){if(f||g)return;f=!0;let _;try{_=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:!0,noiseSuppression:!0,autoGainControl:!0}})}catch{return f=!1,t("The browser needs your OK to use the microphone")}let E=()=>_.getTracks().forEach(F=>F.stop());if(x=_.getAudioTracks()[0]?.label||"unnamed",!f)return E();e("One moment\u2026");let b=o||(u||=new AudioContext),T=b.createAnalyser(),C=b.createMediaStreamSource(_),y=new Float32Array(T.fftSize);await b.resume(),C.connect(T);let w=await tx(()=>f?(T.getFloatTimeDomainData(y),y):[1]);if(C.disconnect(),!f||!w){E(),e(""),f=!1,w||t("No sound from the microphone. Is it muted?");return}let R=new MediaRecorder(_),P=[];R.ondataavailable=F=>P.push(F.data),R.onstop=async()=>{E(),d(660,440),e(""),g=!0;try{await M(new Blob(P,{type:R.mimeType}))}catch{t("I couldn\u2019t catch that. Try once more, or press T to type")}g=!1,e("")},R.onstart=()=>{d(620,930),e("Listening \xB7 let go of V when you\u2019re done")},R.start(),m=R,setTimeout(()=>m===R&&v(),28e3)}function v(){f=!1;let _=m;m=null,_?.state==="recording"&&setTimeout(()=>_.state==="recording"&&_.stop(),400)}async function M(_){let E=o||new AudioContext,b=await E.decodeAudioData(await _.arrayBuffer());o||E.close();let T=new OfflineAudioContext(1,Math.max(1,Math.ceil(b.duration*ro)),ro),C=T.createBufferSource();C.buffer=b,C.connect(T.destination),C.start();let y=(await T.startRendering()).getChannelData(0),w=dd(y);if(console.info("Microphone:",x,w.seconds.toFixed(1)+" s, loudness "+w.loud.toFixed(3)+", peak "+w.peak.toFixed(2)),!jg(y))return t("I didn\u2019t hear anything. Hold V while you talk");e("\u2026");let R=await fetch("/trail/hear",{method:"POST",headers:{"Content-Type":"audio/wav"},body:Kg(Qg(y))});if(R.status===404)return t("This shore has no ears yet. Press T to type");if(!R.ok)throw Error();let{text:P}=await R.json();for(;P;){let F=P.length<=200?P:P.slice(0,P.lastIndexOf(" ",200)+1||200);n(F.trim()),P=P.slice(F.length),P&&await new Promise(L=>setTimeout(L,700))}}return{press:p,release:v,heard:c,listen:_=>o=_,draw(_){a=_;for(let E of r.values())h(E)}}}var Vd=0,Zh=1,Gd=2;var $h=1,Hd=2,ti=3,xi=0,rn=1,Pe=2,wi=0,dr=1,Yi=2,Jh=3,Kh=4,Wd=5,Hi=100,Xd=101,qd=102,Yd=103,Zd=104,$d=200,Jd=201,Kd=202,jd=203,hc=204,uc=205,Qd=206,tp=207,ep=208,np=209,ip=210,rp=211,sp=212,op=213,ap=214,Nc=0,Fc=1,zc=2,pr=3,Oc=4,Bc=5,kc=6,Vc=7,jh=0,cp=1,lp=2,bi=0,hp=1,up=2,fp=3,dp=4,pp=5,mp=6,gp=7;var Qh=300,_r=301,vr=302,Gc=303,Hc=304,Bo=306,ys=1e3,Vi=1001,fc=1002,ln=1003,xp=1004;var ko=1005;var Ge=1006,Wc=1007;var Zi=1008,Vo=1008,zn=1009,tu=1010,eu=1011,Rs=1012,Xc=1013,$i=1014,On=1015,Is=1016,qc=1017,Yc=1018,Ps=1020,nu=35902,iu=35899,ru=1021,su=1022,An=1023,_s=1026,Ds=1027,Zc=1028,$c=1029,ou=1030,Jc=1031;var Kc=1033,Go=33776,Ho=33777,Wo=33778,Xo=33779,jc=35840,Qc=35841,tl=35842,el=35843,nl=36196,il=37492,rl=37496,sl=37808,ol=37809,al=37810,cl=37811,ll=37812,hl=37813,ul=37814,fl=37815,dl=37816,pl=37817,ml=37818,gl=37819,xl=37820,yl=37821,_l=36492,vl=36494,Ml=36495,wl=36283,bl=36284,Sl=36285,Tl=36286;var go=2300,dc=2301,lc=2302,kh=2400,Vh=2401,Gh=2402;var yp=3200,_p=3201;var au=0,vp=1,Bn="",en="srgb",mr="srgb-linear",xo="linear",re="srgb";var fr=7680;var Hh=519,Mp=512,wp=513,bp=514,cu=515,Sp=516,Tp=517,Ep=518,Ap=519,pc=35044;var lu="300 es",Nn=2e3,yo=2001;var yi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let r=i[t];if(r!==void 0){let s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,t);t.target=null}}},Ze=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ph=Math.PI/180,mc=180/Math.PI;function Gi(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ze[n&255]+Ze[n>>8&255]+Ze[n>>16&255]+Ze[n>>24&255]+"-"+Ze[t&255]+Ze[t>>8&255]+"-"+Ze[t>>16&15|64]+Ze[t>>24&255]+"-"+Ze[e&63|128]+Ze[e>>8&255]+"-"+Ze[e>>16&255]+Ze[e>>24&255]+Ze[i&255]+Ze[i>>8&255]+Ze[i>>16&255]+Ze[i>>24&255]).toLowerCase()}function qt(n,t,e){return Math.max(t,Math.min(e,n))}function ex(n,t){return(n%t+t)%t}function mh(n,t,e){return(1-e)*n+e*t}function $n(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function ue(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Dt=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6],this.y=r[1]*e+r[4]*i+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=qt(this.x,t.x,e.x),this.y=qt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=qt(this.x,t,e),this.y=qt(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(qt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(qt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),r=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*i-o*r+t.x,this.y=s*r+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},yn=class{constructor(t=0,e=0,i=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=r}static slerpFlat(t,e,i,r,s,o,a){let c=i[r+0],l=i[r+1],h=i[r+2],u=i[r+3],d=s[o+0],f=s[o+1],g=s[o+2],x=s[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=x;return}if(u!==x||c!==d||l!==f||h!==g){let m=1-a,p=c*d+l*f+h*g+u*x,v=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){let E=Math.sqrt(M),b=Math.atan2(E,p*v);m=Math.sin(m*b)/E,a=Math.sin(a*b)/E}let _=a*v;if(c=c*m+d*_,l=l*m+f*_,h=h*m+g*_,u=u*m+x*_,m===1-a){let E=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=E,l*=E,h*=E,u*=E}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,r,s,o){let a=i[r],c=i[r+1],l=i[r+2],h=i[r+3],u=s[o],d=s[o+1],f=s[o+2],g=s[o+3];return t[e]=a*g+h*u+c*f-l*d,t[e+1]=c*g+h*d+l*u-a*f,t[e+2]=l*g+h*f+a*d-c*u,t[e+3]=h*g-a*u-c*d-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,r){return this._x=t,this._y=e,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,r=t._y,s=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(r/2),u=a(s/2),d=c(i/2),f=c(r/2),g=c(s/2);switch(o){case"XYZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"YZX":this._x=d*h*u+l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u-d*f*g;break;case"XZY":this._x=d*h*u-l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,r=Math.sin(i);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],r=e[4],s=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],d=i+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(s-l)*f,this._z=(o-r)*f}else if(i>a&&i>u){let f=2*Math.sqrt(1+i-a-u);this._w=(h-c)/f,this._x=.25*f,this._y=(r+o)/f,this._z=(s+l)/f}else if(a>u){let f=2*Math.sqrt(1+a-i-u);this._w=(s-l)/f,this._x=(r+o)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-i-a);this._w=(o-r)/f,this._x=(s+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(qt(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let r=Math.min(1,e/i);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,r=t._y,s=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+o*a+r*l-s*c,this._y=r*h+o*c+s*a-i*l,this._z=s*h+o*l+i*c-r*a,this._w=o*h-i*a-r*c-s*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,r=this._y,s=this._z,o=this._w,a=o*t._w+i*t._x+r*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;let c=1-a*a;if(c<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*i+e*this._x,this._y=f*r+e*this._y,this._z=f*s+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,d=Math.sin(e*h)/l;return this._w=o*u+this._w*d,this._x=i*u+this._x*d,this._y=r*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(md.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(md.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6]*r,this.y=s[1]*e+s[4]*i+s[7]*r,this.z=s[2]*e+s[5]*i+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,r=this.z,s=t.elements,o=1/(s[3]*e+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*e+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*e+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,r=this.z,s=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*r-a*i),h=2*(a*e-s*r),u=2*(s*i-o*e);return this.x=e+c*l+o*u-a*h,this.y=i+c*h+a*l-s*u,this.z=r+c*u+s*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*i+s[8]*r,this.y=s[1]*e+s[5]*i+s[9]*r,this.z=s[2]*e+s[6]*i+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=qt(this.x,t.x,e.x),this.y=qt(this.y,t.y,e.y),this.z=qt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=qt(this.x,t,e),this.y=qt(this.y,t,e),this.z=qt(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(qt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,r=t.y,s=t.z,o=e.x,a=e.y,c=e.z;return this.x=r*c-s*a,this.y=s*o-i*c,this.z=i*a-r*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return gh.copy(this).projectOnVector(t),this.sub(gh)}reflect(t){return this.sub(gh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(qt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,r=this.z-t.z;return e*e+i*i+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let r=Math.sin(e)*t;return this.x=r*Math.sin(i),this.y=Math.cos(e)*t,this.z=r*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},gh=new U,md=new yn,Vt=class n{constructor(t,e,i,r,s,o,a,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,r,s,o,a,c,l)}set(t,e,i,r,s,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=r,h[2]=a,h[3]=e,h[4]=s,h[5]=c,h[6]=i,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,r=e.elements,s=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],h=i[4],u=i[7],d=i[2],f=i[5],g=i[8],x=r[0],m=r[3],p=r[6],v=r[1],M=r[4],_=r[7],E=r[2],b=r[5],T=r[8];return s[0]=o*x+a*v+c*E,s[3]=o*m+a*M+c*b,s[6]=o*p+a*_+c*T,s[1]=l*x+h*v+u*E,s[4]=l*m+h*M+u*b,s[7]=l*p+h*_+u*T,s[2]=d*x+f*v+g*E,s[5]=d*m+f*M+g*b,s[8]=d*p+f*_+g*T,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-i*s*h+i*a*c+r*s*l-r*o*c}invert(){let t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,d=a*c-h*s,f=l*s-o*c,g=e*u+i*d+r*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=u*x,t[1]=(r*l-h*i)*x,t[2]=(a*i-r*o)*x,t[3]=d*x,t[4]=(h*e-r*c)*x,t[5]=(r*s-a*e)*x,t[6]=f*x,t[7]=(i*c-l*e)*x,t[8]=(o*e-i*s)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,r,s,o,a){let c=Math.cos(s),l=Math.sin(s);return this.set(i*c,i*l,-i*(c*o+l*a)+o+t,-r*l,r*c,-r*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(xh.makeScale(t,e)),this}rotate(t){return this.premultiply(xh.makeRotation(-t)),this}translate(t,e){return this.premultiply(xh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let r=0;r<9;r++)if(e[r]!==i[r])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},xh=new Vt;function hu(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function _o(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Cp(){let n=_o("canvas");return n.style.display="block",n}var gd={};function vs(n){n in gd||(gd[n]=!0,console.warn(n))}function Rp(n,t,e){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:i()}}setTimeout(s,e)})}var xd=new Vt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),yd=new Vt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function nx(){let n={enabled:!0,workingColorSpace:mr,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===re&&(r.r=gi(r.r),r.g=gi(r.g),r.b=gi(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===re&&(r.r=xs(r.r),r.g=xs(r.g),r.b=xs(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Bn?xo:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return vs("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return vs("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(r,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[mr]:{primaries:t,whitePoint:i,transfer:xo,toXYZ:xd,fromXYZ:yd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:en},outputColorSpaceConfig:{drawingBufferColorSpace:en}},[en]:{primaries:t,whitePoint:i,transfer:re,toXYZ:xd,fromXYZ:yd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:en}}}),n}var Kt=nx();function gi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function xs(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var ts,gc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{ts===void 0&&(ts=_o("canvas")),ts.width=t.width,ts.height=t.height;let r=ts.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),i=ts}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=_o("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let r=i.getImageData(0,0,t.width,t.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=gi(s[o]/255)*255;return i.putImageData(r,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(gi(e[i]/255)*255):e[i]=gi(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},ix=0,Ms=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ix++}),this.uuid=Gi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(yh(r[o].image)):s.push(yh(r[o]))}else s=yh(r);i.url=s}return e||(t.images[this.uuid]=i),i}};function yh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?gc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var rx=0,_h=new U,nn=class n extends yi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Vi,r=Vi,s=Ge,o=Zi,a=An,c=zn,l=n.DEFAULT_ANISOTROPY,h=Bn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:rx++}),this.uuid=Gi(),this.name="",this.source=new Ms(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Dt(0,0),this.repeat=new Dt(1,1),this.center=new Dt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Vt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(_h).x}get height(){return this.source.getSize(_h).y}get depth(){return this.source.getSize(_h).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Qh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ys:t.x=t.x-Math.floor(t.x);break;case Vi:t.x=t.x<0?0:1;break;case fc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ys:t.y=t.y-Math.floor(t.y);break;case Vi:t.y=t.y<0?0:1;break;case fc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};nn.DEFAULT_IMAGE=null;nn.DEFAULT_MAPPING=Qh;nn.DEFAULT_ANISOTROPY=1;var te=class n{constructor(t=0,e=0,i=0,r=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,r){return this.x=t,this.y=e,this.z=i,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,r=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*e+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*e+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*e+o[7]*i+o[11]*r+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,r,s,c=t.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],g=c[9],x=c[2],m=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(l+1)/2,_=(f+1)/2,E=(p+1)/2,b=(h+d)/4,T=(u+x)/4,C=(g+m)/4;return M>_&&M>E?M<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(M),r=b/i,s=T/i):_>E?_<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(_),i=b/r,s=C/r):E<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(E),i=T/s,r=C/s),this.set(i,r,s,e),this}let v=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(u-x)/v,this.z=(d-h)/v,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=qt(this.x,t.x,e.x),this.y=qt(this.y,t.y,e.y),this.z=qt(this.z,t.z,e.z),this.w=qt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=qt(this.x,t,e),this.y=qt(this.y,t,e),this.z=qt(this.z,t,e),this.w=qt(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(qt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},xc=class extends yi{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ge,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new te(0,0,t,e),this.scissorTest=!1,this.viewport=new te(0,0,t,e);let r={width:t,height:e,depth:i.depth},s=new nn(r);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){let e={minFilter:Ge,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=t,this.textures[r].image.height=e,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let r=Object.assign({},t.textures[e].image);this.textures[e].source=new Ms(r)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},En=class extends xc{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},vo=class extends nn{constructor(t=null,e=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:r},this.magFilter=ln,this.minFilter=ln,this.wrapR=Vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var yc=class extends nn{constructor(t=null,e=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:r},this.magFilter=ln,this.minFilter=ln,this.wrapR=Vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Jn=class{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Dn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Dn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Dn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let s=i.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Dn):Dn.fromBufferAttribute(s,o),Dn.applyMatrix4(t.matrixWorld),this.expandByPoint(Dn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ba.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ba.copy(i.boundingBox)),Ba.applyMatrix4(t.matrixWorld),this.union(Ba)}let r=t.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Dn),Dn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(so),ka.subVectors(this.max,so),es.subVectors(t.a,so),ns.subVectors(t.b,so),is.subVectors(t.c,so),Ni.subVectors(ns,es),Fi.subVectors(is,ns),cr.subVectors(es,is);let e=[0,-Ni.z,Ni.y,0,-Fi.z,Fi.y,0,-cr.z,cr.y,Ni.z,0,-Ni.x,Fi.z,0,-Fi.x,cr.z,0,-cr.x,-Ni.y,Ni.x,0,-Fi.y,Fi.x,0,-cr.y,cr.x,0];return!vh(e,es,ns,is,ka)||(e=[1,0,0,0,1,0,0,0,1],!vh(e,es,ns,is,ka))?!1:(Va.crossVectors(Ni,Fi),e=[Va.x,Va.y,Va.z],vh(e,es,ns,is,ka))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Dn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Dn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(hi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),hi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),hi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),hi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),hi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),hi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),hi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),hi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(hi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},hi=[new U,new U,new U,new U,new U,new U,new U,new U],Dn=new U,Ba=new Jn,es=new U,ns=new U,is=new U,Ni=new U,Fi=new U,cr=new U,so=new U,ka=new U,Va=new U,lr=new U;function vh(n,t,e,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){lr.fromArray(n,s);let a=r.x*Math.abs(lr.x)+r.y*Math.abs(lr.y)+r.z*Math.abs(lr.z),c=t.dot(lr),l=e.dot(lr),h=i.dot(lr);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var sx=new Jn,oo=new U,Mh=new U,_i=class{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):sx.setFromPoints(t).getCenter(i);let r=0;for(let s=0,o=t.length;s<o;s++)r=Math.max(r,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;oo.subVectors(t,this.center);let e=oo.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),r=(i-this.radius)*.5;this.center.addScaledVector(oo,r/i),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Mh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(oo.copy(t.center).add(Mh)),this.expandByPoint(oo.copy(t.center).sub(Mh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},ui=new U,wh=new U,Ga=new U,zi=new U,bh=new U,Ha=new U,Sh=new U,Mo=class{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ui)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ui.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ui.copy(this.origin).addScaledVector(this.direction,e),ui.distanceToSquared(t))}distanceSqToSegment(t,e,i,r){wh.copy(t).add(e).multiplyScalar(.5),Ga.copy(e).sub(t).normalize(),zi.copy(this.origin).sub(wh);let s=t.distanceTo(e)*.5,o=-this.direction.dot(Ga),a=zi.dot(this.direction),c=-zi.dot(Ga),l=zi.lengthSq(),h=Math.abs(1-o*o),u,d,f,g;if(h>0)if(u=o*c-a,d=o*a-c,g=s*h,u>=0)if(d>=-g)if(d<=g){let x=1/h;u*=x,d*=x,f=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=s,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d=-s,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d<=-g?(u=Math.max(0,-(-o*s+a)),d=u>0?-s:Math.min(Math.max(-s,-c),s),f=-u*u+d*(d+2*c)+l):d<=g?(u=0,d=Math.min(Math.max(-s,-c),s),f=d*(d+2*c)+l):(u=Math.max(0,-(o*s+a)),d=u>0?s:Math.min(Math.max(-s,-c),s),f=-u*u+d*(d+2*c)+l);else d=o>0?-s:s,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(wh).addScaledVector(Ga,d),f}intersectSphere(t,e){ui.subVectors(t.center,this.origin);let i=ui.dot(this.direction),r=ui.dot(ui)-i*i,s=t.radius*t.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,r,s,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(i=(t.min.x-d.x)*l,r=(t.max.x-d.x)*l):(i=(t.max.x-d.x)*l,r=(t.min.x-d.x)*l),h>=0?(s=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(s=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),u>=0?(a=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),i>c||a>r)||((a>i||i!==i)&&(i=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(i>=0?i:r,e)}intersectsBox(t){return this.intersectBox(t,ui)!==null}intersectTriangle(t,e,i,r,s){bh.subVectors(e,t),Ha.subVectors(i,t),Sh.crossVectors(bh,Ha);let o=this.direction.dot(Sh),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;zi.subVectors(this.origin,t);let c=a*this.direction.dot(Ha.crossVectors(zi,Ha));if(c<0)return null;let l=a*this.direction.dot(bh.cross(zi));if(l<0||c+l>o)return null;let h=-a*zi.dot(Sh);return h<0?null:this.at(h/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},me=class n{constructor(t,e,i,r,s,o,a,c,l,h,u,d,f,g,x,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,r,s,o,a,c,l,h,u,d,f,g,x,m)}set(t,e,i,r,s,o,a,c,l,h,u,d,f,g,x,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=r,p[1]=s,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,r=1/rs.setFromMatrixColumn(t,0).length(),s=1/rs.setFromMatrixColumn(t,1).length(),o=1/rs.setFromMatrixColumn(t,2).length();return e[0]=i[0]*r,e[1]=i[1]*r,e[2]=i[2]*r,e[3]=0,e[4]=i[4]*s,e[5]=i[5]*s,e[6]=i[6]*s,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,r=t.y,s=t.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(r),l=Math.sin(r),h=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){let d=o*h,f=o*u,g=a*h,x=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=f+g*l,e[5]=d-x*l,e[9]=-a*c,e[2]=x-d*l,e[6]=g+f*l,e[10]=o*c}else if(t.order==="YXZ"){let d=c*h,f=c*u,g=l*h,x=l*u;e[0]=d+x*a,e[4]=g*a-f,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-g,e[6]=x+d*a,e[10]=o*c}else if(t.order==="ZXY"){let d=c*h,f=c*u,g=l*h,x=l*u;e[0]=d-x*a,e[4]=-o*u,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*h,e[9]=x-d*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let d=o*h,f=o*u,g=a*h,x=a*u;e[0]=c*h,e[4]=g*l-f,e[8]=d*l+x,e[1]=c*u,e[5]=x*l+d,e[9]=f*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let d=o*c,f=o*l,g=a*c,x=a*l;e[0]=c*h,e[4]=x-d*u,e[8]=g*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=f*u+g,e[10]=d-x*u}else if(t.order==="XZY"){let d=o*c,f=o*l,g=a*c,x=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=d*u+x,e[5]=o*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=a*h,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ox,t,ax)}lookAt(t,e,i){let r=this.elements;return gn.subVectors(t,e),gn.lengthSq()===0&&(gn.z=1),gn.normalize(),Oi.crossVectors(i,gn),Oi.lengthSq()===0&&(Math.abs(i.z)===1?gn.x+=1e-4:gn.z+=1e-4,gn.normalize(),Oi.crossVectors(i,gn)),Oi.normalize(),Wa.crossVectors(gn,Oi),r[0]=Oi.x,r[4]=Wa.x,r[8]=gn.x,r[1]=Oi.y,r[5]=Wa.y,r[9]=gn.y,r[2]=Oi.z,r[6]=Wa.z,r[10]=gn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,r=e.elements,s=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],h=i[1],u=i[5],d=i[9],f=i[13],g=i[2],x=i[6],m=i[10],p=i[14],v=i[3],M=i[7],_=i[11],E=i[15],b=r[0],T=r[4],C=r[8],y=r[12],w=r[1],R=r[5],P=r[9],F=r[13],L=r[2],B=r[6],z=r[10],q=r[14],H=r[3],tt=r[7],at=r[11],xt=r[15];return s[0]=o*b+a*w+c*L+l*H,s[4]=o*T+a*R+c*B+l*tt,s[8]=o*C+a*P+c*z+l*at,s[12]=o*y+a*F+c*q+l*xt,s[1]=h*b+u*w+d*L+f*H,s[5]=h*T+u*R+d*B+f*tt,s[9]=h*C+u*P+d*z+f*at,s[13]=h*y+u*F+d*q+f*xt,s[2]=g*b+x*w+m*L+p*H,s[6]=g*T+x*R+m*B+p*tt,s[10]=g*C+x*P+m*z+p*at,s[14]=g*y+x*F+m*q+p*xt,s[3]=v*b+M*w+_*L+E*H,s[7]=v*T+M*R+_*B+E*tt,s[11]=v*C+M*P+_*z+E*at,s[15]=v*y+M*F+_*q+E*xt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],r=t[8],s=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],x=t[7],m=t[11],p=t[15];return g*(+s*c*u-r*l*u-s*a*d+i*l*d+r*a*f-i*c*f)+x*(+e*c*f-e*l*d+s*o*d-r*o*f+r*l*h-s*c*h)+m*(+e*l*u-e*a*f-s*o*u+i*o*f+s*a*h-i*l*h)+p*(-r*a*h-e*c*u+e*a*d+r*o*u-i*o*d+i*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],x=t[13],m=t[14],p=t[15],v=u*m*l-x*d*l+x*c*f-a*m*f-u*c*p+a*d*p,M=g*d*l-h*m*l-g*c*f+o*m*f+h*c*p-o*d*p,_=h*x*l-g*u*l+g*a*f-o*x*f-h*a*p+o*u*p,E=g*u*c-h*x*c-g*a*d+o*x*d+h*a*m-o*u*m,b=e*v+i*M+r*_+s*E;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/b;return t[0]=v*T,t[1]=(x*d*s-u*m*s-x*r*f+i*m*f+u*r*p-i*d*p)*T,t[2]=(a*m*s-x*c*s+x*r*l-i*m*l-a*r*p+i*c*p)*T,t[3]=(u*c*s-a*d*s-u*r*l+i*d*l+a*r*f-i*c*f)*T,t[4]=M*T,t[5]=(h*m*s-g*d*s+g*r*f-e*m*f-h*r*p+e*d*p)*T,t[6]=(g*c*s-o*m*s-g*r*l+e*m*l+o*r*p-e*c*p)*T,t[7]=(o*d*s-h*c*s+h*r*l-e*d*l-o*r*f+e*c*f)*T,t[8]=_*T,t[9]=(g*u*s-h*x*s-g*i*f+e*x*f+h*i*p-e*u*p)*T,t[10]=(o*x*s-g*a*s+g*i*l-e*x*l-o*i*p+e*a*p)*T,t[11]=(h*a*s-o*u*s-h*i*l+e*u*l+o*i*f-e*a*f)*T,t[12]=E*T,t[13]=(h*x*r-g*u*r+g*i*d-e*x*d-h*i*m+e*u*m)*T,t[14]=(g*a*r-o*x*r-g*i*c+e*x*c+o*i*m-e*a*m)*T,t[15]=(o*u*r-h*a*r+h*i*c-e*u*c-o*i*d+e*a*d)*T,this}scale(t){let e=this.elements,i=t.x,r=t.y,s=t.z;return e[0]*=i,e[4]*=r,e[8]*=s,e[1]*=i,e[5]*=r,e[9]*=s,e[2]*=i,e[6]*=r,e[10]*=s,e[3]*=i,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,r))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),r=Math.sin(e),s=1-i,o=t.x,a=t.y,c=t.z,l=s*o,h=s*a;return this.set(l*o+i,l*a-r*c,l*c+r*a,0,l*a+r*c,h*a+i,h*c-r*o,0,l*c-r*a,h*c+r*o,s*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,r,s,o){return this.set(1,i,s,0,t,1,o,0,e,r,1,0,0,0,0,1),this}compose(t,e,i){let r=this.elements,s=e._x,o=e._y,a=e._z,c=e._w,l=s+s,h=o+o,u=a+a,d=s*l,f=s*h,g=s*u,x=o*h,m=o*u,p=a*u,v=c*l,M=c*h,_=c*u,E=i.x,b=i.y,T=i.z;return r[0]=(1-(x+p))*E,r[1]=(f+_)*E,r[2]=(g-M)*E,r[3]=0,r[4]=(f-_)*b,r[5]=(1-(d+p))*b,r[6]=(m+v)*b,r[7]=0,r[8]=(g+M)*T,r[9]=(m-v)*T,r[10]=(1-(d+x))*T,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,i){let r=this.elements,s=rs.set(r[0],r[1],r[2]).length(),o=rs.set(r[4],r[5],r[6]).length(),a=rs.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),t.x=r[12],t.y=r[13],t.z=r[14],Ln.copy(this);let l=1/s,h=1/o,u=1/a;return Ln.elements[0]*=l,Ln.elements[1]*=l,Ln.elements[2]*=l,Ln.elements[4]*=h,Ln.elements[5]*=h,Ln.elements[6]*=h,Ln.elements[8]*=u,Ln.elements[9]*=u,Ln.elements[10]*=u,e.setFromRotationMatrix(Ln),i.x=s,i.y=o,i.z=a,this}makePerspective(t,e,i,r,s,o,a=Nn,c=!1){let l=this.elements,h=2*s/(e-t),u=2*s/(i-r),d=(e+t)/(e-t),f=(i+r)/(i-r),g,x;if(c)g=s/(o-s),x=o*s/(o-s);else if(a===Nn)g=-(o+s)/(o-s),x=-2*o*s/(o-s);else if(a===yo)g=-o/(o-s),x=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,r,s,o,a=Nn,c=!1){let l=this.elements,h=2/(e-t),u=2/(i-r),d=-(e+t)/(e-t),f=-(i+r)/(i-r),g,x;if(c)g=1/(o-s),x=o/(o-s);else if(a===Nn)g=-2/(o-s),x=-(o+s)/(o-s);else if(a===yo)g=-1/(o-s),x=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let r=0;r<16;r++)if(e[r]!==i[r])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},rs=new U,Ln=new me,ox=new U(0,0,0),ax=new U(1,1,1),Oi=new U,Wa=new U,gn=new U,_d=new me,vd=new yn,Fn=class n{constructor(t=0,e=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,r=this._order){return this._x=t,this._y=e,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let r=t.elements,s=r[0],o=r[4],a=r[8],c=r[1],l=r[5],h=r[9],u=r[2],d=r[6],f=r[10];switch(e){case"XYZ":this._y=Math.asin(qt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-qt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(qt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-qt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(qt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-qt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return _d.makeRotationFromQuaternion(t),this.setFromRotationMatrix(_d,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return vd.setFromEuler(this),this.setFromQuaternion(vd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Fn.DEFAULT_ORDER="XYZ";var wo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},cx=0,Md=new U,ss=new yn,fi=new me,Xa=new U,ao=new U,lx=new U,hx=new yn,wd=new U(1,0,0),bd=new U(0,1,0),Sd=new U(0,0,1),Td={type:"added"},ux={type:"removed"},os={type:"childadded",child:null},Th={type:"childremoved",child:null},_e=class n extends yi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:cx++}),this.uuid=Gi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new U,e=new Fn,i=new yn,r=new U(1,1,1);function s(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new me},normalMatrix:{value:new Vt}}),this.matrix=new me,this.matrixWorld=new me,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new wo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ss.setFromAxisAngle(t,e),this.quaternion.multiply(ss),this}rotateOnWorldAxis(t,e){return ss.setFromAxisAngle(t,e),this.quaternion.premultiply(ss),this}rotateX(t){return this.rotateOnAxis(wd,t)}rotateY(t){return this.rotateOnAxis(bd,t)}rotateZ(t){return this.rotateOnAxis(Sd,t)}translateOnAxis(t,e){return Md.copy(t).applyQuaternion(this.quaternion),this.position.add(Md.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(wd,t)}translateY(t){return this.translateOnAxis(bd,t)}translateZ(t){return this.translateOnAxis(Sd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(fi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Xa.copy(t):Xa.set(t,e,i);let r=this.parent;this.updateWorldMatrix(!0,!1),ao.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?fi.lookAt(ao,Xa,this.up):fi.lookAt(Xa,ao,this.up),this.quaternion.setFromRotationMatrix(fi),r&&(fi.extractRotation(r.matrixWorld),ss.setFromRotationMatrix(fi),this.quaternion.premultiply(ss.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Td),os.child=t,this.dispatchEvent(os),os.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(ux),Th.child=t,this.dispatchEvent(Th),Th.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),fi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),fi.multiply(t.parent.matrixWorld)),t.applyMatrix4(fi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Td),os.child=t,this.dispatchEvent(os),os.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,r=this.children.length;i<r;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ao,t,lx),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ao,hx,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(t),r.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];s(t.shapes,u)}else s(t.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(t.materials,this.material[c]));r.material=a}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];r.animations.push(s(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=r,i;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let r=t.children[i];this.add(r.clone())}return this}};_e.DEFAULT_UP=new U(0,1,0);_e.DEFAULT_MATRIX_AUTO_UPDATE=!0;_e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Un=new U,di=new U,Eh=new U,pi=new U,as=new U,cs=new U,Ed=new U,Ah=new U,Ch=new U,Rh=new U,Ih=new te,Ph=new te,Dh=new te,mi=class n{constructor(t=new U,e=new U,i=new U){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,r){r.subVectors(i,e),Un.subVectors(t,e),r.cross(Un);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,i,r,s){Un.subVectors(r,e),di.subVectors(i,e),Eh.subVectors(t,e);let o=Un.dot(Un),a=Un.dot(di),c=Un.dot(Eh),l=di.dot(di),h=di.dot(Eh),u=o*l-a*a;if(u===0)return s.set(0,0,0),null;let d=1/u,f=(l*c-a*h)*d,g=(o*h-a*c)*d;return s.set(1-f-g,g,f)}static containsPoint(t,e,i,r){return this.getBarycoord(t,e,i,r,pi)===null?!1:pi.x>=0&&pi.y>=0&&pi.x+pi.y<=1}static getInterpolation(t,e,i,r,s,o,a,c){return this.getBarycoord(t,e,i,r,pi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,pi.x),c.addScaledVector(o,pi.y),c.addScaledVector(a,pi.z),c)}static getInterpolatedAttribute(t,e,i,r,s,o){return Ih.setScalar(0),Ph.setScalar(0),Dh.setScalar(0),Ih.fromBufferAttribute(t,e),Ph.fromBufferAttribute(t,i),Dh.fromBufferAttribute(t,r),o.setScalar(0),o.addScaledVector(Ih,s.x),o.addScaledVector(Ph,s.y),o.addScaledVector(Dh,s.z),o}static isFrontFacing(t,e,i,r){return Un.subVectors(i,e),di.subVectors(t,e),Un.cross(di).dot(r)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,r){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,i,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Un.subVectors(this.c,this.b),di.subVectors(this.a,this.b),Un.cross(di).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,r,s){return n.getInterpolation(t,this.a,this.b,this.c,e,i,r,s)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,r=this.b,s=this.c,o,a;as.subVectors(r,i),cs.subVectors(s,i),Ah.subVectors(t,i);let c=as.dot(Ah),l=cs.dot(Ah);if(c<=0&&l<=0)return e.copy(i);Ch.subVectors(t,r);let h=as.dot(Ch),u=cs.dot(Ch);if(h>=0&&u<=h)return e.copy(r);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(i).addScaledVector(as,o);Rh.subVectors(t,s);let f=as.dot(Rh),g=cs.dot(Rh);if(g>=0&&f<=g)return e.copy(s);let x=f*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(i).addScaledVector(cs,a);let m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return Ed.subVectors(s,r),a=(u-h)/(u-h+(f-g)),e.copy(r).addScaledVector(Ed,a);let p=1/(m+x+d);return o=x*p,a=d*p,e.copy(i).addScaledVector(as,o).addScaledVector(cs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ip={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Bi={h:0,s:0,l:0},qa={h:0,s:0,l:0};function Lh(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var wt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=en){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Kt.colorSpaceToWorking(this,e),this}setRGB(t,e,i,r=Kt.workingColorSpace){return this.r=t,this.g=e,this.b=i,Kt.colorSpaceToWorking(this,r),this}setHSL(t,e,i,r=Kt.workingColorSpace){if(t=ex(t,1),e=qt(e,0,1),i=qt(i,0,1),e===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+e):i+e-i*e,o=2*i-s;this.r=Lh(o,s,t+1/3),this.g=Lh(o,s,t),this.b=Lh(o,s,t-1/3)}return Kt.colorSpaceToWorking(this,r),this}setStyle(t,e=en){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=en){let i=Ip[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=gi(t.r),this.g=gi(t.g),this.b=gi(t.b),this}copyLinearToSRGB(t){return this.r=xs(t.r),this.g=xs(t.g),this.b=xs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=en){return Kt.workingToColorSpace($e.copy(this),t),Math.round(qt($e.r*255,0,255))*65536+Math.round(qt($e.g*255,0,255))*256+Math.round(qt($e.b*255,0,255))}getHexString(t=en){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Kt.workingColorSpace){Kt.workingToColorSpace($e.copy(this),e);let i=$e.r,r=$e.g,s=$e.b,o=Math.max(i,r,s),a=Math.min(i,r,s),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case i:c=(r-s)/u+(r<s?6:0);break;case r:c=(s-i)/u+2;break;case s:c=(i-r)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=Kt.workingColorSpace){return Kt.workingToColorSpace($e.copy(this),e),t.r=$e.r,t.g=$e.g,t.b=$e.b,t}getStyle(t=en){Kt.workingToColorSpace($e.copy(this),t);let e=$e.r,i=$e.g,r=$e.b;return t!==en?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(t,e,i){return this.getHSL(Bi),this.setHSL(Bi.h+t,Bi.s+e,Bi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Bi),t.getHSL(qa);let i=mh(Bi.h,qa.h,e),r=mh(Bi.s,qa.s,e),s=mh(Bi.l,qa.l,e);return this.setHSL(i,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*i+s[6]*r,this.g=s[1]*e+s[4]*i+s[7]*r,this.b=s[2]*e+s[5]*i+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},$e=new wt;wt.NAMES=Ip;var fx=0,Kn=class extends yi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:fx++}),this.uuid=Gi(),this.name="",this.type="Material",this.blending=dr,this.side=xi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=hc,this.blendDst=uc,this.blendEquation=Hi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new wt(0,0,0),this.blendAlpha=0,this.depthFunc=pr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Hh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=fr,this.stencilZFail=fr,this.stencilZPass=fr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==dr&&(i.blending=this.blending),this.side!==xi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==hc&&(i.blendSrc=this.blendSrc),this.blendDst!==uc&&(i.blendDst=this.blendDst),this.blendEquation!==Hi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==pr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Hh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==fr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==fr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==fr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let o=[];for(let a in s){let c=s[a];delete c.metadata,o.push(c)}return o}if(e){let s=r(t.textures),o=r(t.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let r=e.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=e[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Je=class extends Kn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.combine=jh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Le=new U,Ya=new Dt,dx=0,se=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:dx++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=pc,this.updateRanges=[],this.gpuType=On,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[i+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Ya.fromBufferAttribute(this,e),Ya.applyMatrix3(t),this.setXY(e,Ya.x,Ya.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Le.fromBufferAttribute(this,e),Le.applyMatrix3(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Le.fromBufferAttribute(this,e),Le.applyMatrix4(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Le.fromBufferAttribute(this,e),Le.applyNormalMatrix(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Le.fromBufferAttribute(this,e),Le.transformDirection(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=$n(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=ue(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=$n(e,this.array)),e}setX(t,e){return this.normalized&&(e=ue(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=$n(e,this.array)),e}setY(t,e){return this.normalized&&(e=ue(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=$n(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ue(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=$n(e,this.array)),e}setW(t,e){return this.normalized&&(e=ue(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=ue(e,this.array),i=ue(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,r){return t*=this.itemSize,this.normalized&&(e=ue(e,this.array),i=ue(i,this.array),r=ue(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this}setXYZW(t,e,i,r,s){return t*=this.itemSize,this.normalized&&(e=ue(e,this.array),i=ue(i,this.array),r=ue(r,this.array),s=ue(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==pc&&(t.usage=this.usage),t}};var bo=class extends se{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var So=class extends se{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var kt=class extends se{constructor(t,e,i){super(new Float32Array(t),e,i)}},px=0,Tn=new me,Uh=new _e,ls=new U,xn=new Jn,co=new Jn,Be=new U,oe=class n extends yi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:px++}),this.uuid=Gi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(hu(t)?So:bo)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new Vt().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Tn.makeRotationFromQuaternion(t),this.applyMatrix4(Tn),this}rotateX(t){return Tn.makeRotationX(t),this.applyMatrix4(Tn),this}rotateY(t){return Tn.makeRotationY(t),this.applyMatrix4(Tn),this}rotateZ(t){return Tn.makeRotationZ(t),this.applyMatrix4(Tn),this}translate(t,e,i){return Tn.makeTranslation(t,e,i),this.applyMatrix4(Tn),this}scale(t,e,i){return Tn.makeScale(t,e,i),this.applyMatrix4(Tn),this}lookAt(t){return Uh.lookAt(t),Uh.updateMatrix(),this.applyMatrix4(Uh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ls).negate(),this.translate(ls.x,ls.y,ls.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let r=0,s=t.length;r<s;r++){let o=t[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new kt(i,3))}else{let i=Math.min(t.length,e.count);for(let r=0;r<i;r++){let s=t[r];e.setXYZ(r,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Jn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,r=e.length;i<r;i++){let s=e[i];xn.setFromBufferAttribute(s),this.morphTargetsRelative?(Be.addVectors(this.boundingBox.min,xn.min),this.boundingBox.expandByPoint(Be),Be.addVectors(this.boundingBox.max,xn.max),this.boundingBox.expandByPoint(Be)):(this.boundingBox.expandByPoint(xn.min),this.boundingBox.expandByPoint(xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _i);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){let i=this.boundingSphere.center;if(xn.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){let a=e[s];co.setFromBufferAttribute(a),this.morphTargetsRelative?(Be.addVectors(xn.min,co.min),xn.expandByPoint(Be),Be.addVectors(xn.max,co.max),xn.expandByPoint(Be)):(xn.expandByPoint(co.min),xn.expandByPoint(co.max))}xn.getCenter(i);let r=0;for(let s=0,o=t.count;s<o;s++)Be.fromBufferAttribute(t,s),r=Math.max(r,i.distanceToSquared(Be));if(e)for(let s=0,o=e.length;s<o;s++){let a=e[s],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Be.fromBufferAttribute(a,l),c&&(ls.fromBufferAttribute(t,l),Be.add(ls)),r=Math.max(r,i.distanceToSquared(Be))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,r=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new se(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let C=0;C<i.count;C++)a[C]=new U,c[C]=new U;let l=new U,h=new U,u=new U,d=new Dt,f=new Dt,g=new Dt,x=new U,m=new U;function p(C,y,w){l.fromBufferAttribute(i,C),h.fromBufferAttribute(i,y),u.fromBufferAttribute(i,w),d.fromBufferAttribute(s,C),f.fromBufferAttribute(s,y),g.fromBufferAttribute(s,w),h.sub(l),u.sub(l),f.sub(d),g.sub(d);let R=1/(f.x*g.y-g.x*f.y);isFinite(R)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(R),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(R),a[C].add(x),a[y].add(x),a[w].add(x),c[C].add(m),c[y].add(m),c[w].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let C=0,y=v.length;C<y;++C){let w=v[C],R=w.start,P=w.count;for(let F=R,L=R+P;F<L;F+=3)p(t.getX(F+0),t.getX(F+1),t.getX(F+2))}let M=new U,_=new U,E=new U,b=new U;function T(C){E.fromBufferAttribute(r,C),b.copy(E);let y=a[C];M.copy(y),M.sub(E.multiplyScalar(E.dot(y))).normalize(),_.crossVectors(b,y);let R=_.dot(c[C])<0?-1:1;o.setXYZW(C,M.x,M.y,M.z,R)}for(let C=0,y=v.length;C<y;++C){let w=v[C],R=w.start,P=w.count;for(let F=R,L=R+P;F<L;F+=3)T(t.getX(F+0)),T(t.getX(F+1)),T(t.getX(F+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new se(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let r=new U,s=new U,o=new U,a=new U,c=new U,l=new U,h=new U,u=new U;if(t)for(let d=0,f=t.count;d<f;d+=3){let g=t.getX(d+0),x=t.getX(d+1),m=t.getX(d+2);r.fromBufferAttribute(e,g),s.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),h.subVectors(o,s),u.subVectors(r,s),h.cross(u),a.fromBufferAttribute(i,g),c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,m),a.add(h),c.add(h),l.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,f=e.count;d<f;d+=3)r.fromBufferAttribute(e,d+0),s.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,s),u.subVectors(r,s),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Be.fromBufferAttribute(t,e),Be.normalize(),t.setXYZ(e,Be.x,Be.y,Be.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h),f=0,g=0;for(let x=0,m=c.length;x<m;x++){a.isInterleavedBufferAttribute?f=c[x]*a.data.stride+a.offset:f=c[x]*h;for(let p=0;p<h;p++)d[g++]=l[f++]}return new se(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,r=this.attributes;for(let a in r){let c=r[a],l=t(c,i);e.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let c=[],l=s[a];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=t(d,i);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let r={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(t.data))}h.length>0&&(r[c]=h,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let r=t.attributes;for(let l in r){let h=r[l];this.setAttribute(l,h.clone(e))}let s=t.morphAttributes;for(let l in s){let h=[],u=s[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ad=new me,hr=new Mo,Za=new _i,Cd=new U,$a=new U,Ja=new U,Ka=new U,Nh=new U,ja=new U,Rd=new U,Qa=new U,Nt=class extends _e{constructor(t=new oe,e=new Je){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let r=e[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(r,t);let a=this.morphTargetInfluences;if(s&&a){ja.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let h=a[c],u=s[c];h!==0&&(Nh.fromBufferAttribute(u,t),o?ja.addScaledVector(Nh,h):ja.addScaledVector(Nh.sub(e),h))}e.add(ja)}return e}raycast(t,e){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Za.copy(i.boundingSphere),Za.applyMatrix4(s),hr.copy(t.ray).recast(t.near),!(Za.containsPoint(hr.origin)===!1&&(hr.intersectSphere(Za,Cd)===null||hr.origin.distanceToSquared(Cd)>(t.far-t.near)**2))&&(Ad.copy(s).invert(),hr.copy(t.ray).applyMatrix4(Ad),!(i.boundingBox!==null&&hr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,hr)))}_computeIntersections(t,e,i){let r,s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=o[m.materialIndex],v=Math.max(m.start,f.start),M=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let _=v,E=M;_<E;_+=3){let b=a.getX(_),T=a.getX(_+1),C=a.getX(_+2);r=tc(this,p,t,i,l,h,u,b,T,C),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=m.materialIndex,e.push(r))}}else{let g=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let v=a.getX(m),M=a.getX(m+1),_=a.getX(m+2);r=tc(this,o,t,i,l,h,u,v,M,_),r&&(r.faceIndex=Math.floor(m/3),e.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=o[m.materialIndex],v=Math.max(m.start,f.start),M=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let _=v,E=M;_<E;_+=3){let b=_,T=_+1,C=_+2;r=tc(this,p,t,i,l,h,u,b,T,C),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=m.materialIndex,e.push(r))}}else{let g=Math.max(0,f.start),x=Math.min(c.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let v=m,M=m+1,_=m+2;r=tc(this,o,t,i,l,h,u,v,M,_),r&&(r.faceIndex=Math.floor(m/3),e.push(r))}}}};function mx(n,t,e,i,r,s,o,a){let c;if(t.side===rn?c=i.intersectTriangle(o,s,r,!0,a):c=i.intersectTriangle(r,s,o,t.side===xi,a),c===null)return null;Qa.copy(a),Qa.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(Qa);return l<e.near||l>e.far?null:{distance:l,point:Qa.clone(),object:n}}function tc(n,t,e,i,r,s,o,a,c,l){n.getVertexPosition(a,$a),n.getVertexPosition(c,Ja),n.getVertexPosition(l,Ka);let h=mx(n,t,e,i,$a,Ja,Ka,Rd);if(h){let u=new U;mi.getBarycoord(Rd,$a,Ja,Ka,u),r&&(h.uv=mi.getInterpolatedAttribute(r,a,c,l,u,new Dt)),s&&(h.uv1=mi.getInterpolatedAttribute(s,a,c,l,u,new Dt)),o&&(h.normal=mi.getInterpolatedAttribute(o,a,c,l,u,new U),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new U,materialIndex:0};mi.getNormal($a,Ja,Ka,d.normal),h.face=d,h.barycoord=u}return h}var He=class n extends oe{constructor(t=1,e=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let c=[],l=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,i,e,t,o,s,0),g("z","y","x",1,-1,i,e,-t,o,s,1),g("x","z","y",1,1,t,i,e,r,o,2),g("x","z","y",1,-1,t,i,-e,r,o,3),g("x","y","z",1,-1,t,e,i,r,s,4),g("x","y","z",-1,-1,t,e,-i,r,s,5),this.setIndex(c),this.setAttribute("position",new kt(l,3)),this.setAttribute("normal",new kt(h,3)),this.setAttribute("uv",new kt(u,2));function g(x,m,p,v,M,_,E,b,T,C,y){let w=_/T,R=E/C,P=_/2,F=E/2,L=b/2,B=T+1,z=C+1,q=0,H=0,tt=new U;for(let at=0;at<z;at++){let xt=at*R-F;for(let It=0;It<B;It++){let Jt=It*w-P;tt[x]=Jt*v,tt[m]=xt*M,tt[p]=L,l.push(tt.x,tt.y,tt.z),tt[x]=0,tt[m]=0,tt[p]=b>0?1:-1,h.push(tt.x,tt.y,tt.z),u.push(It/T),u.push(1-at/C),q+=1}}for(let at=0;at<C;at++)for(let xt=0;xt<T;xt++){let It=d+xt+B*at,Jt=d+xt+B*(at+1),le=d+(xt+1)+B*(at+1),Yt=d+(xt+1)+B*at;c.push(It,Jt,Yt),c.push(Jt,le,Yt),H+=6}a.addGroup(f,H,y),f+=H,d+=q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Mr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let r=n[e][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=r.clone():Array.isArray(r)?t[e][i]=r.slice():t[e][i]=r}}return t}function Ke(n){let t={};for(let e=0;e<n.length;e++){let i=Mr(n[e]);for(let r in i)t[r]=i[r]}return t}function gx(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function uu(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Kt.workingColorSpace}var Pp={clone:Mr,merge:Ke},xx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,yx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ue=class extends Kn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=xx,this.fragmentShader=yx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Mr(t.uniforms),this.uniformsGroups=gx(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?e.uniforms[r]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[r]={type:"m4",value:o.toArray()}:e.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},To=class extends _e{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new me,this.projectionMatrix=new me,this.projectionMatrixInverse=new me,this.coordinateSystem=Nn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ki=new U,Id=new Dt,Pd=new Dt,Ve=class extends To{constructor(t=50,e=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=mc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ph*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return mc*2*Math.atan(Math.tan(ph*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){ki.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ki.x,ki.y).multiplyScalar(-t/ki.z),ki.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ki.x,ki.y).multiplyScalar(-t/ki.z)}getViewSize(t,e){return this.getViewBounds(t,Id,Pd),e.subVectors(Pd,Id)}setViewOffset(t,e,i,r,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ph*.5*this.fov)/this.zoom,i=2*e,r=this.aspect*i,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/c,e-=o.offsetY*i/l,r*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},hs=-90,us=1,_c=class extends _e{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Ve(hs,us,t,e);r.layers=this.layers,this.add(r);let s=new Ve(hs,us,t,e);s.layers=this.layers,this.add(s);let o=new Ve(hs,us,t,e);o.layers=this.layers,this.add(o);let a=new Ve(hs,us,t,e);a.layers=this.layers,this.add(a);let c=new Ve(hs,us,t,e);c.layers=this.layers,this.add(c);let l=new Ve(hs,us,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,r,s,o,a,c]=e;for(let l of e)this.remove(l);if(t===Nn)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===yo)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,c,l,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,r),t.render(e,s),t.setRenderTarget(i,1,r),t.render(e,o),t.setRenderTarget(i,2,r),t.render(e,a),t.setRenderTarget(i,3,r),t.render(e,c),t.setRenderTarget(i,4,r),t.render(e,l),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,r),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Eo=class extends nn{constructor(t=[],e=_r,i,r,s,o,a,c,l,h){super(t,e,i,r,s,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},vc=class extends En{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},r=[i,i,i,i,i,i];this.texture=new Eo(r),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new He(5,5,5),s=new Ue({name:"CubemapFromEquirect",uniforms:Mr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:rn,blending:wi});s.uniforms.tEquirect.value=e;let o=new Nt(r,s),a=e.minFilter;return e.minFilter===Zi&&(e.minFilter=Ge),new _c(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,r=!0){let s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,r);t.setRenderTarget(s)}},Ot=class extends _e{constructor(){super(),this.isGroup=!0,this.type="Group"}},_x={type:"move"},ws=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ot,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ot,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ot,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let r=null,s=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,i),p=this._getHandJoint(l,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;l.inputState.pinching&&d>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(r=e.getPose(t.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(_x)))}return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Ot;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}};var Ao=class extends _e{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Fn,this.environmentIntensity=1,this.environmentRotation=new Fn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Co=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=pc,this.updateRanges=[],this.version=0,this.uuid=Gi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let r=0,s=this.stride;r<s;r++)this.array[t+r]=e.array[i+r];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Gi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Gi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},tn=new U,bs=class n{constructor(t,e,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)tn.fromBufferAttribute(this,e),tn.applyMatrix4(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)tn.fromBufferAttribute(this,e),tn.applyNormalMatrix(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)tn.fromBufferAttribute(this,e),tn.transformDirection(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=$n(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=ue(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=ue(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ue(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ue(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ue(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=$n(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=$n(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=$n(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=$n(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=ue(e,this.array),i=ue(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ue(e,this.array),i=ue(i,this.array),r=ue(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=r,this}setXYZW(t,e,i,r,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ue(e,this.array),i=ue(i,this.array),r=ue(r,this.array),s=ue(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=r,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[r+s])}return new se(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Wi=class extends Kn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new wt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},fs,lo=new U,ds=new U,ps=new U,ms=new Dt,ho=new Dt,Dp=new me,ec=new U,uo=new U,nc=new U,Dd=new Dt,Fh=new Dt,Ld=new Dt,jn=class extends _e{constructor(t=new Wi){if(super(),this.isSprite=!0,this.type="Sprite",fs===void 0){fs=new oe;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Co(e,5);fs.setIndex([0,1,2,0,2,3]),fs.setAttribute("position",new bs(i,3,0,!1)),fs.setAttribute("uv",new bs(i,2,3,!1))}this.geometry=fs,this.material=t,this.center=new Dt(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ds.setFromMatrixScale(this.matrixWorld),Dp.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ps.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ds.multiplyScalar(-ps.z);let i=this.material.rotation,r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));let o=this.center;ic(ec.set(-.5,-.5,0),ps,o,ds,r,s),ic(uo.set(.5,-.5,0),ps,o,ds,r,s),ic(nc.set(.5,.5,0),ps,o,ds,r,s),Dd.set(0,0),Fh.set(1,0),Ld.set(1,1);let a=t.ray.intersectTriangle(ec,uo,nc,!1,lo);if(a===null&&(ic(uo.set(-.5,.5,0),ps,o,ds,r,s),Fh.set(0,1),a=t.ray.intersectTriangle(ec,nc,uo,!1,lo),a===null))return;let c=t.ray.origin.distanceTo(lo);c<t.near||c>t.far||e.push({distance:c,point:lo.clone(),uv:mi.getInterpolation(lo,ec,uo,nc,Dd,Fh,Ld,new Dt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function ic(n,t,e,i,r,s){ms.subVectors(n,e).addScalar(.5).multiply(i),r!==void 0?(ho.x=s*ms.x-r*ms.y,ho.y=r*ms.x+s*ms.y):ho.copy(ms),n.copy(t),n.x+=ho.x,n.y+=ho.y,n.applyMatrix4(Dp)}var Qn=class extends nn{constructor(t=null,e=1,i=1,r,s,o,a,c,l=ln,h=ln,u,d){super(null,o,a,c,l,h,r,s,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ss=class extends se{constructor(t,e,i,r=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},gs=new me,Ud=new me,rc=[],Nd=new Jn,vx=new me,fo=new Nt,po=new _i,vi=class extends Nt{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ss(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,vx)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Jn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,gs),Nd.copy(t.boundingBox).applyMatrix4(gs),this.boundingBox.union(Nd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new _i),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,gs),po.copy(t.boundingSphere).applyMatrix4(gs),this.boundingSphere.union(po)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=t*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(t,e){let i=this.matrixWorld,r=this.count;if(fo.geometry=this.geometry,fo.material=this.material,fo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),po.copy(this.boundingSphere),po.applyMatrix4(i),t.ray.intersectsSphere(po)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,gs),Ud.multiplyMatrices(i,gs),fo.matrixWorld=Ud,fo.raycast(t,rc);for(let o=0,a=rc.length;o<a;o++){let c=rc[o];c.instanceId=s,c.object=this,e.push(c)}rc.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Ss(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Qn(new Float32Array(r*this.count),r,this.count,Zc,On));let s=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=r*t;s[c]=a,s.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},zh=new U,Mx=new U,wx=new Vt,Zn=class{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,r){return this.normal.set(t,e,i),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let r=zh.subVectors(i,e).cross(Mx.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(zh),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let s=-(t.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:e.copy(t.start).addScaledVector(i,s)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||wx.getNormalMatrix(t),r=this.coplanarPoint(zh).applyMatrix4(t),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},ur=new _i,bx=new Dt(.5,.5),sc=new U,Ts=class{constructor(t=new Zn,e=new Zn,i=new Zn,r=new Zn,s=new Zn,o=new Zn){this.planes=[t,e,i,r,s,o]}set(t,e,i,r,s,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Nn,i=!1){let r=this.planes,s=t.elements,o=s[0],a=s[1],c=s[2],l=s[3],h=s[4],u=s[5],d=s[6],f=s[7],g=s[8],x=s[9],m=s[10],p=s[11],v=s[12],M=s[13],_=s[14],E=s[15];if(r[0].setComponents(l-o,f-h,p-g,E-v).normalize(),r[1].setComponents(l+o,f+h,p+g,E+v).normalize(),r[2].setComponents(l+a,f+u,p+x,E+M).normalize(),r[3].setComponents(l-a,f-u,p-x,E-M).normalize(),i)r[4].setComponents(c,d,m,_).normalize(),r[5].setComponents(l-c,f-d,p-m,E-_).normalize();else if(r[4].setComponents(l-c,f-d,p-m,E-_).normalize(),e===Nn)r[5].setComponents(l+c,f+d,p+m,E+_).normalize();else if(e===yo)r[5].setComponents(c,d,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ur.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ur.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ur)}intersectsSprite(t){ur.center.set(0,0,0);let e=bx.distanceTo(t.center);return ur.radius=.7071067811865476+e,ur.applyMatrix4(t.matrixWorld),this.intersectsSphere(ur)}intersectsSphere(t){let e=this.planes,i=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let r=e[i];if(sc.x=r.normal.x>0?t.max.x:t.min.x,sc.y=r.normal.y>0?t.max.y:t.min.y,sc.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(sc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Mc=class extends Kn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new wt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Fd=new me,Wh=new Mo,oc=new _i,ac=new U,Ro=class extends _e{constructor(t=new oe,e=new Mc){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let i=this.geometry,r=this.matrixWorld,s=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),oc.copy(i.boundingSphere),oc.applyMatrix4(r),oc.radius+=s,t.ray.intersectsSphere(oc)===!1)return;Fd.copy(r).invert(),Wh.copy(t.ray).applyMatrix4(Fd);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=i.index,u=i.attributes.position;if(l!==null){let d=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let g=d,x=f;g<x;g++){let m=l.getX(g);ac.fromBufferAttribute(u,m),zd(ac,m,c,r,t,e,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let g=d,x=f;g<x;g++)ac.fromBufferAttribute(u,g),zd(ac,g,c,r,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let r=e[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function zd(n,t,e,i,r,s,o){let a=Wh.distanceSqToPoint(n);if(a<e){let c=new U;Wh.closestPointToPoint(n,c),c.applyMatrix4(i);let l=r.ray.origin.distanceTo(c);if(l<r.near||l>r.far)return;s.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Mi=class extends nn{constructor(t,e,i,r,s,o,a,c,l){super(t,e,i,r,s,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Io=class extends nn{constructor(t,e,i=$i,r,s,o,a=ln,c=ln,l,h=_s,u=1){if(h!==_s&&h!==Ds)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,r,s,o,a,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ms(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Po=class extends nn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var gr=class n extends oe{constructor(t=1,e=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:r},e=Math.max(3,e);let s=[],o=[],a=[],c=[],l=new U,h=new Dt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=i+u/e*r;l.x=t*Math.cos(f),l.y=t*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new kt(o,3)),this.setAttribute("normal",new kt(a,3)),this.setAttribute("uv",new kt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ve=class n extends oe{constructor(t=1,e=1,i=1,r=32,s=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:c};let l=this;r=Math.floor(r),s=Math.floor(s);let h=[],u=[],d=[],f=[],g=0,x=[],m=i/2,p=0;v(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new kt(u,3)),this.setAttribute("normal",new kt(d,3)),this.setAttribute("uv",new kt(f,2));function v(){let _=new U,E=new U,b=0,T=(e-t)/i;for(let C=0;C<=s;C++){let y=[],w=C/s,R=w*(e-t)+t;for(let P=0;P<=r;P++){let F=P/r,L=F*c+a,B=Math.sin(L),z=Math.cos(L);E.x=R*B,E.y=-w*i+m,E.z=R*z,u.push(E.x,E.y,E.z),_.set(B,T,z).normalize(),d.push(_.x,_.y,_.z),f.push(F,1-w),y.push(g++)}x.push(y)}for(let C=0;C<r;C++)for(let y=0;y<s;y++){let w=x[y][C],R=x[y+1][C],P=x[y+1][C+1],F=x[y][C+1];(t>0||y!==0)&&(h.push(w,R,F),b+=3),(e>0||y!==s-1)&&(h.push(R,P,F),b+=3)}l.addGroup(p,b,0),p+=b}function M(_){let E=g,b=new Dt,T=new U,C=0,y=_===!0?t:e,w=_===!0?1:-1;for(let P=1;P<=r;P++)u.push(0,m*w,0),d.push(0,w,0),f.push(.5,.5),g++;let R=g;for(let P=0;P<=r;P++){let L=P/r*c+a,B=Math.cos(L),z=Math.sin(L);T.x=y*z,T.y=m*w,T.z=y*B,u.push(T.x,T.y,T.z),d.push(0,w,0),b.x=B*.5+.5,b.y=z*.5*w+.5,f.push(b.x,b.y),g++}for(let P=0;P<r;P++){let F=E+P,L=R+P;_===!0?h.push(L,L+1,F):h.push(L+1,L,F),C+=3}l.addGroup(p,C,_===!0?1:2),p+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Es=class n extends ve{constructor(t=1,e=1,i=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,t,e,i,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Do=class n extends oe{constructor(t=[],e=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:r};let s=[],o=[];a(r),l(i),h(),this.setAttribute("position",new kt(s,3)),this.setAttribute("normal",new kt(s.slice(),3)),this.setAttribute("uv",new kt(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let M=new U,_=new U,E=new U;for(let b=0;b<e.length;b+=3)f(e[b+0],M),f(e[b+1],_),f(e[b+2],E),c(M,_,E,v)}function c(v,M,_,E){let b=E+1,T=[];for(let C=0;C<=b;C++){T[C]=[];let y=v.clone().lerp(_,C/b),w=M.clone().lerp(_,C/b),R=b-C;for(let P=0;P<=R;P++)P===0&&C===b?T[C][P]=y:T[C][P]=y.clone().lerp(w,P/R)}for(let C=0;C<b;C++)for(let y=0;y<2*(b-C)-1;y++){let w=Math.floor(y/2);y%2===0?(d(T[C][w+1]),d(T[C+1][w]),d(T[C][w])):(d(T[C][w+1]),d(T[C+1][w+1]),d(T[C+1][w]))}}function l(v){let M=new U;for(let _=0;_<s.length;_+=3)M.x=s[_+0],M.y=s[_+1],M.z=s[_+2],M.normalize().multiplyScalar(v),s[_+0]=M.x,s[_+1]=M.y,s[_+2]=M.z}function h(){let v=new U;for(let M=0;M<s.length;M+=3){v.x=s[M+0],v.y=s[M+1],v.z=s[M+2];let _=m(v)/2/Math.PI+.5,E=p(v)/Math.PI+.5;o.push(_,1-E)}g(),u()}function u(){for(let v=0;v<o.length;v+=6){let M=o[v+0],_=o[v+2],E=o[v+4],b=Math.max(M,_,E),T=Math.min(M,_,E);b>.9&&T<.1&&(M<.2&&(o[v+0]+=1),_<.2&&(o[v+2]+=1),E<.2&&(o[v+4]+=1))}}function d(v){s.push(v.x,v.y,v.z)}function f(v,M){let _=v*3;M.x=t[_+0],M.y=t[_+1],M.z=t[_+2]}function g(){let v=new U,M=new U,_=new U,E=new U,b=new Dt,T=new Dt,C=new Dt;for(let y=0,w=0;y<s.length;y+=9,w+=6){v.set(s[y+0],s[y+1],s[y+2]),M.set(s[y+3],s[y+4],s[y+5]),_.set(s[y+6],s[y+7],s[y+8]),b.set(o[w+0],o[w+1]),T.set(o[w+2],o[w+3]),C.set(o[w+4],o[w+5]),E.copy(v).add(M).add(_).divideScalar(3);let R=m(E);x(b,w+0,v,R),x(T,w+2,M,R),x(C,w+4,_,R)}}function x(v,M,_,E){E<0&&v.x===1&&(o[M]=v.x-1),_.x===0&&_.z===0&&(o[M]=E/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.details)}},Lo=class n extends Do{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,r=1/i,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-i,0,-r,i,0,r,-i,0,r,i,-r,-i,0,-r,i,0,r,-i,0,r,i,0,-i,0,-r,i,0,-r,-i,0,r,i,0,r],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var Uo=class n extends Do{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var _n=class n extends oe{constructor(t=1,e=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:r};let s=t/2,o=e/2,a=Math.floor(i),c=Math.floor(r),l=a+1,h=c+1,u=t/a,d=e/c,f=[],g=[],x=[],m=[];for(let p=0;p<h;p++){let v=p*d-o;for(let M=0;M<l;M++){let _=M*u-s;g.push(_,-v,0),x.push(0,0,1),m.push(M/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let v=0;v<a;v++){let M=v+l*p,_=v+l*(p+1),E=v+1+l*(p+1),b=v+1+l*p;f.push(M,_,b),f.push(_,E,b)}this.setIndex(f),this.setAttribute("position",new kt(g,3)),this.setAttribute("normal",new kt(x,3)),this.setAttribute("uv",new kt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},No=class n extends oe{constructor(t=.5,e=1,i=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:o},i=Math.max(3,i),r=Math.max(1,r);let a=[],c=[],l=[],h=[],u=t,d=(e-t)/r,f=new U,g=new Dt;for(let x=0;x<=r;x++){for(let m=0;m<=i;m++){let p=s+m/i*o;f.x=u*Math.cos(p),f.y=u*Math.sin(p),c.push(f.x,f.y,f.z),l.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,h.push(g.x,g.y)}u+=d}for(let x=0;x<r;x++){let m=x*(i+1);for(let p=0;p<i;p++){let v=p+m,M=v,_=v+i+1,E=v+i+2,b=v+1;a.push(M,_,b),a.push(_,E,b)}}this.setIndex(a),this.setAttribute("position",new kt(c,3)),this.setAttribute("normal",new kt(l,3)),this.setAttribute("uv",new kt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var We=class n extends oe{constructor(t=1,e=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new U,d=new U,f=[],g=[],x=[],m=[];for(let p=0;p<=i;p++){let v=[],M=p/i,_=0;p===0&&o===0?_=.5/e:p===i&&c===Math.PI&&(_=-.5/e);for(let E=0;E<=e;E++){let b=E/e;u.x=-t*Math.cos(r+b*s)*Math.sin(o+M*a),u.y=t*Math.cos(o+M*a),u.z=t*Math.sin(r+b*s)*Math.sin(o+M*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),m.push(b+_,1-M),v.push(l++)}h.push(v)}for(let p=0;p<i;p++)for(let v=0;v<e;v++){let M=h[p][v+1],_=h[p][v],E=h[p+1][v],b=h[p+1][v+1];(p!==0||o>0)&&f.push(M,_,b),(p!==i-1||c<Math.PI)&&f.push(_,E,b)}this.setIndex(f),this.setAttribute("position",new kt(g,3)),this.setAttribute("normal",new kt(x,3)),this.setAttribute("uv",new kt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ge=class extends Kn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new wt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new wt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=au,this.normalScale=new Dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var wc=class extends Kn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=yp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},bc=class extends Kn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function cc(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Sx(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var xr=class{constructor(t,e,i,r){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,r=e[i],s=e[i-1];n:{t:{let o;e:{i:if(!(t<r)){for(let a=i+2;;){if(r===void 0){if(t<s)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=r,r=e[++i],t<r)break t}o=e.length;break e}if(!(t>=s)){let a=e[1];t<a&&(i=2,s=a);for(let c=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(r=s,s=e[--i-1],t>=s)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(r=e[i],s=e[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,t,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=t*r;for(let o=0;o!==r;++o)e[o]=i[s+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Sc=class extends xr{constructor(t,e,i,r){super(t,e,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:kh,endingEnd:kh}}intervalChanged_(t,e,i){let r=this.parameterPositions,s=t-2,o=t+1,a=r[s],c=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case Vh:s=t,a=2*e-i;break;case Gh:s=r.length-2,a=e+r[s]-r[s+1];break;default:s=t,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Vh:o=t,c=2*i-e;break;case Gh:o=1,c=i+r[1]-r[0];break;default:o=t-1,c=e}let l=(i-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-i),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(t,e,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(i-e)/(r-e),x=g*g,m=x*g,p=-d*m+2*d*x-d*g,v=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*g+1,M=(-1-f)*m+(1.5+f)*x+.5*g,_=f*m-f*x;for(let E=0;E!==a;++E)s[E]=p*o[h+E]+v*o[l+E]+M*o[c+E]+_*o[u+E];return s}},Tc=class extends xr{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t,e,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(i-e)/(r-e),u=1-h;for(let d=0;d!==a;++d)s[d]=o[l+d]*u+o[c+d]*h;return s}},Ec=class extends xr{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t){return this.copySampleValue_(t-1)}},vn=class{constructor(t,e,i,r){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=cc(e,this.TimeBufferType),this.values=cc(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:cc(t.times,Array),values:cc(t.values,Array)};let r=t.getInterpolation();r!==t.DefaultInterpolation&&(i.interpolation=r)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Ec(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Tc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Sc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case go:e=this.InterpolantFactoryMethodDiscrete;break;case dc:e=this.InterpolantFactoryMethodLinear;break;case lc:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return go;case this.InterpolantFactoryMethodLinear:return dc;case this.InterpolantFactoryMethodSmooth:return lc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,r=e.length;i!==r;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,r=e.length;i!==r;++i)e[i]*=t}return this}trim(t,e){let i=this.times,r=i.length,s=0,o=r-1;for(;s!==r&&i[s]<t;)++s;for(;o!==-1&&i[o]>e;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,r=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==s;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(r!==void 0&&Sx(r))for(let a=0,c=r.length;a!==c;++a){let l=r[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===lc,s=t.length-1,o=1;for(let a=1;a<s;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(r)c=!0;else{let u=a*i,d=u-i,f=u+i;for(let g=0;g!==i;++g){let x=e[u+g];if(x!==e[d+g]||x!==e[f+g]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*i,d=o*i;for(let f=0;f!==i;++f)e[d+f]=e[u+f]}++o}}if(s>0){t[o]=t[s];for(let a=s*i,c=o*i,l=0;l!==i;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,r=new i(this.name,t,e);return r.createInterpolant=this.createInterpolant,r}};vn.prototype.ValueTypeName="";vn.prototype.TimeBufferType=Float32Array;vn.prototype.ValueBufferType=Float32Array;vn.prototype.DefaultInterpolation=dc;var Xi=class extends vn{constructor(t,e,i){super(t,e,i)}};Xi.prototype.ValueTypeName="bool";Xi.prototype.ValueBufferType=Array;Xi.prototype.DefaultInterpolation=go;Xi.prototype.InterpolantFactoryMethodLinear=void 0;Xi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ac=class extends vn{constructor(t,e,i,r){super(t,e,i,r)}};Ac.prototype.ValueTypeName="color";var Cc=class extends vn{constructor(t,e,i,r){super(t,e,i,r)}};Cc.prototype.ValueTypeName="number";var Rc=class extends xr{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t,e,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-e)/(r-e),l=t*a;for(let h=l+a;l!==h;l+=4)yn.slerpFlat(s,0,o,l-a,o,l,c);return s}},Fo=class extends vn{constructor(t,e,i,r){super(t,e,i,r)}InterpolantFactoryMethodLinear(t){return new Rc(this.times,this.values,this.getValueSize(),t)}};Fo.prototype.ValueTypeName="quaternion";Fo.prototype.InterpolantFactoryMethodSmooth=void 0;var qi=class extends vn{constructor(t,e,i){super(t,e,i)}};qi.prototype.ValueTypeName="string";qi.prototype.ValueBufferType=Array;qi.prototype.DefaultInterpolation=go;qi.prototype.InterpolantFactoryMethodLinear=void 0;qi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ic=class extends vn{constructor(t,e,i,r){super(t,e,i,r)}};Ic.prototype.ValueTypeName="vector";var Pc=class{constructor(t,e,i){let r=this,s=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){a++,s===!1&&r.onStart!==void 0&&r.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],g=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Lp=new Pc,Dc=class{constructor(t){this.manager=t!==void 0?t:Lp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(r,s){i.load(t,r,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Dc.DEFAULT_MATERIAL_NAME="__DEFAULT";var As=class extends _e{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new wt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},zo=class extends As{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(_e.DEFAULT_UP),this.updateMatrix(),this.groundColor=new wt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Oh=new me,Od=new U,Bd=new U,Lc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Dt(512,512),this.mapType=zn,this.map=null,this.mapPass=null,this.matrix=new me,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ts,this._frameExtents=new Dt(1,1),this._viewportCount=1,this._viewports=[new te(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;Od.setFromMatrixPosition(t.matrixWorld),e.position.copy(Od),Bd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Bd),e.updateMatrixWorld(),Oh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Oh,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Oh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var kd=new me,mo=new U,Bh=new U,Xh=class extends Lc{constructor(){super(new Ve(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Dt(4,2),this._viewportCount=6,this._viewports=[new te(2,1,1,1),new te(0,1,1,1),new te(3,1,1,1),new te(1,1,1,1),new te(3,0,1,1),new te(1,0,1,1)],this._cubeDirections=[new U(1,0,0),new U(-1,0,0),new U(0,0,1),new U(0,0,-1),new U(0,1,0),new U(0,-1,0)],this._cubeUps=[new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,0,1),new U(0,0,-1)]}updateMatrices(t,e=0){let i=this.camera,r=this.matrix,s=t.distance||i.far;s!==i.far&&(i.far=s,i.updateProjectionMatrix()),mo.setFromMatrixPosition(t.matrixWorld),i.position.copy(mo),Bh.copy(i.position),Bh.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(Bh),i.updateMatrixWorld(),r.makeTranslation(-mo.x,-mo.y,-mo.z),kd.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(kd,i.coordinateSystem,i.reversedDepth)}},yr=class extends As{constructor(t,e,i=0,r=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new Xh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Oo=class extends To{constructor(t=-1,e=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-t,o=i+t,a=r+e,c=r-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},qh=class extends Lc{constructor(){super(new Oo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Cs=class extends As{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(_e.DEFAULT_UP),this.updateMatrix(),this.target=new _e,this.shadow=new qh}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Uc=class extends Ve{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var fu="\\[\\]\\.:\\/",Tx=new RegExp("["+fu+"]","g"),du="[^"+fu+"]",Ex="[^"+fu.replace("\\.","")+"]",Ax=/((?:WC+[\/:])*)/.source.replace("WC",du),Cx=/(WCOD+)?/.source.replace("WCOD",Ex),Rx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",du),Ix=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",du),Px=new RegExp("^"+Ax+Cx+Rx+Ix+"$"),Dx=["material","materials","bones","map"],Yh=class{constructor(t,e,i){let r=i||we.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,r)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},we=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Tx,"")}static parseTrackName(t){let e=Px.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);Dx.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===e||a.uuid===e)return a;let c=i(a.children);if(c)return c}return null},r=i(t.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)t[e++]=i[r]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,r=e.propertyName,s=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[r];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};we.Composite=Yh;we.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};we.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};we.prototype.GetterByBindingType=[we.prototype._getValue_direct,we.prototype._getValue_array,we.prototype._getValue_arrayElement,we.prototype._getValue_toArray];we.prototype.SetterByBindingTypeAndVersioning=[[we.prototype._setValue_direct,we.prototype._setValue_direct_setNeedsUpdate,we.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[we.prototype._setValue_array,we.prototype._setValue_array_setNeedsUpdate,we.prototype._setValue_array_setMatrixWorldNeedsUpdate],[we.prototype._setValue_arrayElement,we.prototype._setValue_arrayElement_setNeedsUpdate,we.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[we.prototype._setValue_fromArray,we.prototype._setValue_fromArray_setNeedsUpdate,we.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Rb=new Float32Array(1);function pu(n,t,e,i){let r=Lx(i);switch(e){case ru:return n*t;case Zc:return n*t/r.components*r.byteLength;case $c:return n*t/r.components*r.byteLength;case ou:return n*t*2/r.components*r.byteLength;case Jc:return n*t*2/r.components*r.byteLength;case su:return n*t*3/r.components*r.byteLength;case An:return n*t*4/r.components*r.byteLength;case Kc:return n*t*4/r.components*r.byteLength;case Go:case Ho:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Wo:case Xo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Qc:case el:return Math.max(n,16)*Math.max(t,8)/4;case jc:case tl:return Math.max(n,8)*Math.max(t,8)/2;case nl:case il:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case rl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case sl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ol:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case al:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case cl:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case ll:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case hl:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case ul:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case fl:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case dl:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case pl:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case ml:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case gl:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case xl:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case yl:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case _l:case vl:case Ml:return Math.ceil(n/4)*Math.ceil(t/4)*16;case wl:case bl:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Sl:case Tl:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Lx(n){switch(n){case zn:case tu:return{byteLength:1,components:1};case Rs:case eu:case Is:return{byteLength:2,components:1};case qc:case Yc:return{byteLength:2,components:4};case $i:case Xc:case On:return{byteLength:4,components:1};case nu:case iu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function im(){let n=null,t=!1,e=null,i=null;function r(s,o){e(s,o),i=n.requestAnimationFrame(r)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(r),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){n=s}}}function Ox(n){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,u=l.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=n.SHORT;else if(l instanceof Uint32Array)f=n.UNSIGNED_INT;else if(l instanceof Int32Array)f=n.INT;else if(l instanceof Int8Array)f=n.BYTE;else if(l instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,c,l){let h=c.array,u=c.updateRanges;if(n.bindBuffer(l,a),u.length===0)n.bufferSubData(l,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){let g=u[d],x=u[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){let x=u[f];n.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(n.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:r,remove:s,update:o}}var Bx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,kx=`#ifdef USE_ALPHAHASH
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
#endif`,Vx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Gx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Hx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Wx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Xx=`#ifdef USE_AOMAP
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
#endif`,qx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Yx=`#ifdef USE_BATCHING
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
#endif`,Zx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,$x=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Jx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Kx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,jx=`#ifdef USE_IRIDESCENCE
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
#endif`,Qx=`#ifdef USE_BUMPMAP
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
#endif`,ty=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ey=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ny=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,iy=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ry=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,sy=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,oy=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,ay=`#if defined( USE_COLOR_ALPHA )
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
#endif`,cy=`#define PI 3.141592653589793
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
} // validated`,ly=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,hy=`vec3 transformedNormal = objectNormal;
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
#endif`,uy=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,fy=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,dy=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,py=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,my="gl_FragColor = linearToOutputTexel( gl_FragColor );",gy=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,xy=`#ifdef USE_ENVMAP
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
#endif`,yy=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,_y=`#ifdef USE_ENVMAP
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
#endif`,vy=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,My=`#ifdef USE_ENVMAP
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
#endif`,wy=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,by=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Sy=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ty=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ey=`#ifdef USE_GRADIENTMAP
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
}`,Ay=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Cy=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ry=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Iy=`uniform bool receiveShadow;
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
#endif`,Py=`#ifdef USE_ENVMAP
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
#endif`,Dy=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ly=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Uy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ny=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Fy=`PhysicalMaterial material;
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
#endif`,zy=`struct PhysicalMaterial {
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
}`,Oy=`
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
#endif`,By=`#if defined( RE_IndirectDiffuse )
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
#endif`,ky=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Vy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Gy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Hy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Xy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,qy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Yy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Zy=`#if defined( USE_POINTS_UV )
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
#endif`,$y=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Jy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ky=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,jy=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Qy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,t_=`#ifdef USE_MORPHTARGETS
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
#endif`,e_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,n_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,i_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,r_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,s_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,o_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,a_=`#ifdef USE_NORMALMAP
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
#endif`,c_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,l_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,h_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,u_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,f_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,d_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,p_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,m_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,g_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,x_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,y_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,__=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,v_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,M_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,w_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,b_=`float getShadowMask() {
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
}`,S_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,T_=`#ifdef USE_SKINNING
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
#endif`,E_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,A_=`#ifdef USE_SKINNING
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
#endif`,C_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,R_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,I_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,P_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,D_=`#ifdef USE_TRANSMISSION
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
#endif`,L_=`#ifdef USE_TRANSMISSION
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
#endif`,U_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,N_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,F_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,z_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,O_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,B_=`uniform sampler2D t2D;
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
}`,k_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,V_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,G_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,H_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,W_=`#include <common>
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
}`,X_=`#if DEPTH_PACKING == 3200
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
}`,q_=`#define DISTANCE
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
}`,Y_=`#define DISTANCE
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
}`,Z_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,$_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,J_=`uniform float scale;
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
}`,K_=`uniform vec3 diffuse;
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
}`,j_=`#include <common>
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
}`,Q_=`uniform vec3 diffuse;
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
}`,tv=`#define LAMBERT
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
}`,ev=`#define LAMBERT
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
}`,nv=`#define MATCAP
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
}`,iv=`#define MATCAP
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
}`,rv=`#define NORMAL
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
}`,sv=`#define NORMAL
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
}`,ov=`#define PHONG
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
}`,av=`#define PHONG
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
}`,cv=`#define STANDARD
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
}`,lv=`#define STANDARD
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
}`,hv=`#define TOON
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
}`,uv=`#define TOON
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
}`,fv=`uniform float size;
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
}`,dv=`uniform vec3 diffuse;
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
}`,pv=`#include <common>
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
}`,mv=`uniform vec3 color;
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
}`,gv=`uniform float rotation;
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
}`,xv=`uniform vec3 diffuse;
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
}`,Wt={alphahash_fragment:Bx,alphahash_pars_fragment:kx,alphamap_fragment:Vx,alphamap_pars_fragment:Gx,alphatest_fragment:Hx,alphatest_pars_fragment:Wx,aomap_fragment:Xx,aomap_pars_fragment:qx,batching_pars_vertex:Yx,batching_vertex:Zx,begin_vertex:$x,beginnormal_vertex:Jx,bsdfs:Kx,iridescence_fragment:jx,bumpmap_pars_fragment:Qx,clipping_planes_fragment:ty,clipping_planes_pars_fragment:ey,clipping_planes_pars_vertex:ny,clipping_planes_vertex:iy,color_fragment:ry,color_pars_fragment:sy,color_pars_vertex:oy,color_vertex:ay,common:cy,cube_uv_reflection_fragment:ly,defaultnormal_vertex:hy,displacementmap_pars_vertex:uy,displacementmap_vertex:fy,emissivemap_fragment:dy,emissivemap_pars_fragment:py,colorspace_fragment:my,colorspace_pars_fragment:gy,envmap_fragment:xy,envmap_common_pars_fragment:yy,envmap_pars_fragment:_y,envmap_pars_vertex:vy,envmap_physical_pars_fragment:Py,envmap_vertex:My,fog_vertex:wy,fog_pars_vertex:by,fog_fragment:Sy,fog_pars_fragment:Ty,gradientmap_pars_fragment:Ey,lightmap_pars_fragment:Ay,lights_lambert_fragment:Cy,lights_lambert_pars_fragment:Ry,lights_pars_begin:Iy,lights_toon_fragment:Dy,lights_toon_pars_fragment:Ly,lights_phong_fragment:Uy,lights_phong_pars_fragment:Ny,lights_physical_fragment:Fy,lights_physical_pars_fragment:zy,lights_fragment_begin:Oy,lights_fragment_maps:By,lights_fragment_end:ky,logdepthbuf_fragment:Vy,logdepthbuf_pars_fragment:Gy,logdepthbuf_pars_vertex:Hy,logdepthbuf_vertex:Wy,map_fragment:Xy,map_pars_fragment:qy,map_particle_fragment:Yy,map_particle_pars_fragment:Zy,metalnessmap_fragment:$y,metalnessmap_pars_fragment:Jy,morphinstance_vertex:Ky,morphcolor_vertex:jy,morphnormal_vertex:Qy,morphtarget_pars_vertex:t_,morphtarget_vertex:e_,normal_fragment_begin:n_,normal_fragment_maps:i_,normal_pars_fragment:r_,normal_pars_vertex:s_,normal_vertex:o_,normalmap_pars_fragment:a_,clearcoat_normal_fragment_begin:c_,clearcoat_normal_fragment_maps:l_,clearcoat_pars_fragment:h_,iridescence_pars_fragment:u_,opaque_fragment:f_,packing:d_,premultiplied_alpha_fragment:p_,project_vertex:m_,dithering_fragment:g_,dithering_pars_fragment:x_,roughnessmap_fragment:y_,roughnessmap_pars_fragment:__,shadowmap_pars_fragment:v_,shadowmap_pars_vertex:M_,shadowmap_vertex:w_,shadowmask_pars_fragment:b_,skinbase_vertex:S_,skinning_pars_vertex:T_,skinning_vertex:E_,skinnormal_vertex:A_,specularmap_fragment:C_,specularmap_pars_fragment:R_,tonemapping_fragment:I_,tonemapping_pars_fragment:P_,transmission_fragment:D_,transmission_pars_fragment:L_,uv_pars_fragment:U_,uv_pars_vertex:N_,uv_vertex:F_,worldpos_vertex:z_,background_vert:O_,background_frag:B_,backgroundCube_vert:k_,backgroundCube_frag:V_,cube_vert:G_,cube_frag:H_,depth_vert:W_,depth_frag:X_,distanceRGBA_vert:q_,distanceRGBA_frag:Y_,equirect_vert:Z_,equirect_frag:$_,linedashed_vert:J_,linedashed_frag:K_,meshbasic_vert:j_,meshbasic_frag:Q_,meshlambert_vert:tv,meshlambert_frag:ev,meshmatcap_vert:nv,meshmatcap_frag:iv,meshnormal_vert:rv,meshnormal_frag:sv,meshphong_vert:ov,meshphong_frag:av,meshphysical_vert:cv,meshphysical_frag:lv,meshtoon_vert:hv,meshtoon_frag:uv,points_vert:fv,points_frag:dv,shadow_vert:pv,shadow_frag:mv,sprite_vert:gv,sprite_frag:xv},lt={common:{diffuse:{value:new wt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Vt}},envmap:{envMap:{value:null},envMapRotation:{value:new Vt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Vt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Vt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Vt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Vt},normalScale:{value:new Dt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Vt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Vt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Vt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Vt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new wt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new wt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0},uvTransform:{value:new Vt}},sprite:{diffuse:{value:new wt(16777215)},opacity:{value:1},center:{value:new Dt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}}},ei={basic:{uniforms:Ke([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.fog]),vertexShader:Wt.meshbasic_vert,fragmentShader:Wt.meshbasic_frag},lambert:{uniforms:Ke([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,lt.lights,{emissive:{value:new wt(0)}}]),vertexShader:Wt.meshlambert_vert,fragmentShader:Wt.meshlambert_frag},phong:{uniforms:Ke([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,lt.lights,{emissive:{value:new wt(0)},specular:{value:new wt(1118481)},shininess:{value:30}}]),vertexShader:Wt.meshphong_vert,fragmentShader:Wt.meshphong_frag},standard:{uniforms:Ke([lt.common,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.roughnessmap,lt.metalnessmap,lt.fog,lt.lights,{emissive:{value:new wt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Wt.meshphysical_vert,fragmentShader:Wt.meshphysical_frag},toon:{uniforms:Ke([lt.common,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.gradientmap,lt.fog,lt.lights,{emissive:{value:new wt(0)}}]),vertexShader:Wt.meshtoon_vert,fragmentShader:Wt.meshtoon_frag},matcap:{uniforms:Ke([lt.common,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,{matcap:{value:null}}]),vertexShader:Wt.meshmatcap_vert,fragmentShader:Wt.meshmatcap_frag},points:{uniforms:Ke([lt.points,lt.fog]),vertexShader:Wt.points_vert,fragmentShader:Wt.points_frag},dashed:{uniforms:Ke([lt.common,lt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Wt.linedashed_vert,fragmentShader:Wt.linedashed_frag},depth:{uniforms:Ke([lt.common,lt.displacementmap]),vertexShader:Wt.depth_vert,fragmentShader:Wt.depth_frag},normal:{uniforms:Ke([lt.common,lt.bumpmap,lt.normalmap,lt.displacementmap,{opacity:{value:1}}]),vertexShader:Wt.meshnormal_vert,fragmentShader:Wt.meshnormal_frag},sprite:{uniforms:Ke([lt.sprite,lt.fog]),vertexShader:Wt.sprite_vert,fragmentShader:Wt.sprite_frag},background:{uniforms:{uvTransform:{value:new Vt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Wt.background_vert,fragmentShader:Wt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Vt}},vertexShader:Wt.backgroundCube_vert,fragmentShader:Wt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Wt.cube_vert,fragmentShader:Wt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Wt.equirect_vert,fragmentShader:Wt.equirect_frag},distanceRGBA:{uniforms:Ke([lt.common,lt.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Wt.distanceRGBA_vert,fragmentShader:Wt.distanceRGBA_frag},shadow:{uniforms:Ke([lt.lights,lt.fog,{color:{value:new wt(0)},opacity:{value:1}}]),vertexShader:Wt.shadow_vert,fragmentShader:Wt.shadow_frag}};ei.physical={uniforms:Ke([ei.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Vt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Vt},clearcoatNormalScale:{value:new Dt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Vt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Vt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Vt},sheen:{value:0},sheenColor:{value:new wt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Vt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Vt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Vt},transmissionSamplerSize:{value:new Dt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Vt},attenuationDistance:{value:0},attenuationColor:{value:new wt(0)},specularColor:{value:new wt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Vt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Vt},anisotropyVector:{value:new Dt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Vt}}]),vertexShader:Wt.meshphysical_vert,fragmentShader:Wt.meshphysical_frag};var El={r:0,b:0,g:0},wr=new Fn,yv=new me;function _v(n,t,e,i,r,s,o){let a=new wt(0),c=s===!0?0:1,l,h,u=null,d=0,f=null;function g(M){let _=M.isScene===!0?M.background:null;return _&&_.isTexture&&(_=(M.backgroundBlurriness>0?e:t).get(_)),_}function x(M){let _=!1,E=g(M);E===null?p(a,c):E&&E.isColor&&(p(E,1),_=!0);let b=n.xr.getEnvironmentBlendMode();b==="additive"?i.buffers.color.setClear(0,0,0,1,o):b==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(M,_){let E=g(_);E&&(E.isCubeTexture||E.mapping===Bo)?(h===void 0&&(h=new Nt(new He(1,1,1),new Ue({name:"BackgroundCubeMaterial",uniforms:Mr(ei.backgroundCube.uniforms),vertexShader:ei.backgroundCube.vertexShader,fragmentShader:ei.backgroundCube.fragmentShader,side:rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(b,T,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),wr.copy(_.backgroundRotation),wr.x*=-1,wr.y*=-1,wr.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(wr.y*=-1,wr.z*=-1),h.material.uniforms.envMap.value=E,h.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(yv.makeRotationFromEuler(wr)),h.material.toneMapped=Kt.getTransfer(E.colorSpace)!==re,(u!==E||d!==E.version||f!==n.toneMapping)&&(h.material.needsUpdate=!0,u=E,d=E.version,f=n.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):E&&E.isTexture&&(l===void 0&&(l=new Nt(new _n(2,2),new Ue({name:"BackgroundMaterial",uniforms:Mr(ei.background.uniforms),vertexShader:ei.background.vertexShader,fragmentShader:ei.background.fragmentShader,side:xi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=E,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=Kt.getTransfer(E.colorSpace)!==re,E.matrixAutoUpdate===!0&&E.updateMatrix(),l.material.uniforms.uvTransform.value.copy(E.matrix),(u!==E||d!==E.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,u=E,d=E.version,f=n.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function p(M,_){M.getRGB(El,uu(n)),i.buffers.color.setClear(El.r,El.g,El.b,_,o)}function v(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,_=1){a.set(M),c=_,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(M){c=M,p(a,c)},render:x,addToRenderList:m,dispose:v}}function vv(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=d(null),s=r,o=!1;function a(w,R,P,F,L){let B=!1,z=u(F,P,R);s!==z&&(s=z,l(s.object)),B=f(w,F,P,L),B&&g(w,F,P,L),L!==null&&t.update(L,n.ELEMENT_ARRAY_BUFFER),(B||o)&&(o=!1,_(w,R,P,F),L!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(L).buffer))}function c(){return n.createVertexArray()}function l(w){return n.bindVertexArray(w)}function h(w){return n.deleteVertexArray(w)}function u(w,R,P){let F=P.wireframe===!0,L=i[w.id];L===void 0&&(L={},i[w.id]=L);let B=L[R.id];B===void 0&&(B={},L[R.id]=B);let z=B[F];return z===void 0&&(z=d(c()),B[F]=z),z}function d(w){let R=[],P=[],F=[];for(let L=0;L<e;L++)R[L]=0,P[L]=0,F[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:P,attributeDivisors:F,object:w,attributes:{},index:null}}function f(w,R,P,F){let L=s.attributes,B=R.attributes,z=0,q=P.getAttributes();for(let H in q)if(q[H].location>=0){let at=L[H],xt=B[H];if(xt===void 0&&(H==="instanceMatrix"&&w.instanceMatrix&&(xt=w.instanceMatrix),H==="instanceColor"&&w.instanceColor&&(xt=w.instanceColor)),at===void 0||at.attribute!==xt||xt&&at.data!==xt.data)return!0;z++}return s.attributesNum!==z||s.index!==F}function g(w,R,P,F){let L={},B=R.attributes,z=0,q=P.getAttributes();for(let H in q)if(q[H].location>=0){let at=B[H];at===void 0&&(H==="instanceMatrix"&&w.instanceMatrix&&(at=w.instanceMatrix),H==="instanceColor"&&w.instanceColor&&(at=w.instanceColor));let xt={};xt.attribute=at,at&&at.data&&(xt.data=at.data),L[H]=xt,z++}s.attributes=L,s.attributesNum=z,s.index=F}function x(){let w=s.newAttributes;for(let R=0,P=w.length;R<P;R++)w[R]=0}function m(w){p(w,0)}function p(w,R){let P=s.newAttributes,F=s.enabledAttributes,L=s.attributeDivisors;P[w]=1,F[w]===0&&(n.enableVertexAttribArray(w),F[w]=1),L[w]!==R&&(n.vertexAttribDivisor(w,R),L[w]=R)}function v(){let w=s.newAttributes,R=s.enabledAttributes;for(let P=0,F=R.length;P<F;P++)R[P]!==w[P]&&(n.disableVertexAttribArray(P),R[P]=0)}function M(w,R,P,F,L,B,z){z===!0?n.vertexAttribIPointer(w,R,P,L,B):n.vertexAttribPointer(w,R,P,F,L,B)}function _(w,R,P,F){x();let L=F.attributes,B=P.getAttributes(),z=R.defaultAttributeValues;for(let q in B){let H=B[q];if(H.location>=0){let tt=L[q];if(tt===void 0&&(q==="instanceMatrix"&&w.instanceMatrix&&(tt=w.instanceMatrix),q==="instanceColor"&&w.instanceColor&&(tt=w.instanceColor)),tt!==void 0){let at=tt.normalized,xt=tt.itemSize,It=t.get(tt);if(It===void 0)continue;let Jt=It.buffer,le=It.type,Yt=It.bytesPerElement,$=le===n.INT||le===n.UNSIGNED_INT||tt.gpuType===Xc;if(tt.isInterleavedBufferAttribute){let K=tt.data,mt=K.stride,Ft=tt.offset;if(K.isInstancedInterleavedBuffer){for(let Et=0;Et<H.locationSize;Et++)p(H.location+Et,K.meshPerAttribute);w.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let Et=0;Et<H.locationSize;Et++)m(H.location+Et);n.bindBuffer(n.ARRAY_BUFFER,Jt);for(let Et=0;Et<H.locationSize;Et++)M(H.location+Et,xt/H.locationSize,le,at,mt*Yt,(Ft+xt/H.locationSize*Et)*Yt,$)}else{if(tt.isInstancedBufferAttribute){for(let K=0;K<H.locationSize;K++)p(H.location+K,tt.meshPerAttribute);w.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let K=0;K<H.locationSize;K++)m(H.location+K);n.bindBuffer(n.ARRAY_BUFFER,Jt);for(let K=0;K<H.locationSize;K++)M(H.location+K,xt/H.locationSize,le,at,xt*Yt,xt/H.locationSize*K*Yt,$)}}else if(z!==void 0){let at=z[q];if(at!==void 0)switch(at.length){case 2:n.vertexAttrib2fv(H.location,at);break;case 3:n.vertexAttrib3fv(H.location,at);break;case 4:n.vertexAttrib4fv(H.location,at);break;default:n.vertexAttrib1fv(H.location,at)}}}}v()}function E(){C();for(let w in i){let R=i[w];for(let P in R){let F=R[P];for(let L in F)h(F[L].object),delete F[L];delete R[P]}delete i[w]}}function b(w){if(i[w.id]===void 0)return;let R=i[w.id];for(let P in R){let F=R[P];for(let L in F)h(F[L].object),delete F[L];delete R[P]}delete i[w.id]}function T(w){for(let R in i){let P=i[R];if(P[w.id]===void 0)continue;let F=P[w.id];for(let L in F)h(F[L].object),delete F[L];delete P[w.id]}}function C(){y(),o=!0,s!==r&&(s=r,l(s.object))}function y(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:C,resetDefaultState:y,dispose:E,releaseStatesOfGeometry:b,releaseStatesOfProgram:T,initAttributes:x,enableAttribute:m,disableUnusedAttributes:v}}function Mv(n,t,e){let i;function r(l){i=l}function s(l,h){n.drawArrays(i,l,h),e.update(h,i,1)}function o(l,h,u){u!==0&&(n.drawArraysInstanced(i,l,h,u),e.update(h,i,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];e.update(f,i,1)}function c(l,h,u,d){if(u===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<l.length;g++)o(l[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(i,l,0,h,0,d,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*d[x];e.update(g,i,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function wv(n,t,e,i){let r;function s(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){let T=t.get("EXT_texture_filter_anisotropic");r=n.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(T){return!(T!==An&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){let C=T===Is&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==zn&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==On&&!C)}function c(T){if(T==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=g>0,b=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:v,maxVaryings:M,maxFragmentUniforms:_,vertexTextures:E,maxSamples:b}}function bv(n){let t=this,e=null,i=0,r=!1,s=!1,o=new Zn,a=new Vt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||r;return r=d,i=u.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=n.get(u);if(!r||g===null||g.length===0||s&&!m)s?h(null):l();else{let v=s?0:i,M=v*4,_=p.clippingState||null;c.value=_,_=h(g,d,M,f);for(let E=0;E!==M;++E)_[E]=e[E];p.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,f,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=c.value,g!==!0||m===null){let p=f+x*4,v=d.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<p)&&(m=new Float32Array(p));for(let M=0,_=f;M!==x;++M,_+=4)o.copy(u[M]).applyMatrix4(v,a),o.normal.toArray(m,_),m[_+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function Sv(n){let t=new WeakMap;function e(o,a){return a===Gc?o.mapping=_r:a===Hc&&(o.mapping=vr),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Gc||a===Hc)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new vc(c.height);return l.fromEquirectangularTexture(n,o),t.set(o,l),o.addEventListener("dispose",r),e(l.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function s(){t=new WeakMap}return{get:i,dispose:s}}var Us=4,Up=[.125,.215,.35,.446,.526,.582],Tr=20,mu=new Oo,Np=new wt,gu=null,xu=0,yu=0,_u=!1,Sr=(1+Math.sqrt(5))/2,Ls=1/Sr,Fp=[new U(-Sr,Ls,0),new U(Sr,Ls,0),new U(-Ls,0,Sr),new U(Ls,0,Sr),new U(0,Sr,-Ls),new U(0,Sr,Ls),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],Tv=new U,Rl=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,r=100,s={}){let{size:o=256,position:a=Tv}=s;gu=this._renderer.getRenderTarget(),xu=this._renderer.getActiveCubeFace(),yu=this._renderer.getActiveMipmapLevel(),_u=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,i,r,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Bp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Op(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(gu,xu,yu),this._renderer.xr.enabled=_u,t.scissorTest=!1,Al(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===_r||t.mapping===vr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),gu=this._renderer.getRenderTarget(),xu=this._renderer.getActiveCubeFace(),yu=this._renderer.getActiveMipmapLevel(),_u=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Ge,minFilter:Ge,generateMipmaps:!1,type:Is,format:An,colorSpace:mr,depthBuffer:!1},r=zp(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=zp(t,e,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Ev(s)),this._blurMaterial=Av(s,t,e)}return r}_compileMaterial(t){let e=new Nt(this._lodPlanes[0],t);this._renderer.compile(e,mu)}_sceneToCubeUV(t,e,i,r,s){let c=new Ve(90,1,e,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(Np),u.toneMapping=bi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(r),u.clearDepth(),u.setRenderTarget(null));let x=new Je({name:"PMREM.Background",side:rn,depthWrite:!1,depthTest:!1}),m=new Nt(new He,x),p=!1,v=t.background;v?v.isColor&&(x.color.copy(v),t.background=null,p=!0):(x.color.copy(Np),p=!0);for(let M=0;M<6;M++){let _=M%3;_===0?(c.up.set(0,l[M],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+h[M],s.y,s.z)):_===1?(c.up.set(0,0,l[M]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+h[M],s.z)):(c.up.set(0,l[M],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+h[M]));let E=this._cubeSize;Al(r,_*E,M>2?E:0,E,E),u.setRenderTarget(r),p&&u.render(m,c),u.render(t,c)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=f,u.autoClear=d,t.background=v}_textureToCubeUV(t,e){let i=this._renderer,r=t.mapping===_r||t.mapping===vr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Bp()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Op());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new Nt(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;let c=this._cubeSize;Al(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(o,mu)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Fp[(r-s-1)%Fp.length];this._blur(t,s-1,s,o,a)}e.autoClear=i}_blur(t,e,i,r,s){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,r,"latitudinal",s),this._halfBlur(o,t,i,i,r,"longitudinal",s)}_halfBlur(t,e,i,r,s,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Nt(this._lodPlanes[r],l),d=l.uniforms,f=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*Tr-1),x=s/g,m=isFinite(s)?1+Math.floor(h*x):Tr;m>Tr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Tr}`);let p=[],v=0;for(let T=0;T<Tr;++T){let C=T/x,y=Math.exp(-C*C/2);p.push(y),T===0?v+=y:T<m&&(v+=2*y)}for(let T=0;T<p.length;T++)p[T]=p[T]/v;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:M}=this;d.dTheta.value=g,d.mipInt.value=M-i;let _=this._sizeLods[r],E=3*_*(r>M-Us?r-M+Us:0),b=4*(this._cubeSize-_);Al(e,E,b,3*_,2*_),c.setRenderTarget(e),c.render(u,mu)}};function Ev(n){let t=[],e=[],i=[],r=n,s=n-Us+1+Up.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);e.push(a);let c=1/a;o>n-Us?c=Up[o-n+Us-1]:o===0&&(c=0),i.push(c);let l=1/(a-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,x=3,m=2,p=1,v=new Float32Array(x*g*f),M=new Float32Array(m*g*f),_=new Float32Array(p*g*f);for(let b=0;b<f;b++){let T=b%3*2/3-1,C=b>2?0:-1,y=[T,C,0,T+2/3,C,0,T+2/3,C+1,0,T,C,0,T+2/3,C+1,0,T,C+1,0];v.set(y,x*g*b),M.set(d,m*g*b);let w=[b,b,b,b,b,b];_.set(w,p*g*b)}let E=new oe;E.setAttribute("position",new se(v,x)),E.setAttribute("uv",new se(M,m)),E.setAttribute("faceIndex",new se(_,p)),t.push(E),r>Us&&r--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function zp(n,t,e){let i=new En(n,t,e);return i.texture.mapping=Bo,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Al(n,t,e,i,r){n.viewport.set(t,e,i,r),n.scissor.set(t,e,i,r)}function Av(n,t,e){let i=new Float32Array(Tr),r=new U(0,1,0);return new Ue({name:"SphericalGaussianBlur",defines:{n:Tr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Ru(),fragmentShader:`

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
		`,blending:wi,depthTest:!1,depthWrite:!1})}function Op(){return new Ue({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ru(),fragmentShader:`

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
		`,blending:wi,depthTest:!1,depthWrite:!1})}function Bp(){return new Ue({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ru(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:wi,depthTest:!1,depthWrite:!1})}function Ru(){return`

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
	`}function Cv(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===Gc||c===Hc,h=c===_r||c===vr;if(l||h){let u=t.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new Rl(n)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return l&&f&&f.height>0||h&&f&&r(f)?(e===null&&(e=new Rl(n)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function r(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function s(a){let c=a.target;c.removeEventListener("dispose",s);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function Rv(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return t[i]=r,r}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let r=e(i);return r===null&&vs("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function Iv(n,t,e,i){let r={},s=new WeakMap;function o(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete r[d.id];let f=s.get(d);f&&(t.remove(f),s.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return r[d.id]===!0||(d.addEventListener("dispose",o),r[d.id]=!0,e.memory.geometries++),d}function c(u){let d=u.attributes;for(let f in d)t.update(d[f],n.ARRAY_BUFFER)}function l(u){let d=[],f=u.index,g=u.attributes.position,x=0;if(f!==null){let v=f.array;x=f.version;for(let M=0,_=v.length;M<_;M+=3){let E=v[M+0],b=v[M+1],T=v[M+2];d.push(E,b,b,T,T,E)}}else if(g!==void 0){let v=g.array;x=g.version;for(let M=0,_=v.length/3-1;M<_;M+=3){let E=M+0,b=M+1,T=M+2;d.push(E,b,b,T,T,E)}}else return;let m=new(hu(d)?So:bo)(d,1);m.version=x;let p=s.get(u);p&&t.remove(p),s.set(u,m)}function h(u){let d=s.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return s.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function Pv(n,t,e){let i;function r(d){i=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function c(d,f){n.drawElements(i,f,s,d*o),e.update(f,i,1)}function l(d,f,g){g!==0&&(n.drawElementsInstanced(i,f,s,d*o,g),e.update(f,i,g))}function h(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,s,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,i,1)}function u(d,f,g,x){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)l(d[p]/o,f[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(i,f,0,s,d,0,x,0,g);let p=0;for(let v=0;v<g;v++)p+=f[v]*x[v];e.update(p,i,1)}}this.setMode=r,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Dv(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(s/3);break;case n.LINES:e.lines+=a*(s/2);break;case n.LINE_STRIP:e.lines+=a*(s-1);break;case n.LINE_LOOP:e.lines+=a*s;break;case n.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:i}}function Lv(n,t,e){let i=new WeakMap,r=new te;function s(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(a);if(d===void 0||d.count!==u){let y=function(){T.dispose(),i.delete(a),a.removeEventListener("dispose",y)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],M=0;f===!0&&(M=1),g===!0&&(M=2),x===!0&&(M=3);let _=a.attributes.position.count*M,E=1;_>t.maxTextureSize&&(E=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let b=new Float32Array(_*E*4*u),T=new vo(b,_,E,u);T.type=On,T.needsUpdate=!0;let C=M*4;for(let w=0;w<u;w++){let R=m[w],P=p[w],F=v[w],L=_*E*4*w;for(let B=0;B<R.count;B++){let z=B*C;f===!0&&(r.fromBufferAttribute(R,B),b[L+z+0]=r.x,b[L+z+1]=r.y,b[L+z+2]=r.z,b[L+z+3]=0),g===!0&&(r.fromBufferAttribute(P,B),b[L+z+4]=r.x,b[L+z+5]=r.y,b[L+z+6]=r.z,b[L+z+7]=0),x===!0&&(r.fromBufferAttribute(F,B),b[L+z+8]=r.x,b[L+z+9]=r.y,b[L+z+10]=r.z,b[L+z+11]=F.itemSize===4?r.w:1)}}d={count:u,texture:T,size:new Dt(_,E)},i.set(a,d),a.addEventListener("dispose",y)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let f=0;for(let x=0;x<l.length;x++)f+=l[x];let g=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:s}}function Uv(n,t,e,i){let r=new WeakMap;function s(c){let l=i.render.frame,h=c.geometry,u=t.get(c,h);if(r.get(u)!==l&&(t.update(u),r.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==l&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==l&&(d.update(),r.set(d,l))}return u}function o(){r=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:s,dispose:o}}var rm=new nn,kp=new Io(1,1),sm=new vo,om=new yc,am=new Eo,Vp=[],Gp=[],Hp=new Float32Array(16),Wp=new Float32Array(9),Xp=new Float32Array(4);function Fs(n,t,e){let i=n[0];if(i<=0||i>0)return n;let r=t*e,s=Vp[r];if(s===void 0&&(s=new Float32Array(r),Vp[r]=s),t!==0){i.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(s,a)}return s}function Fe(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function ze(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Pl(n,t){let e=Gp[t];e===void 0&&(e=new Int32Array(t),Gp[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Nv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Fv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fe(e,t))return;n.uniform2fv(this.addr,t),ze(e,t)}}function zv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Fe(e,t))return;n.uniform3fv(this.addr,t),ze(e,t)}}function Ov(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fe(e,t))return;n.uniform4fv(this.addr,t),ze(e,t)}}function Bv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Fe(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),ze(e,t)}else{if(Fe(e,i))return;Xp.set(i),n.uniformMatrix2fv(this.addr,!1,Xp),ze(e,i)}}function kv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Fe(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),ze(e,t)}else{if(Fe(e,i))return;Wp.set(i),n.uniformMatrix3fv(this.addr,!1,Wp),ze(e,i)}}function Vv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Fe(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),ze(e,t)}else{if(Fe(e,i))return;Hp.set(i),n.uniformMatrix4fv(this.addr,!1,Hp),ze(e,i)}}function Gv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Hv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fe(e,t))return;n.uniform2iv(this.addr,t),ze(e,t)}}function Wv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Fe(e,t))return;n.uniform3iv(this.addr,t),ze(e,t)}}function Xv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fe(e,t))return;n.uniform4iv(this.addr,t),ze(e,t)}}function qv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Yv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fe(e,t))return;n.uniform2uiv(this.addr,t),ze(e,t)}}function Zv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Fe(e,t))return;n.uniform3uiv(this.addr,t),ze(e,t)}}function $v(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fe(e,t))return;n.uniform4uiv(this.addr,t),ze(e,t)}}function Jv(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(kp.compareFunction=cu,s=kp):s=rm,e.setTexture2D(t||s,r)}function Kv(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTexture3D(t||om,r)}function jv(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTextureCube(t||am,r)}function Qv(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTexture2DArray(t||sm,r)}function tM(n){switch(n){case 5126:return Nv;case 35664:return Fv;case 35665:return zv;case 35666:return Ov;case 35674:return Bv;case 35675:return kv;case 35676:return Vv;case 5124:case 35670:return Gv;case 35667:case 35671:return Hv;case 35668:case 35672:return Wv;case 35669:case 35673:return Xv;case 5125:return qv;case 36294:return Yv;case 36295:return Zv;case 36296:return $v;case 35678:case 36198:case 36298:case 36306:case 35682:return Jv;case 35679:case 36299:case 36307:return Kv;case 35680:case 36300:case 36308:case 36293:return jv;case 36289:case 36303:case 36311:case 36292:return Qv}}function eM(n,t){n.uniform1fv(this.addr,t)}function nM(n,t){let e=Fs(t,this.size,2);n.uniform2fv(this.addr,e)}function iM(n,t){let e=Fs(t,this.size,3);n.uniform3fv(this.addr,e)}function rM(n,t){let e=Fs(t,this.size,4);n.uniform4fv(this.addr,e)}function sM(n,t){let e=Fs(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function oM(n,t){let e=Fs(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function aM(n,t){let e=Fs(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function cM(n,t){n.uniform1iv(this.addr,t)}function lM(n,t){n.uniform2iv(this.addr,t)}function hM(n,t){n.uniform3iv(this.addr,t)}function uM(n,t){n.uniform4iv(this.addr,t)}function fM(n,t){n.uniform1uiv(this.addr,t)}function dM(n,t){n.uniform2uiv(this.addr,t)}function pM(n,t){n.uniform3uiv(this.addr,t)}function mM(n,t){n.uniform4uiv(this.addr,t)}function gM(n,t,e){let i=this.cache,r=t.length,s=Pl(e,r);Fe(i,s)||(n.uniform1iv(this.addr,s),ze(i,s));for(let o=0;o!==r;++o)e.setTexture2D(t[o]||rm,s[o])}function xM(n,t,e){let i=this.cache,r=t.length,s=Pl(e,r);Fe(i,s)||(n.uniform1iv(this.addr,s),ze(i,s));for(let o=0;o!==r;++o)e.setTexture3D(t[o]||om,s[o])}function yM(n,t,e){let i=this.cache,r=t.length,s=Pl(e,r);Fe(i,s)||(n.uniform1iv(this.addr,s),ze(i,s));for(let o=0;o!==r;++o)e.setTextureCube(t[o]||am,s[o])}function _M(n,t,e){let i=this.cache,r=t.length,s=Pl(e,r);Fe(i,s)||(n.uniform1iv(this.addr,s),ze(i,s));for(let o=0;o!==r;++o)e.setTexture2DArray(t[o]||sm,s[o])}function vM(n){switch(n){case 5126:return eM;case 35664:return nM;case 35665:return iM;case 35666:return rM;case 35674:return sM;case 35675:return oM;case 35676:return aM;case 5124:case 35670:return cM;case 35667:case 35671:return lM;case 35668:case 35672:return hM;case 35669:case 35673:return uM;case 5125:return fM;case 36294:return dM;case 36295:return pM;case 36296:return mM;case 35678:case 36198:case 36298:case 36306:case 35682:return gM;case 35679:case 36299:case 36307:return xM;case 35680:case 36300:case 36308:case 36293:return yM;case 36289:case 36303:case 36311:case 36292:return _M}}var Mu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=tM(e.type)}},wu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=vM(e.type)}},bu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(t,e[a.id],i)}}},vu=/(\w+)(\])?(\[|\.)?/g;function qp(n,t){n.seq.push(t),n.map[t.id]=t}function MM(n,t,e){let i=n.name,r=i.length;for(vu.lastIndex=0;;){let s=vu.exec(i),o=vu.lastIndex,a=s[1],c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===r){qp(e,l===void 0?new Mu(a,n,t):new wu(a,n,t));break}else{let u=e.map[a];u===void 0&&(u=new bu(a),qp(e,u)),e=u}}}var Ns=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let s=t.getActiveUniform(e,r),o=t.getUniformLocation(e,s.name);MM(s,o,this)}}setValue(t,e,i,r){let s=this.map[e];s!==void 0&&s.setValue(t,i,r)}setOptional(t,e,i){let r=e[i];r!==void 0&&this.setValue(t,i,r)}static upload(t,e,i,r){for(let s=0,o=e.length;s!==o;++s){let a=e[s],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,r)}}static seqWithValue(t,e){let i=[];for(let r=0,s=t.length;r!==s;++r){let o=t[r];o.id in e&&i.push(o)}return i}};function Yp(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var wM=37297,bM=0;function SM(n,t){let e=n.split(`
`),i=[],r=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=r;o<s;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var Zp=new Vt;function TM(n){Kt._getMatrix(Zp,Kt.workingColorSpace,n);let t=`mat3( ${Zp.elements.map(e=>e.toFixed(4))} )`;switch(Kt.getTransfer(n)){case xo:return[t,"LinearTransferOETF"];case re:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function $p(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=(n.getShaderInfoLog(t)||"").trim();if(i&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+SM(n.getShaderSource(t),a)}else return s}function EM(n,t){let e=TM(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function AM(n,t){let e;switch(t){case hp:e="Linear";break;case up:e="Reinhard";break;case fp:e="Cineon";break;case dp:e="ACESFilmic";break;case mp:e="AgX";break;case gp:e="Neutral";break;case pp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Cl=new U;function CM(){Kt.getLuminanceCoefficients(Cl);let n=Cl.x.toFixed(4),t=Cl.y.toFixed(4),e=Cl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function RM(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(qo).join(`
`)}function IM(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function PM(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(t,r),o=s.name,a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function qo(n){return n!==""}function Jp(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Kp(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var DM=/^[ \t]*#include +<([\w\d./]+)>/gm;function Su(n){return n.replace(DM,UM)}var LM=new Map;function UM(n,t){let e=Wt[t];if(e===void 0){let i=LM.get(t);if(i!==void 0)e=Wt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Su(e)}var NM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function jp(n){return n.replace(NM,FM)}function FM(n,t,e,i){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Qp(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function zM(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===$h?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Hd?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===ti&&(t="SHADOWMAP_TYPE_VSM"),t}function OM(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case _r:case vr:t="ENVMAP_TYPE_CUBE";break;case Bo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function BM(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===vr&&(t="ENVMAP_MODE_REFRACTION"),t}function kM(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case jh:t="ENVMAP_BLENDING_MULTIPLY";break;case cp:t="ENVMAP_BLENDING_MIX";break;case lp:t="ENVMAP_BLENDING_ADD";break}return t}function VM(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function GM(n,t,e,i){let r=n.getContext(),s=e.defines,o=e.vertexShader,a=e.fragmentShader,c=zM(e),l=OM(e),h=BM(e),u=kM(e),d=VM(e),f=RM(e),g=IM(s),x=r.createProgram(),m,p,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(qo).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(qo).join(`
`),p.length>0&&(p+=`
`)):(m=[Qp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(qo).join(`
`),p=[Qp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==bi?"#define TONE_MAPPING":"",e.toneMapping!==bi?Wt.tonemapping_pars_fragment:"",e.toneMapping!==bi?AM("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Wt.colorspace_pars_fragment,EM("linearToOutputTexel",e.outputColorSpace),CM(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(qo).join(`
`)),o=Su(o),o=Jp(o,e),o=Kp(o,e),a=Su(a),a=Jp(a,e),a=Kp(a,e),o=jp(o),a=jp(a),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===lu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===lu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let M=v+m+o,_=v+p+a,E=Yp(r,r.VERTEX_SHADER,M),b=Yp(r,r.FRAGMENT_SHADER,_);r.attachShader(x,E),r.attachShader(x,b),e.index0AttributeName!==void 0?r.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function T(R){if(n.debug.checkShaderErrors){let P=r.getProgramInfoLog(x)||"",F=r.getShaderInfoLog(E)||"",L=r.getShaderInfoLog(b)||"",B=P.trim(),z=F.trim(),q=L.trim(),H=!0,tt=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(H=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,x,E,b);else{let at=$p(r,E,"vertex"),xt=$p(r,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+B+`
`+at+`
`+xt)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):(z===""||q==="")&&(tt=!1);tt&&(R.diagnostics={runnable:H,programLog:B,vertexShader:{log:z,prefix:m},fragmentShader:{log:q,prefix:p}})}r.deleteShader(E),r.deleteShader(b),C=new Ns(r,x),y=PM(r,x)}let C;this.getUniforms=function(){return C===void 0&&T(this),C};let y;this.getAttributes=function(){return y===void 0&&T(this),y};let w=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=r.getProgramParameter(x,wM)),w},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=bM++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=E,this.fragmentShader=b,this}var HM=0,Tu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,r=this._getShaderStage(e),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Eu(t),e.set(t,i)),i}},Eu=class{constructor(t){this.id=HM++,this.code=t,this.usedTimes=0}};function WM(n,t,e,i,r,s,o){let a=new wo,c=new Tu,l=new Set,h=[],u=r.logarithmicDepthBuffer,d=r.vertexTextures,f=r.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(y){return l.add(y),y===0?"uv":`uv${y}`}function m(y,w,R,P,F){let L=P.fog,B=F.geometry,z=y.isMeshStandardMaterial?P.environment:null,q=(y.isMeshStandardMaterial?e:t).get(y.envMap||z),H=q&&q.mapping===Bo?q.image.height:null,tt=g[y.type];y.precision!==null&&(f=r.getMaxPrecision(y.precision),f!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",f,"instead."));let at=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,xt=at!==void 0?at.length:0,It=0;B.morphAttributes.position!==void 0&&(It=1),B.morphAttributes.normal!==void 0&&(It=2),B.morphAttributes.color!==void 0&&(It=3);let Jt,le,Yt,$;if(tt){let ie=ei[tt];Jt=ie.vertexShader,le=ie.fragmentShader}else Jt=y.vertexShader,le=y.fragmentShader,c.update(y),Yt=c.getVertexShaderID(y),$=c.getFragmentShaderID(y);let K=n.getRenderTarget(),mt=n.state.buffers.depth.getReversed(),Ft=F.isInstancedMesh===!0,Et=F.isBatchedMesh===!0,Zt=!!y.map,Ye=!!y.matcap,D=!!q,be=!!y.aoMap,Bt=!!y.lightMap,Lt=!!y.bumpMap,_t=!!y.normalMap,Se=!!y.displacementMap,vt=!!y.emissiveMap,Ht=!!y.metalnessMap,Oe=!!y.roughnessMap,Ie=y.anisotropy>0,I=y.clearcoat>0,S=y.dispersion>0,G=y.iridescence>0,Z=y.sheen>0,j=y.transmission>0,Y=Ie&&!!y.anisotropyMap,Tt=I&&!!y.clearcoatMap,ot=I&&!!y.clearcoatNormalMap,Mt=I&&!!y.clearcoatRoughnessMap,bt=G&&!!y.iridescenceMap,it=G&&!!y.iridescenceThicknessMap,ft=Z&&!!y.sheenColorMap,Pt=Z&&!!y.sheenRoughnessMap,St=!!y.specularMap,ht=!!y.specularColorMap,Gt=!!y.specularIntensityMap,N=j&&!!y.transmissionMap,rt=j&&!!y.thicknessMap,ct=!!y.gradientMap,pt=!!y.alphaMap,et=y.alphaTest>0,J=!!y.alphaHash,yt=!!y.extensions,zt=bi;y.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(zt=n.toneMapping);let xe={shaderID:tt,shaderType:y.type,shaderName:y.name,vertexShader:Jt,fragmentShader:le,defines:y.defines,customVertexShaderID:Yt,customFragmentShaderID:$,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:f,batching:Et,batchingColor:Et&&F._colorsTexture!==null,instancing:Ft,instancingColor:Ft&&F.instanceColor!==null,instancingMorph:Ft&&F.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:K===null?n.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:mr,alphaToCoverage:!!y.alphaToCoverage,map:Zt,matcap:Ye,envMap:D,envMapMode:D&&q.mapping,envMapCubeUVHeight:H,aoMap:be,lightMap:Bt,bumpMap:Lt,normalMap:_t,displacementMap:d&&Se,emissiveMap:vt,normalMapObjectSpace:_t&&y.normalMapType===vp,normalMapTangentSpace:_t&&y.normalMapType===au,metalnessMap:Ht,roughnessMap:Oe,anisotropy:Ie,anisotropyMap:Y,clearcoat:I,clearcoatMap:Tt,clearcoatNormalMap:ot,clearcoatRoughnessMap:Mt,dispersion:S,iridescence:G,iridescenceMap:bt,iridescenceThicknessMap:it,sheen:Z,sheenColorMap:ft,sheenRoughnessMap:Pt,specularMap:St,specularColorMap:ht,specularIntensityMap:Gt,transmission:j,transmissionMap:N,thicknessMap:rt,gradientMap:ct,opaque:y.transparent===!1&&y.blending===dr&&y.alphaToCoverage===!1,alphaMap:pt,alphaTest:et,alphaHash:J,combine:y.combine,mapUv:Zt&&x(y.map.channel),aoMapUv:be&&x(y.aoMap.channel),lightMapUv:Bt&&x(y.lightMap.channel),bumpMapUv:Lt&&x(y.bumpMap.channel),normalMapUv:_t&&x(y.normalMap.channel),displacementMapUv:Se&&x(y.displacementMap.channel),emissiveMapUv:vt&&x(y.emissiveMap.channel),metalnessMapUv:Ht&&x(y.metalnessMap.channel),roughnessMapUv:Oe&&x(y.roughnessMap.channel),anisotropyMapUv:Y&&x(y.anisotropyMap.channel),clearcoatMapUv:Tt&&x(y.clearcoatMap.channel),clearcoatNormalMapUv:ot&&x(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Mt&&x(y.clearcoatRoughnessMap.channel),iridescenceMapUv:bt&&x(y.iridescenceMap.channel),iridescenceThicknessMapUv:it&&x(y.iridescenceThicknessMap.channel),sheenColorMapUv:ft&&x(y.sheenColorMap.channel),sheenRoughnessMapUv:Pt&&x(y.sheenRoughnessMap.channel),specularMapUv:St&&x(y.specularMap.channel),specularColorMapUv:ht&&x(y.specularColorMap.channel),specularIntensityMapUv:Gt&&x(y.specularIntensityMap.channel),transmissionMapUv:N&&x(y.transmissionMap.channel),thicknessMapUv:rt&&x(y.thicknessMap.channel),alphaMapUv:pt&&x(y.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(_t||Ie),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!B.attributes.uv&&(Zt||pt),fog:!!L,useFog:y.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:y.flatShading===!0&&y.wireframe===!1,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:mt,skinning:F.isSkinnedMesh===!0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:xt,morphTextureStride:It,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:zt,decodeVideoTexture:Zt&&y.map.isVideoTexture===!0&&Kt.getTransfer(y.map.colorSpace)===re,decodeVideoTextureEmissive:vt&&y.emissiveMap.isVideoTexture===!0&&Kt.getTransfer(y.emissiveMap.colorSpace)===re,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Pe,flipSided:y.side===rn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:yt&&y.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(yt&&y.extensions.multiDraw===!0||Et)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return xe.vertexUv1s=l.has(1),xe.vertexUv2s=l.has(2),xe.vertexUv3s=l.has(3),l.clear(),xe}function p(y){let w=[];if(y.shaderID?w.push(y.shaderID):(w.push(y.customVertexShaderID),w.push(y.customFragmentShaderID)),y.defines!==void 0)for(let R in y.defines)w.push(R),w.push(y.defines[R]);return y.isRawShaderMaterial===!1&&(v(w,y),M(w,y),w.push(n.outputColorSpace)),w.push(y.customProgramCacheKey),w.join()}function v(y,w){y.push(w.precision),y.push(w.outputColorSpace),y.push(w.envMapMode),y.push(w.envMapCubeUVHeight),y.push(w.mapUv),y.push(w.alphaMapUv),y.push(w.lightMapUv),y.push(w.aoMapUv),y.push(w.bumpMapUv),y.push(w.normalMapUv),y.push(w.displacementMapUv),y.push(w.emissiveMapUv),y.push(w.metalnessMapUv),y.push(w.roughnessMapUv),y.push(w.anisotropyMapUv),y.push(w.clearcoatMapUv),y.push(w.clearcoatNormalMapUv),y.push(w.clearcoatRoughnessMapUv),y.push(w.iridescenceMapUv),y.push(w.iridescenceThicknessMapUv),y.push(w.sheenColorMapUv),y.push(w.sheenRoughnessMapUv),y.push(w.specularMapUv),y.push(w.specularColorMapUv),y.push(w.specularIntensityMapUv),y.push(w.transmissionMapUv),y.push(w.thicknessMapUv),y.push(w.combine),y.push(w.fogExp2),y.push(w.sizeAttenuation),y.push(w.morphTargetsCount),y.push(w.morphAttributeCount),y.push(w.numDirLights),y.push(w.numPointLights),y.push(w.numSpotLights),y.push(w.numSpotLightMaps),y.push(w.numHemiLights),y.push(w.numRectAreaLights),y.push(w.numDirLightShadows),y.push(w.numPointLightShadows),y.push(w.numSpotLightShadows),y.push(w.numSpotLightShadowsWithMaps),y.push(w.numLightProbes),y.push(w.shadowMapType),y.push(w.toneMapping),y.push(w.numClippingPlanes),y.push(w.numClipIntersection),y.push(w.depthPacking)}function M(y,w){a.disableAll(),w.supportsVertexTextures&&a.enable(0),w.instancing&&a.enable(1),w.instancingColor&&a.enable(2),w.instancingMorph&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),w.dispersion&&a.enable(20),w.batchingColor&&a.enable(21),w.gradientMap&&a.enable(22),y.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),y.push(a.mask)}function _(y){let w=g[y.type],R;if(w){let P=ei[w];R=Pp.clone(P.uniforms)}else R=y.uniforms;return R}function E(y,w){let R;for(let P=0,F=h.length;P<F;P++){let L=h[P];if(L.cacheKey===w){R=L,++R.usedTimes;break}}return R===void 0&&(R=new GM(n,w,y,s),h.push(R)),R}function b(y){if(--y.usedTimes===0){let w=h.indexOf(y);h[w]=h[h.length-1],h.pop(),y.destroy()}}function T(y){c.remove(y)}function C(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:E,releaseProgram:b,releaseShaderCache:T,programs:h,dispose:C}}function XM(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,c){n.get(o)[a]=c}function s(){n=new WeakMap}return{has:t,get:e,remove:i,update:r,dispose:s}}function qM(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function tm(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function em(){let n=[],t=0,e=[],i=[],r=[];function s(){t=0,e.length=0,i.length=0,r.length=0}function o(u,d,f,g,x,m){let p=n[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},n[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=x,p.group=m),t++,p}function a(u,d,f,g,x,m){let p=o(u,d,f,g,x,m);f.transmission>0?i.push(p):f.transparent===!0?r.push(p):e.push(p)}function c(u,d,f,g,x,m){let p=o(u,d,f,g,x,m);f.transmission>0?i.unshift(p):f.transparent===!0?r.unshift(p):e.unshift(p)}function l(u,d){e.length>1&&e.sort(u||qM),i.length>1&&i.sort(d||tm),r.length>1&&r.sort(d||tm)}function h(){for(let u=t,d=n.length;u<d;u++){let f=n[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:i,transparent:r,init:s,push:a,unshift:c,finish:h,sort:l}}function YM(){let n=new WeakMap;function t(i,r){let s=n.get(i),o;return s===void 0?(o=new em,n.set(i,[o])):r>=s.length?(o=new em,s.push(o)):o=s[r],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function ZM(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new U,color:new wt};break;case"SpotLight":e={position:new U,direction:new U,color:new wt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new wt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new wt,groundColor:new wt};break;case"RectAreaLight":e={color:new wt,position:new U,halfWidth:new U,halfHeight:new U};break}return n[t.id]=e,e}}}function $M(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var JM=0;function KM(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function jM(n){let t=new ZM,e=$M(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new U);let r=new U,s=new me,o=new me;function a(l){let h=0,u=0,d=0;for(let y=0;y<9;y++)i.probe[y].set(0,0,0);let f=0,g=0,x=0,m=0,p=0,v=0,M=0,_=0,E=0,b=0,T=0;l.sort(KM);for(let y=0,w=l.length;y<w;y++){let R=l[y],P=R.color,F=R.intensity,L=R.distance,B=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=P.r*F,u+=P.g*F,d+=P.b*F;else if(R.isLightProbe){for(let z=0;z<9;z++)i.probe[z].addScaledVector(R.sh.coefficients[z],F);T++}else if(R.isDirectionalLight){let z=t.get(R);if(z.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let q=R.shadow,H=e.get(R);H.shadowIntensity=q.intensity,H.shadowBias=q.bias,H.shadowNormalBias=q.normalBias,H.shadowRadius=q.radius,H.shadowMapSize=q.mapSize,i.directionalShadow[f]=H,i.directionalShadowMap[f]=B,i.directionalShadowMatrix[f]=R.shadow.matrix,v++}i.directional[f]=z,f++}else if(R.isSpotLight){let z=t.get(R);z.position.setFromMatrixPosition(R.matrixWorld),z.color.copy(P).multiplyScalar(F),z.distance=L,z.coneCos=Math.cos(R.angle),z.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),z.decay=R.decay,i.spot[x]=z;let q=R.shadow;if(R.map&&(i.spotLightMap[E]=R.map,E++,q.updateMatrices(R),R.castShadow&&b++),i.spotLightMatrix[x]=q.matrix,R.castShadow){let H=e.get(R);H.shadowIntensity=q.intensity,H.shadowBias=q.bias,H.shadowNormalBias=q.normalBias,H.shadowRadius=q.radius,H.shadowMapSize=q.mapSize,i.spotShadow[x]=H,i.spotShadowMap[x]=B,_++}x++}else if(R.isRectAreaLight){let z=t.get(R);z.color.copy(P).multiplyScalar(F),z.halfWidth.set(R.width*.5,0,0),z.halfHeight.set(0,R.height*.5,0),i.rectArea[m]=z,m++}else if(R.isPointLight){let z=t.get(R);if(z.color.copy(R.color).multiplyScalar(R.intensity),z.distance=R.distance,z.decay=R.decay,R.castShadow){let q=R.shadow,H=e.get(R);H.shadowIntensity=q.intensity,H.shadowBias=q.bias,H.shadowNormalBias=q.normalBias,H.shadowRadius=q.radius,H.shadowMapSize=q.mapSize,H.shadowCameraNear=q.camera.near,H.shadowCameraFar=q.camera.far,i.pointShadow[g]=H,i.pointShadowMap[g]=B,i.pointShadowMatrix[g]=R.shadow.matrix,M++}i.point[g]=z,g++}else if(R.isHemisphereLight){let z=t.get(R);z.skyColor.copy(R.color).multiplyScalar(F),z.groundColor.copy(R.groundColor).multiplyScalar(F),i.hemi[p]=z,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=lt.LTC_FLOAT_1,i.rectAreaLTC2=lt.LTC_FLOAT_2):(i.rectAreaLTC1=lt.LTC_HALF_1,i.rectAreaLTC2=lt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let C=i.hash;(C.directionalLength!==f||C.pointLength!==g||C.spotLength!==x||C.rectAreaLength!==m||C.hemiLength!==p||C.numDirectionalShadows!==v||C.numPointShadows!==M||C.numSpotShadows!==_||C.numSpotMaps!==E||C.numLightProbes!==T)&&(i.directional.length=f,i.spot.length=x,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=v,i.directionalShadowMap.length=v,i.pointShadow.length=M,i.pointShadowMap.length=M,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=v,i.pointShadowMatrix.length=M,i.spotLightMatrix.length=_+E-b,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=b,i.numLightProbes=T,C.directionalLength=f,C.pointLength=g,C.spotLength=x,C.rectAreaLength=m,C.hemiLength=p,C.numDirectionalShadows=v,C.numPointShadows=M,C.numSpotShadows=_,C.numSpotMaps=E,C.numLightProbes=T,i.version=JM++)}function c(l,h){let u=0,d=0,f=0,g=0,x=0,m=h.matrixWorldInverse;for(let p=0,v=l.length;p<v;p++){let M=l[p];if(M.isDirectionalLight){let _=i.directional[u];_.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(m),u++}else if(M.isSpotLight){let _=i.spot[f];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(m),f++}else if(M.isRectAreaLight){let _=i.rectArea[g];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(m),o.identity(),s.copy(M.matrixWorld),s.premultiply(m),o.extractRotation(s),_.halfWidth.set(M.width*.5,0,0),_.halfHeight.set(0,M.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(M.isPointLight){let _=i.point[d];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(m),d++}else if(M.isHemisphereLight){let _=i.hemi[x];_.direction.setFromMatrixPosition(M.matrixWorld),_.direction.transformDirection(m),x++}}}return{setup:a,setupView:c,state:i}}function nm(n){let t=new jM(n),e=[],i=[];function r(h){l.camera=h,e.length=0,i.length=0}function s(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:o}}function QM(n){let t=new WeakMap;function e(r,s=0){let o=t.get(r),a;return o===void 0?(a=new nm(n),t.set(r,[a])):s>=o.length?(a=new nm(n),o.push(a)):a=o[s],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var t1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,e1=`uniform sampler2D shadow_pass;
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
}`;function n1(n,t,e){let i=new Ts,r=new Dt,s=new Dt,o=new te,a=new wc({depthPacking:_p}),c=new bc,l={},h=e.maxTextureSize,u={[xi]:rn,[rn]:xi,[Pe]:Pe},d=new Ue({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Dt},radius:{value:4}},vertexShader:t1,fragmentShader:e1}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new oe;g.setAttribute("position",new se(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Nt(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=$h;let p=this.type;this.render=function(b,T,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;let y=n.getRenderTarget(),w=n.getActiveCubeFace(),R=n.getActiveMipmapLevel(),P=n.state;P.setBlending(wi),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let F=p!==ti&&this.type===ti,L=p===ti&&this.type!==ti;for(let B=0,z=b.length;B<z;B++){let q=b[B],H=q.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",q,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;r.copy(H.mapSize);let tt=H.getFrameExtents();if(r.multiply(tt),s.copy(H.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/tt.x),r.x=s.x*tt.x,H.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/tt.y),r.y=s.y*tt.y,H.mapSize.y=s.y)),H.map===null||F===!0||L===!0){let xt=this.type!==ti?{minFilter:ln,magFilter:ln}:{};H.map!==null&&H.map.dispose(),H.map=new En(r.x,r.y,xt),H.map.texture.name=q.name+".shadowMap",H.camera.updateProjectionMatrix()}n.setRenderTarget(H.map),n.clear();let at=H.getViewportCount();for(let xt=0;xt<at;xt++){let It=H.getViewport(xt);o.set(s.x*It.x,s.y*It.y,s.x*It.z,s.y*It.w),P.viewport(o),H.updateMatrices(q,xt),i=H.getFrustum(),_(T,C,H.camera,q,this.type)}H.isPointLightShadow!==!0&&this.type===ti&&v(H,C),H.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(y,w,R)};function v(b,T){let C=t.update(x);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new En(r.x,r.y)),d.uniforms.shadow_pass.value=b.map.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,n.setRenderTarget(b.mapPass),n.clear(),n.renderBufferDirect(T,null,C,d,x,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value=b.mapSize,f.uniforms.radius.value=b.radius,n.setRenderTarget(b.map),n.clear(),n.renderBufferDirect(T,null,C,f,x,null)}function M(b,T,C,y){let w=null,R=C.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(R!==void 0)w=R;else if(w=C.isPointLight===!0?c:a,n.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){let P=w.uuid,F=T.uuid,L=l[P];L===void 0&&(L={},l[P]=L);let B=L[F];B===void 0&&(B=w.clone(),L[F]=B,T.addEventListener("dispose",E)),w=B}if(w.visible=T.visible,w.wireframe=T.wireframe,y===ti?w.side=T.shadowSide!==null?T.shadowSide:T.side:w.side=T.shadowSide!==null?T.shadowSide:u[T.side],w.alphaMap=T.alphaMap,w.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,w.map=T.map,w.clipShadows=T.clipShadows,w.clippingPlanes=T.clippingPlanes,w.clipIntersection=T.clipIntersection,w.displacementMap=T.displacementMap,w.displacementScale=T.displacementScale,w.displacementBias=T.displacementBias,w.wireframeLinewidth=T.wireframeLinewidth,w.linewidth=T.linewidth,C.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let P=n.properties.get(w);P.light=C}return w}function _(b,T,C,y,w){if(b.visible===!1)return;if(b.layers.test(T.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&w===ti)&&(!b.frustumCulled||i.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,b.matrixWorld);let F=t.update(b),L=b.material;if(Array.isArray(L)){let B=F.groups;for(let z=0,q=B.length;z<q;z++){let H=B[z],tt=L[H.materialIndex];if(tt&&tt.visible){let at=M(b,tt,y,w);b.onBeforeShadow(n,b,T,C,F,at,H),n.renderBufferDirect(C,null,F,at,b,H),b.onAfterShadow(n,b,T,C,F,at,H)}}}else if(L.visible){let B=M(b,L,y,w);b.onBeforeShadow(n,b,T,C,F,B,null),n.renderBufferDirect(C,null,F,B,b,null),b.onAfterShadow(n,b,T,C,F,B,null)}}let P=b.children;for(let F=0,L=P.length;F<L;F++)_(P[F],T,C,y,w)}function E(b){b.target.removeEventListener("dispose",E);for(let C in l){let y=l[C],w=b.target.uuid;w in y&&(y[w].dispose(),delete y[w])}}}var i1={[Nc]:Fc,[zc]:kc,[Oc]:Vc,[pr]:Bc,[Fc]:Nc,[kc]:zc,[Vc]:Oc,[Bc]:pr};function r1(n,t){function e(){let N=!1,rt=new te,ct=null,pt=new te(0,0,0,0);return{setMask:function(et){ct!==et&&!N&&(n.colorMask(et,et,et,et),ct=et)},setLocked:function(et){N=et},setClear:function(et,J,yt,zt,xe){xe===!0&&(et*=zt,J*=zt,yt*=zt),rt.set(et,J,yt,zt),pt.equals(rt)===!1&&(n.clearColor(et,J,yt,zt),pt.copy(rt))},reset:function(){N=!1,ct=null,pt.set(-1,0,0,0)}}}function i(){let N=!1,rt=!1,ct=null,pt=null,et=null;return{setReversed:function(J){if(rt!==J){let yt=t.get("EXT_clip_control");J?yt.clipControlEXT(yt.LOWER_LEFT_EXT,yt.ZERO_TO_ONE_EXT):yt.clipControlEXT(yt.LOWER_LEFT_EXT,yt.NEGATIVE_ONE_TO_ONE_EXT),rt=J;let zt=et;et=null,this.setClear(zt)}},getReversed:function(){return rt},setTest:function(J){J?K(n.DEPTH_TEST):mt(n.DEPTH_TEST)},setMask:function(J){ct!==J&&!N&&(n.depthMask(J),ct=J)},setFunc:function(J){if(rt&&(J=i1[J]),pt!==J){switch(J){case Nc:n.depthFunc(n.NEVER);break;case Fc:n.depthFunc(n.ALWAYS);break;case zc:n.depthFunc(n.LESS);break;case pr:n.depthFunc(n.LEQUAL);break;case Oc:n.depthFunc(n.EQUAL);break;case Bc:n.depthFunc(n.GEQUAL);break;case kc:n.depthFunc(n.GREATER);break;case Vc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}pt=J}},setLocked:function(J){N=J},setClear:function(J){et!==J&&(rt&&(J=1-J),n.clearDepth(J),et=J)},reset:function(){N=!1,ct=null,pt=null,et=null,rt=!1}}}function r(){let N=!1,rt=null,ct=null,pt=null,et=null,J=null,yt=null,zt=null,xe=null;return{setTest:function(ie){N||(ie?K(n.STENCIL_TEST):mt(n.STENCIL_TEST))},setMask:function(ie){rt!==ie&&!N&&(n.stencilMask(ie),rt=ie)},setFunc:function(ie,li,qn){(ct!==ie||pt!==li||et!==qn)&&(n.stencilFunc(ie,li,qn),ct=ie,pt=li,et=qn)},setOp:function(ie,li,qn){(J!==ie||yt!==li||zt!==qn)&&(n.stencilOp(ie,li,qn),J=ie,yt=li,zt=qn)},setLocked:function(ie){N=ie},setClear:function(ie){xe!==ie&&(n.clearStencil(ie),xe=ie)},reset:function(){N=!1,rt=null,ct=null,pt=null,et=null,J=null,yt=null,zt=null,xe=null}}}let s=new e,o=new i,a=new r,c=new WeakMap,l=new WeakMap,h={},u={},d=new WeakMap,f=[],g=null,x=!1,m=null,p=null,v=null,M=null,_=null,E=null,b=null,T=new wt(0,0,0),C=0,y=!1,w=null,R=null,P=null,F=null,L=null,B=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,q=0,H=n.getParameter(n.VERSION);H.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(H)[1]),z=q>=1):H.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),z=q>=2);let tt=null,at={},xt=n.getParameter(n.SCISSOR_BOX),It=n.getParameter(n.VIEWPORT),Jt=new te().fromArray(xt),le=new te().fromArray(It);function Yt(N,rt,ct,pt){let et=new Uint8Array(4),J=n.createTexture();n.bindTexture(N,J),n.texParameteri(N,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(N,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let yt=0;yt<ct;yt++)N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY?n.texImage3D(rt,0,n.RGBA,1,1,pt,0,n.RGBA,n.UNSIGNED_BYTE,et):n.texImage2D(rt+yt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,et);return J}let $={};$[n.TEXTURE_2D]=Yt(n.TEXTURE_2D,n.TEXTURE_2D,1),$[n.TEXTURE_CUBE_MAP]=Yt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),$[n.TEXTURE_2D_ARRAY]=Yt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),$[n.TEXTURE_3D]=Yt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),K(n.DEPTH_TEST),o.setFunc(pr),Lt(!1),_t(Zh),K(n.CULL_FACE),be(wi);function K(N){h[N]!==!0&&(n.enable(N),h[N]=!0)}function mt(N){h[N]!==!1&&(n.disable(N),h[N]=!1)}function Ft(N,rt){return u[N]!==rt?(n.bindFramebuffer(N,rt),u[N]=rt,N===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=rt),N===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=rt),!0):!1}function Et(N,rt){let ct=f,pt=!1;if(N){ct=d.get(rt),ct===void 0&&(ct=[],d.set(rt,ct));let et=N.textures;if(ct.length!==et.length||ct[0]!==n.COLOR_ATTACHMENT0){for(let J=0,yt=et.length;J<yt;J++)ct[J]=n.COLOR_ATTACHMENT0+J;ct.length=et.length,pt=!0}}else ct[0]!==n.BACK&&(ct[0]=n.BACK,pt=!0);pt&&n.drawBuffers(ct)}function Zt(N){return g!==N?(n.useProgram(N),g=N,!0):!1}let Ye={[Hi]:n.FUNC_ADD,[Xd]:n.FUNC_SUBTRACT,[qd]:n.FUNC_REVERSE_SUBTRACT};Ye[Yd]=n.MIN,Ye[Zd]=n.MAX;let D={[$d]:n.ZERO,[Jd]:n.ONE,[Kd]:n.SRC_COLOR,[hc]:n.SRC_ALPHA,[ip]:n.SRC_ALPHA_SATURATE,[ep]:n.DST_COLOR,[Qd]:n.DST_ALPHA,[jd]:n.ONE_MINUS_SRC_COLOR,[uc]:n.ONE_MINUS_SRC_ALPHA,[np]:n.ONE_MINUS_DST_COLOR,[tp]:n.ONE_MINUS_DST_ALPHA,[rp]:n.CONSTANT_COLOR,[sp]:n.ONE_MINUS_CONSTANT_COLOR,[op]:n.CONSTANT_ALPHA,[ap]:n.ONE_MINUS_CONSTANT_ALPHA};function be(N,rt,ct,pt,et,J,yt,zt,xe,ie){if(N===wi){x===!0&&(mt(n.BLEND),x=!1);return}if(x===!1&&(K(n.BLEND),x=!0),N!==Wd){if(N!==m||ie!==y){if((p!==Hi||_!==Hi)&&(n.blendEquation(n.FUNC_ADD),p=Hi,_=Hi),ie)switch(N){case dr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Yi:n.blendFunc(n.ONE,n.ONE);break;case Jh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Kh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case dr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Yi:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Jh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Kh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}v=null,M=null,E=null,b=null,T.set(0,0,0),C=0,m=N,y=ie}return}et=et||rt,J=J||ct,yt=yt||pt,(rt!==p||et!==_)&&(n.blendEquationSeparate(Ye[rt],Ye[et]),p=rt,_=et),(ct!==v||pt!==M||J!==E||yt!==b)&&(n.blendFuncSeparate(D[ct],D[pt],D[J],D[yt]),v=ct,M=pt,E=J,b=yt),(zt.equals(T)===!1||xe!==C)&&(n.blendColor(zt.r,zt.g,zt.b,xe),T.copy(zt),C=xe),m=N,y=!1}function Bt(N,rt){N.side===Pe?mt(n.CULL_FACE):K(n.CULL_FACE);let ct=N.side===rn;rt&&(ct=!ct),Lt(ct),N.blending===dr&&N.transparent===!1?be(wi):be(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),s.setMask(N.colorWrite);let pt=N.stencilWrite;a.setTest(pt),pt&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),vt(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?K(n.SAMPLE_ALPHA_TO_COVERAGE):mt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Lt(N){w!==N&&(N?n.frontFace(n.CW):n.frontFace(n.CCW),w=N)}function _t(N){N!==Vd?(K(n.CULL_FACE),N!==R&&(N===Zh?n.cullFace(n.BACK):N===Gd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):mt(n.CULL_FACE),R=N}function Se(N){N!==P&&(z&&n.lineWidth(N),P=N)}function vt(N,rt,ct){N?(K(n.POLYGON_OFFSET_FILL),(F!==rt||L!==ct)&&(n.polygonOffset(rt,ct),F=rt,L=ct)):mt(n.POLYGON_OFFSET_FILL)}function Ht(N){N?K(n.SCISSOR_TEST):mt(n.SCISSOR_TEST)}function Oe(N){N===void 0&&(N=n.TEXTURE0+B-1),tt!==N&&(n.activeTexture(N),tt=N)}function Ie(N,rt,ct){ct===void 0&&(tt===null?ct=n.TEXTURE0+B-1:ct=tt);let pt=at[ct];pt===void 0&&(pt={type:void 0,texture:void 0},at[ct]=pt),(pt.type!==N||pt.texture!==rt)&&(tt!==ct&&(n.activeTexture(ct),tt=ct),n.bindTexture(N,rt||$[N]),pt.type=N,pt.texture=rt)}function I(){let N=at[tt];N!==void 0&&N.type!==void 0&&(n.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function S(){try{n.compressedTexImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function G(){try{n.compressedTexImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Z(){try{n.texSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function j(){try{n.texSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Y(){try{n.compressedTexSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Tt(){try{n.compressedTexSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ot(){try{n.texStorage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Mt(){try{n.texStorage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function bt(){try{n.texImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function it(){try{n.texImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ft(N){Jt.equals(N)===!1&&(n.scissor(N.x,N.y,N.z,N.w),Jt.copy(N))}function Pt(N){le.equals(N)===!1&&(n.viewport(N.x,N.y,N.z,N.w),le.copy(N))}function St(N,rt){let ct=l.get(rt);ct===void 0&&(ct=new WeakMap,l.set(rt,ct));let pt=ct.get(N);pt===void 0&&(pt=n.getUniformBlockIndex(rt,N.name),ct.set(N,pt))}function ht(N,rt){let pt=l.get(rt).get(N);c.get(rt)!==pt&&(n.uniformBlockBinding(rt,pt,N.__bindingPointIndex),c.set(rt,pt))}function Gt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},tt=null,at={},u={},d=new WeakMap,f=[],g=null,x=!1,m=null,p=null,v=null,M=null,_=null,E=null,b=null,T=new wt(0,0,0),C=0,y=!1,w=null,R=null,P=null,F=null,L=null,Jt.set(0,0,n.canvas.width,n.canvas.height),le.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:K,disable:mt,bindFramebuffer:Ft,drawBuffers:Et,useProgram:Zt,setBlending:be,setMaterial:Bt,setFlipSided:Lt,setCullFace:_t,setLineWidth:Se,setPolygonOffset:vt,setScissorTest:Ht,activeTexture:Oe,bindTexture:Ie,unbindTexture:I,compressedTexImage2D:S,compressedTexImage3D:G,texImage2D:bt,texImage3D:it,updateUBOMapping:St,uniformBlockBinding:ht,texStorage2D:ot,texStorage3D:Mt,texSubImage2D:Z,texSubImage3D:j,compressedTexSubImage2D:Y,compressedTexSubImage3D:Tt,scissor:ft,viewport:Pt,reset:Gt}}function s1(n,t,e,i,r,s,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Dt,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,S){return f?new OffscreenCanvas(I,S):_o("canvas")}function x(I,S,G){let Z=1,j=Ie(I);if((j.width>G||j.height>G)&&(Z=G/Math.max(j.width,j.height)),Z<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let Y=Math.floor(Z*j.width),Tt=Math.floor(Z*j.height);u===void 0&&(u=g(Y,Tt));let ot=S?g(Y,Tt):u;return ot.width=Y,ot.height=Tt,ot.getContext("2d").drawImage(I,0,0,Y,Tt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+Y+"x"+Tt+")."),ot}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),I;return I}function m(I){return I.generateMipmaps}function p(I){n.generateMipmap(I)}function v(I){return I.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?n.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(I,S,G,Z,j=!1){if(I!==null){if(n[I]!==void 0)return n[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let Y=S;if(S===n.RED&&(G===n.FLOAT&&(Y=n.R32F),G===n.HALF_FLOAT&&(Y=n.R16F),G===n.UNSIGNED_BYTE&&(Y=n.R8)),S===n.RED_INTEGER&&(G===n.UNSIGNED_BYTE&&(Y=n.R8UI),G===n.UNSIGNED_SHORT&&(Y=n.R16UI),G===n.UNSIGNED_INT&&(Y=n.R32UI),G===n.BYTE&&(Y=n.R8I),G===n.SHORT&&(Y=n.R16I),G===n.INT&&(Y=n.R32I)),S===n.RG&&(G===n.FLOAT&&(Y=n.RG32F),G===n.HALF_FLOAT&&(Y=n.RG16F),G===n.UNSIGNED_BYTE&&(Y=n.RG8)),S===n.RG_INTEGER&&(G===n.UNSIGNED_BYTE&&(Y=n.RG8UI),G===n.UNSIGNED_SHORT&&(Y=n.RG16UI),G===n.UNSIGNED_INT&&(Y=n.RG32UI),G===n.BYTE&&(Y=n.RG8I),G===n.SHORT&&(Y=n.RG16I),G===n.INT&&(Y=n.RG32I)),S===n.RGB_INTEGER&&(G===n.UNSIGNED_BYTE&&(Y=n.RGB8UI),G===n.UNSIGNED_SHORT&&(Y=n.RGB16UI),G===n.UNSIGNED_INT&&(Y=n.RGB32UI),G===n.BYTE&&(Y=n.RGB8I),G===n.SHORT&&(Y=n.RGB16I),G===n.INT&&(Y=n.RGB32I)),S===n.RGBA_INTEGER&&(G===n.UNSIGNED_BYTE&&(Y=n.RGBA8UI),G===n.UNSIGNED_SHORT&&(Y=n.RGBA16UI),G===n.UNSIGNED_INT&&(Y=n.RGBA32UI),G===n.BYTE&&(Y=n.RGBA8I),G===n.SHORT&&(Y=n.RGBA16I),G===n.INT&&(Y=n.RGBA32I)),S===n.RGB&&(G===n.UNSIGNED_INT_5_9_9_9_REV&&(Y=n.RGB9_E5),G===n.UNSIGNED_INT_10F_11F_11F_REV&&(Y=n.R11F_G11F_B10F)),S===n.RGBA){let Tt=j?xo:Kt.getTransfer(Z);G===n.FLOAT&&(Y=n.RGBA32F),G===n.HALF_FLOAT&&(Y=n.RGBA16F),G===n.UNSIGNED_BYTE&&(Y=Tt===re?n.SRGB8_ALPHA8:n.RGBA8),G===n.UNSIGNED_SHORT_4_4_4_4&&(Y=n.RGBA4),G===n.UNSIGNED_SHORT_5_5_5_1&&(Y=n.RGB5_A1)}return(Y===n.R16F||Y===n.R32F||Y===n.RG16F||Y===n.RG32F||Y===n.RGBA16F||Y===n.RGBA32F)&&t.get("EXT_color_buffer_float"),Y}function _(I,S){let G;return I?S===null||S===$i||S===Ps?G=n.DEPTH24_STENCIL8:S===On?G=n.DEPTH32F_STENCIL8:S===Rs&&(G=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===$i||S===Ps?G=n.DEPTH_COMPONENT24:S===On?G=n.DEPTH_COMPONENT32F:S===Rs&&(G=n.DEPTH_COMPONENT16),G}function E(I,S){return m(I)===!0||I.isFramebufferTexture&&I.minFilter!==ln&&I.minFilter!==Ge?Math.log2(Math.max(S.width,S.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?S.mipmaps.length:1}function b(I){let S=I.target;S.removeEventListener("dispose",b),C(S),S.isVideoTexture&&h.delete(S)}function T(I){let S=I.target;S.removeEventListener("dispose",T),w(S)}function C(I){let S=i.get(I);if(S.__webglInit===void 0)return;let G=I.source,Z=d.get(G);if(Z){let j=Z[S.__cacheKey];j.usedTimes--,j.usedTimes===0&&y(I),Object.keys(Z).length===0&&d.delete(G)}i.remove(I)}function y(I){let S=i.get(I);n.deleteTexture(S.__webglTexture);let G=I.source,Z=d.get(G);delete Z[S.__cacheKey],o.memory.textures--}function w(I){let S=i.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),i.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(S.__webglFramebuffer[Z]))for(let j=0;j<S.__webglFramebuffer[Z].length;j++)n.deleteFramebuffer(S.__webglFramebuffer[Z][j]);else n.deleteFramebuffer(S.__webglFramebuffer[Z]);S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer[Z])}else{if(Array.isArray(S.__webglFramebuffer))for(let Z=0;Z<S.__webglFramebuffer.length;Z++)n.deleteFramebuffer(S.__webglFramebuffer[Z]);else n.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&n.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let Z=0;Z<S.__webglColorRenderbuffer.length;Z++)S.__webglColorRenderbuffer[Z]&&n.deleteRenderbuffer(S.__webglColorRenderbuffer[Z]);S.__webglDepthRenderbuffer&&n.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let G=I.textures;for(let Z=0,j=G.length;Z<j;Z++){let Y=i.get(G[Z]);Y.__webglTexture&&(n.deleteTexture(Y.__webglTexture),o.memory.textures--),i.remove(G[Z])}i.remove(I)}let R=0;function P(){R=0}function F(){let I=R;return I>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+r.maxTextures),R+=1,I}function L(I){let S=[];return S.push(I.wrapS),S.push(I.wrapT),S.push(I.wrapR||0),S.push(I.magFilter),S.push(I.minFilter),S.push(I.anisotropy),S.push(I.internalFormat),S.push(I.format),S.push(I.type),S.push(I.generateMipmaps),S.push(I.premultiplyAlpha),S.push(I.flipY),S.push(I.unpackAlignment),S.push(I.colorSpace),S.join()}function B(I,S){let G=i.get(I);if(I.isVideoTexture&&Ht(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&G.__version!==I.version){let Z=I.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(G,I,S);return}}else I.isExternalTexture&&(G.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,G.__webglTexture,n.TEXTURE0+S)}function z(I,S){let G=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&G.__version!==I.version){$(G,I,S);return}e.bindTexture(n.TEXTURE_2D_ARRAY,G.__webglTexture,n.TEXTURE0+S)}function q(I,S){let G=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&G.__version!==I.version){$(G,I,S);return}e.bindTexture(n.TEXTURE_3D,G.__webglTexture,n.TEXTURE0+S)}function H(I,S){let G=i.get(I);if(I.version>0&&G.__version!==I.version){K(G,I,S);return}e.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture,n.TEXTURE0+S)}let tt={[ys]:n.REPEAT,[Vi]:n.CLAMP_TO_EDGE,[fc]:n.MIRRORED_REPEAT},at={[ln]:n.NEAREST,[xp]:n.NEAREST_MIPMAP_NEAREST,[ko]:n.NEAREST_MIPMAP_LINEAR,[Ge]:n.LINEAR,[Wc]:n.LINEAR_MIPMAP_NEAREST,[Zi]:n.LINEAR_MIPMAP_LINEAR},xt={[Mp]:n.NEVER,[Ap]:n.ALWAYS,[wp]:n.LESS,[cu]:n.LEQUAL,[bp]:n.EQUAL,[Ep]:n.GEQUAL,[Sp]:n.GREATER,[Tp]:n.NOTEQUAL};function It(I,S){if(S.type===On&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===Ge||S.magFilter===Wc||S.magFilter===ko||S.magFilter===Zi||S.minFilter===Ge||S.minFilter===Wc||S.minFilter===ko||S.minFilter===Zi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(I,n.TEXTURE_WRAP_S,tt[S.wrapS]),n.texParameteri(I,n.TEXTURE_WRAP_T,tt[S.wrapT]),(I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY)&&n.texParameteri(I,n.TEXTURE_WRAP_R,tt[S.wrapR]),n.texParameteri(I,n.TEXTURE_MAG_FILTER,at[S.magFilter]),n.texParameteri(I,n.TEXTURE_MIN_FILTER,at[S.minFilter]),S.compareFunction&&(n.texParameteri(I,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(I,n.TEXTURE_COMPARE_FUNC,xt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===ln||S.minFilter!==ko&&S.minFilter!==Zi||S.type===On&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){let G=t.get("EXT_texture_filter_anisotropic");n.texParameterf(I,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,r.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function Jt(I,S){let G=!1;I.__webglInit===void 0&&(I.__webglInit=!0,S.addEventListener("dispose",b));let Z=S.source,j=d.get(Z);j===void 0&&(j={},d.set(Z,j));let Y=L(S);if(Y!==I.__cacheKey){j[Y]===void 0&&(j[Y]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,G=!0),j[Y].usedTimes++;let Tt=j[I.__cacheKey];Tt!==void 0&&(j[I.__cacheKey].usedTimes--,Tt.usedTimes===0&&y(S)),I.__cacheKey=Y,I.__webglTexture=j[Y].texture}return G}function le(I,S,G){return Math.floor(Math.floor(I/G)/S)}function Yt(I,S,G,Z){let Y=I.updateRanges;if(Y.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,S.width,S.height,G,Z,S.data);else{Y.sort((it,ft)=>it.start-ft.start);let Tt=0;for(let it=1;it<Y.length;it++){let ft=Y[Tt],Pt=Y[it],St=ft.start+ft.count,ht=le(Pt.start,S.width,4),Gt=le(ft.start,S.width,4);Pt.start<=St+1&&ht===Gt&&le(Pt.start+Pt.count-1,S.width,4)===ht?ft.count=Math.max(ft.count,Pt.start+Pt.count-ft.start):(++Tt,Y[Tt]=Pt)}Y.length=Tt+1;let ot=n.getParameter(n.UNPACK_ROW_LENGTH),Mt=n.getParameter(n.UNPACK_SKIP_PIXELS),bt=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,S.width);for(let it=0,ft=Y.length;it<ft;it++){let Pt=Y[it],St=Math.floor(Pt.start/4),ht=Math.ceil(Pt.count/4),Gt=St%S.width,N=Math.floor(St/S.width),rt=ht,ct=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Gt),n.pixelStorei(n.UNPACK_SKIP_ROWS,N),e.texSubImage2D(n.TEXTURE_2D,0,Gt,N,rt,ct,G,Z,S.data)}I.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,ot),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Mt),n.pixelStorei(n.UNPACK_SKIP_ROWS,bt)}}function $(I,S,G){let Z=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(Z=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&(Z=n.TEXTURE_3D);let j=Jt(I,S),Y=S.source;e.bindTexture(Z,I.__webglTexture,n.TEXTURE0+G);let Tt=i.get(Y);if(Y.version!==Tt.__version||j===!0){e.activeTexture(n.TEXTURE0+G);let ot=Kt.getPrimaries(Kt.workingColorSpace),Mt=S.colorSpace===Bn?null:Kt.getPrimaries(S.colorSpace),bt=S.colorSpace===Bn||ot===Mt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,bt);let it=x(S.image,!1,r.maxTextureSize);it=Oe(S,it);let ft=s.convert(S.format,S.colorSpace),Pt=s.convert(S.type),St=M(S.internalFormat,ft,Pt,S.colorSpace,S.isVideoTexture);It(Z,S);let ht,Gt=S.mipmaps,N=S.isVideoTexture!==!0,rt=Tt.__version===void 0||j===!0,ct=Y.dataReady,pt=E(S,it);if(S.isDepthTexture)St=_(S.format===Ds,S.type),rt&&(N?e.texStorage2D(n.TEXTURE_2D,1,St,it.width,it.height):e.texImage2D(n.TEXTURE_2D,0,St,it.width,it.height,0,ft,Pt,null));else if(S.isDataTexture)if(Gt.length>0){N&&rt&&e.texStorage2D(n.TEXTURE_2D,pt,St,Gt[0].width,Gt[0].height);for(let et=0,J=Gt.length;et<J;et++)ht=Gt[et],N?ct&&e.texSubImage2D(n.TEXTURE_2D,et,0,0,ht.width,ht.height,ft,Pt,ht.data):e.texImage2D(n.TEXTURE_2D,et,St,ht.width,ht.height,0,ft,Pt,ht.data);S.generateMipmaps=!1}else N?(rt&&e.texStorage2D(n.TEXTURE_2D,pt,St,it.width,it.height),ct&&Yt(S,it,ft,Pt)):e.texImage2D(n.TEXTURE_2D,0,St,it.width,it.height,0,ft,Pt,it.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){N&&rt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,pt,St,Gt[0].width,Gt[0].height,it.depth);for(let et=0,J=Gt.length;et<J;et++)if(ht=Gt[et],S.format!==An)if(ft!==null)if(N){if(ct)if(S.layerUpdates.size>0){let yt=pu(ht.width,ht.height,S.format,S.type);for(let zt of S.layerUpdates){let xe=ht.data.subarray(zt*yt/ht.data.BYTES_PER_ELEMENT,(zt+1)*yt/ht.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,et,0,0,zt,ht.width,ht.height,1,ft,xe)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,et,0,0,0,ht.width,ht.height,it.depth,ft,ht.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,et,St,ht.width,ht.height,it.depth,0,ht.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else N?ct&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,et,0,0,0,ht.width,ht.height,it.depth,ft,Pt,ht.data):e.texImage3D(n.TEXTURE_2D_ARRAY,et,St,ht.width,ht.height,it.depth,0,ft,Pt,ht.data)}else{N&&rt&&e.texStorage2D(n.TEXTURE_2D,pt,St,Gt[0].width,Gt[0].height);for(let et=0,J=Gt.length;et<J;et++)ht=Gt[et],S.format!==An?ft!==null?N?ct&&e.compressedTexSubImage2D(n.TEXTURE_2D,et,0,0,ht.width,ht.height,ft,ht.data):e.compressedTexImage2D(n.TEXTURE_2D,et,St,ht.width,ht.height,0,ht.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):N?ct&&e.texSubImage2D(n.TEXTURE_2D,et,0,0,ht.width,ht.height,ft,Pt,ht.data):e.texImage2D(n.TEXTURE_2D,et,St,ht.width,ht.height,0,ft,Pt,ht.data)}else if(S.isDataArrayTexture)if(N){if(rt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,pt,St,it.width,it.height,it.depth),ct)if(S.layerUpdates.size>0){let et=pu(it.width,it.height,S.format,S.type);for(let J of S.layerUpdates){let yt=it.data.subarray(J*et/it.data.BYTES_PER_ELEMENT,(J+1)*et/it.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,J,it.width,it.height,1,ft,Pt,yt)}S.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,ft,Pt,it.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,St,it.width,it.height,it.depth,0,ft,Pt,it.data);else if(S.isData3DTexture)N?(rt&&e.texStorage3D(n.TEXTURE_3D,pt,St,it.width,it.height,it.depth),ct&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,ft,Pt,it.data)):e.texImage3D(n.TEXTURE_3D,0,St,it.width,it.height,it.depth,0,ft,Pt,it.data);else if(S.isFramebufferTexture){if(rt)if(N)e.texStorage2D(n.TEXTURE_2D,pt,St,it.width,it.height);else{let et=it.width,J=it.height;for(let yt=0;yt<pt;yt++)e.texImage2D(n.TEXTURE_2D,yt,St,et,J,0,ft,Pt,null),et>>=1,J>>=1}}else if(Gt.length>0){if(N&&rt){let et=Ie(Gt[0]);e.texStorage2D(n.TEXTURE_2D,pt,St,et.width,et.height)}for(let et=0,J=Gt.length;et<J;et++)ht=Gt[et],N?ct&&e.texSubImage2D(n.TEXTURE_2D,et,0,0,ft,Pt,ht):e.texImage2D(n.TEXTURE_2D,et,St,ft,Pt,ht);S.generateMipmaps=!1}else if(N){if(rt){let et=Ie(it);e.texStorage2D(n.TEXTURE_2D,pt,St,et.width,et.height)}ct&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,ft,Pt,it)}else e.texImage2D(n.TEXTURE_2D,0,St,ft,Pt,it);m(S)&&p(Z),Tt.__version=Y.version,S.onUpdate&&S.onUpdate(S)}I.__version=S.version}function K(I,S,G){if(S.image.length!==6)return;let Z=Jt(I,S),j=S.source;e.bindTexture(n.TEXTURE_CUBE_MAP,I.__webglTexture,n.TEXTURE0+G);let Y=i.get(j);if(j.version!==Y.__version||Z===!0){e.activeTexture(n.TEXTURE0+G);let Tt=Kt.getPrimaries(Kt.workingColorSpace),ot=S.colorSpace===Bn?null:Kt.getPrimaries(S.colorSpace),Mt=S.colorSpace===Bn||Tt===ot?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Mt);let bt=S.isCompressedTexture||S.image[0].isCompressedTexture,it=S.image[0]&&S.image[0].isDataTexture,ft=[];for(let J=0;J<6;J++)!bt&&!it?ft[J]=x(S.image[J],!0,r.maxCubemapSize):ft[J]=it?S.image[J].image:S.image[J],ft[J]=Oe(S,ft[J]);let Pt=ft[0],St=s.convert(S.format,S.colorSpace),ht=s.convert(S.type),Gt=M(S.internalFormat,St,ht,S.colorSpace),N=S.isVideoTexture!==!0,rt=Y.__version===void 0||Z===!0,ct=j.dataReady,pt=E(S,Pt);It(n.TEXTURE_CUBE_MAP,S);let et;if(bt){N&&rt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,pt,Gt,Pt.width,Pt.height);for(let J=0;J<6;J++){et=ft[J].mipmaps;for(let yt=0;yt<et.length;yt++){let zt=et[yt];S.format!==An?St!==null?N?ct&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,yt,0,0,zt.width,zt.height,St,zt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,yt,Gt,zt.width,zt.height,0,zt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):N?ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,yt,0,0,zt.width,zt.height,St,ht,zt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,yt,Gt,zt.width,zt.height,0,St,ht,zt.data)}}}else{if(et=S.mipmaps,N&&rt){et.length>0&&pt++;let J=Ie(ft[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,pt,Gt,J.width,J.height)}for(let J=0;J<6;J++)if(it){N?ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,ft[J].width,ft[J].height,St,ht,ft[J].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Gt,ft[J].width,ft[J].height,0,St,ht,ft[J].data);for(let yt=0;yt<et.length;yt++){let xe=et[yt].image[J].image;N?ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,yt+1,0,0,xe.width,xe.height,St,ht,xe.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,yt+1,Gt,xe.width,xe.height,0,St,ht,xe.data)}}else{N?ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,St,ht,ft[J]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Gt,St,ht,ft[J]);for(let yt=0;yt<et.length;yt++){let zt=et[yt];N?ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,yt+1,0,0,St,ht,zt.image[J]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,yt+1,Gt,St,ht,zt.image[J])}}}m(S)&&p(n.TEXTURE_CUBE_MAP),Y.__version=j.version,S.onUpdate&&S.onUpdate(S)}I.__version=S.version}function mt(I,S,G,Z,j,Y){let Tt=s.convert(G.format,G.colorSpace),ot=s.convert(G.type),Mt=M(G.internalFormat,Tt,ot,G.colorSpace),bt=i.get(S),it=i.get(G);if(it.__renderTarget=S,!bt.__hasExternalTextures){let ft=Math.max(1,S.width>>Y),Pt=Math.max(1,S.height>>Y);j===n.TEXTURE_3D||j===n.TEXTURE_2D_ARRAY?e.texImage3D(j,Y,Mt,ft,Pt,S.depth,0,Tt,ot,null):e.texImage2D(j,Y,Mt,ft,Pt,0,Tt,ot,null)}e.bindFramebuffer(n.FRAMEBUFFER,I),vt(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Z,j,it.__webglTexture,0,Se(S)):(j===n.TEXTURE_2D||j>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Z,j,it.__webglTexture,Y),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Ft(I,S,G){if(n.bindRenderbuffer(n.RENDERBUFFER,I),S.depthBuffer){let Z=S.depthTexture,j=Z&&Z.isDepthTexture?Z.type:null,Y=_(S.stencilBuffer,j),Tt=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ot=Se(S);vt(S)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ot,Y,S.width,S.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,ot,Y,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,Y,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Tt,n.RENDERBUFFER,I)}else{let Z=S.textures;for(let j=0;j<Z.length;j++){let Y=Z[j],Tt=s.convert(Y.format,Y.colorSpace),ot=s.convert(Y.type),Mt=M(Y.internalFormat,Tt,ot,Y.colorSpace),bt=Se(S);G&&vt(S)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,bt,Mt,S.width,S.height):vt(S)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,bt,Mt,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,Mt,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Et(I,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,I),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Z=i.get(S.depthTexture);Z.__renderTarget=S,(!Z.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),B(S.depthTexture,0);let j=Z.__webglTexture,Y=Se(S);if(S.depthTexture.format===_s)vt(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,j,0,Y):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,j,0);else if(S.depthTexture.format===Ds)vt(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,j,0,Y):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,j,0);else throw new Error("Unknown depthTexture format")}function Zt(I){let S=i.get(I),G=I.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==I.depthTexture){let Z=I.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),Z){let j=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,Z.removeEventListener("dispose",j)};Z.addEventListener("dispose",j),S.__depthDisposeCallback=j}S.__boundDepthTexture=Z}if(I.depthTexture&&!S.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");let Z=I.texture.mipmaps;Z&&Z.length>0?Et(S.__webglFramebuffer[0],I):Et(S.__webglFramebuffer,I)}else if(G){S.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[Z]),S.__webglDepthbuffer[Z]===void 0)S.__webglDepthbuffer[Z]=n.createRenderbuffer(),Ft(S.__webglDepthbuffer[Z],I,!1);else{let j=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Y=S.__webglDepthbuffer[Z];n.bindRenderbuffer(n.RENDERBUFFER,Y),n.framebufferRenderbuffer(n.FRAMEBUFFER,j,n.RENDERBUFFER,Y)}}else{let Z=I.texture.mipmaps;if(Z&&Z.length>0?e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=n.createRenderbuffer(),Ft(S.__webglDepthbuffer,I,!1);else{let j=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Y=S.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Y),n.framebufferRenderbuffer(n.FRAMEBUFFER,j,n.RENDERBUFFER,Y)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Ye(I,S,G){let Z=i.get(I);S!==void 0&&mt(Z.__webglFramebuffer,I,I.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),G!==void 0&&Zt(I)}function D(I){let S=I.texture,G=i.get(I),Z=i.get(S);I.addEventListener("dispose",T);let j=I.textures,Y=I.isWebGLCubeRenderTarget===!0,Tt=j.length>1;if(Tt||(Z.__webglTexture===void 0&&(Z.__webglTexture=n.createTexture()),Z.__version=S.version,o.memory.textures++),Y){G.__webglFramebuffer=[];for(let ot=0;ot<6;ot++)if(S.mipmaps&&S.mipmaps.length>0){G.__webglFramebuffer[ot]=[];for(let Mt=0;Mt<S.mipmaps.length;Mt++)G.__webglFramebuffer[ot][Mt]=n.createFramebuffer()}else G.__webglFramebuffer[ot]=n.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){G.__webglFramebuffer=[];for(let ot=0;ot<S.mipmaps.length;ot++)G.__webglFramebuffer[ot]=n.createFramebuffer()}else G.__webglFramebuffer=n.createFramebuffer();if(Tt)for(let ot=0,Mt=j.length;ot<Mt;ot++){let bt=i.get(j[ot]);bt.__webglTexture===void 0&&(bt.__webglTexture=n.createTexture(),o.memory.textures++)}if(I.samples>0&&vt(I)===!1){G.__webglMultisampledFramebuffer=n.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let ot=0;ot<j.length;ot++){let Mt=j[ot];G.__webglColorRenderbuffer[ot]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,G.__webglColorRenderbuffer[ot]);let bt=s.convert(Mt.format,Mt.colorSpace),it=s.convert(Mt.type),ft=M(Mt.internalFormat,bt,it,Mt.colorSpace,I.isXRRenderTarget===!0),Pt=Se(I);n.renderbufferStorageMultisample(n.RENDERBUFFER,Pt,ft,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ot,n.RENDERBUFFER,G.__webglColorRenderbuffer[ot])}n.bindRenderbuffer(n.RENDERBUFFER,null),I.depthBuffer&&(G.__webglDepthRenderbuffer=n.createRenderbuffer(),Ft(G.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Y){e.bindTexture(n.TEXTURE_CUBE_MAP,Z.__webglTexture),It(n.TEXTURE_CUBE_MAP,S);for(let ot=0;ot<6;ot++)if(S.mipmaps&&S.mipmaps.length>0)for(let Mt=0;Mt<S.mipmaps.length;Mt++)mt(G.__webglFramebuffer[ot][Mt],I,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Mt);else mt(G.__webglFramebuffer[ot],I,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0);m(S)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Tt){for(let ot=0,Mt=j.length;ot<Mt;ot++){let bt=j[ot],it=i.get(bt),ft=n.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ft=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(ft,it.__webglTexture),It(ft,bt),mt(G.__webglFramebuffer,I,bt,n.COLOR_ATTACHMENT0+ot,ft,0),m(bt)&&p(ft)}e.unbindTexture()}else{let ot=n.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ot=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(ot,Z.__webglTexture),It(ot,S),S.mipmaps&&S.mipmaps.length>0)for(let Mt=0;Mt<S.mipmaps.length;Mt++)mt(G.__webglFramebuffer[Mt],I,S,n.COLOR_ATTACHMENT0,ot,Mt);else mt(G.__webglFramebuffer,I,S,n.COLOR_ATTACHMENT0,ot,0);m(S)&&p(ot),e.unbindTexture()}I.depthBuffer&&Zt(I)}function be(I){let S=I.textures;for(let G=0,Z=S.length;G<Z;G++){let j=S[G];if(m(j)){let Y=v(I),Tt=i.get(j).__webglTexture;e.bindTexture(Y,Tt),p(Y),e.unbindTexture()}}}let Bt=[],Lt=[];function _t(I){if(I.samples>0){if(vt(I)===!1){let S=I.textures,G=I.width,Z=I.height,j=n.COLOR_BUFFER_BIT,Y=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Tt=i.get(I),ot=S.length>1;if(ot)for(let bt=0;bt<S.length;bt++)e.bindFramebuffer(n.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+bt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Tt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+bt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer);let Mt=I.texture.mipmaps;Mt&&Mt.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer);for(let bt=0;bt<S.length;bt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(j|=n.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(j|=n.STENCIL_BUFFER_BIT)),ot){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Tt.__webglColorRenderbuffer[bt]);let it=i.get(S[bt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,it,0)}n.blitFramebuffer(0,0,G,Z,0,0,G,Z,j,n.NEAREST),c===!0&&(Bt.length=0,Lt.length=0,Bt.push(n.COLOR_ATTACHMENT0+bt),I.depthBuffer&&I.resolveDepthBuffer===!1&&(Bt.push(Y),Lt.push(Y),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Lt)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Bt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ot)for(let bt=0;bt<S.length;bt++){e.bindFramebuffer(n.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+bt,n.RENDERBUFFER,Tt.__webglColorRenderbuffer[bt]);let it=i.get(S[bt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Tt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+bt,n.TEXTURE_2D,it,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&c){let S=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[S])}}}function Se(I){return Math.min(r.maxSamples,I.samples)}function vt(I){let S=i.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Ht(I){let S=o.render.frame;h.get(I)!==S&&(h.set(I,S),I.update())}function Oe(I,S){let G=I.colorSpace,Z=I.format,j=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||G!==mr&&G!==Bn&&(Kt.getTransfer(G)===re?(Z!==An||j!==zn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),S}function Ie(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(l.width=I.naturalWidth||I.width,l.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(l.width=I.displayWidth,l.height=I.displayHeight):(l.width=I.width,l.height=I.height),l}this.allocateTextureUnit=F,this.resetTextureUnits=P,this.setTexture2D=B,this.setTexture2DArray=z,this.setTexture3D=q,this.setTextureCube=H,this.rebindTextures=Ye,this.setupRenderTarget=D,this.updateRenderTargetMipmap=be,this.updateMultisampleRenderTarget=_t,this.setupDepthRenderbuffer=Zt,this.setupFrameBufferTexture=mt,this.useMultisampledRTT=vt}function o1(n,t){function e(i,r=Bn){let s,o=Kt.getTransfer(r);if(i===zn)return n.UNSIGNED_BYTE;if(i===qc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Yc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===nu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===iu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===tu)return n.BYTE;if(i===eu)return n.SHORT;if(i===Rs)return n.UNSIGNED_SHORT;if(i===Xc)return n.INT;if(i===$i)return n.UNSIGNED_INT;if(i===On)return n.FLOAT;if(i===Is)return n.HALF_FLOAT;if(i===ru)return n.ALPHA;if(i===su)return n.RGB;if(i===An)return n.RGBA;if(i===_s)return n.DEPTH_COMPONENT;if(i===Ds)return n.DEPTH_STENCIL;if(i===Zc)return n.RED;if(i===$c)return n.RED_INTEGER;if(i===ou)return n.RG;if(i===Jc)return n.RG_INTEGER;if(i===Kc)return n.RGBA_INTEGER;if(i===Go||i===Ho||i===Wo||i===Xo)if(o===re)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Go)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ho)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Wo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Xo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Go)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ho)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Wo)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Xo)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===jc||i===Qc||i===tl||i===el)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===jc)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Qc)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===tl)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===el)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===nl||i===il||i===rl)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(i===nl||i===il)return o===re?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===rl)return o===re?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===sl||i===ol||i===al||i===cl||i===ll||i===hl||i===ul||i===fl||i===dl||i===pl||i===ml||i===gl||i===xl||i===yl)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(i===sl)return o===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ol)return o===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===al)return o===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===cl)return o===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ll)return o===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===hl)return o===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ul)return o===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===fl)return o===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===dl)return o===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===pl)return o===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ml)return o===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===gl)return o===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===xl)return o===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===yl)return o===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===_l||i===vl||i===Ml)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(i===_l)return o===re?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===vl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ml)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===wl||i===bl||i===Sl||i===Tl)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(i===wl)return s.COMPRESSED_RED_RGTC1_EXT;if(i===bl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Sl)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Tl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ps?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var a1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,c1=`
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

}`,Au=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Po(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Ue({vertexShader:a1,fragmentShader:c1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Nt(new _n(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Cu=class extends yi{constructor(t,e){super();let i=this,r=null,s=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,g=null,x=typeof XRWebGLBinding<"u",m=new Au,p={},v=e.getContextAttributes(),M=null,_=null,E=[],b=[],T=new Dt,C=null,y=new Ve;y.viewport=new te;let w=new Ve;w.viewport=new te;let R=[y,w],P=new Uc,F=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let K=E[$];return K===void 0&&(K=new ws,E[$]=K),K.getTargetRaySpace()},this.getControllerGrip=function($){let K=E[$];return K===void 0&&(K=new ws,E[$]=K),K.getGripSpace()},this.getHand=function($){let K=E[$];return K===void 0&&(K=new ws,E[$]=K),K.getHandSpace()};function B($){let K=b.indexOf($.inputSource);if(K===-1)return;let mt=E[K];mt!==void 0&&(mt.update($.inputSource,$.frame,l||o),mt.dispatchEvent({type:$.type,data:$.inputSource}))}function z(){r.removeEventListener("select",B),r.removeEventListener("selectstart",B),r.removeEventListener("selectend",B),r.removeEventListener("squeeze",B),r.removeEventListener("squeezestart",B),r.removeEventListener("squeezeend",B),r.removeEventListener("end",z),r.removeEventListener("inputsourceschange",q);for(let $=0;$<E.length;$++){let K=b[$];K!==null&&(b[$]=null,E[$].disconnect(K))}F=null,L=null,m.reset();for(let $ in p)delete p[$];t.setRenderTarget(M),f=null,d=null,u=null,r=null,_=null,Yt.stop(),i.isPresenting=!1,t.setPixelRatio(C),t.setSize(T.width,T.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){s=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){a=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function($){l=$},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(r,e)),u},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function($){if(r=$,r!==null){if(M=t.getRenderTarget(),r.addEventListener("select",B),r.addEventListener("selectstart",B),r.addEventListener("selectend",B),r.addEventListener("squeeze",B),r.addEventListener("squeezestart",B),r.addEventListener("squeezeend",B),r.addEventListener("end",z),r.addEventListener("inputsourceschange",q),v.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(T),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let mt=null,Ft=null,Et=null;v.depth&&(Et=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,mt=v.stencil?Ds:_s,Ft=v.stencil?Ps:$i);let Zt={colorFormat:e.RGBA8,depthFormat:Et,scaleFactor:s};u=this.getBinding(),d=u.createProjectionLayer(Zt),r.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),_=new En(d.textureWidth,d.textureHeight,{format:An,type:zn,depthTexture:new Io(d.textureWidth,d.textureHeight,Ft,void 0,void 0,void 0,void 0,void 0,void 0,mt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let mt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(r,e,mt),r.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new En(f.framebufferWidth,f.framebufferHeight,{format:An,type:zn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await r.requestReferenceSpace(a),Yt.setContext(r),Yt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function q($){for(let K=0;K<$.removed.length;K++){let mt=$.removed[K],Ft=b.indexOf(mt);Ft>=0&&(b[Ft]=null,E[Ft].disconnect(mt))}for(let K=0;K<$.added.length;K++){let mt=$.added[K],Ft=b.indexOf(mt);if(Ft===-1){for(let Zt=0;Zt<E.length;Zt++)if(Zt>=b.length){b.push(mt),Ft=Zt;break}else if(b[Zt]===null){b[Zt]=mt,Ft=Zt;break}if(Ft===-1)break}let Et=E[Ft];Et&&Et.connect(mt)}}let H=new U,tt=new U;function at($,K,mt){H.setFromMatrixPosition(K.matrixWorld),tt.setFromMatrixPosition(mt.matrixWorld);let Ft=H.distanceTo(tt),Et=K.projectionMatrix.elements,Zt=mt.projectionMatrix.elements,Ye=Et[14]/(Et[10]-1),D=Et[14]/(Et[10]+1),be=(Et[9]+1)/Et[5],Bt=(Et[9]-1)/Et[5],Lt=(Et[8]-1)/Et[0],_t=(Zt[8]+1)/Zt[0],Se=Ye*Lt,vt=Ye*_t,Ht=Ft/(-Lt+_t),Oe=Ht*-Lt;if(K.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(Oe),$.translateZ(Ht),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),Et[10]===-1)$.projectionMatrix.copy(K.projectionMatrix),$.projectionMatrixInverse.copy(K.projectionMatrixInverse);else{let Ie=Ye+Ht,I=D+Ht,S=Se-Oe,G=vt+(Ft-Oe),Z=be*D/I*Ie,j=Bt*D/I*Ie;$.projectionMatrix.makePerspective(S,G,Z,j,Ie,I),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function xt($,K){K===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(K.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(r===null)return;let K=$.near,mt=$.far;m.texture!==null&&(m.depthNear>0&&(K=m.depthNear),m.depthFar>0&&(mt=m.depthFar)),P.near=w.near=y.near=K,P.far=w.far=y.far=mt,(F!==P.near||L!==P.far)&&(r.updateRenderState({depthNear:P.near,depthFar:P.far}),F=P.near,L=P.far),P.layers.mask=$.layers.mask|6,y.layers.mask=P.layers.mask&3,w.layers.mask=P.layers.mask&5;let Ft=$.parent,Et=P.cameras;xt(P,Ft);for(let Zt=0;Zt<Et.length;Zt++)xt(Et[Zt],Ft);Et.length===2?at(P,y,w):P.projectionMatrix.copy(y.projectionMatrix),It($,P,Ft)};function It($,K,mt){mt===null?$.matrix.copy(K.matrixWorld):($.matrix.copy(mt.matrixWorld),$.matrix.invert(),$.matrix.multiply(K.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(K.projectionMatrix),$.projectionMatrixInverse.copy(K.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=mc*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function($){c=$,d!==null&&(d.fixedFoveation=$),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=$)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(P)},this.getCameraTexture=function($){return p[$]};let Jt=null;function le($,K){if(h=K.getViewerPose(l||o),g=K,h!==null){let mt=h.views;f!==null&&(t.setRenderTargetFramebuffer(_,f.framebuffer),t.setRenderTarget(_));let Ft=!1;mt.length!==P.cameras.length&&(P.cameras.length=0,Ft=!0);for(let D=0;D<mt.length;D++){let be=mt[D],Bt=null;if(f!==null)Bt=f.getViewport(be);else{let _t=u.getViewSubImage(d,be);Bt=_t.viewport,D===0&&(t.setRenderTargetTextures(_,_t.colorTexture,_t.depthStencilTexture),t.setRenderTarget(_))}let Lt=R[D];Lt===void 0&&(Lt=new Ve,Lt.layers.enable(D),Lt.viewport=new te,R[D]=Lt),Lt.matrix.fromArray(be.transform.matrix),Lt.matrix.decompose(Lt.position,Lt.quaternion,Lt.scale),Lt.projectionMatrix.fromArray(be.projectionMatrix),Lt.projectionMatrixInverse.copy(Lt.projectionMatrix).invert(),Lt.viewport.set(Bt.x,Bt.y,Bt.width,Bt.height),D===0&&(P.matrix.copy(Lt.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),Ft===!0&&P.cameras.push(Lt)}let Et=r.enabledFeatures;if(Et&&Et.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){u=i.getBinding();let D=u.getDepthInformation(mt[0]);D&&D.isValid&&D.texture&&m.init(D,r.renderState)}if(Et&&Et.includes("camera-access")&&x){t.state.unbindTexture(),u=i.getBinding();for(let D=0;D<mt.length;D++){let be=mt[D].camera;if(be){let Bt=p[be];Bt||(Bt=new Po,p[be]=Bt);let Lt=u.getCameraImage(be);Bt.sourceTexture=Lt}}}}for(let mt=0;mt<E.length;mt++){let Ft=b[mt],Et=E[mt];Ft!==null&&Et!==void 0&&Et.update(Ft,K,l||o)}Jt&&Jt($,K),K.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:K}),g=null}let Yt=new im;Yt.setAnimationLoop(le),this.setAnimationLoop=function($){Jt=$},this.dispose=function(){}}},br=new Fn,l1=new me;function h1(n,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,uu(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function r(m,p,v,M,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),u(m,p)):p.isMeshPhongMaterial?(s(m,p),h(m,p)):p.isMeshStandardMaterial?(s(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,_)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),x(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,v,M):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===rn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===rn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let v=t.get(p),M=v.envMap,_=v.envMapRotation;M&&(m.envMap.value=M,br.copy(_),br.x*=-1,br.y*=-1,br.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(br.y*=-1,br.z*=-1),m.envMapRotation.value.setFromMatrix4(l1.makeRotationFromEuler(br)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,v,M){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*v,m.scale.value=M*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,v){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===rn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let v=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function u1(n,t,e,i){let r={},s={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(v,M){let _=M.program;i.uniformBlockBinding(v,_)}function l(v,M){let _=r[v.id];_===void 0&&(g(v),_=h(v),r[v.id]=_,v.addEventListener("dispose",m));let E=M.program;i.updateUBOMapping(v,E);let b=t.render.frame;s[v.id]!==b&&(d(v),s[v.id]=b)}function h(v){let M=u();v.__bindingPointIndex=M;let _=n.createBuffer(),E=v.__size,b=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,_),n.bufferData(n.UNIFORM_BUFFER,E,b),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,M,_),_}function u(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(v){let M=r[v.id],_=v.uniforms,E=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let b=0,T=_.length;b<T;b++){let C=Array.isArray(_[b])?_[b]:[_[b]];for(let y=0,w=C.length;y<w;y++){let R=C[y];if(f(R,b,y,E)===!0){let P=R.__offset,F=Array.isArray(R.value)?R.value:[R.value],L=0;for(let B=0;B<F.length;B++){let z=F[B],q=x(z);typeof z=="number"||typeof z=="boolean"?(R.__data[0]=z,n.bufferSubData(n.UNIFORM_BUFFER,P+L,R.__data)):z.isMatrix3?(R.__data[0]=z.elements[0],R.__data[1]=z.elements[1],R.__data[2]=z.elements[2],R.__data[3]=0,R.__data[4]=z.elements[3],R.__data[5]=z.elements[4],R.__data[6]=z.elements[5],R.__data[7]=0,R.__data[8]=z.elements[6],R.__data[9]=z.elements[7],R.__data[10]=z.elements[8],R.__data[11]=0):(z.toArray(R.__data,L),L+=q.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,P,R.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(v,M,_,E){let b=v.value,T=M+"_"+_;if(E[T]===void 0)return typeof b=="number"||typeof b=="boolean"?E[T]=b:E[T]=b.clone(),!0;{let C=E[T];if(typeof b=="number"||typeof b=="boolean"){if(C!==b)return E[T]=b,!0}else if(C.equals(b)===!1)return C.copy(b),!0}return!1}function g(v){let M=v.uniforms,_=0,E=16;for(let T=0,C=M.length;T<C;T++){let y=Array.isArray(M[T])?M[T]:[M[T]];for(let w=0,R=y.length;w<R;w++){let P=y[w],F=Array.isArray(P.value)?P.value:[P.value];for(let L=0,B=F.length;L<B;L++){let z=F[L],q=x(z),H=_%E,tt=H%q.boundary,at=H+tt;_+=tt,at!==0&&E-at<q.storage&&(_+=E-at),P.__data=new Float32Array(q.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=_,_+=q.storage}}}let b=_%E;return b>0&&(_+=E-b),v.__size=_,v.__cache={},this}function x(v){let M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=48,M.storage=48):v.isMatrix4?(M.boundary=64,M.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),M}function m(v){let M=v.target;M.removeEventListener("dispose",m);let _=o.indexOf(M.__bindingPointIndex);o.splice(_,1),n.deleteBuffer(r[M.id]),delete r[M.id],delete s[M.id]}function p(){for(let v in r)n.deleteBuffer(r[v]);o=[],r={},s={}}return{bind:c,update:l,dispose:p}}var Il=class{constructor(t={}){let{canvas:e=Cp(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,v=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=bi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,E=!1;this._outputColorSpace=en;let b=0,T=0,C=null,y=-1,w=null,R=new te,P=new te,F=null,L=new wt(0),B=0,z=e.width,q=e.height,H=1,tt=null,at=null,xt=new te(0,0,z,q),It=new te(0,0,z,q),Jt=!1,le=new Ts,Yt=!1,$=!1,K=new me,mt=new U,Ft=new te,Et={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Zt=!1;function Ye(){return C===null?H:1}let D=i;function be(A,O){return e.getContext(A,O)}try{let A={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",ct,!1),e.addEventListener("webglcontextrestored",pt,!1),e.addEventListener("webglcontextcreationerror",et,!1),D===null){let O="webgl2";if(D=be(O,A),D===null)throw be(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let Bt,Lt,_t,Se,vt,Ht,Oe,Ie,I,S,G,Z,j,Y,Tt,ot,Mt,bt,it,ft,Pt,St,ht,Gt;function N(){Bt=new Rv(D),Bt.init(),St=new o1(D,Bt),Lt=new wv(D,Bt,t,St),_t=new r1(D,Bt),Lt.reversedDepthBuffer&&d&&_t.buffers.depth.setReversed(!0),Se=new Dv(D),vt=new XM,Ht=new s1(D,Bt,_t,vt,Lt,St,Se),Oe=new Sv(_),Ie=new Cv(_),I=new Ox(D),ht=new vv(D,I),S=new Iv(D,I,Se,ht),G=new Uv(D,S,I,Se),it=new Lv(D,Lt,Ht),ot=new bv(vt),Z=new WM(_,Oe,Ie,Bt,Lt,ht,ot),j=new h1(_,vt),Y=new YM,Tt=new QM(Bt),bt=new _v(_,Oe,Ie,_t,G,f,c),Mt=new n1(_,G,Lt),Gt=new u1(D,Se,Lt,_t),ft=new Mv(D,Bt,Se),Pt=new Pv(D,Bt,Se),Se.programs=Z.programs,_.capabilities=Lt,_.extensions=Bt,_.properties=vt,_.renderLists=Y,_.shadowMap=Mt,_.state=_t,_.info=Se}N();let rt=new Cu(_,D);this.xr=rt,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let A=Bt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=Bt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(A){A!==void 0&&(H=A,this.setSize(z,q,!1))},this.getSize=function(A){return A.set(z,q)},this.setSize=function(A,O,W=!0){if(rt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}z=A,q=O,e.width=Math.floor(A*H),e.height=Math.floor(O*H),W===!0&&(e.style.width=A+"px",e.style.height=O+"px"),this.setViewport(0,0,A,O)},this.getDrawingBufferSize=function(A){return A.set(z*H,q*H).floor()},this.setDrawingBufferSize=function(A,O,W){z=A,q=O,H=W,e.width=Math.floor(A*W),e.height=Math.floor(O*W),this.setViewport(0,0,A,O)},this.getCurrentViewport=function(A){return A.copy(R)},this.getViewport=function(A){return A.copy(xt)},this.setViewport=function(A,O,W,X){A.isVector4?xt.set(A.x,A.y,A.z,A.w):xt.set(A,O,W,X),_t.viewport(R.copy(xt).multiplyScalar(H).round())},this.getScissor=function(A){return A.copy(It)},this.setScissor=function(A,O,W,X){A.isVector4?It.set(A.x,A.y,A.z,A.w):It.set(A,O,W,X),_t.scissor(P.copy(It).multiplyScalar(H).round())},this.getScissorTest=function(){return Jt},this.setScissorTest=function(A){_t.setScissorTest(Jt=A)},this.setOpaqueSort=function(A){tt=A},this.setTransparentSort=function(A){at=A},this.getClearColor=function(A){return A.copy(bt.getClearColor())},this.setClearColor=function(){bt.setClearColor(...arguments)},this.getClearAlpha=function(){return bt.getClearAlpha()},this.setClearAlpha=function(){bt.setClearAlpha(...arguments)},this.clear=function(A=!0,O=!0,W=!0){let X=0;if(A){let k=!1;if(C!==null){let nt=C.texture.format;k=nt===Kc||nt===Jc||nt===$c}if(k){let nt=C.texture.type,ut=nt===zn||nt===$i||nt===Rs||nt===Ps||nt===qc||nt===Yc,gt=bt.getClearColor(),dt=bt.getClearAlpha(),Rt=gt.r,Ut=gt.g,At=gt.b;ut?(g[0]=Rt,g[1]=Ut,g[2]=At,g[3]=dt,D.clearBufferuiv(D.COLOR,0,g)):(x[0]=Rt,x[1]=Ut,x[2]=At,x[3]=dt,D.clearBufferiv(D.COLOR,0,x))}else X|=D.COLOR_BUFFER_BIT}O&&(X|=D.DEPTH_BUFFER_BIT),W&&(X|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ct,!1),e.removeEventListener("webglcontextrestored",pt,!1),e.removeEventListener("webglcontextcreationerror",et,!1),bt.dispose(),Y.dispose(),Tt.dispose(),vt.dispose(),Oe.dispose(),Ie.dispose(),G.dispose(),ht.dispose(),Gt.dispose(),Z.dispose(),rt.dispose(),rt.removeEventListener("sessionstart",qn),rt.removeEventListener("sessionend",Ff),sr.stop()};function ct(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function pt(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let A=Se.autoReset,O=Mt.enabled,W=Mt.autoUpdate,X=Mt.needsUpdate,k=Mt.type;N(),Se.autoReset=A,Mt.enabled=O,Mt.autoUpdate=W,Mt.needsUpdate=X,Mt.type=k}function et(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function J(A){let O=A.target;O.removeEventListener("dispose",J),yt(O)}function yt(A){zt(A),vt.remove(A)}function zt(A){let O=vt.get(A).programs;O!==void 0&&(O.forEach(function(W){Z.releaseProgram(W)}),A.isShaderMaterial&&Z.releaseShaderCache(A))}this.renderBufferDirect=function(A,O,W,X,k,nt){O===null&&(O=Et);let ut=k.isMesh&&k.matrixWorld.determinant()<0,gt=Pg(A,O,W,X,k);_t.setMaterial(X,ut);let dt=W.index,Rt=1;if(X.wireframe===!0){if(dt=S.getWireframeAttribute(W),dt===void 0)return;Rt=2}let Ut=W.drawRange,At=W.attributes.position,Xt=Ut.start*Rt,he=(Ut.start+Ut.count)*Rt;nt!==null&&(Xt=Math.max(Xt,nt.start*Rt),he=Math.min(he,(nt.start+nt.count)*Rt)),dt!==null?(Xt=Math.max(Xt,0),he=Math.min(he,dt.count)):At!=null&&(Xt=Math.max(Xt,0),he=Math.min(he,At.count));let Ae=he-Xt;if(Ae<0||Ae===1/0)return;ht.setup(k,X,gt,W,dt);let Me,de=ft;if(dt!==null&&(Me=I.get(dt),de=Pt,de.setIndex(Me)),k.isMesh)X.wireframe===!0?(_t.setLineWidth(X.wireframeLinewidth*Ye()),de.setMode(D.LINES)):de.setMode(D.TRIANGLES);else if(k.isLine){let Ct=X.linewidth;Ct===void 0&&(Ct=1),_t.setLineWidth(Ct*Ye()),k.isLineSegments?de.setMode(D.LINES):k.isLineLoop?de.setMode(D.LINE_LOOP):de.setMode(D.LINE_STRIP)}else k.isPoints?de.setMode(D.POINTS):k.isSprite&&de.setMode(D.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)vs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),de.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(Bt.get("WEBGL_multi_draw"))de.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{let Ct=k._multiDrawStarts,Te=k._multiDrawCounts,Qt=k._multiDrawCount,dn=dt?I.get(dt).bytesPerElement:1,Zr=vt.get(X).currentProgram.getUniforms();for(let pn=0;pn<Qt;pn++)Zr.setValue(D,"_gl_DrawID",pn),de.render(Ct[pn]/dn,Te[pn])}else if(k.isInstancedMesh)de.renderInstances(Xt,Ae,k.count);else if(W.isInstancedBufferGeometry){let Ct=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Te=Math.min(W.instanceCount,Ct);de.renderInstances(Xt,Ae,Te)}else de.render(Xt,Ae)};function xe(A,O,W){A.transparent===!0&&A.side===Pe&&A.forceSinglePass===!1?(A.side=rn,A.needsUpdate=!0,Ia(A,O,W),A.side=xi,A.needsUpdate=!0,Ia(A,O,W),A.side=Pe):Ia(A,O,W)}this.compile=function(A,O,W=null){W===null&&(W=A),p=Tt.get(W),p.init(O),M.push(p),W.traverseVisible(function(k){k.isLight&&k.layers.test(O.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),A!==W&&A.traverseVisible(function(k){k.isLight&&k.layers.test(O.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),p.setupLights();let X=new Set;return A.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;let nt=k.material;if(nt)if(Array.isArray(nt))for(let ut=0;ut<nt.length;ut++){let gt=nt[ut];xe(gt,W,k),X.add(gt)}else xe(nt,W,k),X.add(nt)}),p=M.pop(),X},this.compileAsync=function(A,O,W=null){let X=this.compile(A,O,W);return new Promise(k=>{function nt(){if(X.forEach(function(ut){vt.get(ut).currentProgram.isReady()&&X.delete(ut)}),X.size===0){k(A);return}setTimeout(nt,10)}Bt.get("KHR_parallel_shader_compile")!==null?nt():setTimeout(nt,10)})};let ie=null;function li(A){ie&&ie(A)}function qn(){sr.stop()}function Ff(){sr.start()}let sr=new im;sr.setAnimationLoop(li),typeof self<"u"&&sr.setContext(self),this.setAnimationLoop=function(A){ie=A,rt.setAnimationLoop(A),A===null?sr.stop():sr.start()},rt.addEventListener("sessionstart",qn),rt.addEventListener("sessionend",Ff),this.render=function(A,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),rt.enabled===!0&&rt.isPresenting===!0&&(rt.cameraAutoUpdate===!0&&rt.updateCamera(O),O=rt.getCamera()),A.isScene===!0&&A.onBeforeRender(_,A,O,C),p=Tt.get(A,M.length),p.init(O),M.push(p),K.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),le.setFromProjectionMatrix(K,Nn,O.reversedDepth),$=this.localClippingEnabled,Yt=ot.init(this.clippingPlanes,$),m=Y.get(A,v.length),m.init(),v.push(m),rt.enabled===!0&&rt.isPresenting===!0){let nt=_.xr.getDepthSensingMesh();nt!==null&&oh(nt,O,-1/0,_.sortObjects)}oh(A,O,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(tt,at),Zt=rt.enabled===!1||rt.isPresenting===!1||rt.hasDepthSensing()===!1,Zt&&bt.addToRenderList(m,A),this.info.render.frame++,Yt===!0&&ot.beginShadows();let W=p.state.shadowsArray;Mt.render(W,A,O),Yt===!0&&ot.endShadows(),this.info.autoReset===!0&&this.info.reset();let X=m.opaque,k=m.transmissive;if(p.setupLights(),O.isArrayCamera){let nt=O.cameras;if(k.length>0)for(let ut=0,gt=nt.length;ut<gt;ut++){let dt=nt[ut];Of(X,k,A,dt)}Zt&&bt.render(A);for(let ut=0,gt=nt.length;ut<gt;ut++){let dt=nt[ut];zf(m,A,dt,dt.viewport)}}else k.length>0&&Of(X,k,A,O),Zt&&bt.render(A),zf(m,A,O);C!==null&&T===0&&(Ht.updateMultisampleRenderTarget(C),Ht.updateRenderTargetMipmap(C)),A.isScene===!0&&A.onAfterRender(_,A,O),ht.resetDefaultState(),y=-1,w=null,M.pop(),M.length>0?(p=M[M.length-1],Yt===!0&&ot.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,v.pop(),v.length>0?m=v[v.length-1]:m=null};function oh(A,O,W,X){if(A.visible===!1)return;if(A.layers.test(O.layers)){if(A.isGroup)W=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(O);else if(A.isLight)p.pushLight(A),A.castShadow&&p.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||le.intersectsSprite(A)){X&&Ft.setFromMatrixPosition(A.matrixWorld).applyMatrix4(K);let ut=G.update(A),gt=A.material;gt.visible&&m.push(A,ut,gt,W,Ft.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||le.intersectsObject(A))){let ut=G.update(A),gt=A.material;if(X&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Ft.copy(A.boundingSphere.center)):(ut.boundingSphere===null&&ut.computeBoundingSphere(),Ft.copy(ut.boundingSphere.center)),Ft.applyMatrix4(A.matrixWorld).applyMatrix4(K)),Array.isArray(gt)){let dt=ut.groups;for(let Rt=0,Ut=dt.length;Rt<Ut;Rt++){let At=dt[Rt],Xt=gt[At.materialIndex];Xt&&Xt.visible&&m.push(A,ut,Xt,W,Ft.z,At)}}else gt.visible&&m.push(A,ut,gt,W,Ft.z,null)}}let nt=A.children;for(let ut=0,gt=nt.length;ut<gt;ut++)oh(nt[ut],O,W,X)}function zf(A,O,W,X){let k=A.opaque,nt=A.transmissive,ut=A.transparent;p.setupLightsView(W),Yt===!0&&ot.setGlobalState(_.clippingPlanes,W),X&&_t.viewport(R.copy(X)),k.length>0&&Ra(k,O,W),nt.length>0&&Ra(nt,O,W),ut.length>0&&Ra(ut,O,W),_t.buffers.depth.setTest(!0),_t.buffers.depth.setMask(!0),_t.buffers.color.setMask(!0),_t.setPolygonOffset(!1)}function Of(A,O,W,X){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[X.id]===void 0&&(p.state.transmissionRenderTarget[X.id]=new En(1,1,{generateMipmaps:!0,type:Bt.has("EXT_color_buffer_half_float")||Bt.has("EXT_color_buffer_float")?Is:zn,minFilter:Zi,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Kt.workingColorSpace}));let nt=p.state.transmissionRenderTarget[X.id],ut=X.viewport||R;nt.setSize(ut.z*_.transmissionResolutionScale,ut.w*_.transmissionResolutionScale);let gt=_.getRenderTarget(),dt=_.getActiveCubeFace(),Rt=_.getActiveMipmapLevel();_.setRenderTarget(nt),_.getClearColor(L),B=_.getClearAlpha(),B<1&&_.setClearColor(16777215,.5),_.clear(),Zt&&bt.render(W);let Ut=_.toneMapping;_.toneMapping=bi;let At=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),p.setupLightsView(X),Yt===!0&&ot.setGlobalState(_.clippingPlanes,X),Ra(A,W,X),Ht.updateMultisampleRenderTarget(nt),Ht.updateRenderTargetMipmap(nt),Bt.has("WEBGL_multisampled_render_to_texture")===!1){let Xt=!1;for(let he=0,Ae=O.length;he<Ae;he++){let Me=O[he],de=Me.object,Ct=Me.geometry,Te=Me.material,Qt=Me.group;if(Te.side===Pe&&de.layers.test(X.layers)){let dn=Te.side;Te.side=rn,Te.needsUpdate=!0,Bf(de,W,X,Ct,Te,Qt),Te.side=dn,Te.needsUpdate=!0,Xt=!0}}Xt===!0&&(Ht.updateMultisampleRenderTarget(nt),Ht.updateRenderTargetMipmap(nt))}_.setRenderTarget(gt,dt,Rt),_.setClearColor(L,B),At!==void 0&&(X.viewport=At),_.toneMapping=Ut}function Ra(A,O,W){let X=O.isScene===!0?O.overrideMaterial:null;for(let k=0,nt=A.length;k<nt;k++){let ut=A[k],gt=ut.object,dt=ut.geometry,Rt=ut.group,Ut=ut.material;Ut.allowOverride===!0&&X!==null&&(Ut=X),gt.layers.test(W.layers)&&Bf(gt,O,W,dt,Ut,Rt)}}function Bf(A,O,W,X,k,nt){A.onBeforeRender(_,O,W,X,k,nt),A.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),k.onBeforeRender(_,O,W,X,A,nt),k.transparent===!0&&k.side===Pe&&k.forceSinglePass===!1?(k.side=rn,k.needsUpdate=!0,_.renderBufferDirect(W,O,X,k,A,nt),k.side=xi,k.needsUpdate=!0,_.renderBufferDirect(W,O,X,k,A,nt),k.side=Pe):_.renderBufferDirect(W,O,X,k,A,nt),A.onAfterRender(_,O,W,X,k,nt)}function Ia(A,O,W){O.isScene!==!0&&(O=Et);let X=vt.get(A),k=p.state.lights,nt=p.state.shadowsArray,ut=k.state.version,gt=Z.getParameters(A,k.state,nt,O,W),dt=Z.getProgramCacheKey(gt),Rt=X.programs;X.environment=A.isMeshStandardMaterial?O.environment:null,X.fog=O.fog,X.envMap=(A.isMeshStandardMaterial?Ie:Oe).get(A.envMap||X.environment),X.envMapRotation=X.environment!==null&&A.envMap===null?O.environmentRotation:A.envMapRotation,Rt===void 0&&(A.addEventListener("dispose",J),Rt=new Map,X.programs=Rt);let Ut=Rt.get(dt);if(Ut!==void 0){if(X.currentProgram===Ut&&X.lightsStateVersion===ut)return Vf(A,gt),Ut}else gt.uniforms=Z.getUniforms(A),A.onBeforeCompile(gt,_),Ut=Z.acquireProgram(gt,dt),Rt.set(dt,Ut),X.uniforms=gt.uniforms;let At=X.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(At.clippingPlanes=ot.uniform),Vf(A,gt),X.needsLights=Lg(A),X.lightsStateVersion=ut,X.needsLights&&(At.ambientLightColor.value=k.state.ambient,At.lightProbe.value=k.state.probe,At.directionalLights.value=k.state.directional,At.directionalLightShadows.value=k.state.directionalShadow,At.spotLights.value=k.state.spot,At.spotLightShadows.value=k.state.spotShadow,At.rectAreaLights.value=k.state.rectArea,At.ltc_1.value=k.state.rectAreaLTC1,At.ltc_2.value=k.state.rectAreaLTC2,At.pointLights.value=k.state.point,At.pointLightShadows.value=k.state.pointShadow,At.hemisphereLights.value=k.state.hemi,At.directionalShadowMap.value=k.state.directionalShadowMap,At.directionalShadowMatrix.value=k.state.directionalShadowMatrix,At.spotShadowMap.value=k.state.spotShadowMap,At.spotLightMatrix.value=k.state.spotLightMatrix,At.spotLightMap.value=k.state.spotLightMap,At.pointShadowMap.value=k.state.pointShadowMap,At.pointShadowMatrix.value=k.state.pointShadowMatrix),X.currentProgram=Ut,X.uniformsList=null,Ut}function kf(A){if(A.uniformsList===null){let O=A.currentProgram.getUniforms();A.uniformsList=Ns.seqWithValue(O.seq,A.uniforms)}return A.uniformsList}function Vf(A,O){let W=vt.get(A);W.outputColorSpace=O.outputColorSpace,W.batching=O.batching,W.batchingColor=O.batchingColor,W.instancing=O.instancing,W.instancingColor=O.instancingColor,W.instancingMorph=O.instancingMorph,W.skinning=O.skinning,W.morphTargets=O.morphTargets,W.morphNormals=O.morphNormals,W.morphColors=O.morphColors,W.morphTargetsCount=O.morphTargetsCount,W.numClippingPlanes=O.numClippingPlanes,W.numIntersection=O.numClipIntersection,W.vertexAlphas=O.vertexAlphas,W.vertexTangents=O.vertexTangents,W.toneMapping=O.toneMapping}function Pg(A,O,W,X,k){O.isScene!==!0&&(O=Et),Ht.resetTextureUnits();let nt=O.fog,ut=X.isMeshStandardMaterial?O.environment:null,gt=C===null?_.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:mr,dt=(X.isMeshStandardMaterial?Ie:Oe).get(X.envMap||ut),Rt=X.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Ut=!!W.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),At=!!W.morphAttributes.position,Xt=!!W.morphAttributes.normal,he=!!W.morphAttributes.color,Ae=bi;X.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Ae=_.toneMapping);let Me=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,de=Me!==void 0?Me.length:0,Ct=vt.get(X),Te=p.state.lights;if(Yt===!0&&($===!0||A!==w)){let Qe=A===w&&X.id===y;ot.setState(X,A,Qe)}let Qt=!1;X.version===Ct.__version?(Ct.needsLights&&Ct.lightsStateVersion!==Te.state.version||Ct.outputColorSpace!==gt||k.isBatchedMesh&&Ct.batching===!1||!k.isBatchedMesh&&Ct.batching===!0||k.isBatchedMesh&&Ct.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&Ct.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&Ct.instancing===!1||!k.isInstancedMesh&&Ct.instancing===!0||k.isSkinnedMesh&&Ct.skinning===!1||!k.isSkinnedMesh&&Ct.skinning===!0||k.isInstancedMesh&&Ct.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Ct.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Ct.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Ct.instancingMorph===!1&&k.morphTexture!==null||Ct.envMap!==dt||X.fog===!0&&Ct.fog!==nt||Ct.numClippingPlanes!==void 0&&(Ct.numClippingPlanes!==ot.numPlanes||Ct.numIntersection!==ot.numIntersection)||Ct.vertexAlphas!==Rt||Ct.vertexTangents!==Ut||Ct.morphTargets!==At||Ct.morphNormals!==Xt||Ct.morphColors!==he||Ct.toneMapping!==Ae||Ct.morphTargetsCount!==de)&&(Qt=!0):(Qt=!0,Ct.__version=X.version);let dn=Ct.currentProgram;Qt===!0&&(dn=Ia(X,O,k));let Zr=!1,pn=!1,js=!1,Ee=dn.getUniforms(),bn=Ct.uniforms;if(_t.useProgram(dn.program)&&(Zr=!0,pn=!0,js=!0),X.id!==y&&(y=X.id,pn=!0),Zr||w!==A){_t.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),Ee.setValue(D,"projectionMatrix",A.projectionMatrix),Ee.setValue(D,"viewMatrix",A.matrixWorldInverse);let on=Ee.map.cameraPosition;on!==void 0&&on.setValue(D,mt.setFromMatrixPosition(A.matrixWorld)),Lt.logarithmicDepthBuffer&&Ee.setValue(D,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&Ee.setValue(D,"isOrthographic",A.isOrthographicCamera===!0),w!==A&&(w=A,pn=!0,js=!0)}if(k.isSkinnedMesh){Ee.setOptional(D,k,"bindMatrix"),Ee.setOptional(D,k,"bindMatrixInverse");let Qe=k.skeleton;Qe&&(Qe.boneTexture===null&&Qe.computeBoneTexture(),Ee.setValue(D,"boneTexture",Qe.boneTexture,Ht))}k.isBatchedMesh&&(Ee.setOptional(D,k,"batchingTexture"),Ee.setValue(D,"batchingTexture",k._matricesTexture,Ht),Ee.setOptional(D,k,"batchingIdTexture"),Ee.setValue(D,"batchingIdTexture",k._indirectTexture,Ht),Ee.setOptional(D,k,"batchingColorTexture"),k._colorsTexture!==null&&Ee.setValue(D,"batchingColorTexture",k._colorsTexture,Ht));let Sn=W.morphAttributes;if((Sn.position!==void 0||Sn.normal!==void 0||Sn.color!==void 0)&&it.update(k,W,dn),(pn||Ct.receiveShadow!==k.receiveShadow)&&(Ct.receiveShadow=k.receiveShadow,Ee.setValue(D,"receiveShadow",k.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(bn.envMap.value=dt,bn.flipEnvMap.value=dt.isCubeTexture&&dt.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&O.environment!==null&&(bn.envMapIntensity.value=O.environmentIntensity),pn&&(Ee.setValue(D,"toneMappingExposure",_.toneMappingExposure),Ct.needsLights&&Dg(bn,js),nt&&X.fog===!0&&j.refreshFogUniforms(bn,nt),j.refreshMaterialUniforms(bn,X,H,q,p.state.transmissionRenderTarget[A.id]),Ns.upload(D,kf(Ct),bn,Ht)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Ns.upload(D,kf(Ct),bn,Ht),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&Ee.setValue(D,"center",k.center),Ee.setValue(D,"modelViewMatrix",k.modelViewMatrix),Ee.setValue(D,"normalMatrix",k.normalMatrix),Ee.setValue(D,"modelMatrix",k.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){let Qe=X.uniformsGroups;for(let on=0,ah=Qe.length;on<ah;on++){let or=Qe[on];Gt.update(or,dn),Gt.bind(or,dn)}}return dn}function Dg(A,O){A.ambientLightColor.needsUpdate=O,A.lightProbe.needsUpdate=O,A.directionalLights.needsUpdate=O,A.directionalLightShadows.needsUpdate=O,A.pointLights.needsUpdate=O,A.pointLightShadows.needsUpdate=O,A.spotLights.needsUpdate=O,A.spotLightShadows.needsUpdate=O,A.rectAreaLights.needsUpdate=O,A.hemisphereLights.needsUpdate=O}function Lg(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(A,O,W){let X=vt.get(A);X.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),vt.get(A.texture).__webglTexture=O,vt.get(A.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:W,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,O){let W=vt.get(A);W.__webglFramebuffer=O,W.__useDefaultFramebuffer=O===void 0};let Ug=D.createFramebuffer();this.setRenderTarget=function(A,O=0,W=0){C=A,b=O,T=W;let X=!0,k=null,nt=!1,ut=!1;if(A){let dt=vt.get(A);if(dt.__useDefaultFramebuffer!==void 0)_t.bindFramebuffer(D.FRAMEBUFFER,null),X=!1;else if(dt.__webglFramebuffer===void 0)Ht.setupRenderTarget(A);else if(dt.__hasExternalTextures)Ht.rebindTextures(A,vt.get(A.texture).__webglTexture,vt.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let At=A.depthTexture;if(dt.__boundDepthTexture!==At){if(At!==null&&vt.has(At)&&(A.width!==At.image.width||A.height!==At.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ht.setupDepthRenderbuffer(A)}}let Rt=A.texture;(Rt.isData3DTexture||Rt.isDataArrayTexture||Rt.isCompressedArrayTexture)&&(ut=!0);let Ut=vt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Ut[O])?k=Ut[O][W]:k=Ut[O],nt=!0):A.samples>0&&Ht.useMultisampledRTT(A)===!1?k=vt.get(A).__webglMultisampledFramebuffer:Array.isArray(Ut)?k=Ut[W]:k=Ut,R.copy(A.viewport),P.copy(A.scissor),F=A.scissorTest}else R.copy(xt).multiplyScalar(H).floor(),P.copy(It).multiplyScalar(H).floor(),F=Jt;if(W!==0&&(k=Ug),_t.bindFramebuffer(D.FRAMEBUFFER,k)&&X&&_t.drawBuffers(A,k),_t.viewport(R),_t.scissor(P),_t.setScissorTest(F),nt){let dt=vt.get(A.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+O,dt.__webglTexture,W)}else if(ut){let dt=O;for(let Rt=0;Rt<A.textures.length;Rt++){let Ut=vt.get(A.textures[Rt]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Rt,Ut.__webglTexture,W,dt)}}else if(A!==null&&W!==0){let dt=vt.get(A.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,dt.__webglTexture,W)}y=-1},this.readRenderTargetPixels=function(A,O,W,X,k,nt,ut,gt=0){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let dt=vt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&ut!==void 0&&(dt=dt[ut]),dt){_t.bindFramebuffer(D.FRAMEBUFFER,dt);try{let Rt=A.textures[gt],Ut=Rt.format,At=Rt.type;if(!Lt.textureFormatReadable(Ut)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Lt.textureTypeReadable(At)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=A.width-X&&W>=0&&W<=A.height-k&&(A.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+gt),D.readPixels(O,W,X,k,St.convert(Ut),St.convert(At),nt))}finally{let Rt=C!==null?vt.get(C).__webglFramebuffer:null;_t.bindFramebuffer(D.FRAMEBUFFER,Rt)}}},this.readRenderTargetPixelsAsync=async function(A,O,W,X,k,nt,ut,gt=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let dt=vt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&ut!==void 0&&(dt=dt[ut]),dt)if(O>=0&&O<=A.width-X&&W>=0&&W<=A.height-k){_t.bindFramebuffer(D.FRAMEBUFFER,dt);let Rt=A.textures[gt],Ut=Rt.format,At=Rt.type;if(!Lt.textureFormatReadable(Ut))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Lt.textureTypeReadable(At))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Xt=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Xt),D.bufferData(D.PIXEL_PACK_BUFFER,nt.byteLength,D.STREAM_READ),A.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+gt),D.readPixels(O,W,X,k,St.convert(Ut),St.convert(At),0);let he=C!==null?vt.get(C).__webglFramebuffer:null;_t.bindFramebuffer(D.FRAMEBUFFER,he);let Ae=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Rp(D,Ae,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Xt),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,nt),D.deleteBuffer(Xt),D.deleteSync(Ae),nt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,O=null,W=0){let X=Math.pow(2,-W),k=Math.floor(A.image.width*X),nt=Math.floor(A.image.height*X),ut=O!==null?O.x:0,gt=O!==null?O.y:0;Ht.setTexture2D(A,0),D.copyTexSubImage2D(D.TEXTURE_2D,W,0,0,ut,gt,k,nt),_t.unbindTexture()};let Ng=D.createFramebuffer(),Fg=D.createFramebuffer();this.copyTextureToTexture=function(A,O,W=null,X=null,k=0,nt=null){nt===null&&(k!==0?(vs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),nt=k,k=0):nt=0);let ut,gt,dt,Rt,Ut,At,Xt,he,Ae,Me=A.isCompressedTexture?A.mipmaps[nt]:A.image;if(W!==null)ut=W.max.x-W.min.x,gt=W.max.y-W.min.y,dt=W.isBox3?W.max.z-W.min.z:1,Rt=W.min.x,Ut=W.min.y,At=W.isBox3?W.min.z:0;else{let Sn=Math.pow(2,-k);ut=Math.floor(Me.width*Sn),gt=Math.floor(Me.height*Sn),A.isDataArrayTexture?dt=Me.depth:A.isData3DTexture?dt=Math.floor(Me.depth*Sn):dt=1,Rt=0,Ut=0,At=0}X!==null?(Xt=X.x,he=X.y,Ae=X.z):(Xt=0,he=0,Ae=0);let de=St.convert(O.format),Ct=St.convert(O.type),Te;O.isData3DTexture?(Ht.setTexture3D(O,0),Te=D.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(Ht.setTexture2DArray(O,0),Te=D.TEXTURE_2D_ARRAY):(Ht.setTexture2D(O,0),Te=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,O.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,O.unpackAlignment);let Qt=D.getParameter(D.UNPACK_ROW_LENGTH),dn=D.getParameter(D.UNPACK_IMAGE_HEIGHT),Zr=D.getParameter(D.UNPACK_SKIP_PIXELS),pn=D.getParameter(D.UNPACK_SKIP_ROWS),js=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,Me.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Me.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Rt),D.pixelStorei(D.UNPACK_SKIP_ROWS,Ut),D.pixelStorei(D.UNPACK_SKIP_IMAGES,At);let Ee=A.isDataArrayTexture||A.isData3DTexture,bn=O.isDataArrayTexture||O.isData3DTexture;if(A.isDepthTexture){let Sn=vt.get(A),Qe=vt.get(O),on=vt.get(Sn.__renderTarget),ah=vt.get(Qe.__renderTarget);_t.bindFramebuffer(D.READ_FRAMEBUFFER,on.__webglFramebuffer),_t.bindFramebuffer(D.DRAW_FRAMEBUFFER,ah.__webglFramebuffer);for(let or=0;or<dt;or++)Ee&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,vt.get(A).__webglTexture,k,At+or),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,vt.get(O).__webglTexture,nt,Ae+or)),D.blitFramebuffer(Rt,Ut,ut,gt,Xt,he,ut,gt,D.DEPTH_BUFFER_BIT,D.NEAREST);_t.bindFramebuffer(D.READ_FRAMEBUFFER,null),_t.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(k!==0||A.isRenderTargetTexture||vt.has(A)){let Sn=vt.get(A),Qe=vt.get(O);_t.bindFramebuffer(D.READ_FRAMEBUFFER,Ng),_t.bindFramebuffer(D.DRAW_FRAMEBUFFER,Fg);for(let on=0;on<dt;on++)Ee?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Sn.__webglTexture,k,At+on):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Sn.__webglTexture,k),bn?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Qe.__webglTexture,nt,Ae+on):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Qe.__webglTexture,nt),k!==0?D.blitFramebuffer(Rt,Ut,ut,gt,Xt,he,ut,gt,D.COLOR_BUFFER_BIT,D.NEAREST):bn?D.copyTexSubImage3D(Te,nt,Xt,he,Ae+on,Rt,Ut,ut,gt):D.copyTexSubImage2D(Te,nt,Xt,he,Rt,Ut,ut,gt);_t.bindFramebuffer(D.READ_FRAMEBUFFER,null),_t.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else bn?A.isDataTexture||A.isData3DTexture?D.texSubImage3D(Te,nt,Xt,he,Ae,ut,gt,dt,de,Ct,Me.data):O.isCompressedArrayTexture?D.compressedTexSubImage3D(Te,nt,Xt,he,Ae,ut,gt,dt,de,Me.data):D.texSubImage3D(Te,nt,Xt,he,Ae,ut,gt,dt,de,Ct,Me):A.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,nt,Xt,he,ut,gt,de,Ct,Me.data):A.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,nt,Xt,he,Me.width,Me.height,de,Me.data):D.texSubImage2D(D.TEXTURE_2D,nt,Xt,he,ut,gt,de,Ct,Me);D.pixelStorei(D.UNPACK_ROW_LENGTH,Qt),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,dn),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Zr),D.pixelStorei(D.UNPACK_SKIP_ROWS,pn),D.pixelStorei(D.UNPACK_SKIP_IMAGES,js),nt===0&&O.generateMipmaps&&D.generateMipmap(Te),_t.unbindTexture()},this.initRenderTarget=function(A){vt.get(A).__webglFramebuffer===void 0&&Ht.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Ht.setTextureCube(A,0):A.isData3DTexture?Ht.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Ht.setTexture2DArray(A,0):Ht.setTexture2D(A,0),_t.unbindTexture()},this.resetState=function(){b=0,T=0,C=null,_t.reset(),ht.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Nn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Kt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Kt._getUnpackColorSpace()}};function Cn(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),s={},o={},a=n[0].morphTargetsRelative,c=new oe,l=0;for(let h=0;h<n.length;++h){let u=n[h],d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;s[f]===void 0&&(s[f]=[]),s[f].push(u.attributes[f]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!r.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(t){let f;if(e)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,h),l+=f}}if(e){let h=0,u=[];for(let d=0;d<n.length;++d){let f=n[d].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+h);h+=n[d].attributes.position.count}c.setIndex(u)}for(let h in s){let u=cm(s[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let x=0;x<o[h].length;++x)f.push(o[h][x][d]);let g=cm(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}return c}function cm(n){let t,e,i,r=-1,s=0;for(let l=0;l<n.length;++l){let h=n[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=h.gpuType),r!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*e}let o=new t(s),a=new se(o,e,i),c=0;for(let l=0;l<n.length;++l){let h=n[l];if(h.isInterleavedBufferAttribute){let u=c/e;for(let d=0,f=h.count;d<f;d++)for(let g=0;g<e;g++){let x=h.getComponent(d,g);a.setComponent(d+u,g,x)}}else o.set(h.array,c);c+=h.count*e}return r!==void 0&&(a.gpuType=r),a}var Er=13081186,Ar=15721160,Dl=9067059,lm=2760474,f1=new ge({vertexColors:!0,roughness:.95});function Ll(n,t){let e=new wt(t),i=new Float32Array(n.attributes.position.count*3);for(let r=0;r<i.length;r+=3)e.toArray(i,r);return n.setAttribute("color",new se(i,3)),n}var kn=(n,t,e,i,r,s,o)=>Ll(new We(1,12,9),n).scale(r,s,o).translate(t,e,i);function Iu(n,t,e,i,r=i){let s=new U(...t),o=new U(...e),a=o.clone().sub(s),c=Ll(new ve(r,i,a.length(),7),n);return c.applyQuaternion(new yn().setFromUnitVectors(new U(0,1,0),a.normalize())),c.translate(...s.add(o).multiplyScalar(.5).toArray())}function Yo(n,t,e,i,r,s){return Ll(new Es(.02,r,5),n).rotateX(s).rotateZ(-t*5).translate(t,e,i)}function Zo(n,t){let e=new Nt(Cn(t),f1);return e.layers.set(1),n.add(e),e}function hm(){let n=new Ot,t=new Ot;n.add(t);let e=[kn(Er,0,.27,.01,.092,.095,.2),kn(Er,0,.285,-.13,.088,.1,.09),kn(Ar,0,.245,-.165,.066,.08,.062),kn(Dl,0,.325,.04,.065,.048,.13)];for(let d=0;d<16;d++)e.push(Yo(d%3?Er:Dl,.07*Math.sin(d*2.4),.35-.018*(d%3),-.14+.022*d,.065,.95));for(let d=0;d<7;d++)e.push(Yo(Ar,.05*Math.sin(d*1.9),.2,-.19+.012*d,.06,Math.PI-.3));Zo(t,e);let i=new Ot;i.position.set(0,.32,.18),t.add(i),Zo(i,[Iu(Er,[0,0,0],[0,.12,.055],.024,.017),kn(Ar,0,.145,.055,.026,.045,.026)]);let r=new Ot;r.position.set(0,.35,-.17),t.add(r);let s=[Iu(Er,[0,-.06,.03],[0,.05,-.02],.066,.056),kn(Er,0,.09,-.045,.076,.07,.078),kn(Ar,0,.064,-.125,.04,.034,.055),kn(lm,0,.082,-.18,.017,.013,.012)];for(let d of[-1,1])s.push(kn(lm,d*.034,.108,-.108,.012,.013,.009),kn(16777215,d*.031,.113,-.116,.003,.003,.002)),s.push(Yo(Ar,d*.035,.138,-.105,.045,-.9),Yo(Ar,d*.026,.035,-.135,.06,Math.PI+.35),Yo(Dl,d*.06,.14,-.03,.05,.3));Zo(r,s);let o=[-1,1].map(d=>{let f=new Ot;return f.position.set(d*.055,.142,-.03),r.add(f),Zo(f,[Ll(new Es(.032,.085,6),Dl).scale(1,1,.45).translate(0,.036,0)]),f}),a=[[-.055,-.12],[.055,-.12],[-.058,.13],[.058,.13]].map(([d,f])=>{let g=new Ot;return g.position.set(d,.22,f),t.add(g),Zo(g,[Iu(Er,[0,.02,0],[0,-.17,0],.03,.02),kn(Ar,0,-.2,-.012,.025,.02,.034)]),g}),c=0,l=0,h=0,u=0;return n.pose=(d,f,g)=>{let x=1-Math.exp(-f*8),m=d.mood==="alert"||d.mood==="uneasy",p=d.mood==="working",v=d.mood==="lying down",M=d.swimming?2.4:d.pace||0;c+=f*(M?5+M*3.1:0),l+=((v?1:0)-l)*(1-Math.exp(-f*3)),h+=((m?1:0)-h)*x,u+=((d.mood==="here"&&Math.sin(g*.6)>.75?.42:0)-u)*x,t.position.y=-.135*l+Math.abs(Math.sin(c))*Math.min(.045,M*.008)+.004*Math.sin(g*2.2),a.forEach((E,b)=>{E.rotation.x=Math.min(.75,M*.17)*Math.sin(c+(b===0||b===3?0:Math.PI))+l*(b<2?1.45:-1.45)}),r.rotation.set(d.mood==="uneasy"?-.25:d.mood==="reporting"?.45:p?-.6+.12*Math.sin(g*6):-.42*l+.1*h+.05*Math.sin(g*.9),0,u),r.position.y=.35-.05*l,o[0].rotation.set(.1-.15*h,0,.35-.3*h),o[1].rotation.set(-1.5+1.15*h+.12*Math.sin(c),0,-.5+.2*h);let _=d.mood==="happy"?17:m?0:v?3:9;i.rotation.set(d.mood==="uneasy"?1.7:l*.9,0,m?0:(d.mood==="happy"?.85:.42)*Math.sin(g*_)),t.rotation.z=d.mood==="happy"?.09*Math.sin(g*17):0},n}function Nl(){let n=null;return{hear(t,e){let i=e-t;n===null||Math.abs(i-n)>5e3?n=i:n=i<n?n+(i-n)*.25:n+Math.min(1,(i-n)*.005)},then:t=>t-(n??0)-800}}function Ul(n=14,t=n){let e=[],i=-1/0,r=-1/0;return{get last(){return e.at(-1)},push(s,o){if(s<=i)return;i=s;let a=e.at(-1),c={t:s,x:o.x,y:o.y??0,z:o.z,yaw:o.yaw??0,d:o};if(!a)return void(e=[c]);let l=Math.hypot(c.x-a.x,c.z-a.z);if(l>45)return void(e=[c]);let h=s-a.t>1200;(h||r>a.t)&&e.push({...a,t:Math.max(h?s-250:0,r,a.t+1)}),c.t=Math.min(s+2500,Math.max(s,e.at(-1).t+1,e.at(-1).t+l/(h?t:n)*1e3)),c.t<=e.at(-1).t&&(c.t=e.at(-1).t+1),e.push(c),e.length>24&&e.shift()},read(s){if(!e.length)return null;for(r=s;e.length>3&&e[2].t<s;)e.shift();let o=e.findIndex(x=>x.t>s);if(o<=0){let x=o===0?e[0]:e.at(-1);return{...x.d,x:x.x,y:x.y,z:x.z,yaw:x.yaw,pace:0}}let a=e[o-1],c=e[o],l=c.t-a.t,h=(s-a.t)/l,u=(x,m,p,v)=>{let M=m&&(p[x]-m[x])/(p.t-m.t),_=v&&(v[x]-p[x])/(v.t-p.t);return m===void 0?_:v===void 0?M:M*_<=0?0:2*M*_/(M+_)},d={...a.d},f=0,g=0;for(let x of["x","y","z"]){let m=u(x,e[o-2],a,c)*l,p=u(x,a,c,e[o+1])*l,v=c[x]-a[x];d[x]=a[x]+m*h+(3*v-2*m-p)*h*h+(m+p-2*v)*h*h*h;let M=(m+2*(3*v-2*m-p)*h+3*(m+p-2*v)*h*h)/l*1e3;x==="x"&&(f=M),x==="z"&&(g=M)}return d.yaw=a.yaw+Math.atan2(Math.sin(c.yaw-a.yaw),Math.cos(c.yaw-a.yaw))*h,d.pace=Math.hypot(f,g),d}}}function Ji(n){let t=Nl(),e=new Map,i=-1/0;return{feed(r,s,o=performance.now()){if(s<i-5e3)e.clear();else if(s<i+100)return;i=s,t.hear(s,o);let a=new Set;for(let c of r){a.add(c.id),e.has(c.id)||e.set(c.id,{track:Ul(n)});let l=e.get(c.id);l.gone&&Object.assign(l,{track:Ul(n),gone:null}),l.track.push(s,c)}for(let[c,l]of e)a.has(c)||(l.gone??=s)},list(r=performance.now()){let s=t.then(r),o=[];for(let[a,c]of e)c.gone&&s>c.gone?e.delete(a):o.push(c.track.read(s));return o}}}function um(n,t,e){let i=new Map,r=Ji(),s=[],o=0,a=()=>s.find(l=>Math.hypot(l.x-t.x,l.z-t.z)<2.2);function c(l,h){let u=!1,d=new Set;s=r.list();for(let f of s){d.add(f.id);let g=i.get(f.id);g||(g=hm(),g.position.set(f.x,f.y,f.z),g.rotation.y=f.yaw,i.set(f.id,g),n.add(g)),g.position.x=f.x,g.position.z=f.z,g.position.y=f.swimming?f.y+.03*Math.sin(h*5):e(g.position.x,g.position.z);let x=Math.atan2(Math.sin(f.yaw-g.rotation.y),Math.cos(f.yaw-g.rotation.y));g.rotation.y+=$t(x,-1.5,1.5)*(1-Math.exp(-l*8));let m=Math.hypot(g.position.x-t.x,g.position.z-t.z);g.visible=m<160,u||=m<80,g.visible&&g.pose(f,l,h)}for(let[f,g]of i)d.has(f)||(n.remove(g),i.delete(f));o=u?Math.floor(h*4):0}return{update:(l,h=performance.now())=>r.feed(l||[],h),draw:c,near:a,get stamp(){return o}}}var Ki=.32,$o=new Map;function Cr(n,t,e){let i=[],r=Math.floor((n-e)/an),s=Math.floor((t-e)/an),o=Math.floor((n+e)/an),a=Math.floor((t+e)/an);for(let c=r;c<=o;c++)for(let l=s;l<=a;l++){let h=c+","+l,u=$o.get(h);u||(u=La(c,l),$o.size>=32&&$o.delete($o.keys().next().value),$o.set(h,u));for(let d of u)Math.abs(d.x-n)<=e&&Math.abs(d.z-t)<=e&&i.push(d)}return i}function Fl(n,t,e,i,r,s){let o=i*i+r*r,a=1,c=null;if(o>1e-14)for(let l of n){let h=l.x-t,u=l.z-e,d=h*i+u*r;if(d<=0)continue;let f=l.radius+s,g=h*r-u*i,x=f*f*o-g*g;if(x<=0)continue;let m=(d-Math.sqrt(x))/o;m<a&&(a=Math.max(0,m),c=l)}return{fraction:a,tree:c}}function fm(n,t,e,i,r,s,o){for(let a of n){let c=a.w+s,l=a.d+s,h=a.x-t,u=a.z-e,d=(h-Math.sign(i)*c)/i,f=(u-Math.sign(r)*l)/r;i&&d>=0&&d<o&&Math.abs(u-r*d)<=l&&(o=d),r&&f>=0&&f<o&&Math.abs(h-i*f)<=c&&(o=f)}return o}function dm(n,t,e,i,r){let s=Cr(n,t,Math.hypot(e,i)+1);return Fl(s,n,t,e,i,Ki).fraction===1&&fm(r,n,t,e,i,Ki,1)===1}function pm(n,t,e,i,r=[]){let s=Fl(Cr(n,t,Math.hypot(e,i)+.6),n,t,e,i,.19).fraction;return fm(r,n,t,e,i,.19,s)}function d1(n,t,e,i){let r=n.x,s=n.z,o=t,a=e;for(let c of i){let l=c.w+Ki,h=c.d+Ki;Math.abs(c.x-r)>=l&&Math.abs(c.x-r-o)<l&&Math.abs(c.z-s)<h&&(o=0),Math.abs(c.z-s)>=h&&Math.abs(c.z-s-a)<h&&Math.abs(c.x-r-o)<l&&(a=0)}return[o,a]}function p1(n,t){let e=0;if(!t.airborne&&!t.swimming){let i=Da(t.x,t.z);if(i>.74){let r=Q(t.x,t.z);r>.75&&r<85&&(e=.16*ye(.74,.96,i))}}for(let i of n){let r=Math.hypot(i.x-t.x,i.z-t.z),s=i.size*.18+.32;if(r>=s)continue;let o=(t.airborne?t.y:Q(t.x,t.z))+1.78-.54*(t.crouch||0),a=i.y+.125*i.size,c=ye(a-.35,a+.35,o);e=Math.max(e,.41*c*(1-ye(i.radius+Ki,s,r)))}return e}function zs(n,t,e,i=[],r=()=>!1){let s=Math.hypot(t,e),o=Cr(n.x,n.z,s+3.6),a=Math.ceil(s/.2),c=n.x,l=n.z,h=!1,u=0,d=!1,f=!1;for(let g=0;g<a;g++){let x=r(n.x,n.z)?0:p1(o,n);f||=x>0;let m=t*(1-x)/a,p=e*(1-x)/a;for(let v=0;v<3;v++){let{fraction:M,tree:_}=Fl(o,n.x,n.z,m,p,Ki),E=_?Math.max(0,M-1e-6):1,[b,T]=d1(n,m*E,p*E,i);if(b!==m*E||T!==p*E){h=!0,d=!0,Fl(o,n.x,n.z,b,T,Ki).tree||(n.x+=b,n.z+=T,u+=Math.hypot(b,T));break}if(n.x+=m*E,n.z+=p*E,u+=Math.hypot(m,p)*E,!_)break;d=!0;let C=n.x-_.x,y=n.z-_.z,w=(p*C-m*y)*(1-E)/(C*C+y*y);if(m=-y*w,p=C*w,m*m+p*p<1e-14)break}}return!d&&!f&&(n.x=c+t,n.z=l+e,u=s),{distance:u,blocked:d,slowed:f,wall:h}}var mm=Cr;function Rn(n,t,e=1.8){let i=null,r=e;for(let s of Cr(n,t,e+.5)){let o=Math.hypot(s.x-n,s.z-t)-s.radius;o<r&&(r=o,i=s)}return i}function gm(n){let t=Cr(n.x,n.z,4),e=(i,r)=>t.every(s=>Math.hypot(s.x-i,s.z-r)>=s.radius+Ki);if(e(n.x,n.z))return n;for(let i=.1;i<=3;i+=.1)for(let r=0;r<24;r++){let s=r*Math.PI/12+n.yaw,o=n.x+i*Math.sin(s),a=n.z+i*Math.cos(s);if(e(o,a)&&Q(o,a)>.4)return{...n,x:o,z:a}}return n}function Os(n,t,e,i=1.31,r=1.43){let s=Math.cos(e),o=Math.sin(e);return Cr(n,t,2.4).every(a=>{let c=a.x-n,l=a.z-t,h=Math.max(0,Math.abs(s*c-o*l)-i),u=Math.max(0,Math.abs(o*c+s*l)-r);return Math.hypot(h,u)>a.radius})}var In=5,Rr=(n,t)=>{let e=Q(n,t);return e>.7&&e<82};function Pu(n,t){let e=v=>[Math.round(v.x/In),Math.round(v.z/In)],[i,r]=e(n),[s,o]=e(t),a=14,c=Math.min(i,s)-a,l=Math.max(i,s)+a,h=Math.min(r,o)-a,u=Math.max(r,o)+a,d=(v,M)=>v+","+M,f=new Map([[d(i,r),0]]),g=new Map,x=[[0,i,r]],m=new Set;for(;x.length;){let v=0;for(let b=1;b<x.length;b++)x[b][0]<x[v][0]&&(v=b);let[,M,_]=x.splice(v,1)[0],E=d(M,_);if(!m.has(E)){if(m.add(E),M===s&&_===o)break;for(let b=-1;b<=1;b++)for(let T=-1;T<=1;T++){let C=M+b,y=_+T,w=d(C,y);if(!b&&!T||C<c||C>l||y<h||y>u||m.has(w)||!Rr(C*In,y*In))continue;let R=Math.hypot(b,T)*In,P=Math.abs(Q(C*In,y*In)-Q(M*In,_*In))/R,F=f.get(E)+R*(1+9*P*P);F<(f.get(w)??1/0)&&(f.set(w,F),g.set(w,[M,_]),x.push([F+Math.hypot(C-s,y-o)*In,C,y]))}}}let p=[{x:t.x,z:t.z}];for(let v=g.get(d(s,o));v;v=g.get(d(...v)))p.unshift({x:v[0]*In,z:v[1]*In});return p[0]=p.length>1?{x:n.x,z:n.z}:p[0],m1(p)}function m1(n){for(let t=0;t<3;t++)n=n.map((e,i)=>i&&i<n.length-1?{x:(n[i-1].x+2*e.x+n[i+1].x)/4,z:(n[i-1].z+2*e.z+n[i+1].z)/4}:e);return n.map((t,e)=>{let i=e&&e<n.length-1&&Rn(t.x,t.z,.8);if(!i)return t;let r=Math.hypot(t.x-i.x,t.z-i.z)||1,s=i.radius+1;return{x:i.x+(t.x-i.x)/r*s,z:i.z+(t.z-i.z)/r*s}})}var ym={x:-8,z:100},Bs=[{x:-8,z:206},{x:-38,z:238}],_m=n=>n===void 0?"feed":n<4.5||n>=22?"night":n<10||n>=16?"feed":"bed",g1,zl=()=>g1||=Bs.map(n=>Pu(ym,n)),vm=[{kind:"doe",room:.85,bold:!0,mark:!0},{kind:"doe",room:1.1,mother:!0},{kind:"buck",room:1.2},{kind:"doe",room:1.4},{kind:"fawn",room:1}],Du=.25,Mm=90,Uu=-.4;function wm(n,t,e=1){let i=n<0?Ce(38,60,n/Uu):Ce(38,10,n);return e*i*$t(.55+.107*t,.55,1.8)}function bm(n,t,e,i){let r=Math.hypot(e-n,i-t);if(r>Mm||r>45&&mn((n+e)/2,(t+i)/2)>.54)return!1;let s=Math.max(0,Q(n,t))+1.4,o=Math.max(0,Q(e,i))+1.4,a=Math.ceil(r/4);for(let c=1;c<a;c++){let l=c/a;if(Q(Ce(n,e,l),Ce(t,i,l))>Ce(s,o,l))return!1}return!0}var x1=(n,t)=>n<8+3*Math.min(t,9);function y1(n,t){let e=n.x;for(;e<n.x+160&&Q(e+.5,t)>0;)e+=.5;for(;Q(e+.02,t)>0;)e+=.02;return{x:e,z:t}}function Sm({home:n=ym,seed:t=947,known:e=[],hour:i}={}){let r={home:n,at:n,part:"feed",bed:0,seed:t>>>0,left:0,alarm:0,walls:[],known:new Map(e.map(([s,o])=>[s,$t(Number(o)||0,Uu,1)])),seen:new Map};return r.thirst=150+200*Jo(r),r.interest=30+60*Jo(r),r.deer=vm.map((s,o)=>{let a=n.x+Math.sin(o*2.4)*(4+2*o),c=n.z+Math.cos(o*2.4)*(4+2*o);return{...s,id:o,x:a,z:c,y:Q(a,c),yaw:o*1.7,pace:0,mood:"grazing",goal:null,wait:o*2,heed:10,errand:null,file:null,lying:!1,up:0,rest:0}}),_1(r,i)}function _1(n,t){let e=_m(t);if(n.alarm=0,n.startled=!1,e===n.part&&e==="feed")return n;n.part=e,n.at=e==="bed"?Bs[n.bed]:n.home;for(let i of n.deer){let r=e==="feed"?{x:n.at.x+Math.sin(i.id*2.4)*(4+2*i.id),z:n.at.z+Math.cos(i.id*2.4)*(4+2*i.id)}:Ko(n.at,i);Object.assign(i,r,{y:Q(r.x,r.z),goal:null,errand:null,file:null,lying:e!=="feed",mood:"grazing",rest:Xe(n,120,900),up:0})}return n}function Ko(n,t){let e=vm.findIndex(i=>i.mother);if(t.kind==="fawn"){let i=Ko(n,{id:e,kind:"doe"});return xm(i.x,i.z,1.7)}return xm(n.x,n.z,3.5+1.6*t.id,t.id*1.9)}function xm(n,t,e,i=0){for(let r=0;r<16;r++){let s=i+(r%2?-1:1)*Math.ceil(r/2)*.4,o={x:n+Math.sin(s)*e,z:t+Math.cos(s)*e};if(Rr(o.x,o.z)&&!Rn(o.x,o.z,1))return o}return{x:n,z:t}}var v1=[1,4,0,3,2];function Lu(n,t,e){n.at=t,e||=Pu(n.deer[1],t);for(let i of n.deer){let r=0;e.forEach((s,o)=>{Math.hypot(s.x-i.x,s.z-i.z)<Math.hypot(e[r].x-i.x,e[r].z-i.z)-.01&&(r=o)}),Object.assign(i,{file:{way:e,n:r,delay:v1.indexOf(i.id)*5+Xe(n,0,2),time:60},goal:null,errand:null,lying:!1,up:0})}}function M1(n,t){if(t===n.part)return;let e=n.part;n.part=t,t==="bed"?Lu(n,Bs[n.bed],zl()[n.bed]):e==="bed"&&(Lu(n,n.home,zl()[n.bed].toReversed()),n.thirst=20)}function Jo(n){return n.seed=Math.imul(n.seed,1664525)+1013904223>>>0,n.seed/4294967296}var Xe=(n,t,e)=>t+(e-t)*Jo(n),w1=.1;function Ir(n,t,e,i,r,s,o=!1){let a=Math.atan2(t,e),c=Q(n.x,n.z),l=o?0:Math.min(4,i),h=(u,d)=>Rr(u,d)||o&&Q(u,d)>-.05||Q(u,d)>c&&c<.8;for(let u of[0,.5,-.5,1,-1,1.6,-1.6,2.4,-2.4]){let d=a+u,f=Math.sin(d),g=Math.cos(d);if(!(!h(n.x+f*l,n.z+g*l)&&l)&&h(n.x+f*i*r,n.z+g*i*r)){zs(n,f*i*r,g*i*r,s),n.y=Q(n.x,n.z),n.yaw=Math.atan2(-f,-g),n.pace=i;return}}}function b1(n,t,e){let i=new Set,r=new Map,s=null;for(let o of n.deer)o.sensed=null;for(let o of t){let a=o.id??o.key;i.add(a);let c=n.seen.get(a);c||n.seen.set(a,c={x:o.x,z:o.z,pace:0,rest:0});let l=Math.hypot(o.x-c.x,o.z-c.z);c.pace=l>40?0:c.pace+(l/e-c.pace)*(1-Math.exp(-e/2)),c.x=o.x,c.z=o.z,c.rest=o.seated&&c.pace<.6?c.rest+e:0;let h=Ce(1,.65,$t(c.rest/600));if(o.under)continue;let u=n.known.get(o.key)||0,d=1/0,f=1/0;for(let g of n.deer){let x=Math.hypot(o.x-g.x,o.z-g.z);x>Mm||!x1(x,c.pace)&&!bm(g.x,g.z,o.x,o.z)||(x<60&&(!g.sensed||x<g.sensed.d)&&(g.sensed={key:o.key,x:o.x,z:o.z,d:x,pace:c.pace,familiar:u}),d=Math.min(d,x),f=Math.min(f,x-wm(u,c.pace,g.room)*h*(g.lying?.8:1)))}d!==1/0&&(f<0?((!s||f<s.margin)&&(s={...o,margin:f}),r.set(o.key,Math.min(r.get(o.key)??0,c.pace>5?-.15:-.08))):c.pace<.6&&d<75&&!r.has(o.key)&&r.set(o.key,e/480))}if(n.alarm<=0)for(let[o,a]of r)n.known.set(o,$t((n.known.get(o)||0)+a,Uu,1));for(let o of n.seen.keys())i.has(o)||n.seen.delete(o);return s}function S1(n,t,e){if(t.mood="grazing",t.lying){if((t.rest-=e)>0)return;t.lying=!1,t.up=Xe(n,50,110),t.wait=Xe(n,8,20)}let i=Ko(n.at,t);if((t.up-=e)>0&&Math.hypot(i.x-t.x,i.z-t.z)<9){if(t.goal){let a=t.goal.x-t.x,c=t.goal.z-t.z;Math.hypot(a,c)<.5||(t.goal.time-=e)<0?t.goal=null:Ir(t,a,c,.6,e,n.walls)}else if((t.wait-=e)<0){let a=Jo(n)*Math.PI*2;t.goal={x:i.x+Math.sin(a)*3,z:i.z+Math.cos(a)*3,time:12},t.wait=Xe(n,10,25)}return}let r=i.x-t.x,s=i.z-t.z,o=Math.hypot(r,s);if(o>.4&&t.up>-45)return Ir(t,r,s,Math.min(.9,o/e),e,n.walls);t.goal=null,t.lying=!0,t.rest=n.part==="night"?Xe(n,240,600):Xe(n,480,1e3)}function T1(n,t){let e=Jo(n)*Math.PI*2,i=t.kind==="fawn"&&n.deer.find(l=>l.mother),r=n.at.x-t.x,s=n.at.z-t.z,o=Math.hypot(r,s);t.wait=Xe(n,6,18);let a,c;if(i)a=i.x+Math.sin(e)*2.5,c=i.z+Math.cos(e)*2.5,t.wait*=.4;else if(o>18){let l=Math.min(14,o)/o;a=t.x+r*l+Math.sin(e)*3,c=t.z+s*l+Math.cos(e)*3,t.wait*=.3}else{let l=Xe(n,3,14);a=n.at.x+Math.sin(e)*l,c=n.at.z+Math.cos(e)*l}Rr(a,c)&&(t.goal={x:a,z:c,time:30})}function E1(n,t,e,i){n.alarm<=0&&M1(n,_m(i));let r=b1(n,t,e);r?(n.alarm=Xe(n,3.5,5),n.from={x:r.x,z:r.z},n.thirst=Math.max(n.thirst,90),n.startled=!0):n.alarm=Math.max(0,n.alarm-e),n.startled&&n.alarm<=0&&(n.startled=!1,n.part==="bed"&&Lu(n,Bs[n.bed=1-n.bed]));let s=n.deer.some(a=>a.file);if(n.alarm<=0&&n.part==="feed"&&!s&&(n.thirst-=e)<0){n.thirst=Xe(n,420,780);for(let a of n.deer){let c=y1(n.home,n.home.z+(a.id-2)*3.2);a.errand={...c,delay:Xe(n,0,9),drink:Xe(n,20,45),time:240},a.goal=null}}n.interest-=e,n.interest<-45&&(n.interest=Xe(n,120,360));let o=n.deer.find(a=>a.sensed&&a.heed>0);for(let a of n.deer){if(a.pace=0,a.facing=null,n.alarm>0){a.mood="leaving",a.goal=a.errand=a.file=null,a.lying=!1,a.up=Xe(n,40,120),a.wait=Xe(n,2,6),Ir(a,a.x-n.from.x,a.z-n.from.z,a.kind==="fawn"?9.8:10.4,e,n.walls);continue}let c=a.sensed,l=c||o!==a&&o;if(a.heed=l?a.heed-e*(c?.pace>2&&a.heed>0?.3:1):Math.min(a.heed+e,8+a.id),c?.pace>2&&a.heed<-6&&(a.heed=Xe(n,4,9)),l&&a.heed>0){a.mood=c?"watching":"alert",a.facing=c?c.key:null,a.lying||(a.yaw=Math.atan2(a.x-l.x,a.z-l.z));continue}if(a.file){let h=a.file,u=h.way[h.n];if(a.mood="grazing",(h.delay-=e)>0)continue;let d=u.x-a.x,f=u.z-a.z;Math.hypot(d,f)<1.6||(h.time-=e)<0?(h.time=30,++h.n>=h.way.length&&(a.file=null)):Ir(a,d,f,a.kind==="fawn"?1.25:1.15,e,n.walls);continue}if(n.part!=="feed"){S1(n,a,e);continue}if(a.lying=!1,a.errand){let h=a.errand,u=h.x-a.x,d=h.z-a.z;if(a.mood="grazing",(h.delay-=e)>0)continue;(h.time-=e)<0?a.errand=null:Math.hypot(u,d)>w1?Ir(a,u,d,Math.min(1.2,Math.hypot(u,d)/e),e,n.walls,Math.hypot(u,d)<6):(a.mood="drinking",a.yaw=-Math.PI/2,(h.drink-=e)<0&&(a.errand=null));continue}if(a.bold&&n.interest<0&&c&&c.familiar>.7&&c.pace<.2&&c.d<40){let h=c.x-a.x,u=c.z-a.z;a.facing=c.key,c.d>wm(c.familiar,0,1.4)+2?(a.mood="approaching",Ir(a,h,u,.7,e,n.walls)):(a.mood="watching",a.yaw=Math.atan2(-h,-u));continue}if(a.mood="grazing",a.goal){let h=a.goal.x-a.x,u=a.goal.z-a.z;Math.hypot(h,u)<.8||(a.goal.time-=e)<0?a.goal=null:Ir(a,h,u,.8,e,n.walls)}else(a.wait-=e)<0&&T1(n,a)}}function Tm(n,t,e,i){for(n.left=Math.min(10,n.left+Math.max(0,e));n.left>=Du;)E1(n,t,Du,i),n.left-=Du}var Em=(n,t)=>n.known.delete(t);var Am=n=>[...n.known].map(([t,e])=>[t,Math.round(e*1e3)/1e3]),Cm=n=>n.deer.map(({id:t,kind:e,mark:i,x:r,z:s,y:o,yaw:a,pace:c,mood:l,lying:h})=>({id:t,kind:e,mark:i,x:r,z:s,y:o,yaw:a,pace:c,mood:l,...h&&{lying:h}}));var A1=[.24,.17,.1];function C1(n){let t=[],e=[],i=[],r=0;for(let s=1;s<n.length;s++){let o=n[s-1],a=n[s],c=Math.hypot(a.x-o.x,a.z-o.z),l=Math.max(1,Math.ceil(c/.8)),h=(a.z-o.z)/(c||1),u=-(a.x-o.x)/(c||1);for(let d=s===1?0:1;d<=l;d++){let f=o.x+(a.x-o.x)*d/l,g=o.z+(a.z-o.z)*d/l,x=Math.min(1,Math.min(r,400)/14),m=(.6+.35*De(f*.21,g*.21))*x,p=.22+.1*De(f*.6+9,g*.6);r+=c/l;for(let[M,_]of[[-p*2.1,0],[0,m],[p*2.1,0]]){let E=f+h*M,b=g+u*M;t.push(E,Q(E,b)+.06,b),e.push(...A1,_)}let v=t.length/3/3-1;if(v){let M=(v-1)*3;for(let _ of[0,1])i.push(M+_,M+_+1,M+_+3,M+_+1,M+_+4,M+_+3)}}}return[t,e,i]}function R1({x:n,z:t},e){let i=[n,Q(n,t)+.04,t],r=[.42,.37,.2,.5],s=[],o=18;for(let a=0;a<o;a++){let c=a/o*Math.PI*2,l=e*(.85+.25*De(n+Math.cos(c)*2,t+Math.sin(c)*2)),h=n+Math.cos(c)*l*1.35,u=t+Math.sin(c)*l;i.push(h,Q(h,u)+.04,u),r.push(.42,.37,.2,0),s.push(0,1+(a+1)%o,1+a)}return[i,r,s]}function Rm(n){let t=new ge({vertexColors:!0,transparent:!0,depthWrite:!1,roughness:1,polygonOffset:!0,polygonOffsetFactor:-8,polygonOffsetUnits:-8,side:Pe}),e=([i,r,s])=>{let o=new oe;o.setAttribute("position",new kt(i,3)),o.setAttribute("color",new kt(r,4)),o.setIndex(s),o.computeVertexNormals();let a=new Nt(o,t);a.layers.set(1),n.add(a)};for(let i of zl())e(C1(i));for(let i of Bs)for(let[r,s]of["doe","doe","buck","doe","fawn"].entries())e(R1(Ko(i,{id:r,kind:s}),s==="fawn"?.42:.68))}var Pr=.25,Fu=[{x:13,z:15},{x:-9,z:78},{x:16,z:110}],I1=[[-6.5,-3.7],[8.6,-3.7],[1.9,12.6],[-13.5,129],[-9.9,143.5]],P1,D1=()=>P1||=I1.map(([n,t])=>Rn(n,t,1.5)).filter(Boolean);function Im(n,t,e){return n==="squirrel"?t>=6&&t<18.5:t>=5&&t<9.5||t>=16&&t<21.5?!0:e%2===0}var Pm=n=>(n.seed=Math.imul(n.seed,1664525)+1013904223>>>0)/4294967296,ke=(n,t,e)=>t+(e-t)*Pm(n);function Dm({hour:n=12,seed:t=412}={}){let e={seed:t,left:0,walls:[],seen:new Map,hour:n,snacks:[],tossed:0,fires:[],others:[]};return e.animals=[...Fu.flatMap((i,r)=>[0,1].map(s=>({kind:"rabbit",home:i,n:s,id:`rabbit-${r}-${s}`}))),...D1().map((i,r)=>({kind:"squirrel",home:i,n:r,id:"squirrel-"+r}))],L1(e,n)}function L1(n,t){n.hour=t;for(let e of n.animals)Object.assign(e,{...Um(n,e)||e.home,yaw:ke(n,0,6),pace:0,up:0,mood:"feeding",goal:null,wait:ke(n,0,8),heed:0,fear:null,after:null,treat:0}),e.hidden=!Im(e.kind,t,e.n),e.hidden&&Lm(e),e.y=Q(e.x,e.z);return n}var Lm=n=>Object.assign(n,{x:n.home.x,z:n.home.z,pace:0,up:0,goal:null});function Um(n,t){let[e,i]=t.kind==="rabbit"?[1.5,8]:[1.4,6];for(let r=0;r<8;r++){let s=ke(n,0,Math.PI*2),o=ke(n,e,i),a=t.home.x+Math.sin(s)*o,c=t.home.z+Math.cos(s)*o;if(Rr(a,c)&&!Rn(a,c,.5))return{x:a,z:c}}return null}var U1=300,N1=12;function Nm(n,t){if(t.under||t.swimming||t.airborne)return"Find your feet first";if(n.snacks.length>=N1)return"There are plenty on the ground already";let e=ke(n,2.2,3),i=ke(n,-.2,.2);for(let r of[0,.6,-.6,1.2,-1.2,1.9,-1.9,2.6,-2.6,Math.PI]){let s=t.yaw+i+r,o=t.x-Math.sin(s)*e,a=t.z-Math.cos(s)*e;if(!(Q(o,a)<.3||Rn(o,a,.35)||n.fires.some(c=>Math.hypot(c.x-o,c.z-a)<1.5)))return n.snacks.push({id:"snack-"+ ++n.tossed,x:o,z:a,left:U1}),"You toss a marshmallow. Now keep still"}return"It would only float away. Find some dry ground"}function F1(n,t,e){let i=null;for(let r of n.snacks){let s=Math.hypot(r.x-t.x,r.z-t.z);s>13||i&&s>=i.d||e.some(o=>o.pace>.5&&Math.hypot(o.x-r.x,o.z-r.z)<9)||n.animals.some(o=>o!==t&&o.after===r.id)||(i={s:r,d:s})}return i?.s??null}function z1(n,t){let e=null;for(let i of t){let r=Math.hypot(i.x-n.x,i.z-n.z);if(r>26)continue;let s=n.kind==="rabbit",o=n.after&&i.pace<.5?.9:i.dog?i.pace>.4?7.5:3:((s?4.4:3.2)+1.05*Math.min(9,i.pace))*i.ease,a=r-o;(!e||a<e.margin)&&(e={...i,d:r,margin:a})}return e}function Nu(n,t,e,i,r){let s=e.x-t.x,o=e.z-t.z,a=Math.hypot(s,o);if(a<.05)return a;let c=Math.min(a,i*r),l=t.x,h=t.z;return zs(t,s/a*c,o/a*c,n.walls),t.yaw=Math.atan2(-s,-o),t.pace=Math.hypot(t.x-l,t.z-h)/r,Math.hypot(e.x-t.x,e.z-t.z)}function O1(n,t,e){for(let i of n.animals){i.pace=0;let r=Im(i.kind,n.hour,i.n),s=z1(i,t);if(i.hidden){if((i.wait-=e)<0&&r&&!(s&&s.margin<3)&&(Object.assign(i,{hidden:!1,mood:"watchful",heed:4,wait:0}),i.kind==="squirrel")){let u=ke(n,0,Math.PI*2);Object.assign(i,{x:i.home.x+Math.sin(u)*(i.home.radius+.05),z:i.home.z+Math.cos(u)*(i.home.radius+.05),yaw:u,up:5,mood:"coming down",den:i.home}),i.y=Q(i.home.x,i.home.z)+i.up}continue}if(i.kind==="squirrel"&&i.up>0){k1(n,i,s,e);continue}if(i.mood!=="bolting"&&(s&&s.margin<0||!r)&&(i.fear=s&&s.margin<0?s.id:null,i.mood=i.fear?"bolting":"going home",i.goal=i.after=null,i.den=i.fear&&i.kind==="squirrel"?B1(i,s):i.home),i.mood==="bolting"||i.mood==="going home"){let u=i.mood==="bolting"?i.kind==="rabbit"?8.5:7:1.4,d=i.den.radius??0;i.zig=((i.zig||0)+e*7)%(Math.PI*2);let f=Math.hypot(i.den.x-i.x,i.den.z-i.z),g=i.kind==="rabbit"&&i.fear&&f>2.5?Math.sin(i.zig)*1.1:0,x=(i.den.x-i.x)/(f||1),m=(i.den.z-i.z)/(f||1),p=i.fear&&s&&s.d<4.5&&f>1?(4.5-s.d)*1.6:0,v=Math.sign((s?.x-i.x)*m-(s?.z-i.z)*x)||1,M=p&&(s.x-i.x)*x+(s.z-i.z)*m>0?p:0,_={x:i.den.x+m*g,z:i.den.z-x*g};M&&Object.assign(_,{x:i.x+x*1.5-m*v*M,z:i.z+m*1.5+x*v*M}),Nu(n,i,_,u,e);let E=Math.hypot(i.den.x-i.x,i.den.z-i.z);if(i.y=Q(i.x,i.z),i.long=(i.long||0)+e,E-d<.55||i.long>15){if(i.long=0,i.kind==="squirrel"){let b=Math.atan2(i.x-i.den.x,i.z-i.den.z);i.x=i.den.x+Math.sin(b)*(d+.05),i.z=i.den.z+Math.cos(b)*(d+.05),i.yaw=b,i.up=.1,i.top=i.fear||i.treat>0?ke(n,1.9,2.8):6,i.wait=ke(n,12,26),i.mood="climbing"}else Lm(i),i.hidden=!0,i.wait=i.fear?ke(n,45,110):ke(n,20,60);i.kind==="rabbit"&&(i.fear=null)}continue}let o=F1(n,i,t);if(i.after=o?.id??null,o){let u=Math.hypot(o.x-i.x,o.z-i.z);if(i.nerve=(i.nerve??0)-e,u<.3){if(n.snacks=n.snacks.filter(d=>d!==o),i.after=i.goal=null,i.treat=ke(n,9,16),i.kind==="squirrel"){i.mood="going home",i.den=i.home;continue}}else if(i.nerve>0){i.mood="creeping",Nu(n,i,o,1.7,e),i.y=Q(i.x,i.z);continue}else{i.mood="wondering",s&&(i.yaw=Math.atan2(i.x-s.x,i.z-s.z)),i.nerve<-ke(n,.5,s&&s.d<4?3:1.6)&&(i.nerve=ke(n,.4,.9));continue}}if(i.treat>0){i.treat-=e,i.mood="eating";continue}if(s&&s.margin<6&&i.heed>-5){if(i.heed-=e,i.heed>0){i.mood="watchful",i.yaw=Math.atan2(i.x-s.x,i.z-s.z);continue}}else(!s||s.margin>=6)&&(i.heed=Math.min(6,i.heed+e));if(i.goal){i.mood="feeding";let u=Nu(n,i,i.goal,i.kind==="rabbit"?1.5:2.2,e);i.y=Q(i.x,i.z),(u<.2||(i.goal.time-=e)<0)&&(i.goal=null);continue}if((i.wait-=e)>0||(i.wait=ke(n,2.5,9),i.mood=Pm(n)<.18?"washing":"feeding",i.mood==="washing"))continue;let a=Um(n,i);if(!a)continue;let c=a.x-i.x,l=a.z-i.z,h=Math.min(1,ke(n,.8,2.4)/(Math.hypot(c,l)||1));i.goal={x:i.x+c*h,z:i.z+l*h,time:4}}}function B1(n,t){let e=n.home,i=1/0;for(let r of mm(n.x,n.z,9)){if(r.radius<.12||r.y<0)continue;let s=Math.hypot(r.x-n.x,r.z-n.z),o=Math.hypot(r.x-t.x,r.z-t.z),a=s+Math.max(0,s+2.5-o)*4-(Math.hypot(r.x-n.home.x,r.z-n.home.z)<.01?2:0);a<i&&(i=a,e=r)}return e}function k1(n,t,e,i){let r=Q(t.den.x,t.den.z);if(t.mood==="climbing"){if(t.up=Math.min(t.top,t.up+2.4*i),t.pace=2.4,t.up>=t.top){if(t.pace=0,t.treat>0)return t.mood="eating";if(!t.fear)return Object.assign(t,{hidden:!0,wait:ke(n,20,60)},{x:t.home.x,z:t.home.z,up:0});t.mood="scolding"}}else if(t.mood==="eating")(t.treat-=i)<=0&&(t.mood="coming down");else if(t.mood==="scolding")(t.wait-=i)<0&&!(e&&e.margin<2)?t.mood="coming down":e&&(t.fear=e.id);else if(e&&e.margin<0)t.mood="climbing",t.wait=ke(n,8,16);else if(t.up-=1.1*i,t.pace=1.1,t.up<=0){let s=Math.atan2(t.x-t.den.x,t.z-t.den.z),o=t.den.radius+.4;Object.assign(t,{up:0,x:t.den.x+Math.sin(s)*o,z:t.den.z+Math.cos(s)*o,mood:"feeding",fear:null,wait:1,heed:3})}t.y=Ce(Q(t.x,t.z),r,$t(t.up))+t.up}function Fm(n,t,e,i,r=n.hour){for(n.hour=r,n.left=Math.min(10,n.left+Math.max(0,i));n.left>=Pr;){let s=new Set,o=[];for(let a of t){s.add(a.id);let c=n.seen.get(a.id);c||n.seen.set(a.id,c={x:a.x,z:a.z,pace:0,rest:0});let l=Math.hypot(a.x-c.x,a.z-c.z);c.pace=l>40?0:c.pace+(l/Pr-c.pace)*(1-Math.exp(-Pr/1.2)),c.x=a.x,c.z=a.z,c.rest=a.seated&&c.pace<.6?c.rest+Pr:0,a.under||o.push({id:a.id,x:a.x,z:a.z,pace:c.pace,ease:Ce(1,.4,$t(c.rest/300))})}for(let a of n.seen.keys())s.has(a)||n.seen.delete(a);for(let a of e)o.push({id:a.id,x:a.x,z:a.z,pace:a.pace,ease:1,dog:!0});n.others=o,n.snacks=n.snacks.filter(a=>(a.left-=Pr)>0),O1(n,o,Pr),n.left-=Pr}}var zm=n=>n.animals.filter(t=>!t.hidden).map(({id:t,kind:e,x:i,z:r,y:s,yaw:o,pace:a,mood:c,up:l,treat:h})=>({id:t,kind:e,x:i,z:r,y:s,yaw:o,pace:a,mood:c,up:l,...h>0&&{treat:!0}})),Om=n=>n.snacks.map(({id:t,x:e,z:i})=>({id:t,x:e,z:i}));var V1=new ge({vertexColors:!0,roughness:.95});function G1(n,t){let e=new wt(t),i=new Float32Array(n.attributes.position.count*3);for(let r=0;r<i.length;r+=3)e.toArray(i,r);return n.setAttribute("color",new se(i,3)),n}var ee=(n,t,e,i,r,s,o)=>G1(new We(1,12,9),n).scale(r,s,o).translate(t,e,i);function Dr(n,t){let e=new Nt(Cn(t),V1);e.layers.set(1),n.add(e)}var Lr=(n,t,e,i)=>{let r=new Ot;return r.position.set(t,e,i),n.add(r),r},ji=9206370,H1=7168594,zu=15854816,ks=1906452,Qi=10112806,Ol=15325629;function W1(){let n=new Ot,t=Lr(n,0,.05,.07);Dr(t,[ee(ji,0,.06,0,.075,.08,.095),ee(ji,0,.055,-.1,.06,.064,.085),ee(zu,0,.02,-.06,.05,.036,.1),ee(H1,0,.105,-.02,.05,.036,.1),ee(zu,0,.075,.1,.034,.034,.03),ee(ji,-.05,-.028,-.03,.022,.02,.07),ee(ji,.05,-.028,-.03,.022,.02,.07)]);let e=Lr(t,0,0,-.15);Dr(e,[ee(ji,-.027,-.02,0,.014,.036,.016),ee(ji,.027,-.02,0,.014,.036,.016)]);let i=Lr(t,0,.1,-.17);i.name="head",Dr(i,[ee(ji,0,.012,-.01,.044,.046,.058),ee(zu,0,-.012,-.045,.026,.02,.024),ee(ks,0,.002,-.069,.007,.006,.005),ee(ks,-.038,.022,-.022,.009,.011,.011),ee(ks,.038,.022,-.022,.009,.011,.011)]);let r=Lr(i,0,.045,.015);Dr(r,[-1,1].flatMap(c=>[ee(ji,c*.02,.055,0,.014,.062,.009),ee(13213836,c*.02,.055,-.006,.008,.046,.006)])),n.scale.setScalar(1.25);let s=0,o=0,a=0;return n.pose=(c,l,h)=>{let u=c.mood==="bolting",d=1-Math.exp(-l*9);s+=l*(c.pace>.2?u?17:11:0);let f=c.pace>.2?Math.abs(Math.sin(s/2)):0;o+=((["watchful","washing","wondering","eating"].includes(c.mood)?.95:0)-o)*d,a+=((u?1.25:c.mood==="watchful"?-.1:.45)-a)*d,t.position.y=.05+f*(u?.15:.07),t.rotation.x=o+(f?.3*Math.cos(s/2):0),i.rotation.x=-o*.85+(c.mood==="feeding"&&!c.pace?-.45+.05*Math.sin(h*13):0)+(c.mood==="washing"?-.35+.16*Math.sin(h*11):0),r.rotation.x=a+(c.mood==="watchful"?.08*Math.sin(h*2.1):0),e.position.y=c.mood==="washing"?.06+.02*Math.sin(h*11):0},n}function X1(){let n=new Ot,t=Lr(n,0,.035,.04);Dr(t,[ee(Qi,0,.035,0,.042,.046,.065),ee(Qi,0,.035,-.07,.034,.036,.055),ee(Ol,0,.012,-.04,.027,.022,.07),...[-1,1].flatMap(a=>[ee(Qi,a*.034,0,.01,.014,.022,.03),ee(Qi,a*.026,-.008,-.09,.009,.024,.011)])]);let e=Lr(t,0,.066,-.115);e.name="head",Dr(e,[ee(Qi,0,0,-.005,.028,.027,.036),ee(Ol,0,-.012,-.026,.015,.012,.015),ee(ks,0,-.004,-.041,.005,.004,.004),ee(Ol,-.022,.008,-.016,.009,.011,.011),ee(Ol,.022,.008,-.016,.009,.011,.011),ee(ks,-.026,.008,-.018,.007,.008,.008),ee(ks,.026,.008,-.018,.007,.008,.008),ee(Qi,-.017,.032,.008,.007,.015,.006),ee(Qi,.017,.032,.008,.007,.015,.006)]);let i=Lr(t,0,.04,.06);Dr(i,Array.from({length:18},(a,c)=>{let l=c/17;return ee(l>.8?12085306:l>.5?10902062:Qi,0,.03+.17*l,.03+.055*Math.sin(l*3.6),.02+.018*Math.sin(l*2.9),.03,.022+.014*Math.sin(l*2.9))})),n.scale.setScalar(1.45);let r=0,s=0,o=0;return n.pose=(a,c,l)=>{let h=1-Math.exp(-c*9),u=a.up>0;r+=c*(a.pace>.2?19:0);let d=a.pace>.2&&!u?Math.abs(Math.sin(r/2)):0;o+=((u?a.mood==="coming down"?-Math.PI/2:Math.PI/2:0)-o)*h,s+=((!u&&["watchful","washing","wondering"].includes(a.mood)?1.05:0)-s)*h,n.rotation.x=0,t.position.y=.035+d*.05,t.rotation.x=o+s+(d?.35*Math.cos(r/2):0),e.rotation.x=-s*.9+(a.mood==="feeding"&&!a.pace?-.4+.06*Math.sin(l*15):0)+(a.mood==="scolding"?.35:0)+(a.mood==="eating"?.25+.09*Math.sin(l*18):0),e.rotation.y=a.mood==="scolding"?.9*Math.sin(l*.9):0;let f=a.mood==="scolding"?Math.max(0,Math.sin(l*9))**3*(Math.sin(l*1.3)>-.5?1:0):0;i.rotation.x=(u?1.15:a.pace>.2?1.1:.05)-.75*f+.04*Math.sin(l*2)},n}function q1({x:n,z:t}){let e=new Ot,i=new Nt(new gr(.15,18),new Je({color:854278}));i.rotation.x=-Math.PI/2+.35,i.scale.y=.75,i.position.set(0,.1,0);let r=new ge({color:5980976,roughness:1});for(let[s,o,a,c,l]of[[0,-.17,.27,.13,.13],[-.18,-.03,.1,.085,.17],[.18,-.03,.1,.085,.17],[.05,.27,.25,.035,.16]]){let h=new Nt(new We(1,10,8),r);h.position.set(s,.02,o),h.scale.set(a,c,l),e.add(h)}return e.add(i),e.position.set(n,Q(n,t),t),e.traverse(s=>s.layers.set(1)),e}var Y1=new ve(.026,.028,.042,12),Z1=new ge({color:16774894,roughness:1});function Bm(){let n=new Nt(Y1,Z1);return n.layers.set(1),n}function km(n,t,e,i){let r=new Map,s=new Map,o=Ji(),a=[],c=null,l=[],h=0,u=null,d=()=>1;for(let f of Fu)n.add(q1(f));return{start(f){f||(c=Dm({hour:i()}))},update(f,g,x=performance.now()){f&&o.feed(f,x),g&&(a=g)},get solo(){return c},others:()=>c?.others??[],toss:()=>Nm(c,t),listen(f,g){u??=Na(f),d=g},get stamp(){return h},draw(f,g){c&&(c.walls=e(),Fm(c,[{id:"you",x:t.x,z:t.z,under:t.under,seated:Number.isFinite(t.sit)}],[],f,i()),o.feed(zm(c),performance.now()-c.left*1e3),a=Om(c));let x=new Set;l=o.list();let m=!1;for(let v of l){x.add(v.id);let M=r.get(v.id);M||(M=v.kind==="rabbit"?W1():X1(),M.position.set(v.x,v.y,v.z),M.rotation.y=v.yaw,r.set(v.id,M),n.add(M)),M.position.set(v.x,v.up>0?v.y:Q(v.x,v.z),v.z);let _=Math.atan2(Math.sin(v.yaw-M.rotation.y),Math.cos(v.yaw-M.rotation.y));M.rotation.y+=$t(_,-1.5,1.5)*(1-Math.exp(-f*10));let E=Math.hypot(M.position.x-t.x,M.position.z-t.z);M.visible=E<75,m||=E<40,M.visible&&M.pose(v,f,g),M.held||(M.held=Bm(),M.held.scale.setScalar(.7),M.held.rotation.z=Math.PI/2,M.held.position.set(0,v.kind==="rabbit"?-.035:-.03,v.kind==="rabbit"?-.075:-.05),M.children[0].children.find(b=>b.name==="head").add(M.held)),M.held.visible=!!v.treat}let p=new Set(a.map(v=>v.id));for(let v of a){let M=s.get(v.id);M||(s.set(v.id,M=Bm()),M.rotation.y=v.x*7,M.rotation.z=v.z%2>1?Math.PI/2:0,M.fall=1,n.add(M)),M.fall=Math.max(0,M.fall-f*2.4);let _=1-M.fall;M.position.set(v.x,Q(v.x,v.z)+.03+(_<.6?1.1*(1-(_/.6)**2):.12*Math.sin((_-.6)/.4*Math.PI)),v.z)}for(let[v,M]of s)p.has(v)||(n.remove(M),s.delete(v));for(let[v,M]of r)x.has(v)||(n.remove(M),M.traverse(_=>_.geometry?.dispose()),r.delete(v));if(u){let[v]=l.filter(_=>_.mood==="scolding").sort((_,E)=>Math.hypot(_.x-t.x,_.z-t.z)-Math.hypot(E.x-t.x,E.z-t.z)),M=v&&Math.hypot(v.x-t.x,v.z-t.z)<45;jr(u,t,M?v:null,.5*d())}h=m?Math.floor(g*8):0}}}function Ou(n,t){let e=Math.ceil(Math.hypot(t.x-n.x,t.z-n.z)/3);for(let i=1;i<e;i++){let r=i/e;if(Q(Ce(n.x,t.x,r),Ce(n.z,t.z,r))>Ce(n.y,t.y,r))return!1}return!0}var Mn={x:6,z:-36},$1=[[5.4,9.2],[16.4,19.2]],Vu=n=>$1.some(([t,e])=>n>=t&&n<e),Bu=.25,J1=26,K1=22,Wm=n=>(n.seed=Math.imul(n.seed,1664525)+1013904223>>>0)/4294967296,tr=(n,t,e)=>t+(e-t)*Wm(n),Xm=(n,t)=>Q(n,t)<-.5;function qm({hour:n=12,seed:t=88}={}){let e={seed:t,left:0,mode:"away",t:0,wait:0};return e.ducks=[0,1,2,3,4].map(i=>({id:"duck-"+i,n:i,kind:i===0||i===3?"drake":"hen",x:0,z:0,y:0,yaw:0,pace:0,mood:"paddling",wait:0,goal:null})),j1(e,n)}function j1(n,t){n.wait=0,n.t=0,n.mode=Vu(t)?"here":"away";for(let e of n.ducks)Object.assign(e,Bl(n),{y:0,yaw:tr(n,0,6),pace:0,mood:"paddling",wait:tr(n,0,6),goal:null});return n}function Bl(n,t=Mn,e=13){for(let i=0;i<10;i++){let r=tr(n,0,Math.PI*2),s=tr(n,2,e),o=t.x+Math.sin(r)*s,a=t.z+Math.cos(r)*s;if(Xm(o,a)&&Math.hypot(o-Mn.x,a-Mn.z)<24)return{x:o,z:a}}return{x:Mn.x,z:Mn.z}}var ku=(n,t,e,i)=>(1-i)*(1-i)*n+2*i*(1-i)*t+i*i*e;function Vm(n,t){let e=(n.n%2?-1:1)*Math.ceil(n.n/2)*1.9*(1-t);return{x:ku(Mn.x+190,Mn.x-70,n.land.x,t)+e,y:Math.max(0,ku(52,24,0,t)),z:ku(Mn.z-270,Mn.z-170,n.land.z,t)+e*.6}}var Ym=n=>{let t=Q(n.x,n.z);return t>0?{...n,y:Math.max(n.y,t+Math.min(9,1+t*.6))}:n};function Gm(n,t,e){t=Ym(t);let i=t.x-n.x,r=t.z-n.z;Math.hypot(i,r)>.01&&(n.yaw=Math.atan2(-i,-r)),n.pace=Math.hypot(i,r)/e,Object.assign(n,t)}function Hm(n,t){n.mode="going",n.t=0,n.heading=tr(n,-.7,.7),n.rush=!!t;let e=n.ducks.map(i=>i.n);if(t){let i=s=>Math.hypot(s.x-t.x,s.z-t.z),r=[...n.ducks].sort((s,o)=>i(s)-i(o));n.heading=$t(Math.atan2(r[0].x-t.x,t.z-r[0].z),-1.3,1.3),e=n.ducks.map(s=>r.indexOf(s)*.4)}n.ducks.forEach((i,r)=>i.turn=e[r]*.3),n.wait=t?tr(n,240,420):0;for(let i of n.ducks)Object.assign(i,{mood:"flying",goal:null,from:{x:i.x,z:i.z}})}function Q1(n,t,e,i){if(n.t+=e,n.mode==="away"){if(n.wait-=e,Vu(i)&&n.wait<=0){n.mode="coming",n.t=0;for(let r of n.ducks)r.land=Bl(n,Mn,8),Object.assign(r,Ym(Vm(r,0)),{mood:"flying"})}return}if(n.mode==="coming"){let r=0;for(let s of n.ducks){let o=$t((n.t-s.n*.45)/J1);o>=1?(r++,s.mood==="flying"&&Object.assign(s,{mood:"landing",wait:1.6,y:0,x:s.land.x,z:s.land.z,pace:0})):Gm(s,Vm(s,o),e)}r===n.ducks.length&&(n.mode="here");return}if(n.mode==="going"){let r=0;for(let s of n.ducks){let o=Math.max(0,n.t-s.turn),a=(n.rush?6:3)*o+.42*o*o,c=n.heading+(s.n-2)*.03;o>=K1?r++:o>0&&Gm(s,{x:s.from.x+Math.sin(c)*a,z:s.from.z-Math.cos(c)*a,y:Math.max(0,(o-1)*1.1+.09*Math.max(0,o-1)**2)},e)}r===n.ducks.length&&(n.mode="away");return}if(!Vu(i))return Hm(n,!1);for(let r of n.ducks){r.pace=0,r.y=0;let s=null;for(let a of t){let c=Math.hypot(a.x-r.x,a.z-r.z),l=c-(5+1.1*Math.min(9,a.pace))*(a.dog?1:a.ease);(!s||l<s.margin)&&(s={...a,far:c,margin:l})}if(s&&s.margin<0){if(s.pace>5||s.far<3+1.2*s.pace)return Hm(n,s);let a=r.x-s.x,c=r.z-s.z,l=Math.hypot(a,c)||1,h=r.x+a/l*4,u=r.z+c/l*4;r.goal=Xm(h,u)?{x:h,z:u}:Bl(n),r.mood="edging away"}if(r.goal){let a=r.goal.x-r.x,c=r.goal.z-r.z,l=Math.hypot(a,c);if(l<.3)r.goal=null;else{let h=Math.min(l,(r.mood==="edging away"?1.3:.55)*e);r.x+=a/l*h,r.z+=c/l*h,r.yaw=Math.atan2(-a,-c),r.pace=h/e;continue}}if((r.wait-=e)>0)continue;let o=Wm(n);r.mood=o<.45?"paddling":o<.75?"dabbling":o<.88?"preening":"resting",r.wait=r.mood==="dabbling"?tr(n,3,7):tr(n,5,14),r.mood==="paddling"&&(r.goal=Bl(n,n.ducks[0]===r?Mn:{x:Ce(n.ducks[0].x,Mn.x,.3),z:Ce(n.ducks[0].z,Mn.z,.3)},9))}}function Zm(n,t,e,i){for(n.left=Math.min(10,n.left+Math.max(0,e));n.left>=Bu;)Q1(n,t,Bu,i),n.left-=Bu}var $m=n=>n.mode==="away"?[]:n.ducks.map(({id:t,kind:e,x:i,y:r,z:s,yaw:o,pace:a,mood:c})=>({id:t,kind:e,x:i,y:r,z:s,yaw:o,pace:a,mood:c}));var tw=new ge({vertexColors:!0,roughness:.8});function ew(n,t){let e=new wt(t),i=new Float32Array(n.attributes.position.count*3);for(let r=0;r<i.length;r+=3)e.toArray(i,r);return n.setAttribute("color",new se(i,3)),n}var hn=(n,t,e,i,r,s,o)=>ew(new We(1,14,10),n).scale(r,s,o).translate(t,e,i),Gu=(n,t)=>{let e=new Nt(Cn(t),tw);return n.add(e),e},Hu=(n,t,e,i)=>{let r=new Ot;return r.position.set(t,e,i),n.add(r),r};function nw(n){let t=new Ot,e=Hu(t,0,.03,0),i=n==="drake",r=i?12170925:9071173,s=i?5910306:8215867,o=i?2054716:7295797;Gu(e,[hn(r,0,.045,.02,.105,.085,.2),hn(s,0,.055,-.13,.088,.08,.085),hn(i?7168597:6243881,0,.1,.04,.085,.045,.17),hn(i?1645084:7032624,0,.075,.2,.05,.045,.06),hn(i?15789282:11045474,0,.09,.255,.032,.018,.05)]);let a=Hu(e,0,.1,-.17);Gu(a,[hn(o,0,.07,-.005,.034,.085,.036),...i?[hn(16052712,0,.012,0,.041,.012,.043)]:[],hn(o,0,.155,-.02,.043,.042,.055),hn(i?14202428:12154415,0,.142,-.095,.021,.01,.042),hn(986380,-.036,.166,-.04,.008,.009,.009),hn(986380,.036,.166,-.04,.008,.009,.009)]);let c=[-1,1].map(f=>{let g=Hu(e,f*.07,.1,-.03);return Gu(g,[hn(r,f*.15,0,.02,.16,.012,.085),hn(i?7827551:6572588,f*.34,0,.045,.13,.009,.058),hn(3100584,f*.17,.004,.085,.07,.01,.02)]),g});t.scale.setScalar(1.2);let l=0,h=0,u=0,d=0;return t.pose=(f,g,x)=>{let m=Number(f.id.slice(-1)),p=1-Math.exp(-g*6),v=f.mood==="flying",M=v&&f.y<9&&f.falling;l+=g*(M?9:34),h+=((v||f.mood==="landing"?1:0)-h)*p,c.forEach((_,E)=>{let b=E?1:-1;_.visible=h>.03,_.scale.x=Math.max(.05,h),_.rotation.z=b*(M||f.mood==="landing"?.45+.12*Math.sin(l):.15+.75*Math.sin(l+m))*h}),u+=((f.mood==="dabbling"?1:0)-u)*p*.6,d+=((f.mood==="preening"?1:0)-d)*p,e.rotation.x=-1.35*u+(f.mood==="landing"?.45:M?.3:0)+.05*u*Math.sin(x*4+m),e.position.y=.03+(v?0:.012*Math.sin(x*1.7+m*1.3))-.02*u,a.rotation.x=v?-.95*h:f.pace>.2?-.1+.07*Math.sin(x*6+m):f.mood==="resting"?.55:0,a.rotation.y=2.2*d+.15*d*Math.sin(x*9)},t}function Jm(n,t,e){let i=new Map,r=Ji(40),s=[],o=new No(.85,1,40).rotateX(-Math.PI/2),a=null,c=[],l=0,h=null,u=null,d=()=>1,f=!1;function g(x,m,p,v){let M=new Nt(o,new Je({color:15267572,transparent:!0,opacity:.5,depthWrite:!1}));M.position.set(x,.03,m),M.renderOrder=2,M.layers.set(1),n.add(M),s.push({m:M,age:0,size:p,life:v})}return{start(x){x||(a=qm({hour:e()}))},update(x,m=performance.now()){x&&r.feed(x,m)},listen(x,m){h??=Na(x,"sounds/ducks.ogg",11),u=x,d=m},get stamp(){return l},draw(x,m,p){a&&(Zm(a,p(),x,e()),r.feed($m(a),performance.now()-a.left*1e3));let v=new Set;c=r.list();let M=1/0,_={x:0,y:0,z:0};for(let T of c){v.add(T.id);let C=i.get(T.id);C||(C=nw(T.kind),C.position.set(T.x,T.y,T.z),C.rotation.y=T.yaw,i.set(T.id,C),n.add(C));let y=C.position.y;C.position.set(T.x,T.y,T.z);let w=Math.atan2(Math.sin(T.yaw-C.rotation.y),Math.cos(T.yaw-C.rotation.y));if(C.rotation.y+=$t(w,-1.2,1.2)*(1-Math.exp(-x*5)),C.pose({...T,falling:C.position.y<y-.002},x,m),T.mood==="landing"&&C.last!=="landing")for(let R of[1.1,2,3])g(T.x,T.z,R,1.4+R*.5);else T.mood!=="flying"&&T.pace>.3&&m-(C.wake||0)>.9&&(C.wake=m,g(C.position.x,C.position.z,.7,1.8));C.last=T.mood,M=Math.min(M,Math.hypot(C.position.x-t.x,C.position.z-t.z));for(let R of["x","y","z"])_[R]+=C.position[R]/c.length}for(let[T,C]of i)v.has(T)||(n.remove(C),C.traverse(y=>y.geometry?.dispose()),i.delete(T));for(let T=s.length-1;T>=0;T--){let C=s[T],y=(C.age+=x)/C.life;y>=1?(n.remove(C.m),C.m.material.dispose(),s.splice(T,1)):(C.m.scale.setScalar(.15+C.size*y),C.m.material.opacity=.42*(1-y))}let E=c.filter(T=>T.mood==="flying").length>2&&_.y<3&&c.some(T=>T.mood!=="landing"&&T.y<1.5&&T.pace>2);E&&!f&&i.size&&u?.state==="running"&&c.every(T=>T.mood==="flying")&&td(u,"sounds/ducks-away.ogg",t,_,.9*d(),14),f=c.length?E||f&&c.every(T=>T.mood==="flying"):!1;let b=c.length&&c.every(T=>T.mood!=="flying");h&&jr(h,t,b&&M<160?_:null,.55*d()),l=M<200?Math.floor(m*8):0}}}var iw=1.9,Wu=45;var NA=6*36e5,jo={x:-5.8,z:-9.6};function Qo(n){return!n.some(t=>t.id==="welcome-fire")||n.some(t=>Xu(t))?null:{...jo,y:Q(jo.x,jo.z)}}var Xu=n=>n.id!=="welcome-fire"&&["deck","fire","sign"].includes(n.kind)&&Math.abs(n.x-jo.x)<1.8&&Math.abs(n.z-jo.z)<1.8,Km=(n,t)=>!!n&&!t.under&&!t.airborne&&Math.hypot(t.x-n.x,t.z-n.z)<=iw,jm=n=>Math.max(0,Math.min(1,1-(n-1.5)/(Wu-1.5)))**2;var Vs=n=>n.title?`\u201C${n.title}\u201D`:"a song";var rw=({song:n,sound:t,away:e,far:i})=>!!n&&t&&!e&&i<Wu;function sw(){let n=new Ot,t=[],e=(o,a,c,l,h,u={})=>{let d=new ge({color:a,roughness:.75,...u}),f=new Nt(o,d);return t.push(d),f.position.set(c,l,h),n.add(f),f};e(new ve(.29,.34,.52,14),4863526,0,.2,0),e(new ve(.285,.285,.012,14),11898206,0,.466,0),e(new ve(.15,.15,.014,14),10516296,0,.467,0);let i=.6;e(new He(.5,.25,.13),10238762,0,i,0),e(new He(.51,.03,.135),14272416,0,i+.075,0);for(let o of[-.155,.155]){let a=e(new ve(.083,.083,.012,20),13223096,o,i-.03,.066,{metalness:.5,roughness:.4}),c=e(new ve(.07,.07,.014,20),1842206,o,i-.03,.068);a.rotation.x=c.rotation.x=Math.PI/2}let r=e(new He(.12,.04,.012),3813410,0,i-.005,.064,{emissive:16757596,emissiveIntensity:0});for(let o of[-.035,0,.035])e(new He(.022,.016,.014),14272416,o,i-.075,.066);for(let o of[-.2,.2])e(new He(.018,.075,.03),2763308,o,i+.155,0);e(new He(.418,.02,.034),2763308,0,i+.195,0);let s=e(new ve(.004,.005,.42,6),14211288,.27,i+.3,-.03,{metalness:.7,roughness:.3});return s.rotation.z=-.35,{g:n,dial:r}}function ow(n){let t=document.createElement("canvas");t.width=t.height=64;let e=t.getContext("2d");e.fillStyle="#ffdca6",e.font="bold 50px Georgia, serif",e.textAlign="center",e.textBaseline="middle",e.fillText("\u266A",32,34);let i=new Mi(t);return[0,1,2].map(()=>{let r=new jn(new Wi({map:i,transparent:!0,depthWrite:!1,opacity:0}));return r.scale.setScalar(.17),r.renderOrder=3,n.add(r),r})}var aw=({protocol:n,hostname:t,host:e,port:i})=>n+"//"+(t==="127.0.0.1"?"localhost"+(i&&":"+i):e);function Qm(n,t,{pieces:e,box:i,tube:r,label:s,finished:o,toast:a,loud:c=()=>1}){let{g:l,dial:h}=sw(),u=ow(l);l.visible=!1,n.add(l);let d=null,f={now:null,next:[]},g=0,x=null,m=!1,p=-1,v=null,M=!1,_=0,E=0,b=()=>f.now,T=aw(location),C={offline:"YouTube can\u2019t be reached just now",2:"The radio can\u2019t read that link",5:"That song can\u2019t play in this browser",100:"That video is private or gone. Press E at the radio for the next song",101:"Its owner doesn\u2019t let that one play here. Press E at the radio for the next song",150:"Its owner doesn\u2019t let that one play here. Press E at the radio for the next song"},y=P=>m&&x.contentWindow.postMessage(P,T);function w({id:P}){v=P;let F=()=>v&&b()?.id===v&&y({play:{id:v,video:b().video,since:g},volume:0});if(x)return F();x=document.createElement("iframe"),x.title="YouTube player",x.allow="autoplay; encrypted-media",x.referrerPolicy="strict-origin-when-cross-origin",x.src=T+"/player.html",window.addEventListener("message",({source:L,origin:B,data:z})=>{if(!(L!==x.contentWindow||B!==T||!z?.radio))if(z.open)m=!0,F();else{if(!v||z.id!==v)return;z.state===0?o(v):z.error&&a(C[z.error]||"That song couldn\u2019t play",6)}}),r.append(x)}function R(){v=null,y({stop:!0})}return{near:()=>Km(d,t)&&Math.hypot(t.x-d.x,t.z-d.z),get song(){return b()},get next(){return f.next},get stamp(){return E},get away(){return M},tune(P){M=!P},update(P){P&&(P.now?.id!==f.now?.id&&(g=Date.now()-(P.now?.played||0)),f=P)},draw(P,F,L){d=Qo(e()),l.visible=!!d;let B=d?Math.hypot(d.x-t.x,d.z-t.z):1/0,z=!!d&&!!b();if(d&&(l.position.set(d.x,d.y,d.z),l.rotation.y=.85),h.material.emissiveIntensity+=((z?1.5+.3*Math.sin(F*5):0)-h.material.emissiveIntensity)*Math.min(1,P*5),u.forEach((at,xt)=>{let It=(F*.24+xt/3)%1;at.visible=z,at.position.set(.16*Math.sin(It*5+xt*2),.95+It*.75,.1),at.material.opacity=.8*Math.sin(It*Math.PI)}),E=z&&B<60?Math.floor(F*10):0,Date.now()-_<200)return;_=Date.now();let q=rw({song:b(),sound:L,away:M,far:B});q&&v!==b().id?w(b()):!q&&v&&R();let H=q?Math.min(100,Math.round(75*c()*jm(B)*(t.under?.15:1))):-1;q&&H!==p&&y({volume:H}),p=m?H:-1,i.hidden=!q;let tt=z?`${Vs(b())} \xB7 from ${b().by}${b().words?" \xB7 \u201C"+b().words+"\u201D":""}`:"";s.textContent!==tt&&(s.textContent=tt)}}}var t0=({what:n,title:t,by:e,from:i,note:r})=>`${n}: \u201C${t}\u201D by ${e} (${i})${r?", "+r:""}`;var Ur=["deck","wall","window","doorway","rail","roof","sign","fire"],Yu=["Cedar deck","Timber wall","Window","Doorway","Lantern rail","Gable roof","Signpost","Campfire"],i0=["North","East","South","West"],qu=[[0,-1],[1,0],[0,1],[-1,0]],Zu=192,e0=240,n0=n=>String(n??"").normalize("NFC").replace(/[\p{Cc}\p{Zl}\p{Zp}]+/gu," ").replace(/\p{Cf}/gu,t=>t==="\u200D"?t:"").replace(/\s+/g," ").trim();function r0(n,t,e,i,r,{hail:s=7,close:o=2.5,ms:a=14e3}={}){let c=cw(t,e,i,s+4);for(let l of n.keys())c.some(h=>h.sign.id===l)||n.delete(l);for(let{sign:l,d:h}of c){if(h>s)break;if(n.has(l.id)||n.set(l.id,r),h<=o||r-n.get(l.id)<a)return l}return null}var cw=(n,t,e,i=12)=>n.filter(r=>r.kind==="sign").map(r=>({sign:r,d:Math.hypot(r.x-t,r.z-e)})).filter(r=>r.d<=i).sort((r,s)=>r.d-s.d),Gs=n=>Math.round(n/3)*3,Si=(n,t,e)=>n.x===t&&n.z===e;function s0(n,t=!1){let e=t?0:3;return{x:Gs(n.x-e*Math.sin(n.yaw)),z:Gs(n.z-e*Math.cos(n.yaw))}}var Vn=(n,t,e)=>n.find(i=>i.kind==="deck"&&Si(i,Gs(t),Gs(e)));function o0(n,t,e){return n.some(i=>i.kind==="roof"&&Si(i,Gs(t),Gs(e)))}function a0(n,t,e){return Math.max(Q(t,e),Vn(n,t,e)?.y??-1/0)}function ta(n,t){if(!t)return!1;let e=Math.abs(Math.cos(t.yaw)),i=Math.abs(Math.sin(t.yaw));return Math.abs(n.x-t.x)<1.54+1.31*e+1.43*i&&Math.abs(n.z-t.z)<1.54+1.43*e+1.31*i}function kl(n){let[t,e]=qu[n.side];return[n.x+t*1.5,n.z+e*1.5]}var c0=n=>!["deck","roof","sign","fire"].includes(n.kind);function $u(n){let t=[],e=Qo(n);e&&t.push({x:e.x,z:e.z,w:.27,d:.27,bottom:e.y,top:e.y+.75});for(let i of n){if(!c0(i))continue;let[r,s]=kl(i);for(let[o,a]of i.kind==="doorway"?[[-1.1,.4],[1.1,.4]]:[[0,1.5]]){let c=i.side%2===0;t.push({x:r+(c?o:0),z:s+(c?0:o),w:c?a:.09,d:c?.09:a,bottom:i.y,top:i.y+(i.kind==="rail"?1:2.8)})}}return t}function lw(n,t){return $u([n]).some(e=>Math.abs(e.x-t.x)<e.w+.35&&Math.abs(e.z-t.z)<e.d+.35)}function ea(n,t,e,i=[]){let{x:r,z:s,kind:o,side:a}=t;if(!Ur.includes(o)||!Number.isInteger(a)||!qu[a]||!Number.isSafeInteger(r)||!Number.isSafeInteger(s)||r%3||s%3||Math.hypot(r-e.x,s-e.z)>5.2)return{error:"Choose a nearby grid square"};let c=Vn(n,r,s),l={x:r,z:s,kind:o,side:a,y:c?.y??Q(r,s)+.24},h=u=>({piece:l,error:u});if(n.length>=Zu)return h("Building limit reached");if(e.swimming||e.airborne)return h("Stand on land or a deck");if(Qo(n)&&Xu(l))return h("The radio stands here");if(o==="deck"){if(c)return h("Deck already here");if(n.some(x=>x.kind==="sign"&&Si(x,r,s)))return h("A signpost stands here");if(n.some(x=>x.kind==="fire"&&Si(x,r,s)))return h("There is a fire ring here");let u=[];for(let x=-1;x<=1;x++)for(let m=-1;m<=1;m++)u.push(Q(r+1.5*x,s+1.5*m));let d=Math.max(...u),f=Math.min(...u),g=qu.map(([x,m])=>Vn(n,r+3*x,s+3*m)).filter(Boolean);if(l.y=g[0]?.y??d+.24,g.some(x=>Math.abs(x.y-l.y)>.001))return h("Adjacent decks are at different heights");if(!g.length&&f<.05)return h("Start on land, then extend over water");if(d>l.y-.04)return h("Ground rises above the deck");if(l.y-f>5)return h("Too high for the support posts");if(!Os(r,s,0,1.5,1.5))return h("A tree is in the way");if([e,...i].some(x=>ta(l,x.tent)))return h("Leave room for the tent");if(Di.some(([,x,m])=>Math.abs(x-r)<1.85&&Math.abs(m-s)<1.85))return h("Keep the trailhead clear");if(Li(r,s).some(x=>Math.abs(x.x-r)<1.8&&Math.abs(x.z-s)<1.8))return h("Leave the supply flag clear")}else if(o==="fire"){if(l.y=Q(r,s),c)return h("Not on a wooden deck");if(n.some(u=>Si(u,r,s)))return h("Something stands here");if(l.y<.45)return h("Find dry ground");if(!Os(r,s,0,1.3,1.3))return h("Too close to a tree");if(n.some(u=>u.kind==="fire"&&Math.hypot(u.x-r,u.z-s)<12))return h("Another fire is close by");if([e,...i].some(u=>ta(l,u.tent)))return h("Too close to a tent");if(Li(r,s).some(u=>Math.hypot(u.x-r,u.z-s)<1.6))return h("Leave the supply flag clear");if([e,...i].some(u=>Math.hypot(u.x-r,u.z-s)<.9))return h("Move away from this spot")}else if(o==="sign"){if(n.some(u=>u.kind==="fire"&&Si(u,r,s)))return h("There is a fire ring here");if(n.some(u=>u.kind==="sign"&&Si(u,r,s)))return h("A signpost stands here");if(!c){if(l.y=Q(r,s),l.y<.35)return h("Find dry ground or a deck");if(!Os(r,s,0,.8,.35))return h("A tree is in the way");if([e,...i].some(u=>ta(l,u.tent)))return h("Leave room for the tent");if(Li(r,s).some(u=>Math.hypot(u.x-r,u.z-s)<1.2))return h("Leave the supply flag clear")}if([e,...i].some(u=>Math.hypot(u.x-r,u.z-s)<.5))return h("Move away from this spot")}else{if(!c)return h("Place a deck here first");if(o==="roof"){if(n.some(u=>u.kind==="roof"&&Si(u,r,s)))return h("Roof already here")}else{let[u,d]=kl(l);if(n.some(f=>c0(f)&&kl(f)[0]===u&&kl(f)[1]===d))return h("Edge occupied \xB7 R to rotate");if([e,...i].some(f=>lw(l,f)))return h("Move away from this edge")}}return{piece:l}}function l0(n,t,e,i,r){if(t.undo===!0){if(!t.undoId)return{error:"Say which piece: undo needs your undoId"};let a=n.findLastIndex(l=>l.owner===r);if(a<0)return{error:"Nothing of yours to undo"};let c=n[a];return c.id!==t.undoId?{error:"Plans changed \xB7 check before undoing"}:c.kind==="deck"&&n.some(l=>l!==c&&Si(l,c.x,c.z))?{error:"Another piece depends on this deck"}:c.kind==="deck"&&i.some(l=>Math.abs(l.x-c.x)<1.5&&Math.abs(l.z-c.z)<1.5)?{error:"Someone is standing on this deck"}:{list:n.filter(l=>l!==c),result:"Undid "+c.kind}}let{piece:s,error:o}=ea(n,t,e,i);if(o)return{error:o};if(s.kind==="sign"){let a=n0(t.text);if(!a)return{error:"A sign needs a few words"};let c=Array.from(a).length;if(c>e0)return{error:`That is ${c} characters. A sign holds ${e0}`};Object.assign(s,{text:a,maker:n0(e.name).slice(0,24)||"Explorer",made:Date.now()})}return{list:[...n,{...s,owner:r,id:crypto.randomUUID?.()??crypto.getRandomValues(new Uint32Array(4)).join("-")}],result:Yu[Ur.indexOf(s.kind)]+" placed"}}function h0(n,t){return n.map(({owner:e,...i})=>({...i,mine:e===t}))}var ni=64,u0=new Uint8Array(ni*ni*4);for(let n=0;n<ni;n++)for(let t=0;t<ni;t++){let e=Math.min(1,Math.hypot(t-(ni-1)/2,n-(ni-1)/2)/(ni/2)),i=(1-e)**2*.75+(1-e)**9*.25;u0.set([255,255,255,255*i],4*(t+ni*n))}var Ku=new Qn(u0,ni,ni);Ku.magFilter=Ge;Ku.needsUpdate=!0;var na=new Wi({map:Ku,color:16755021,transparent:!0,opacity:0,depthWrite:!1,blending:Yi});function f0(n){let t=na.clone();return t.color.set(n),t.visible=!0,t}var d0=new Set,hw=({night:n,dusk:t})=>Math.min(1,Math.max(n,(t-.35)*.9,0));function ia(n,t,e,i,r){let s=new jn(na);return s.position.set(t,e,i),s.scale.setScalar(r),s.renderOrder=3,n.add(s),s}var uw=n=>$t((n-7)/9)*(1-$t((n-45)/45)),Ju=7,p0=0;function Hs(n,t,e,i,r,s=()=>p0,o=1){let a=na.clone(),c=new jn(a),l=new U;a.visible=!0;let h=-1e9,u=!1;return c.position.set(t,e,i),c.scale.setScalar(r),c.renderOrder=4,c.layers.set(1),c.onBeforeRender=(d,f,g)=>{l.setFromMatrixPosition(c.matrixWorld);let x=g.position.distanceTo(l),m=s()*uw(x/o);if(m<=0||g.position.y<=0){a.opacity=0;return}let p=performance.now();p-h>250&&(h=p,u=Ou(g.position,l)),a.opacity=u?.5*m:0,l.sub(g.position).multiplyScalar(Ju/x).add(g.position),c.matrixWorld.makeScale(r*Ju/x,r*Ju/x,1).setPosition(l)},n.add(c),c}var m0=n=>d0.add(n);function g0(n){let t=hw(n);p0=t,na.opacity=.85*t,na.visible=t>.01;for(let e of d0)e.emissiveIntensity=.5*t}function x0({text:n,maker:t,made:e}){let s=document.createElement("canvas"),o=s.getContext?.("2d");if(!o)return null;s.width=768,s.height=448,o.fillStyle="#c9955c",o.fillRect(0,0,768,448);for(let g=6;g<448;g+=9)o.fillStyle=`rgba(70,38,18,${.05+.05*Math.abs(Math.sin(g*1.7))})`,o.fillRect(0,g,768,3);o.fillStyle="#2c170c",o.textAlign="center",o.textBaseline="middle";let a=[],c=92;for(;c>=26;c-=3){o.font=`600 ${c}px Georgia, serif`,a=[""];for(let g of n.split(" ")){let x=(a.at(-1)+" "+g).trim();o.measureText(x).width<=698||!a.at(-1)?a[a.length-1]=x:a.push(g)}if(a.length*c*1.18<338&&a.every(g=>o.measureText(g).width<=728))break}let l=388/2-(a.length-1)*c*1.18/2;a.forEach((g,x)=>o.fillText(g,768/2,l+x*c*1.18,728)),o.font="italic 27px Georgia, serif",o.globalAlpha=.75,o.fillText(`${t} \xB7 ${new Date(e).toLocaleDateString([],{year:"numeric",month:"long",day:"numeric"})}`,768/2,412,708);let h=new Mi(s);h.colorSpace=en,h.anisotropy=8;let u=new ge({map:h,roughness:.9}),d=new _n(1.5,.875),f=new Ot;for(let g of[0,1]){let x=new Nt(d,u);x.position.set(0,1.42,g?-.056:.056),x.rotation.y=g*Math.PI,f.add(x)}return f.dispose=()=>{h.dispose(),u.dispose(),d.dispose()},f}var y0=new He,fw=Ui(49,22),_0=new Uint8Array(16384*4);for(let n=0;n<128;n++)for(let t=0;t<128;t++){let e=213+14*Math.sin(n*2.4+1.3*Math.sin(t*Math.PI/64+n*.09))+fw()*27;_0.set([e,e,e,255],4*(t+128*n))}var oa=new Qn(_0,128,128);oa.magFilter=Ge;oa.minFilter=Vo;oa.generateMipmaps=!0;oa.needsUpdate=!0;var dw=new ge({map:oa,roughness:.86}),v0=n=>new Je({color:n?8519641:16744549,transparent:!0,opacity:.52,depthWrite:!1}),pw=v0(!0),mw=v0(!1),Gn=6632735,Hn=10048557,er=3421233,ra=12879691,sa=new _e;function ju(n,t=!1,e=!0){let i=[],r=Ui(n.x+11,n.z+13);function s(c,l,h,u,d,f,g=Hn,x=0){i.push({x:c,y:l,z:h,w:u,h:d,d:f,color:g,angle:x})}let o=()=>new wt([11760451,13142357,11363129,13538141,12351561][Math.floor(r()*5)]);if(n.kind==="deck"){for(let c=0;c<14;c++)s(0,-.055,(c-6.5)*3/14,2.994,.11,.204,o());for(let c of[-1,1]){s(0,-.23,c*1.39,2.99,.24,.19,Gn),s(c*1.39,-.23,0,.19,.24,2.59,Gn);for(let l of[-1,1]){let h=c*1.21,u=l*1.21,d=-n.side*Math.PI/2,f=Math.cos(d),g=Math.sin(d),x=Math.max(.37,n.y-Q(n.x+h*f+u*g,n.z+u*f-h*g)+.4);s(h,-.1-x/2,u,.235,x,.235,Hn),s(h,-.39,u,.258,.088,.258,er),s(h,-.004,u,.075,.014,.075,er),x>1&&s(c*.94,-.55,l*1.22,.93,.105,.12,Gn,-c*.8)}}}else if(n.kind==="fire"){for(let c=0;c<11;c++){let l=c/11*Math.PI*2,h=.17+.07*r();s(.62*Math.sin(l),.05,.62*Math.cos(l),h*1.15,h,h,[7828332,9078139,6644575][c%3],l*2.3)}s(0,.03,0,.95,.03,.95,2761503);for(let c of[-1,1])s(.13*c,.24,.02*c,.085,.56,.085,Gn,.62*c),s(0,.1,.16*c,.7,.095,.095,c>0?Gn:Hn,.06*c);s(.02,.2,0,.1,.09,.66,4860443)}else if(n.kind==="sign")s(0,.82,0,.13,2.2,.075,Gn),s(0,1.42,0,1.62,.98,.1,Hn),s(0,1.95,0,1.78,.075,.2,ra),s(0,.06,0,.2,.16,.16,er);else if(n.kind==="roof"){for(let c of[-1,1]){for(let l of[-1,1])s(1.395*c,1.42,1.395*l,.155,2.84,.155,Gn),s(1.16*c,2.47,1.39*l,.79,.105,.118,Hn,.81*c),s(.715*c,3.21,1.39*l,1.7,.15,.14,ra,-.5*c);s(0,2.75,c*1.39,2.95,.18,.17,Gn),s(0,3.18,c*1.39,.12,.8,.12,Hn),s(c*1.39,2.8,0,.17,.2,2.96,Gn),s(.75*c,3.24,0,1.71,.135,2.99,3624784,-.5*c);for(let l=-4;l<=4;l++)s(.75*c,3.315,l*.36,1.715,.044,.04,2374720,-.5*c);s(1.49*c,2.83,0,.115,.18,3,ra)}s(0,3.698,0,.18,.12,3,er)}else{let l=n.kind==="rail",h=n.kind==="doorway",u=n.kind==="window",d=l?1:2.82;for(let f of[-1,1])s(f*1.416,d*.5,-1.5,.17,d,.17,Gn),s(f*1.416,.145,-1.5,.185,.23,.185,er);if(s(0,d-.065,-1.5,3,.13,.205,ra),l){s(0,.21,-1.5,2.83,.115,.105,Hn);for(let f of[-1,1])s(0,.57,-1.5+f*.035,2.76,.081,.065,Hn,.245*f);s(1.416,1.06,-1.5,.29,.12,.29,er),s(1.416,1.255,-1.5,.205,.28,.205,16760662),s(1.416,1.43,-1.5,.285,.07,.285,er);for(let f of[-1,1])for(let g of[-1,1])s(1.416+f*.1,1.255,-1.5+g*.1,.022,.28,.022,er)}else{for(let f=0;f<12;f++){let g=.1125+f*.225;if(h&&f<10||u&&f>=4&&f<10){let x=h?.7:.99;for(let m of[-1,1])s(m*(1.335+x)/2,g,-1.5,1.335-x,.217,.1,o())}else s(0,g,-1.5,2.67,.217,.1,o())}if(u||h){let f=h?0:.9,g=h?.7:.99;for(let x of[-1,1])s(x*(g+.035),(2.25+f)/2,-1.5,.1,2.25-f,.185,Gn);s(0,2.29,-1.5,2*g+.25,.14,.2,Hn),u&&(s(0,.9,-1.5,2.31,.12,.3,ra),s(0,1.55,-1.5,.058,1.32,.07,Hn),s(0,1.92,-1.5,2,.052,.068,Hn))}}}let a=new vi(y0,t?e?pw:mw:dw,i.length);if(i.forEach(({x:c,y:l,z:h,w:u,h:d,d:f,color:g,angle:x},m)=>{sa.position.set(c,l,h),sa.rotation.set(0,0,x),sa.scale.set(u,d,f),sa.updateMatrix(),a.setMatrixAt(m,sa.matrix),t||a.setColorAt(m,new wt(g))}),!t&&n.kind==="rail"){let c=new Nt(y0,gw);c.position.set(1.416,1.255,-1.5),c.scale.set(.207,.274,.207),a.add(c),ia(a,1.416,1.255,-1.5,2.6),Hs(a,1.416,1.6,-1.5,3.5)}if(!t&&n.kind==="sign"){let c=x0(n);c&&(a.add(c),a.addEventListener("dispose",c.dispose))}return a.position.set(n.x,n.y,n.z),a.rotation.y=-n.side*Math.PI/2,t&&a.layers.set(1),a}var gw=new Je({color:16766846});var M0="welcome",xw=Date.parse("2026-12-22T21:50:00-07:00"),yw=[{kind:"deck",x:0,z:-9,side:0},{kind:"rail",x:0,z:-9,side:0},{kind:"roof",x:0,z:-9,side:0},{kind:"fire",x:-3,z:-9,side:0},{kind:"sign",x:0,z:-6,side:0,maker:"Wren",made:xw,text:"You are welcomed and loved. Pitch your tent wherever the ground is kind; that is where you will wake. Crown Peak is north, across the water. Some peaks you save for company."}],_w=yw.reduce((n,t)=>{let{piece:e,error:i}=ea(n,t,{x:t.x,z:t.z+3,yaw:0});if(i)throw Error("Welcome camp: "+i);return[...n,{...t,...e,owner:M0,id:"welcome-"+t.kind}]},[]);function w0(n){let t=(a,c,l)=>n.some(h=>(!a||h.kind===a)&&h.x===c&&h.z===l),e=!t(null,0,-9),i=!t("sign",0,-6),r=!n.some(a=>Math.hypot(a.x+3,a.z+9)<(a.kind==="fire"?12:1)),s=_w.filter(a=>a.kind==="sign"?i:a.kind==="fire"?r:e),o=Vn(n,0,-6);return[...s.map(a=>a.kind==="sign"&&o?{...a,y:o.y}:a),...n]}var b0=n=>n.filter(t=>t.owner!==M0);var qe=n=>document.getElementById(n),vw=["M2 15 13 9 30 15 19 22Z M2 15v4l17 7 11-7v-4M7 12l17 7M13 10l16 6","M4 5h24v22H4Z M4 11h24M4 16h24M4 21h24M8 5v22M24 5v22","M4 5h24v22H4Z M8 10h16v11H8Z M16 10v11M8 15h16","M4 27V5h24v22h-7V11H11v16Z M4 9h24","M3 27V11m25 16V11M2 12h28M3 24h25M4 13l23 10M4 23l23-10M23 11V5h5v6M22 5h7","M2 15 16 4 30 15M6 12v15M26 12v15M5 14h22M16 4v10M6 21l7-7M26 21l-7-7","M4 5h24v12H4Z M16 17v11 M8 9h16 M8 13h10","M16 4c1 6 7 8 7 14a7 7 0 0 1-14 0c0-4 3-5 4-9 2 2 2 4 2 6 2-2 2-7 1-11Z M5 28h22 M8 25l16 3 M24 25 8 28"];function S0(n,t,e,i,r){let s="farwater.structures.1",o="farwater.builder.1:"+e,a=localStorage.getItem(o);a||(a=crypto.getRandomValues(new Uint32Array(4)).join("-"),localStorage.setItem(o,a));let c=[],l=[],h=null,u="loading",d=!1,f=!1,g=0,x=0,m=!1,p,v="",M=0,_=new Map,E=()=>w0(JSON.parse(localStorage.getItem(s)||"[]"));function b(L){if(L){h=L.revision,c=L.pieces,l=$u(c);for(let[B,z]of _)c.some(q=>q.id===B)||(n.remove(z),z.dispose(),_.delete(B));for(let B of c)if(!_.has(B.id)){let z=ju(B);n.add(z),_.set(B.id,z)}M++,v=""}}function T(){b({pieces:h0(E(),a)})}window.addEventListener("storage",L=>{u==="local"&&L.key===s&&T()});function C(){let L=Ur[g]==="sign"?{text:qe("words").value}:{};return{...s0(t,m),kind:Ur[g],side:x,...L}}function y(){p&&(n.remove(p),p.dispose(),p=null),v="",M++}function w(){if(!f)return;let{piece:L,error:B}=ea(c,C(),t,i()),z=[L?.x,L?.z,x,g,B,m,d,u].join(":");if(v!==z){y(),v=z,L&&!/already here|Edge occupied/.test(B||"")&&(p=ju(L,!0,!B),n.add(p)),qe("buildHint").textContent=d?"Saving\u2026":B||"Ready to place",qe("buildHint").classList.toggle("blocked",!!B),qe("buildInfo").textContent=(m?"At feet":"Ahead")+"   /   "+i0[x]+"   /   "+c.length+" of "+Zu,qe("words").hidden=Ur[g]!=="sign";for(let[q,H]of Array.from(qe("cuts").children).entries())H.setAttribute("aria-pressed",q===g)}}function R(L=!f){f=L,qe("ui").hidden=!1,qe("ui").classList.toggle("building",f),qe("workshop").hidden=!f,f?w():y()}async function P(L=!1){if(!f||d)return;if(u==="loading")return r("Connecting to the world\u2026",2);let B=L?{undo:!0,undoId:c.findLast(z=>z.mine)?.id}:C();d=!0;try{let z;if(u==="host"){let q=await fetch("/trail/build",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({...t,builder:a,command:B})});if(!q.ok)throw Error();z=await q.json(),b(z.site)}else{let q=()=>{let H=l0(E(),B,t,i(),a);return H.list&&localStorage.setItem(s,JSON.stringify(b0(H.list))),T(),H};z=navigator.locks?await navigator.locks.request(s,q):q()}r(z.error||z.result,1.6),!L&&!z.error&&(qe("words").value="")}catch{r(u==="host"?"Check the room connection before retrying":"Unable to save \xB7 Check browser storage")}finally{d=!1,w()}}function F(L){if(L==="b")return R(),!0;if(!f)return!1;if(L==="escape")return R(!1),!1;if(L==="r")x=(x+1)%4;else if(L==="q")m=!m;else if(L==="f")Ur[g]==="sign"&&!qe("words").value?.trim()?qe("words").focus?.():P();else if(L==="z")P(!0);else if(/^[1-8]$/.test(L))g=Number(L)-1;else return!1;return w(),!0}qe("buildButton").onclick=()=>R(),qe("words").onkeydown=L=>{L.stopPropagation(),!(L.key!=="Enter"&&L.key!=="Escape")&&(L.preventDefault(),qe("words").blur(),L.key==="Enter"&&P())},Yu.forEach((L,B)=>{let z=document.createElement("button");z.innerHTML="<b>"+(B+1)+'</b><svg viewBox="0 0 32 32"><path d="'+vw[B]+'"/></svg>'+L,z.onclick=()=>F(String(B+1)),qe("cuts").append(z)});for(let L of qe("workshop").querySelectorAll("[data-key]"))L.onclick=()=>F(L.dataset.key);return{draw:w,keyDown:F,close:()=>R(!1),builder:a,start(L){u=L?"host":"local",L||T()},update(L){d||b(L)},get revision(){return h},get stamp(){return M},get walls(){return l},get pieces(){return c},floor:(L,B)=>a0(c,L,B),onDeck:(L,B)=>Vn(c,L,B),fits:L=>!c.some(B=>B.kind==="deck"&&ta(B,L))}}var nr=9398855,Qu=13481361,Vl=3877408,Gl=15327179,aa=13218959,Mw=new ge({vertexColors:!0,roughness:.92});function tf(n,t){let e=new wt(t),i=n.attributes.position.count,r=new Float32Array(i*3);for(let s=0;s<i;s++)e.toArray(r,s*3);return n.setAttribute("color",new se(r,3)),n}var wn=(n,t,e,i,r,s,o)=>tf(new We(1,14,10),n).scale(r,s,o).translate(t,e,i),T0=(n,t,e,i,r,s)=>tf(new We(1,10,8),n).scale(e,i,r).rotateZ(-t*.95).translate(t*.155,.6,s);function Ti(n,t,e,i,r=i){let s=new U(...t),o=new U(...e),a=o.clone().sub(s),c=tf(new ve(r,i,a.length(),7),n);return c.applyQuaternion(new yn().setFromUnitVectors(new U(0,1,0),a.normalize())),c.translate(...s.add(o).multiplyScalar(.5).toArray())}function Hl(n,t){let e=new Nt(Cn(t),Mw);e.layers.set(1),n.add(e)}function E0({kind:n,mark:t}){let e=new Ot,i=new Ot;e.add(i);let r=[wn(nr,0,.88,.02,.2,.225,.5),wn(nr,0,.92,-.32,.175,.23,.24),wn(nr,0,.91,.36,.195,.23,.23),wn(Qu,0,.77,.02,.15,.13,.4),wn(Gl,0,.93,.51,.115,.15,.09)];if(t&&r.push(wn(Gl,.158,.99,-.3,.03,.055,.045)),n==="fawn")for(let f=0;f<14;f++)r.push(wn(Gl,(f%2?1:-1)*.183,.92+.05*Math.sin(f*2.1),-.28+.045*f,.022,.022,.024));Hl(i,r);let s=new Ot;s.position.set(0,1.02,.55),i.add(s),Hl(s,[Ti(Gl,[0,0,0],[0,-.13,.03],.022),wn(Vl,0,-.17,.035,.024,.045,.024)]);let o=new Ot;o.position.set(0,1,-.42),i.add(o);let a=[Ti(nr,[0,-.08,.06],[0,.42,-.2],.125,.075),wn(nr,0,.48,-.26,.082,.092,.125),wn(Qu,0,.44,-.39,.052,.054,.1),wn(Vl,0,.45,-.482,.033,.028,.022)];for(let f of[-1,1])a.push(wn(Vl,f*.073,.5,-.31,.014,.018,.02),T0(nr,f,.046,.125,.02,-.19),T0(Qu,f,.03,.095,.014,-.203)),n==="buck"&&a.push(Ti(aa,[f*.045,.55,-.22],[f*.2,.78,-.17],.017,.014),Ti(aa,[f*.2,.78,-.17],[f*.18,.99,-.26],.014,.006),Ti(aa,[f*.2,.78,-.17],[f*.33,.95,-.1],.014,.01),Ti(aa,[f*.33,.95,-.1],[f*.32,1.08,-.2],.01,.005),Ti(aa,[f*.33,.95,-.1],[f*.42,1.06,-.02],.01,.005));Hl(o,a);let c=new _e;c.name="nose",c.position.set(0,.45,-.482),o.add(c);let l=[];for(let[f,g]of[[-.1,-.34],[.1,-.34],[-.11,.38],[.11,.38]]){let x=new Ot,m=g>0?1:0;x.position.set(f,.82,g),i.add(x),Hl(x,[Ti(nr,[0,.06,0],[0,-.38,m*.07],m?.085:.062,.032),Ti(nr,[0,-.38,m*.07],[0,-.76,m*.02],.03,.02),wn(Vl,0,-.785,m*.02-.012,.029,.035,.042)]),l.push(x)}e.scale.setScalar(n==="fawn"?.58:n==="buck"?1.12:1);let h=0,u=0,d=null;return e.pose=(f,g,x)=>{let m=f.pace||0,p=f.mood==="leaving"&&m>3;u+=g*(p?9:m*5.2),d=d===null?f.lying?1:0:d+((f.lying?1:0)-d)*(1-Math.exp(-g*1.6));let v=!f.lying&&(f.mood==="drinking"||f.mood==="grazing"&&m<.1),M=v&&Math.sin(x*.37+f.id*2.3)>.86,_=v&&!M?-2.05+.05*Math.sin(x*5+f.id):p?-.12:f.mood==="watching"||f.mood==="alert"?.12:-.35;h+=(_-h)*(1-Math.exp(-g*3.2)),o.rotation.x=h;let E=Math.max(0,Math.min(1,(-h-.5)/1.5)),b=f.mood==="drinking"?.33:.27;if(o.position.set(0,1-b*E,-.42-.07*E),f.lying&&f.mood==="grazing"&&(o.rotation.x+=.02*Math.sin(x*7+f.id)*(Math.sin(x*.5+f.id)>-.7?1:0)),s.rotation.x=p?-1.5:.18*Math.max(0,Math.sin(x*2.7+f.id*4))**12,p){let T=Math.abs(Math.sin(u/2));d=0,l.forEach(C=>C.scale.y=1),i.position.y=.52*T,i.rotation.x=.13*Math.cos(u),l.forEach((C,y)=>C.rotation.x=(y<2?1:-1)*.32*T)}else{i.position.y=0,i.rotation.x=0;let T=Math.min(1,m)*.34;if(l.forEach((C,y)=>C.rotation.x=T*Math.sin(u+[0,Math.PI,Math.PI*1.5,Math.PI/2][y])),d>.001){let C=Math.min(1,d*1.5),y=Math.max(0,d*1.5-.5);i.position.y=-.31*(C+y),i.rotation.x=-.35*(C-y),l.forEach((w,R)=>{let P=R<2?C:y;w.rotation.x+=(R<2?-1.35:1.35)*P,w.scale.y=1-.55*P})}else l.forEach(C=>C.scale.y=1)}},e}function A0(n,t,e,i,r){let s="farwater.wildlife.1:"+e,o=new Map,a=null,c=[],l=0,h=0,u=Ji();function d(m,p=performance.now()){m&&u.feed(m,p)}function f(m){if(m)return;let p=[];try{p=JSON.parse(localStorage.getItem(s))||[]}catch{}a=Sm({known:p,hour:r()})}async function g(m){if(a)return Em(a,"you"),localStorage.removeItem(s),!0;try{return(await fetch("/trail/forget",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({builder:m})})).ok}catch{return!1}}function x(m,p){if(a&&(a.walls=i(),Tm(a,[{key:"you",x:t.x,z:t.z,under:t.under,seated:Number.isFinite(t.sit)}],m,r()),u.feed(Cm(a),performance.now()-a.left*1e3),p-l>5)){l=p;try{localStorage.setItem(s,JSON.stringify(Am(a)))}catch{}}let v=!1;c=u.list();for(let M of c){let _=o.get(M.id);_||(_=E0(M),_.position.set(M.x,M.y,M.z),_.rotation.y=M.yaw,o.set(M.id,_),n.add(_)),_.position.x=M.x,_.position.z=M.z,_.position.y=Q(_.position.x,_.position.z);let E=Math.atan2(Math.sin(M.yaw-_.rotation.y),Math.cos(M.yaw-_.rotation.y));_.rotation.y+=$t(E,-1,1)*(1-Math.exp(-m*5));let b=Math.hypot(_.position.x-t.x,_.position.z-t.z);_.visible=b<280,v||=b<120,_.visible&&_.pose(M,m,p)}h=v?Math.floor(p*4):0}return{update:d,start:f,draw:x,forget:g,get stamp(){return h}}}var Wl={berries:{feeds:9,name:"huckleberries"},mushroom:{feeds:8,name:"golden mushroom"},root:{feeds:12,name:"biscuitroot"}},ef=2400*1e3,nf=1.9,Xs=56,ww=(()=>{let n=[];for(let t=-20;t<300;t++){let e=Yn(t)-Yn(t-1),i=Yn(t+1)-Yn(t);e*i<0&&n.push({z:t,side:e>0?-1:1})}return n})(),bw=(n,t)=>{let e=Q(n,t);return e>.75&&e<80&&!Rn(n,t,.55)&&Di.every(i=>Math.hypot(i[1]-n,i[2]-t)>4)&&Li(n,t).every(i=>Math.hypot(i.x-n,i.z-t)>2.5)};function ca(n,t,e,i,r,s){let o=[];for(let a=0;o.length<r&&a<r*5;a++){let c=pe(n*31+a,71)*Math.PI*2,l=Math.sqrt(pe(n*17+a,137))*s,h=e+Math.sin(c)*l,u=i+Math.cos(c)*l;!bw(h,u)||o.some(d=>Math.hypot(d.x-h,d.z-u)<.9)||o.push({id:`${t}:${n}:${a}`,kind:t,x:h,z:u,y:Q(h,u),turn:c,size:.8+.45*pe(a,n)})}return o}var Sw=ww.map(({z:n,side:t},e)=>{let i=Yn(n);for(;Math.abs(i-Yn(n))<40&&Q(i,n)<1.3;)i+=t*.5;return ca(9e5+e,"berries",i+t*2.5,n,9,4.5)}),Ws=new Map;function Tw(n,t){let e=n+","+t;if(Ws.has(e))return Ws.get(e);let i=(n&1023)<<10|t&1023,r=(n+.2+.6*pe(n,t+4001))*Xs,s=(t+.2+.6*pe(n+4001,t))*Xs,o=pe(n+77,t+991),a=mn(r,s),c=Q(r,s),l=[];return c>.75&&c<80&&(a>.62&&o<.62?l=ca(i,"mushroom",r,s,6,3.4):c<7&&o<.6?l=ca(i,"root",r,s,5,5):a>.42&&a<=.62&&o<.5?l=ca(i,"berries",r,s,7,4):a<=.42&&o<.3&&(l=ca(i,o<.15?"root":"berries",r,s,5,4.5))),Ws.size>400&&Ws.delete(Ws.keys().next().value),Ws.set(e,l),l}function rf(n,t,e){let i=[],r=s=>{for(let o of s){let a=Math.hypot(o.x-n,o.z-t);a<=e&&i.push({...o,d:a})}};for(let s of Sw)r(s);for(let s=Math.floor((n-e-6)/Xs);s<=Math.floor((n+e+6)/Xs);s++)for(let o=Math.floor((t-e-6)/Xs);o<=Math.floor((t+e+6)/Xs);o++)r(Tw(s,o));return i.sort((s,o)=>s.d-o.d)}function Xl(n,t){for(let[e,i]of n)t-i>=ef&&n.delete(e);return n}var sf=(n,t,e,i,r)=>(Xl(n,r),rf(t,e,i).filter(s=>!n.has(s.id)));function C0(n,t,e,i,r){let s=sf(n,t,e,nf,i).find(o=>!r||o.id===r);return s?(n.set(s.id,i),s):null}var Ew=new ge({vertexColors:!0,roughness:.9,side:Pe});function D0(n,t){let e=new wt(t),i=new Float32Array(n.attributes.position.count*3);for(let r=0;r<i.length;r+=3)e.toArray(i,r);return n.setAttribute("color",new se(i,3)),n}var ql=(n,t,e,i,r,s=r,o=r)=>D0(new Uo(1,r>.03?1:0),n).scale(r,s,o).translate(t,e,i),Yl=(n,t,e,i,r,s=0)=>D0(new ve(r*.7,r,i,6),n).toNonIndexed().rotateZ(s).translate(t,i/2,e),qs=n=>[Math.sin(n*2.4),Math.cos(n*2.4)];function L0(n,t,e,i,r,s){let o=[],a=[],c=[],l=new wt(r),h=new wt(s),u=new wt,d=new U,f=new U,g=new U,x=new U;for(let p=0;p<n;p++){let v=(p+.5)/n,[M,_]=qs(p),E=Math.sqrt(1-(1-v)**2)*t*(.72+.4*Math.abs(Math.sin(p*7.3))),b=e*(1-v*.86)*(.8+.3*Math.abs(Math.sin(p*3.7)));x.set(M*E,b,_*E),f.set(M+.5*Math.sin(p*5.1),.35+.6*Math.sin(p*1.9),_+.5*Math.cos(p*4.3)).normalize(),g.set(-f.z,.25*Math.sin(p),f.x).normalize(),d.crossVectors(g,f).normalize();let T=i*(.8+.45*Math.abs(Math.sin(p*2.9))),C=T*.36,y=x.clone().addScaledVector(f,T),w=x.clone().addScaledVector(f,T*.45).addScaledVector(g,C).addScaledVector(d,C*.35),R=x.clone().addScaledVector(f,T*.45).addScaledVector(g,-C).addScaledVector(d,C*.35);u.copy(l).lerp(h,Math.min(1,b/e*.75+.35*Math.abs(Math.sin(p*11.7))));let P=new U(M*.55,1,_*.55).normalize();for(let F of[x,R,y,x,y,w])o.push(F.x,F.y,F.z),a.push(P.x,P.y,P.z),c.push(u.r,u.g,u.b)}let m=new oe;return m.setAttribute("position",new kt(o,3)),m.setAttribute("normal",new kt(a,3)),m.setAttribute("uv",new kt(new Float32Array(o.length/3*2),2)),m.setAttribute("color",new kt(c,3)),m}function R0(n){let t=[L0(150,.42,.46,.115,3099170,8822858)];for(let e=0;e<7;e++){let[i,r]=qs(e);t.push(Yl(5979946,i*.1,r*.1,.34,.011,-i*.5))}if(n)for(let e=0;e<26;e++){let[i,r]=qs(e*1.7+.3),s=(e+.5)/26,o=.14+.31*Math.sqrt(s);t.push(ql([3811939,4930173,2892624,8007509][e%4],i*o,.43-.27*s,r*o,.021))}return Cn(t)}function I0(n){let t=[];for(let[e,i,r]of[[0,0,.17],[.13,.06,.12],[-.07,.12,.09]])t.push(Yl(15326400,e,i,n?r:.03,.026)),n&&t.push(ql(14260789,e,r,i,.075,.042),ql(15779960,e,r-.012,i,.06,.03));return Cn(t)}function P0(n){let t=[];for(let e=0;e<6;e++){let[i,r]=qs(e);n&&t.push(Yl(7177552,i*.05,r*.05,.16,.009,-i*.6))}if(t.push(L0(n?46:14,.24,n?.2:.07,.12,5074485,10139752)),n)for(let e=0;e<4;e++){let[i,r]=qs(e);t.push(Yl(8362583,i*.06,r*.06,.34+.05*e,.012));for(let s=0;s<5;s++){let[o,a]=qs(s);t.push(ql(15851658,i*.06+o*.05,.35+.05*e,r*.06+a*.05,.026,.016))}}return Cn(t)}var Aw={berries:[R0(!1),R0(!0)],mushroom:[I0(!1),I0(!0)],root:[P0(!1),P0(!0)]},la=new _e;function U0(n,t=85){let e=new Map,i="",r=0;for(let[s,o]of Object.entries(Aw))o.forEach((a,c)=>{let l=new vi(a,Ew,160);l.count=0,l.frustumCulled=!1,l.layers.set(1),n.add(l),e.set(s+c,l)});return{draw(s,o,a,c){Xl(a,c);let l=[Math.round(s/9),Math.round(o/9),a.size,[...a.keys()].at(-1)].join();if(l!==i){i=l,r++;for(let h of e.values())h.count=0;for(let h of rf(s,o,t)){let u=e.get(h.kind+(a.has(h.id)?0:1));u.count>=160||(la.position.set(h.x,h.y-.02,h.z),la.rotation.set(0,h.turn,0),la.scale.setScalar(h.size*(h.kind==="berries"?1.25:1.1)),la.updateMatrix(),u.setMatrixAt(u.count++,la.matrix))}for(let h of e.values())h.instanceMatrix.needsUpdate=!0}},get stamp(){return r}}}function N0(n){let t="farwater.picked.1:"+n,e=new Map,i=!1;return{picked:e,start(r){if(i=!r,!!i)try{for(let[s,o]of JSON.parse(localStorage.getItem(t))||[])Date.now()-o<ef&&e.set(s,o)}catch{}},save(){if(i)try{localStorage.setItem(t,JSON.stringify([...Xl(e,Date.now())]))}catch{}},update(r){if(!(!r||i)){for(let s of e.keys())r.includes(s)||e.delete(s);for(let s of r)e.has(s)||e.set(s,Date.now())}},get solo(){return i}}}var Ei=512,ha=new Uint8Array(Ei*Ei*4);for(let n=0;n<Ei;n++)for(let t=0;t<Ei;t++){let e=(n*Ei+t)*4,i=0;for(let r=4;r<512;r*=2){let s=t*r/Ei,o=n*r/Ei,a=s|0,c=o|0,l=(a+1)%r,h=(c+1)%r,u=s-a,d=o-c;i+=((pe(a,c)*(1-u)+pe(l,c)*u)*(1-d)+(pe(a,h)*(1-u)+pe(l,h)*u)*d)*Math.pow(4/r,.72)}ha[e]=Math.min(255,i*123),ha[e+1]=pe(t,n)*255,ha[e+2]=pe(t+122,n+56)*255,ha[e+3]=255}var Nr=new Qn(ha,Ei,Ei);Nr.wrapS=Nr.wrapT=ys;Nr.magFilter=Ge;Nr.minFilter=Vo;Nr.generateMipmaps=!0;Nr.needsUpdate=!0;var ae={grain:{value:Nr},time:{value:0},sun:{value:new U(.55,.287,-.79).normalize()},mirror:{value:null},size:{value:new Dt},cloudDrift:{value:0},night:{value:0},dusk:{value:0},under:{value:0},fires:{value:[0,1,2].map(()=>new te(0,-999,0,0))}},Fr=`
uniform sampler2D grain;
uniform float time,dusk,night,under;
uniform vec3 sun;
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
 return mix(mix(day,edge,dusk),vec3(.14,.21,.33),night);
}
vec3 moonlit(vec3 c){return mix(c,c*vec3(.3,.41,.62)+vec3(.018,.035,.065),night);}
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
`,F0=`
varying vec3 wp;
void main(){
 wp=position;
 gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
}`;function of(n,t=F0){return new Ue({uniforms:ae,vertexShader:t,fragmentShader:Fr+`varying vec3 wp;
`+n,side:Pe})}var af=of(`
uniform float cloudDrift;
void main(){
 vec3 d=normalize(wp-cameraPosition);
 if(under>.5){gl_FragColor=vec4(moonlit(vec3(.018,.19,.236)),1.);return;}
 float mu=max(dot(d,sun),0.);
 float h=max(d.y,0.);
 vec3 zenith=mix(mix(vec3(.085,.392,.637),vec3(.135,.16,.35),dusk),vec3(.009,.017,.071),night);
 vec3 c=mix(horizon(d),zenith,1.-exp(-h*3.55));
 // Pin stars to directions in the sky, behind the drifting cloud layer.
 if(night>.001){
   vec2 grid=d.xz/(1.+h)*155.;
   vec2 id=floor(grid);
   vec3 seed=texelFetch(grain,ivec2(mod(id,512.)),0).rgb;
   vec2 offset=fract(grid)-(.22+.56*vec2(seed.b,fract(seed.r*13.)));
   float star=1.-smoothstep(.015,.17,length(offset));
   c+=vec3(.78,.86,1.)*night*smoothstep(.06,.32,h)*star*smoothstep(.90,1.,seed.g);
   float m=max(dot(d,-sun),0.);
   c+=night*vec3(.68,.8,1.)*(.15*pow(m,80.)+.25*pow(m,1000.)+.85*smoothstep(.99974,.99985,m));
 }
 vec2 uv=d.xz/(h+.055)*vec2(.072,.115)+cloudDrift;
 float n=cloud(uv)+.23*cloud(uv*3.7)+.09*cloud(uv*13.);
 float q=smoothstep(.67,.9,n)*smoothstep(.025,.22,h);
 vec3 cloudTint=mix(vec3(.85,.85,.86),vec3(1.,.97,.89),smoothstep(.72,1.,n))-dusk*vec3(.13,.29,.29);
 c=mix(c,mix(cloudTint,vec3(.115,.16,.25),night),q*.9);
 c+=(1.-night)*vec3(1.,.7,.34)*(.19*pow(mu,6.)+.35*pow(mu,64.)+.48*pow(mu,620.)+1.1*smoothstep(.99981,.9999,mu));
 gl_FragColor=vec4(c,1.);
}`,"varying vec3 wp;void main(){wp=cameraPosition+position;gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);gl_Position.z=gl_Position.w;}");af.depthWrite=!1;var z0=of(`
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
 float l=mix(dot(sun,n),dot(-sun,n),night)+.23*(fine-.45);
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
}`,"attribute float cover;varying vec3 wp,norm;varying float forest;void main(){wp=position;norm=normal;forest=cover;gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);}"),O0=of(`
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
 c+=night*vec3(.35,.46,.65)*pow(max(0.,dot(ray,-sun)),350.);
 gl_FragColor=vec4(mix(c,horizon(d),smoothstep(300.,1700.,distance(p,cameraPosition))),1.);
}`,F0.replace("wp=position","wp=position+vec3(cameraPosition.x,0.,cameraPosition.z)"));function cf(n,t){if(!n)return 0;let e=n-t;return e>=6*6e4?1:e>0?.3+.7*e/(6*6e4):e>-72e4?.12*(1+e/72e4):0}var lf=n=>n.filter(t=>t.kind==="fire");function Zl(n,t,e,i=2.4){let r=null,s=i;for(let o of lf(n)){let a=Math.hypot(o.x-t,o.z-e);a<=s&&(s=a,r=o)}return r}function B0(n,t,e){let i=n.get(t)||0;return i<=e?(n.set(t,e+27e5),cf(i,e)>0?"You blow on the embers and the fire catches":"You light the fire"):i-e>72e5-5*6e4?"The fire has all the wood it needs":(n.set(t,Math.min(e+72e5,i+18e5)),"You add wood to the fire")}var k0=new _n(1.6,1.7).translate(0,.85,0),Cw=`
 vec3 c=(modelMatrix*vec4(0.,0.,0.,1.)).xyz;
 vec3 look=normalize(vec3(cameraPosition.x-c.x,0.,cameraPosition.z-c.z));
 vec3 side=vec3(look.z,0.,-look.x);`;function Rw(n,t){return new Ue({uniforms:{...ae,heat:n,seed:{value:t}},transparent:!0,depthWrite:!1,blending:Yi,vertexShader:`uniform float heat;varying vec2 v;void main(){v=uv;${Cw}
 vec3 p=c+side*position.x*(.55+.45*heat)+vec3(0.,position.y*(.3+.7*heat),0.)+look*.08;
 gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,fragmentShader:Fr+`uniform float heat,seed;varying vec2 v;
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
 }`})}function Iw(n){let e=new oe,i=new Float32Array(102);for(let o=0;o<i.length;o++)i[o]=Math.sin(o*127.1)*43758.5453%1;e.setAttribute("position",new se(i,3));let r=new Ue({uniforms:{time:ae.time,heat:n},transparent:!0,depthWrite:!1,blending:Yi,vertexShader:`uniform float time,heat;varying float k;void main(){
 vec3 s=abs(position);float life=fract(time*(.16+.2*s.x)+s.y*7.);
 vec3 p=(modelMatrix*vec4(0.,0.,0.,1.)).xyz;
 p.y+=.35+life*(1.3+2.2*s.z)*(.4+.6*heat);
 float a=s.x*40.+life*(2.+3.*s.z);
 p.x+=sin(a)*(.1+.34*life);p.z+=cos(a*1.3)*(.1+.34*life);
 k=(1.-life)*smoothstep(0.,.08,life)*step(.4,heat+s.z*.5)*step(.13,heat);
 vec4 q=viewMatrix*vec4(p,1.);gl_Position=projectionMatrix*q;gl_PointSize=clamp(17./-q.z,1.2,5.);}`,fragmentShader:"varying float k;void main(){float r=length(gl_PointCoord-.5);if(r>.5||k<.02)discard;gl_FragColor=vec4(vec3(1.,.56,.17)*k*1.5,1.);}"}),s=new Ro(e,r);return s.frustumCulled=!1,s}function V0(n){let t=new Map,e=[0,1].map(()=>{let a=new yr(16747325,0,20,1.6);return n.add(a),a}),i=null,r=()=>1;function s(a){let c={value:0},l=new Ot;l.position.set(a.x,a.y+.1,a.z);for(let d=0;d<2;d++){let f=new Nt(k0,Rw(c,.37+d*.41));f.frustumCulled=!1,f.renderOrder=3,f.scale.setScalar(1),l.add(f)}l.add(Iw(c));let h=f0(16747066),u=new jn(h);return u.position.y=.6,u.scale.setScalar(6.5),u.renderOrder=3,l.add(u),Hs(l,0,1.4,0,10,()=>c.value*Math.max(ae.night.value,ae.dusk.value*.8),2.6),n.add(l),{group:l,heat:c,mat:h,a}}function o(a){let c=t.get(a);n.remove(c.group),c.group.traverse(l=>{l.geometry!==k0&&l.geometry?.dispose?.(),l.material?.dispose?.()}),t.delete(a)}return{listen(a,c=()=>1){i??=jf(a),r=c},draw(a,c,l,h,u){let d=new Set;for(let m of lf(a)){let p=cf(c.get(m.id),h);if(p<=0)continue;d.add(m.id),t.has(m.id)||t.set(m.id,s(m));let v=t.get(m.id);v.heat.value+=(p-v.heat.value)*.04,v.far=Math.hypot(m.x-l.x,m.z-l.z),v.flicker=v.heat.value*(.86+.09*Math.sin(u*9.1+m.x)+.07*Math.sin(u*15.7+m.z)+.05*Math.sin(u*27.3));let M=Math.max(ae.night.value,ae.dusk.value*.8,.16);v.mat.opacity=.42*v.flicker*M}for(let m of[...t.keys()])d.has(m)||o(m);let f=[...t.values()].sort((m,p)=>m.far-p.far),g=Math.max(ae.night.value,ae.dusk.value*.8,.12);ae.fires.value.forEach((m,p)=>{let v=f[p];v?m.set(v.a.x,v.a.y+.55,v.a.z,v.flicker*g):m.set(0,-999,0,0)}),e.forEach((m,p)=>{let v=f[p];m.intensity=v?17*v.flicker*g:0,v&&m.position.set(v.a.x,v.a.y+.85,v.a.z)});let x=f[0];return i&&jr(i,l,x&&{x:x.a.x,y:x.a.y,z:x.a.z},x?Math.min(1,x.heat.value*1.2)*r():0),f.length?Math.floor(u*12):0}}}var hf="farwater.preferences.1",ua={all:"Everything",wind:"Wind",streams:"Water",animals:"Animals",hearth:"Fire",radio:"Radio",voices:"Friends\u2019 voices"},Pw={wind:25,streams:25,hearth:25},zr=(n,t)=>(n.sound.all*n.sound[t]/1e4)**1.6;function $l(n={},t=!0){let e=(i,r,s,o)=>Number.isFinite(i)?Math.max(r,Math.min(i,s)):o;return{fov:e(n?.fov,45,100,62),sensitivity:e(n?.sensitivity,20,250,100),resolution:e(n?.resolution,50,100,100),sound:Object.fromEntries(Object.keys(ua).map(i=>[i,e(n?.sound?.[i],0,150,Pw[i]??100)])),invert:n?.invert===!0,high:typeof n?.high=="boolean"?n.high:t}}function G0(n,t,e){let i=e.sensitivity/100;return[-n*.005*i,t*.004*i*(e.invert?1:-1)]}function H0(n,t,e,i,r){let s=r.high&&!i?Math.min(2560/n,Math.sqrt(3686400/(n*t))):(r.high?1640:i?808:980)/n;return Math.min(e,s,r.high?2:1)*(r.resolution/100)}var fa=30,Or=-1.31,Br=1.62;function uf(n,t){Object.assign(n,{y:Math.max(t,Or),vy:0,air:fa,swimming:t<Or,under:!1,airborne:!1,crouch:0})}function W0(n,t,e,{jump:i=!1,up:r=!1,down:s=!1,crouch:o=!1}={}){let c=Math.max(0,-t)>-Or,l=Math.max(t,Or);if(Number.isFinite(n.y)||uf(n,t),i&&!n.airborne&&!n.swimming&&!c&&t>-.65&&(n.vy=5.35,n.airborne=!0),n.airborne&&(n.y+=n.vy*e-5.6*e*e,n.vy-=11.2*e,n.y<=l&&n.vy<=0&&(n.y=l,n.vy=0,n.airborne=!1)),n.swimming=c&&!n.airborne,!n.airborne)if(n.swimming){let h=r?3.6:s?-2.65:0;n.y=$t(Math.min(n.y,Or)+h*e,t,Or),!r&&!s&&n.y>-Br&&(n.y=Math.min(Or,n.y+e*1.2))}else n.y=t;return n.crouch+=((o&&t>-.48&&!n.airborne?1:0)-n.crouch)*(1-Math.exp(-e*15)),n.under=n.swimming&&n.y+Br<0,n.air=$t(n.air+e*(n.under?-1:8),0,fa),n.air<=0}function X0(n,t,e){let i=n.ownerDocument,r=!0,s=!1,o=null;function a(){s&&(r=!1),s=!1,o=null,i.pointerLockElement===n&&i.exitPointerLock()}function c(){if(!i.pointerLockElement){r=!1,s=!0;try{n.requestPointerLock?.()?.catch(()=>{})}catch{}e("Mouse look \xB7 Esc releases the cursor")}}return i.addEventListener("pointerlockchange",()=>{i.pointerLockElement!==n?(s&&e("Click the landscape to resume mouse look"),s=!1):s||i.exitPointerLock()}),i.addEventListener("mousemove",l=>{s&&(i.pointerLockElement===n||l.target===n)&&t(l.movementX,l.movementY)}),n.addEventListener("pointerdown",l=>{if(l.pointerType==="mouse"){l.button===0&&c();return}o||(n.setPointerCapture(l.pointerId),o=l)}),n.addEventListener("lostpointercapture",l=>{l.pointerId===o?.pointerId&&(o=null)}),n.addEventListener("pointermove",l=>{l.pointerId===o?.pointerId&&(t(l.clientX-o.clientX,l.clientY-o.clientY),o=l)}),{release:a,key(l){l==="escape"&&a(),r&&/^[wasd]$/.test(l)&&c()}}}function q0(n){let t=n.x-2.5*Math.sin(n.yaw),e=n.z-2.5*Math.cos(n.yaw),i=Q(t,e),r=0;for(let s=0;s<8;s++)r=Math.max(r,Math.abs(Q(t+1.6*Math.cos(s*.785),e+1.6*Math.sin(s*.785))-i));return i<.67||Q(n.x,n.z)<.4||r>.58?null:Os(t,e,n.yaw)?{x:t,z:e,yaw:n.yaw}:null}function ff(n){return n?gm({x:n.x+Math.sin(n.yaw)*2.5,z:n.z+Math.cos(n.yaw)*2.5,yaw:n.yaw}):{x:0,z:0,yaw:0}}function Y0(n,t){if(Hf(n,t))return!0;for(let e=0;e<6;e++)if(Q(n+Math.sin(e*1.047)*2,t+Math.cos(e*1.047)*2)<.08)return!0;return!1}function Z0(n,t=[],e=[]){if(n.swimming||n.airborne)return null;let i={x:n.x,z:n.z,sit:n.yaw,against:!1},r=Zl(t,n.x,n.z,3.4);if(r){let d=n.x-r.x,f=n.z-r.z||(n.x===r.x?1:0),g=Math.hypot(d,f),x=$t(g,1.55,2.2),m=r.x+d/g*x,p=r.z+f/g*x;if(Vn(t,m,p)||Q(m,p)>.1)return{x:m,z:p,sit:Math.atan2(d,f),against:!1,fire:!0}}if(Vn(t,n.x,n.z))return i;if(Q(n.x,n.z)<.1)return null;let s=Rn(n.x,n.z);if(!s)return i;let o=n.x-s.x,a=n.z-s.z,c=Math.hypot(o,a)||1,l=s.radius+.46,h=s.x+o/c*l,u=s.z+a/c*l;return Q(h,u)<.1||Vn(t,h,u)||!dm(n.x,n.z,h-n.x,u-n.z,e)?i:{x:h,z:u,sit:Math.atan2(-o,-a),against:!0}}var Dw=.05;function $0(n,t,e){return Number.isFinite(n.sit)&&(t*=Dw),n.thirst-=t*(e?.094:.04),n.hunger-=t*(e?.069:.032),n.thirst<=0||n.hunger<=0?(Object.assign(n,ff(n.tent),{thirst:100,hunger:100,sit:null}),!0):!1}var df=[{radius:42,count:164,light:66},{radius:17,count:620,light:209}];function Lw(n,t){let e=new Map,i=Math.floor(n/12),r=Math.floor(t/12);for(let[s,o]of df.entries()){let a=o.radius+12,c=Math.ceil(a/12);for(let l=-c;l<=c;l++)for(let h=-c;h<=c;h++){let u=Math.hypot(Math.max(0,Math.abs(l)-1),Math.max(0,Math.abs(h)-1))*12;if(u>a)continue;let d=i+l,f=r+h;e.set([d,f,s].join(","),{i:d,j:f,layer:s,margin:u-o.radius})}}return e}function J0(n,t){let e=new Map,i="",r=[];return(s,o,a=!1)=>{let c=Math.floor(s/12)+","+Math.floor(o/12);if(i!==c){i=c;let h=Lw(s,o);for(let[u,d]of e)h.has(u)||(t(d),e.delete(u));r=[...h].filter(([u])=>!e.has(u)).sort((u,d)=>d[1].margin-u[1].margin)}let l=performance.now();for(;r.length&&(a||performance.now()-l<1.8);){let[h,u]=r.pop();e.set(h,n(u))}for(let h of e.values()){let u=h.userData?.patch;u&&(h.visible=Math.hypot(s-u.x,o-u.z)<u.radius)}return!r.length}}function K0(n,t,e,i){let r=i+3,s=new Float64Array(r*r),o=[],a=[];for(let c=0;c<r;c++)for(let l=0;l<r;l++)s[c*r+l]=Q(n+(l-1)*e,t+(c-1)*e);for(let c=1;c<=i+1;c++)for(let l=1;l<=i+1;l++){let h=c*r+l,u=s[h-1]-s[h+1],d=s[h-r]-s[h+r],f=Math.hypot(u,2*e,d);o.push(s[h]),a.push(u/f,2*e/f,d/f)}return{ys:o,normals:a}}function Uw(){let n=document.createElement("canvas");n.width=384,n.height=768;let t=n.getContext("2d",{willReadFrequently:!0}),e=Ui(14,20);t.fillStyle="#635046",t.beginPath(),t.moveTo(186,768),t.lineTo(192,6),t.lineTo(199,768),t.fill();function i(s,o,a,c,l,h,u){let d=Math.cos(c)*a,f=Math.sin(c)*a;if(t.lineWidth=l,t.strokeStyle="rgb("+u*.65+","+u+","+u*.77+")",t.beginPath(),t.moveTo(s,o),t.lineTo(s+d,o+f),t.stroke(),!!h)for(let g=0;g<11;g++){let x=e()*.94;i(s+d*x,o+f*x,a*(.12+e()*.25)*(1.15-x*.8),c+(g%2?1:-1)*(.25+e()*.81),l*.52,h-1,u*(.8+e()*.5))}}for(let s=0;s<210;s++){let o=s/210,a=16+652*o,c=s%2?-1:1,l=(9+145*Math.pow(o,.79))*(.36+.8*e()),h=e()*.55+.3*o-.25;i(192,a,l,c<0?Math.PI-h:h,3.25+e()*3,2,75+75*e()+40*(1-o))}let r=new Mi(n);return r.colorSpace=Bn,r}var j0=new Ue({uniforms:{...ae,tree:{value:Uw()}},side:Pe,vertexShader:`varying vec2 v;varying vec3 wp;varying float k; attribute float shade;
 void main(){v=uv;wp=position;k=shade;gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);}`,fragmentShader:Fr+`varying vec2 v;varying vec3 wp;varying float k;uniform sampler2D tree;
 void main(){vec4 a=texture2D(tree,v);if(a.a<.32||distance(cameraPosition,wp)<1.7)discard;
 vec3 c=mix(vec3(.05,.108,.103),vec3(.25,.392,.174),k)*(.46+a.g*1.14)*(.63+.58*v.y);
 c+=vec3(.19,.13,.038)*smoothstep(.52,1.,v.x)*v.y*k;
 if(v.y<.12)c=vec3(.24,.17,.12);
 gl_FragColor=vec4(mist(c,wp),1.);}`}),Nw=new Ue({uniforms:ae,vertexShader:`varying vec2 v; varying vec3 wp,n;
  void main(){
    v=uv;
    wp=(instanceMatrix*vec4(position,1.)).xyz;
    n=normalize(mat3(instanceMatrix)*vec3(normal.x,0.,normal.z));
    gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
  }`,fragmentShader:Fr+`
  varying vec2 v; varying vec3 wp,n;
  void main(){
    vec2 p=vec2(v.x,wp.y*.048);
    float fissure=cloud(p*1.5+cloud(p*.64)*.08);
    float grainLight=.62+.42*fissure+.24*grit(p*vec2(2.,8.));
    float light=.74+.47*max(dot(normalize(n),sun)*(1.-2.*night),0.);
    vec3 wood=mix(vec3(.115,.074,.051),vec3(.35,.255,.173),smoothstep(.28,.75,fissure));
    gl_FragColor=vec4(mist(wood*grainLight*light,wp),1.);
  }`}),da=new _e;function pf(n,t,e){if(t===j0){let r=[],s=[],o=[],a=[];for(let[l,h,u,d,f,g,x,m]of e){let p=Math.cos(x)*d*.5,v=-Math.sin(x)*d*.5,M=r.length/3;r.push(l-p,h,u-v,l+p,h,u+v,l+p,h+f,u+v,l-p,h+f,u-v),s.push(0,0,1,0,1,1,0,1),o.push(m,m,m,m),a.push(M,M+1,M+2,M,M+2,M+3)}n.dispose();let c=new oe;for(let[l,h,u]of[["position",r,3],["uv",s,2],["shade",o,1]])c.setAttribute(l,new kt(h,u));return c.setIndex(a),new Nt(c,t)}let i=new vi(n,t,e.length);return t===Q0&&i.layers.set(1),e.forEach(([r,s,o,a,c,l,h,u],d)=>{da.position.set(r,s,o),da.rotation.set(0,h,0),da.scale.set(a,c,l),da.updateMatrix(),i.setMatrixAt(d,da.matrix)}),i.computeBoundingSphere(),i}var Q0=new ge({color:8550507,flatShading:!0,roughness:1}),Z2=new Je({color:1710351,transparent:!0,opacity:.28,depthWrite:!1});function mf(n){n.traverse(t=>{t.geometry?.dispose(),t.isInstancedMesh&&t.dispose()}),n.removeFromParent()}var Jl=!1;function Fw(n,t,e){let i=(Jl?[32,20,12,8,4]:[64,32,20,12,6])[e],r=an/i,s=n*an,o=t*an,a=new Ot,c=new oe,l=[],h=[],u=[],{ys:d,normals:f}=K0(s,o,r,i);for(let v=0;v<=i;v++)for(let M=0;M<=i;M++){let _=s+M*r,E=o+v*r,b=d[v*(i+1)+M];if(l.push(_,b,E),u.push(mn(_,E)),M<i&&v<i){let T=v*(i+1)+M;h.push(T,T+i+1,T+1,T+1,T+i+1,T+i+2)}}for(let v of[M=>M,M=>i*(i+1)+M,M=>M*(i+1),M=>M*(i+1)+i])for(let M=0;M<=i;M++){let _=v(M),E=l.length/3;l.push(l[3*_],l[3*_+1]-[.55,1.8,6,21,35][e],l[3*_+2]),u.push(u[_]),f.push(f[3*_],f[3*_+1],f[3*_+2]),M&&h.push(v(M-1),E-1,_,_,E-1,E)}if(c.setAttribute("position",new kt(l,3)),c.setAttribute("cover",new kt(u,1)),c.setIndex(h),c.setAttribute("normal",new kt(f,3)),a.add(new Nt(c,z0)),e>2)return a;let g=[],x=[],m=[],p=Ui(n+658,t);for(let{x:v,y:M,z:_,size:E,angle:b,shade:T,planted:C,radius:y}of La(n,t,p,e===2?250:395)){for(let w=0;w<2;w++)g.push([v,M,_,E*(C?.53:.54),E,E,b+w*(C?1.5:1.57),T]);e===0&&m.push([v,M,_,y,E,y,b])}if(m.length&&a.add(pf(new ve(.12,1.05,.88,10,1,!0).translate(0,.44,0),Nw,m)),g.length&&a.add(pf(new _n(1,1).translate(0,.5,0),j0,g)),e<2){for(let v=0;v<(Jl?36:140);v++){let M=s+p()*96,_=o+p()*96,E=.1+Math.pow(p(),5)*1.7,b=Q(M,_);if(b<-1||Math.hypot(M,_)<4||b>2&&b<58&&v%3)continue;let T=[M,b-.1*E,_,E,E*(.45+p()*.59),E*(.52+p()*.5),p()*6];(E<.3||Math.hypot(M+3,_+8)>5)&&x.push(T)}x.length&&a.add(pf(new Lo(1,0),Q0,x))}return a}var zw=new Ue({uniforms:ae,side:Pe,vertexShader:`attribute vec3 color,root;varying vec3 tint,wp;uniform float time;void main(){
 float dist=distance(root.xz,cameraPosition.xz);
 float visible=1.-smoothstep(uv.x*.48,uv.x,dist);
 wp=mix(root,position,visible);
 tint=color;wp.x+=visible*.068*uv.y*sin(1.55*time+wp.x*.7+wp.z*.34);
 gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);}`,fragmentShader:Fr+"varying vec3 tint,wp;void main(){gl_FragColor=vec4(mist(tint,wp),1.);}"});function Ow({i:n,j:t,layer:e}){let i=n*12,r=t*12,s=df[e],o=[],a,c,l,h,u=[],d=[],f=[],g=Ui(n*2+e,t+367),x=new oe;function m(v,M,_,E,b){u.push(v,M,_),d.push(...E),f.push(h,b),o.push(a,c,l)}for(let v=0;v<(Jl?s.light:s.count);v++){let M=i+g()*12,_=r+g()*12,E=Q(M,_),b=Da(M,_);if(E<.75||E>85||b<.19)continue;a=M,l=_,c=E-.13,h=s.radius*(.8+.2*g());let T=mn(M,_),C=(.23+g()*.58)*(.25+b),y=g()*.29+.6,w=$t(1.46-T),R=[.27*w,.29,.08],P=[(.46+.32*b)*w*y,(.53+.32*b)*y,.16+.15*b],F=g()<.15,L=g(),B=L<.4?[.86,.67,1]:L<.69?[1,.78,.18]:[1,.98,.86];for(let z=0;z<6;z++){let q=M+g()*.37-.18,H=_+g()*.37-.18,tt=C*(.35+g()*.86),at=g()*6.28,xt=.018+g()*.033,It=Math.sin(at)*xt,Jt=Math.cos(at)*xt;if(m(q-It,E-.12,H-Jt,R,0),m(q+It,E-.12,H+Jt,R,0),m(q+Jt*3,E+tt,H-It*3,P,1),F&&z===1)for(let le=0;le<5;le++){let Yt=le*1.256,$=Yt+1.05,K=.06;m(q+Jt*3,E+tt,H-It*3,[1,.68,.1],1),m(q+Jt*3+K*Math.cos(Yt),E+tt+.044,H-It*3+K*Math.sin(Yt),B,1),m(q+Jt*3+K*Math.cos($),E+tt+.029,H-It*3+K*Math.sin($),B,1)}}}for(let[v,M,_]of[["position",u,3],["root",o,3],["color",d,3],["uv",f,2]])x.setAttribute(v,new kt(M,_));let p=new Nt(x,zw);return p.layers.set(1),p.userData.patch={x:i+12/2,z:r+12/2,radius:s.radius+12*.71+5},p}function tg(n,t=!1){Jl=t;let e=new Map,i=J0(o=>{let a=Ow(o);return n.add(a),a},mf),r="",s=[];return(o,a,c=!1)=>{let l=Math.floor(o/96),h=Math.floor(a/96);if(r!==l+","+h){r=l+","+h,s=[];for(let d=-10;d<=10;d++)for(let f=-10;f<=10;f++){let g=Math.hypot(d,f);if(g>10.4)continue;let x=g<2?0:g<3?1:g<4.5?2:g<8?3:4,m=l+d+","+(h+f);e.get(m)?.l!==x&&s.push({i:l+d,j:h+f,key:m,l:x,d:g})}s.sort((d,f)=>f.d-d.d);for(let[d,f]of e)Math.hypot(f.i-l,f.j-h)>10.5&&(mf(f.obj),e.delete(d))}let u=performance.now();for(;s.length&&(c||performance.now()-u<5);){let d=s.pop(),f=e.get(d.key);f&&mf(f.obj),d.obj=Fw(d.i,d.j,d.l),n.add(d.obj),e.set(d.key,d)}return i(o,a,c)&&!s.length}}var gf=new Map;function Gr(n,t,e,i,r,s){gf.has(e)||gf.set(e,new ge({color:e,roughness:.87}));let o=new Nt(t,gf.get(e));return o.position.set(i,r,s),n.add(o),o}function un(n,t,e,i,r,s,o,a){let c=Gr(n,new We(1,16,12),t,e,i,r);return c.scale.set(s,o,a),c}function Pn(n,t,e,i,r,s,o,a){return Gr(n,new He(s,o,a),t,e,i,r)}function Kl(n,t,e,i,r){let s=new U(...e),o=new U(...i),a=Gr(n,new ve(r,r,s.distanceTo(o),7),t,...s.clone().lerp(o,.5).toArray());return a.quaternion.setFromUnitVectors(new U(0,1,0),o.sub(s).normalize()),a}function xf(n,t){let e=new Nt(new gr(t,30),new Je({transparent:!0,opacity:.36,color:1314566,depthWrite:!1}));return e.rotation.x=-Math.PI/2,e.position.y=.038,n.add(e),e}var Vr=4795425,pa=1911346,Bw=15054711;function yf(n=13065509){let t=new Ot,e=new Ot,i=[],r=[];t.add(e);let s=xf(t,.36);un(e,n,0,1.13,0,.278,.42,.19),un(e,n,0,1.39,.06,.26,.134,.204),un(e,11630933,0,1.59,-.035,.15,.195,.145),un(e,Vr,0,1.61,.007,.16,.183,.151),un(e,pa,0,1.71,0,.178,.149,.169),Gr(e,new ve(.18,.18,.073,22),2900041,0,1.676,0),un(e,9322537,0,1.428,0,.191,.075,.174);for(let a of[-1,1]){let c=new Ot,l=new Ot;c.position.set(.122*a,.88,0),l.position.set(.261*a,1.34,0),e.add(l,c),i.push(c),r.push(l),un(c,pa,0,-.192,0,.122,.299,.133),un(c,pa,0,-.568,0,.094,.263,.103),un(c,Vr,0,-.759,0,.104,.128,.122),un(c,3745566,0,-.797,-.054,.107,.081,.17),Pn(c,1383200,0,-.85,-.045,.19,.038,.275),un(l,n,.043*a,-.247,0,.105,.334,.117),un(l,pa,.046*a,-.573,-.012,.071,.121,.081),un(e,Vr,.17*a,1.34,0,.05,.118,.205)}Pn(e,5065012,0,1.16,.218,.397,.473,.22),un(e,7827792,0,1.353,.24,.222,.104,.149),Pn(e,7496770,0,1.096,.335,.32,.207,.084);let o=Gr(e,new ve(.074,.074,.52,16),11049076,0,.938,.239);o.rotation.z=Math.PI/2;for(let a of[-1,1]){Pn(e,Vr,a*.115,1.205,.38,.036,.316,.019),Pn(e,Bw,a*.115,1.226,.393,.05,.042,.014);let c=Gr(e,new ve(.078,.078,.034,16),Vr,a*.141,.938,.239);c.rotation.z=Math.PI/2}return t.stride=(a,c,l={},h=0)=>{let u=l.swimming,d=l.crouch||0;if(s.visible=!u&&!l.airborne,Number.isFinite(l.sit)){e.scale.y=1,e.rotation.set(.1,0,0),e.position.y=-.71+.006*Math.sin(h*1.6),i.forEach((f,g)=>{f.rotation.x=g?1.32:1.46,r[g].rotation.x=.62,r[g].rotation.z=0});return}if(e.scale.y=1-.31*d,e.rotation.x=u?-.78*c:l.airborne?-.15:-.21*d,u){let f=h*4.8;e.position.y=(1-Math.cos(e.rotation.x))*1.54+.03*Math.sin(f),e.rotation.z=.11*Math.cos(f),i.forEach((g,x)=>{let m=f+x*Math.PI;g.rotation.x=.32*Math.sin(m*1.5),r[x].rotation.x=1.5+1.28*Math.sin(m),r[x].rotation.z=(x?1:-1)*(.45+.32*Math.cos(m))});return}if(r.forEach(f=>f.rotation.z=0),l.airborne){e.position.y=.04,e.rotation.z=0,i[0].rotation.x=.76,i[1].rotation.x=-.32,r[0].rotation.x=-.5,r[1].rotation.x=.96;return}i.forEach((f,g)=>{f.rotation.x=c*(g?1:-1)*.51*Math.sin(a),r[g].rotation.x=-f.rotation.x*.8}),e.position.y=.042*c*Math.abs(Math.sin(a)),e.rotation.z=.021*Math.sin(a*.58)},t}function _f(){let n=new Ot;xf(n,1.22);let t=13926950,e=16243360;for(let r of[-1,1]){let s=Pn(n,t,.63*r,.74,0,.045,2.12,2.86);s.rotation.z=r*.66,s.material.emissive.set(12871194),m0(s.material);for(let o of[-1,1])Kl(n,Vr,[r*1.31,-.17,o*1.41],[0,1.65,o*1.41],.035),Kl(n,e,[0,1.61,o*1.41],[r*1.68,0,o*1.79],.014)}Kl(n,pa,[0,1.6,-1.6],[0,1.6,1.6],.052);for(let r of[-1,1]){let s=new oe;s.setAttribute("position",new kt([-1.27,-.15,r*1.36,1.27,-.15,r*1.36,0,1.63,r*1.36],3)),s.computeVertexNormals();let o=Gr(n,s,r===1?4666409:9785383,0,0,0);o.material.side=Pe}Pn(n,16767875,1.39,.21,1.49,.157,.29,.157);let i=new yr(16751160,2,3);return i.position.set(1.4,.46,1.5),n.add(i),ia(n,1.39,.3,1.49,1.5),ia(n,0,.9,0,5),Hs(n,0,2.2,0,7),n}function eg(){let n=new Ot;xf(n,.49),Pn(n,11233596,0,.274,0,.74,.53,.62);for(let t of[-1,1])Pn(n,16044692,.24*t,.278,0,.072,.55,.64);return Kl(n,Vr,[.25,0,0],[.25,1.62,0],.018),Pn(n,16741947,.46,1.47,0,.42,.24,.02),Pn(n,16773327,.465,1.47,0,.135,.038,.024),Pn(n,16773327,.465,1.47,0,.038,.135,.024),n}function ng({box:n,log:t,form:e,line:i,view:r,say:s,hold:o}){let a=!1;function c(){if(a)return i.focus();a=!0,o(),n.classList.add("open"),i.focus(),t.scrollTop=t.scrollHeight}function l(){a&&(a=!1,i.value="",i.blur(),n.classList.remove("open"),t.scrollTop=t.scrollHeight)}e.onsubmit=d=>{d.preventDefault();let f=i.value.trim();f&&s(f),l()},i.addEventListener("keydown",d=>{d.stopPropagation(),d.repeat&&!i.value&&d.key.toLowerCase()==="t"&&d.preventDefault(),d.key==="Escape"&&l()}),i.addEventListener("blur",l);let h=r.ownerDocument;h.addEventListener("pointerlockchange",()=>{h.pointerLockElement!==r&&l()});function u(d,f,g="Human"){let x=h.createElement("p"),m=h.createElement("b");for(m.className=g.toLowerCase(),m.textContent=d+(g==="Agent"?" \xB7 AI":""),x.append(m," "+f),t.append(x);t.children.length>100;)t.firstChild.remove();t.scrollTop=t.scrollHeight,setTimeout(()=>x.classList.add("read"),12e3)}return{open:c,close:l,add:u,get active(){return a}}}var st=n=>document.getElementById(n),Re=(n,t)=>st(n).textContent=t,Js=(new URLSearchParams(location.search).get("profile")||"").trim().slice(0,24),ag="farwater.1"+(Js?"."+Js:""),rr=window.localStorage,cg="farwater.dawn.1",ma=Number(rr.getItem(cg));(!Number.isSafeInteger(ma)||ma<=0)&&(ma=Date.now(),rr.setItem(cg,String(ma)));var Yr=$f(ma),Mf=JSON.parse(rr.getItem(ag)||"{}"),V={name:Mf.name||Js||"Explorer",x:0,z:0,yaw:0,tent:Mf.tent||null,kind:"Human",id:crypto.randomUUID?.()||Array.from(crypto.getRandomValues(new Uint32Array(4))).join("-")},th=Mf.eaten||{},fn=.07,eh=!1,ig=0,ii=0,vf=0,lg=0,Hr=!1,Ys=0;V.thirst=100;V.hunger=100;V.sit=null;var jl=0;function Ef(){rr.setItem(ag,JSON.stringify({name:V.name,tent:V.tent,eaten:th}))}var Ne=new Ao,ce=new Ve(62,1,.055,2400),ri=ce.clone();function kw(){try{return new Il({antialias:!1,powerPreference:"high-performance"})}catch(n){throw Re("progress","WebGL 2 required \xB7 Enable hardware acceleration and reload"),n}}var si=kw();si.domElement.id="view";document.body.prepend(si.domElement);var hg=st("view"),Af=new En(800,450),ug=si.getContext(),rg=ug.getExtension("WEBGL_debug_renderer_info"),$s=!rg||/swiftshader|llvmpipe|software/i.test(ug.getParameter(rg.UNMASKED_RENDERER_WEBGL)),Cf=innerWidth>750&&!$s,ne=$l({},Cf);try{ne=$l(JSON.parse(rr.getItem(hf)),Cf)}catch{}var Xr=ne.high;for(let n in ua){let t=document.createElement("label"),e=document.createElement("output"),i=document.createElement("input");e.id="vol-"+n+"-value",Object.assign(i,{id:"vol-"+n,type:"range",min:0,max:150,step:5}),t.htmlFor=i.id,t.append(ua[n]+" ",e),i.oninput=()=>ba({...ne,sound:{...ne.sound,[n]:Number(i.value)}}),st("volumes").append(t,i)}function fg(){for(let n of["fov","sensitivity","resolution"])st(n).value=ne[n],st(n+"Value").textContent=ne[n]+(n==="fov"?"\xB0":"%");for(let n in ua)st("vol-"+n).value=ne.sound[n],st("vol-"+n+"-value").textContent=ne.sound[n]?ne.sound[n]+"%":"Off";st("invert").checked=ne.invert,st("quality").textContent="Graphics \xB7 "+(Xr?"High":"Light")}function ba(n){let t=ne.high!==n.high||ne.resolution!==n.resolution;ne=n,Xr=ne.high,fg(),t?Rf():ce.fov!==ne.fov&&(ce.fov=ne.fov,ce.updateProjectionMatrix(),ri.fov=ce.fov,ri.updateProjectionMatrix());try{rr.setItem(hf,JSON.stringify(ne))}catch{fe("Settings apply for this visit only")}}for(let n of["fov","sensitivity","resolution"])st(n).oninput=t=>ba({...ne,[n]:Number(t.target.value)});st("invert").onchange=n=>ba({...ne,invert:n.target.checked});st("forget").onclick=async()=>{let n=await Sa.forget(jt.builder);je.close(),fe(n?"The animals no longer know you":"That did not go through \xB7 Try again",3)};st("defaults").onclick=()=>ba($l({},Cf));fg();function Rf(){let n=innerWidth,t=innerHeight;ce.fov=ne.fov,ce.aspect=n/t,ce.updateProjectionMatrix(),ri.copy(ce),ri.layers.set(0),si.setPixelRatio(H0(n,t,devicePixelRatio,$s,ne)),si.setSize(n,t),si.getDrawingBufferSize(ae.size.value),Af.setSize(Math.round(ae.size.value.x*.58),Math.round(ae.size.value.y*.58)),Re("quality","Graphics \xB7 "+(Xr?"High":"Light"))}window.onresize=Rf;Rf();var If=new Nt(new We(1200,32,20),af);If.frustumCulled=!1;If.renderOrder=-10;Ne.add(If);var wa=new Nt(new _n(3800,3800).rotateX(-Math.PI/2),O0);wa.frustumCulled=!1;wa.renderOrder=2;Ne.add(wa);ae.mirror.value=Af.texture;var _a=new Cs(16768938,2.1);_a.position.copy(ae.sun.value);var wf=new zo(16775410,12042206,1.62),bf=new Cs(11783935,0);Ne.add(wf,_a,bf);ce.layers.enable(1);var dg=tg(Ne,$s||innerWidth<750),ga=yf(),Pf=_f();Ne.add(ga,Pf);var Ri=!1,Zs=1,xa=new Map,ya=[],va,Sf,nh="",Pi={},ai=[0,0];function fe(n,t=4){lg=performance.now()+t*1e3,Re("notice",n)}function Df(n,t){n.visible=!!t,t&&(n.position.set(t.x,Q(t.x,t.z),t.z),n.rotation.y=t.yaw)}function pg(n,t,e=0){Object.assign(V,{x:n,z:t,yaw:e,sit:null}),uf(V,Q(n,t)),Ri=!1,fn=.07,Zs=1,dg(n,t,!0),Ys=0,nh=""}function Lf(n=!1){let t=V.tent;n&&(V.thirst=V.hunger=100);let e=ff(t);pg(e.x,e.z,e.yaw)}var jt=S0(Ne,V,Js,()=>Array.from(ci.values(),n=>n.data),fe),Sa=A0(Ne,V,Js,()=>jt.walls,()=>Yr.read().hour);Rm(Ne);var Ii=km(Ne,V,()=>jt.walls,()=>Yr.read().hour),Ta=Jm(Ne,V,()=>Yr.read().hour),Ea=um(Ne,V,(n,t)=>jt.floor(n,t)),Xn=Qm(Ne,V,{pieces:()=>jt.pieces,box:st("player"),tube:st("tube"),label:st("songLine"),finished:n=>sh({ended:n}),toast:fe,loud:()=>zr(ne,"radio")}),mg=U0(Ne,Xr?85:45),oi=N0(Js),Ma=null,ir=null,gg=0,qr=new Map,xg=V0(Ne),yg="farwater.fires.1";try{for(let[n,t]of JSON.parse(rr.getItem(yg))||[])qr.set(n,t)}catch{}function _g(n){if(n){qr.clear();for(let[t,e]of n)qr.set(t,Date.now()+e)}}Df(Pf,V.tent);Lf();function vg(){if(V.airborne||V.swimming)return fe("Stand on dry ground to pitch your tent");let n=q0(V);if(!n)return fe("Find flat, dry ground clear of trunks");if(!jt.fits(n))return fe("Leave room for the deck");V.tent=n,Df(Pf,V.tent),Ef(),Tf(),fe("Camp saved \xB7 You\u2019ll return here next time")}function ih(){let n=Math.round(V.x/68)+":"+Math.round(V.z/68);if(n!==nh||Date.now()-(ih.time||0)>5e3){ih.time=Date.now(),nh=n,ya=Li(V.x,V.z).filter(t=>!th[t.id]||Date.now()-th[t.id]>12e4);for(let[t,e]of xa)ya.find(i=>i.id===t)||(Ne.remove(e),xa.delete(t));for(let t of ya)if(!xa.has(t.id)){let e=eg();e.position.set(t.x,t.y,t.z),Ne.add(e),xa.set(t.id,e)}}va=null;for(let t of ya)Math.hypot(t.x-V.x,t.z-V.z)<3&&(va=t);Ma=V.under||V.airborne?null:sf(oi.picked,V.x,V.z,nf,Date.now())[0],ir=V.under||V.airborne?null:Zl(jt.pieces,V.x,V.z),Sf=!V.under&&!V.airborne&&Y0(V.x,V.z),performance.now()>lg&&Re("notice",V.under?"":va?"E  \xB7  Eat provisions":Ma?"E  \xB7  Eat "+Wl[Ma.kind].name:bg()?"E  \xB7  Radio"+(Xn.song?" \xB7 "+Vs(Xn.song):""):ir?"E  \xB7  "+(qr.get(ir.id)>Date.now()?"Add wood":"Light the fire"):Sf?"E  \xB7  Drink water":Gw())}var Vw=new Map;function Gw(){let n=r0(Vw,jt.pieces,V.x,V.z,performance.now());if(!n)return"";let{text:t,maker:e,made:i}=n;return`\u201C${t}\u201D  \u2014 ${e}, ${new Date(i).toLocaleDateString([],{month:"long",day:"numeric",year:"numeric"})}`}async function Hw({id:n}){if(oi.solo){fe(B0(qr,n,Date.now()),2),rr.setItem(yg,JSON.stringify([...qr]));return}try{let t=await fetch("/trail/tend",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({...V,builder:jt.builder})});if(!t.ok)throw Error();let{result:e,fires:i}=await t.json();_g(i),fe(e,2)}catch{fe("Check the room connection and try again",2)}}async function Ww({id:n,kind:t}){let e=t;if(oi.solo)e=C0(oi.picked,V.x,V.z,Date.now(),n)?.kind;else try{let i=await fetch("/trail/pick",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({...V,builder:jt.builder,plant:n})});if(!i.ok)throw Error();let{plant:r,picked:s}=await i.json();oi.update(s),e=r}catch{return fe("Check the room connection and try again",2)}if(!e)return fe("Someone picked it first",2);V.hunger=Math.min(100,V.hunger+Wl[e].feeds),oi.save(),fe("You ate "+Wl[e].name,2)}function Mg(){V.under||V.airborne||(ih(),va?(V.hunger=100,th[va.id]=Date.now(),Ef(),nh="",fe("Provisions collected \xB7 Food replenished",2)):Ea.near()?wg():Ma?Ww(Ma):bg()?qw():ir?Hw(ir):Sf?(V.thirst=100,fe("Fresh water \xB7 Thirst quenched",2)):fe("Look for berries, an orange flag or the water\u2019s edge",3))}st("thanks").ontoggle=async()=>{if(!(!st("thanks").open||st("creditList").children.length))try{let n=await(await fetch("sounds/credits.json")).json();st("creditList").append(...[...n.map(t0),"Radio: whoever each song is by, through YouTube\u2019s own player","Wind, water, owls and the fire: made in code for Farwater"].map(t=>Object.assign(document.createElement("li"),{textContent:t})))}catch{st("thanks").open=!1}};async function Xw(){let n=Ea.near(),t=n&&Math.cos(Math.atan2(V.x-n.x,V.z-n.z)-V.yaw);if(n&&t>.6)return wg("snack");if(Ii.solo)return fe(Ii.toss(),3);try{let e=await fetch("/trail/toss",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({...V,builder:jt.builder})}),{result:i,snacks:r}=await e.json();Ii.update(null,r),fe(i,3)}catch{}}async function wg(n="pet"){try{let t=await fetch("/trail/"+n,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({...V,builder:jt.builder})});fe((await t.json()).result,3)}catch{}}function bg(){let n=Xn.near();return n!==!1&&!oi.solo&&(!ir||n<Math.hypot(ir.x-V.x,ir.z-V.z))}function rh(n=""){let{song:t,next:e,away:i}=Xn;Re("playing",t?`${Vs(t)}, from ${t.by}${t.words?": \u201C"+t.words+"\u201D":""}`:"The radio is quiet."),Re("waiting",e.length?"Next: "+e.map(r=>`${Vs(r)} (${r.by})`).join(" \xB7 "):""),Re("radioNote",n||(t&&!Hr?"Your sound is off. Close this and click the speaker at the top right to listen.":"")),Re("tuneOut",i?"Listen again":"Not for me"),st("skipSong").hidden=st("radioOff").hidden=st("tuneOut").hidden=!t}function qw(){Aa("radio","Radio by the fire"),rh(),st("song").focus()}async function sh(n){try{let t=await fetch("/trail/radio",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({...V,builder:jt.builder,...n})});if(!t.ok)throw Error();let{result:e,radio:i}=await t.json();return Xn.update(i),n.ended||rh(e),e}catch{n.ended||rh("Check the room connection and try again")}}st("tuneForm").onsubmit=async n=>{n.preventDefault();let t=st("song").value.trim();if(!t)return;st("putOn").disabled=!0;let e=await sh({link:t.slice(0,300),words:st("why").value});st("putOn").disabled=!1,/^You put on| is (next|number)/.test(e||"")&&(st("song").value=st("why").value="",Xn.tune(!0),Hr||st("sound").click(),je.close(),fe(e,4))};st("skipSong").onclick=()=>sh({tune:"next"});st("radioOff").onclick=()=>sh({tune:"off"});st("tuneOut").onclick=()=>{Xn.tune(Xn.away),rh()};function Sg(){if(Number.isFinite(V.sit)){V.sit=null;return}let n=Z0(V,jt.pieces,jt.walls);if(!n)return fe("Find dry ground to sit");Object.assign(V,{x:n.x,z:n.z,yaw:n.sit,sit:n.sit}),fe(n.fire?"Settled by the fire \xB7 Move to stand":n.against?"Settled against the fir \xB7 Move to stand":"Seated \xB7 Move to stand",3)}st("rest").onclick=Sg;function Tg(){eh=!eh}st("camera").onclick=Tg;st("camp").onclick=vg;st("act").onclick=Mg;var je=st("sheet"),Uf=X0(hg,(n,t)=>{let[e,i]=G0(n,t,ne);V.yaw+=e,fn=$t(fn+i,-1.13,1.18)},n=>fe(n,2));st("another").onclick=()=>{let n=st("newname").value.trim();if(!n)return;let t=new URL(location.href);t.searchParams.set("profile",n),window.open(t,"_blank","noopener")};function Aa(n,t){Ca.close(),jt.close(),Uf.release(),Ri=!1,Pi={},ai=[0,0],je.classList.toggle("adjust",n==="options");for(let e of["social","map","guide","options","radio"])st(e+"Page").hidden=e!==n;Re("title",t),je.open||je.showModal(),je.scrollTop=0,n==="map"&&jw()}st("help").onclick=st("guide").onclick=()=>Aa("guide","Field guide");st("mapBtn").onclick=()=>Aa("map","Basin map");st("people").onclick=()=>Aa("social","Explorers");st("close").onclick=()=>je.close();st("back").onclick=()=>{Lf(),je.close()};st("quality").onclick=()=>ba({...ne,high:!Xr});st("options").onclick=()=>Aa("options","Settings");st("done").onclick=()=>je.close();var Wr=0,sg="",Yw=new wt(16768938),Zw=new wt(16754024),$w=new wt(16775410),Jw=new wt(10009343);function Kw(){let n=Yr.read(),{x:t,y:e,z:i,night:r,dusk:s,drift:o}=Jf(n,Wr);ae.cloudDrift.value=o,ae.sun.value.set(t,e,i).normalize(),ae.night.value=r,ae.dusk.value=s,_a.position.copy(ae.sun.value),_a.color.copy(Yw).lerp(Zw,s),_a.intensity=(2.1-1.15*s)*(1-r),bf.position.copy(ae.sun.value).negate(),bf.intensity=.48*r,wf.color.copy($w).lerp(Jw,r),wf.intensity=1.62-1.18*r-.23*s,g0({night:r,dusk:s});let a=Zf(n)+[""," \xB7 Evening preview"," \xB7 Morning preview"][Wr];return a!==sg&&(Re("worldTime",a),sg=a),Wr+"/"+Math.floor(n.hour*600)}st("light").onclick=()=>{Wr=(Wr+1)%3,Re("light",["Evening light","Morning light","Live sky"][Wr]),fe(["Live sky","Evening preview \xB7 Only you","Morning preview \xB7 Only you"][Wr],3),je.close()};var Ai,Eg;st("sound").onclick=()=>{Ai||(Ai=new AudioContext,xg.listen(Ai,()=>zr(ne,"hearth")),Ii.listen(Ai,()=>zr(ne,"animals")),Ta.listen(Ai,()=>zr(ne,"animals")),Eg=fd(Ai,n=>zr(ne,n)),Ks.listen(Ai)),Hr=!Hr,Hr?Ai.resume():Ai.suspend(),st("audioIcon").setAttribute("d","M3 9H7L13 4V20L7 15H3Z"+(Hr?"M17 8Q21 12 17 16M20 5Q26 12 20 19":"M17 9L22 14M17 14L22 9"))};window.addEventListener("keydown",n=>{if(je.open||n.metaKey||n.altKey||n.ctrlKey&&n.key!=="Control")return;let t=n.key.toLowerCase();if(t===" "&&(n.preventDefault(),n.repeat||(Ri=!0)),t==="h"&&(st("ui").hidden=!st("ui").hidden),t==="escape"&&(st("ui").hidden=!1),!n.repeat){if(Uf.key(t),jt.keyDown(t)){n.preventDefault();return}if(t==="k"&&Tg(),t==="v"&&Ks.press(),t==="t"||t==="enter"){n.preventDefault(),Ca.open();return}t==="p"&&vg(),t==="x"&&Sg(),t==="e"&&Mg(),t==="g"&&Xw(),t==="m"&&st("mapBtn").click(),t==="o"&&st("options").click(),t==="?"&&st("help").click()}Pi[t]=!0});window.addEventListener("beforeunload",n=>{Pi.control&&(n.preventDefault(),n.returnValue="")});window.onkeyup=n=>{delete Pi[n.key.toLowerCase()],n.key.toLowerCase()==="v"&&Ks.release()};window.onblur=()=>{Ks.release(),Uf.release(),Ri=!1,Pi={},ai=[0,0]};for(let[n,t]of[["lift"," "],["dive","c"]]){let e=st(n);e.onpointerdown=i=>{i.preventDefault(),e.setPointerCapture(i.pointerId),Pi[t]=!0,t===" "&&(Ri=!0)},e.onlostpointercapture=()=>delete Pi[t],e.oncontextmenu=i=>i.preventDefault()}var Ci=st("pad");Ci.onpointerdown=n=>{Ci.setPointerCapture(n.pointerId),Ci.onpointermove(n)};Ci.onpointermove=n=>{if(!Ci.hasPointerCapture(n.pointerId))return;let t=Ci.getBoundingClientRect(),e=n.clientX-t.left-51,i=n.clientY-t.top-51,r=Math.max(35,Math.hypot(e,i));ai=[e/r,-i/r],Ci.firstChild.style.transform="translate("+35*ai[0]+"px,"+-35*ai[1]+"px)"};Ci.onlostpointercapture=()=>{ai=[0,0],Ci.firstChild.style.transform=""};for(let[n,t,e,i]of Di){let r=document.createElement("button");r.textContent=n,r.onclick=()=>{pg(t,e,i),je.close(),fe(n,2)},st("places").append(r)}function jw(){let n=st("atlas").getContext("2d"),t=V.x/2,e=V.z/2,i=n.createImageData(520,420);for(let s=0;s<420;s++)for(let o=0;o<520;o++){let a=(o-260+t)*2,c=(s-210+e)*2,l=Q(a,c),h=$t((Q(a+3,c)-l)*.11+.9,.58,1.26),u=l<=0?[55,121,144]:l>152?[226,232,221]:l>74?[159,147,126]:De(a*.008+31,c*.008)>.54?[76,110,75]:[155,162,98];l>0&&l%20<1.1&&(h*=.8);let d=(s*520+o)*4;for(let f=0;f<3;f++)i.data[d+f]=u[f]*h;i.data[d+3]=255}n.putImageData(i,0,0),n.shadowColor="black",n.shadowBlur=4,n.font="bold 14px system-ui";function r(s,o,a,c="#fff"){n.fillStyle=c,n.fillText(a,s/2-t+255,o/2-e+215)}for(let[s,o,a]of Di)s==="Loch Sentinel"?r(-400,190,s):r(o+15,a-25,s);for(let s of ya)r(s.x,s.z,"\u25C6","#ff9a38");for(let{data:s}of ci.values())r(s.x,s.z,s.name,"#abfbff");n.font="22px sans-serif";for(let s of jt.pieces)s.kind==="deck"&&r(s.x,s.z,"\u25AA","#acedda");V.tent&&r(V.tent.x,V.tent.z,"\u25B2","#ffda72"),r(V.x,V.z,"\u25CF"),n.fillStyle="white",n.fillText("\u2191 N",15,31)}function Tf(){let{x:n,z:t,yaw:e}=V,i=Q(n,t),r=(Math.round(-e*180/Math.PI)%360+360)%360,s=Di.slice().sort((o,a)=>Math.hypot(n-o[1],t-o[2])-Math.hypot(n-a[1],t-a[2]))[0];Re("region",Pa(n,t)?"Loch Sentinel":Math.hypot(n-s[1],t-s[2])>300?"Backcountry":s[0]),Re("bio",lh(n,t)+"  \xB7  "+Math.round(1840+Math.max(i,0)).toLocaleString()+" m"),Re("bearing",["N","NE","E","SE","S","SW","W","NW"][Math.round(r/45)%8]+"   "+String(r).padStart(3,"0")+"\xB0"),Re("status",V.tent?"\u25B3  Camp   "+Math.round(Math.hypot(V.tent.x-n,V.tent.z-t))+" m":"No camp yet"),st("water").value=V.thirst,st("food").value=V.hunger,ih()}var Ag=Nl(),ci=new Map,Nf=new BroadcastChannel("farwater1"),Ql=!1,og=new Set;function Cg(n){if(n.id===V.id)return;let t=ci.get(n.id);if(!t){let s=yf(n.kind==="Agent"?2125682:5527962),o=_f(),a=document.createElement("span");a.append(document.createElement("b"),document.createElement("q")),st("labels").append(a),Ne.add(s,o),t={avatar:s,s:o,tag:a,clock:n.moved===void 0?Nl():Ag,track:Ul(14,n.kind==="Agent"?5.6:14),walked:0},ci.set(n.id,t),s.position.set(n.x,0,n.z)}t.data=n;let e=n.moved??performance.now();n.moved===void 0&&t.clock.hear(e,performance.now()),t.track.push(e,n),t.at=performance.now();let[i,r]=t.tag.children;i.textContent=n.name+(n.kind==="Agent"?" \xB7 AI":"")+(n.resting?n.following?" \xB7 lost in thought":" \xB7 resting":""),r.textContent&&performance.now()>t.quiet&&(r.textContent=""),Df(t.s,n.tent),n.say&&Date.now()-n.say.when<15e3&&!og.has(n.say.id)&&(og.add(n.say.id),Ca.add(n.name,n.say.text,n.kind),r.textContent=n.say.text,n.say.voiced&&Ks.heard({id:n.id,at:()=>t.data},n.say.id),t.quiet=performance.now()+9e3)}Nf.onmessage=n=>Cg(n.data);st("nickname").value=V.name;st("nickname").onchange=()=>{V.name=st("nickname").value.trim()||"Explorer",Ef()};var Ca=ng({box:st("talk"),log:st("log"),form:st("chat"),line:st("line"),view:hg,hold(){st("ui").hidden=!1,Ri=!1,Pi={},ai=[0,0]},say:Rg});st("speak").onclick=()=>Ca.open();var Ks=pd({say:Rg,toast:fe,mark:n=>Re("mic",n),loud:()=>zr(ne,"voices")});function Rg(n){V.say={text:n,when:Date.now(),id:crypto.randomUUID?.()||Array.from(crypto.getRandomValues(new Uint32Array(4))).join("-")},Ca.add(V.name,n,"self"),Nf.postMessage(V)}async function Ig(){try{let n=performance.now(),t=await fetch("/trail/sync",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({...V,builder:jt.builder,revision:jt.revision})});if(!t.ok)throw Error();let{players:e,site:i,picked:r,fires:s,wildlife:o,dogs:a,moved:c,small:l,snacks:h,ducks:u,radio:d,elapsedMs:f}=await t.json();Yr.sample(f,n),Ag.hear(c,performance.now()),e.forEach(Cg),jt.update(i),Sa.update(o,c),Ea.update(a,c),Ii.update(l,h,c),Ta.update(u,c),oi.update(r),_g(s),Xn.update(d),Ql=!0}catch{Ql=!1}setTimeout(Ig,Ql?260:4500)}async function Qw(){let n=await Gf(location.protocol,Yr);jt.start(n),Sa.start(n),Ii.start(n),Ta.start(n),oi.start(n),n&&Ig()}Qw();setInterval(()=>{Nf.postMessage(V);for(let[t,e]of ci)performance.now()-e.at>5500&&(Ne.remove(e.s,e.avatar),e.tag.remove(),ci.delete(t));let n=[...ci.values()].map(t=>t.data.name+" ("+t.data.kind+")");Re("count",n.length+1),Re("roster",[V.name+" (you)",...n].join(" \xB7 ")),Re("mode",Ql?"Connected to the shared trail host":"Local trail \xB7 Open another tab here to meet. Separate devices need the shared host.")},220);function tb(n){let t=b=>Pi[b]?1:0;V.yaw+=(t("arrowleft")-t("arrowright"))*n*1.55;let e=t("w")-t("s")+t("arrowup")-t("arrowdown")+ai[1],i=t("d")-t("a")+ai[0],r=Math.hypot(e,i),s=Math.sin(V.yaw),o=Math.cos(V.yaw),a=jt.floor(V.x,V.z),c=0,l=t("c")||t("control");if((r>.01||Ri)&&!je.open&&(V.sit=null),r>.01&&!je.open){let b=(i*o-e*s)/r,T=(-i*s-e*o)/r,C=Q(V.x+b,V.z+T)-a,y=n*(a<-.75?3.9:l?1.85:t("shift")||Math.hypot(...ai)>.94?9:4.2)*Math.min(1,r)/Math.hypot(1,V.swimming||V.airborne?0:C),{distance:w}=zs(V,y*b,y*T,jt.walls,jt.onDeck);c=y>0?Math.min(1,r)*w/y:0,ig+=w*2.56,a=jt.floor(V.x,V.z)}if(!je.open){let b=W0(V,a,n,{jump:Ri,up:t(" "),down:l,crouch:l});Ri=!1,(b||$0(V,n,c))&&(Lf(!0),a=jt.floor(V.x,V.z),fe((b?"Out of air":"You died")+" \xB7 Returned to "+(V.tent?"your tent":"First Light")))}jt.draw(),Sa.draw(n,ii),Ii.draw(n,ii),Ta.draw(n,ii,Ii.others),Ea.draw(n,ii),mg.draw(V.x,V.z,oi.picked,Date.now()),gg=xg.draw(jt.pieces,qr,V,Date.now(),ii),Eg?.draw(V,Yr.read()),Xn.draw(n,ii,Hr),Ks.draw(V);let h=dg(V.x,V.z),u=Math.max(0,-V.y-Br),d=st("airPanel");if(d.hidden=!(V.swimming||V.air<fa),!d.hidden){st("oxygen").value=V.air;let b=V.air<9&&V.under;d.classList.toggle("urgent",b);let T=V.under?(b?"Low air \xB7 ":"")+"Air "+Math.ceil(V.air)+" s \xB7 "+u.toFixed(1)+" m \xB7 Hold Space / Rise":V.air<fa?"Breathing \xB7 "+Math.ceil(V.air)+" s":"Swimming \xB7 C to dive \xB7 Space to rise";st("airText").textContent!==T&&Re("airText",T)}st("lift").textContent!==(V.swimming?"Rise":"Jump")&&(Re("lift",V.swimming?"Rise":"Jump"),Re("dive",V.swimming?"Dive":"Duck")),ae.under.value=V.under?1:0;let f=V.y;ga.position.set(V.x,f,V.z);let g=Number.isFinite(V.sit);ga.rotation.y=g?V.sit:V.yaw,jl+=((g?.72:0)-jl)*(1-Math.exp(-n*5)),ga.stride(ig,c,V,ii);let x=eh||V.under||o0(jt.pieces,V.x,V.z),m=4.35*Math.cos(fn),p=x?1:pm(V.x,V.z,m*s,m*o,jt.walls);Zs=Math.min(p,Zs+(1-Zs)*(1-Math.exp(-n*7)));let v=x?0:4.35*Zs,M=1-ye(.65,2.6,v);if(ga.visible=!x&&v>.85,f-=Math.max(V.crouch*.54,jl),ce.position.set(V.x+v*s*Math.cos(fn),V.under?Math.min(-.07,f+Br):Math.max(.09,f+(x?Br:2.08)-v*Math.sin(fn)),V.z+v*o*Math.cos(fn)),!x){for(let T=1;T<=9;T++){let C=v*T/9,y=V.x+C*s*Math.cos(fn),w=V.z+C*o*Math.cos(fn);if(Q(y,w)+.42-(f+2.08-C*Math.sin(fn))>.36&&T>2){ce.position.x=y,ce.position.z=w;break}}let b=Math.hypot(ce.position.x-V.x,ce.position.z-V.z);ce.position.y=Math.max(.44,jt.floor(ce.position.x,ce.position.z)+.44,f+2.08-M*(2.08-Br)-b*Math.tan(fn))}ce.rotation.order="YXZ";let _=Math.hypot(ce.position.x-V.x,ce.position.z-V.z),E=x?fn:Math.atan2(f+1.25-ce.position.y,_)+Math.atan2(.83,v);x||(E-=.15*(1-ye(2.8,3.4,_)),E+=(fn-E)*M),ce.rotation.set(E,V.yaw,0),ce.updateMatrixWorld();for(let b of ci.values()){let{avatar:T,tag:C}=b,y=b.track.read(b.clock.then(performance.now())),w=1-Math.exp(-n*14);T.position.x=y.x,T.position.z=y.z;let R=Q(T.position.x,T.position.z),P=Number.isFinite(b.data.y)?Math.max(R,y.y):Math.max(-1.31,R);T.position.y+=(P-T.position.y)*w;let F=Number.isFinite(y.sit)?y.sit:y.yaw;T.rotation.y+=Math.atan2(Math.sin(F-T.rotation.y),Math.cos(F-T.rotation.y))*w,b.walked+=y.pace*n*2.56,T.stride(b.walked,Math.min(1,y.pace/2.2),y,ii);let L=T.position.clone();L.y+=2.13,L.project(ce),C.hidden=Math.abs(L.z)>1||T.position.distanceTo(ce.position)>80,C.style.left=(L.x+1)*50+"%",C.style.top=(1-L.y)*50+"%"}return h}function Wn(n){let t=vf?Math.min(.1,(n-vf)*.001):0;vf=n,ii+=t,ae.time.value=ii;let e=tb(t),i=[V.x,V.z,V.yaw,Math.round(Zs*1e3),V.y,Math.round(V.crouch*100),Math.round(jl*50),e,fn,eh,V.tent?.x,V.tent?.z,Kw(),innerWidth,innerHeight,Xr,ne.resolution,ne.fov,ci.size,xa.size,jt.stamp,Sa.stamp,Ii.stamp,Ta.stamp,Ea.stamp,Xn.stamp,mg.stamp,gg].join("|");if($s&&i===Wn.sig&&Ys>=1&&(!ci.size||n-Wn.at<460)){n-(Wn.lastHud||0)>300&&(Tf(),Wn.lastHud=n),requestAnimationFrame(Wn);return}if(Wn.at=n,Wn.sig=i,(Ys%6===0||$s)&&Tf(),!V.under&&(Xr||$s||je.open||Ys%2===0||Math.abs(V.yaw-(Wn.lastYaw||0))>.05)){Wn.lastYaw=V.yaw;let r=ce.getWorldDirection(new U);r.y*=-1,ri.position.copy(ce.position),ri.position.y*=-1,ri.up.set(0,-1,0),ri.lookAt(r.add(ri.position)),wa.visible=!1,si.setRenderTarget(Af),si.render(Ne,ri),si.setRenderTarget(null),wa.visible=!0}si.render(Ne,ce),Ys++,Ys===1&&(st("load").style.display="none"),requestAnimationFrame(Wn)}requestAnimationFrame(Wn);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
