(()=>{async function wf(n,t,e=fetch){if(n!=="http:"&&n!=="https:")return!1;try{let i=performance.now(),r=await e("/trail/info");if(!r.ok)return!1;let s=await r.json();return s?.farwater!==!0?!1:(t.sample(s.elapsedMs,i),!0)}catch{return!1}}var ie=(n,t=0,e=1)=>Math.max(t,Math.min(e,n)),Ue=(n,t,e)=>n+(t-n)*e,Kl=n=>n*n*(3-2*n),Ae=(n,t,e)=>Kl(ie((e-n)/(t-n)));function fe(n,t){let e=Math.imul(n,1597334677)^Math.imul(t,3812015801)^947;return e=Math.imul(e^e>>>16,2146121005),e=Math.imul(e^e>>>15,2221713035),((e^e>>>16)>>>0)/4294967296}function Pe(n,t){let e=Math.floor(n),i=Math.floor(t),r=Kl(n-e),s=Kl(t-i);return Ue(Ue(fe(e,i),fe(e+1,i),r),Ue(fe(e,i+1),fe(e+1,i+1),r),s)}var Wn=n=>46+Math.sin(n*.049)*11+Math.sin(n*.017)*28;function nr(n,t){return 1-Math.abs(Pe(n,t)*2-1)}function tt(n,t){let e=n+Pe(t*.005,n*.005)*80-40,i=t+Pe(n*.006,t*.006)*60-30,r=Math.sqrt(n*n*.68+(t+155)**2),s=r-142+26*(Pe(n*.012,t*.012)-.5)+6*(Pe(n*.04,t*.04)-.5),o=Pe(n*.009,t*.009),a=Pe(t*.028,n*.028),c=Pe(n*.106,t*.106),l=s*.218+(o-.5)*Ae(0,55,s)*18+1.7*(a-.5)+.44*(c-.5),u=6+(Pe(e*.0022,i*.0022+31)-.29)*120+20*(o-.5)+4*(a-.5)+.6*(c-.5),f=nr(e*.0027+1,i*.0027),d=nr(e*.0067,i*.0067),g=nr(e*.017,i*.017),x=Math.max(0,1-Math.hypot(e+114,(i+633)*1.05)/278,.82-Math.hypot(e+232,i+588)/235,.73-Math.hypot(e-25,i+575)/206,.69-Math.hypot(e-132,i+685)/211,.91-Math.hypot(e-387,i+479)/300,.88-Math.hypot(e+496,i+324)/295,.76-Math.hypot(e-403,i-168)/300),m=Math.max(x,Ae(.48,.9,Pe(i*.0015,e*.0015))*Ae(330,780,r)*.84),p=m*(138+150*f+87*d+53*g+28*nr(e*.052,i*.052)+5*nr(n*.12,t*.12)),M=Ue(l,u,Ae(186,330,r))+p*.91,b=Ae(160,258,r)*(1-Ae(254,370,r));if(M+=b*(20+19*o+14*a+4*c)*(1-Ae(-120,0,t)),M+=m*23*(nr((n+o*24)*.07,t*.014)-.45),t<-245&&t>-500&&(M+=Ae(-245,-332,t)*(1-Ae(-330,-500,t))*(10+32*nr(e*.007,i*.004))),t>-90&&t<450){let y=Math.abs(n-Wn(t))+(a-.5)*3;M=Ue(M,Math.min(M,-1.12+.3*y+.008*y*y+.4*(c-.5)),(1-Ae(310,450,t))*Ae(-90,-26,t)*(1-Ae(14,42,y)))}return M}var Tf=(n,t)=>tt(n,t)<.68;function jl(n,t){let e=tt(n,t);return e>150?"High snowfields":e>82?"Alpine ridge":e<0?"Open water":e<2?"Water\u2019s edge":Pe(n*.008+31,t*.008)>.54?"Fir forest":n>180?"Golden steppe":"Wildflower meadow"}var Ci=[["First Light",0,0,0],["Willow Run",63,70,-.42],["West Bluff",-212,-106,1.23],["Crown Peak",-93,-625,3.15],["Sunlit Pass",336,-318,-1.15],["South Wood",-75,185,0],["Loch Sentinel",-117,129,1.93]],Ma=(n,t)=>n>-1480&&n<-100&&t>-290&&t<760&&Math.sqrt(n*n*.68+(t+155)**2)>250&&tt(n,t)<0;function Ri(n,t){let e=Math.round(n/68),i=Math.round(t/68),r=[];for(let s=e-2;s<=e+2;s++)for(let o=i-2;o<=i+2;o++){let a=s*68+36*fe(s,o)-18,c=o*68+36*fe(o,s+26)-18;!s&&!o&&(a=-5,c=-5);let l=tt(a,c);l>.5&&r.push({id:s+":"+o,x:a,z:c,y:l,d:Math.hypot(a-n,c-t)})}return r.sort((s,o)=>s.d-o.d)}var rn=96,ba=(n,t)=>Pe(n*.25,t*.25),Ii=(n,t)=>{let e=fe(n,t)*2147483647|0;return()=>(e=Math.imul(e,1664525)+1013904223>>>0)/4294967296},dn=(n,t)=>Pe(n*.008+31,t*.008);function Sa(n,t,e=Ii(n+658,t),i=395){let r=[],s=n*rn,o=t*rn;function a(c,l,h,u,f,d,g=!1){r.push({x:c,y:l,z:h,size:u,angle:f,shade:d,planted:g,radius:.045+u*.013})}for(let c=0;c<i;c++){let l=s+e()*rn,h=o+e()*rn,u=e(),f=e(),d=e()*Math.PI,g=e(),x=dn(l,h);if(u>Math.max(h<-240?.48:.11,(x-.29)*1.8)||Math.abs(l)<5+Math.max(0,-h)*.67&&h>-58&&h<12)continue;let m=tt(l,h);if(m<1.3||m>108+g*23||Math.hypot(l-63,h-70)<6)continue;let p=5+f*10+3*x;a(l,m-.59,h,p,d,g)}if(n===0&&t===-1||n===-1&&t===-1)for(let[c,l,h]of[[-6.5,-3.7,12],[-8.4,-4.8,8],[7.2,-4.4,11],[8.6,-3.7,14],[6.9,-6.3,6.3],[-9.3,-6.6,15]])Math.floor(c/rn)===n&&a(c,tt(c,l)-.32,l,h,0,.55,!0);return r}var ig=["north","northeast","east","southeast","south","southwest","west","northwest"];function wa(n,t){return(Math.atan2(n,-t)*180/Math.PI+360)%360}var Ta=n=>ig[Math.round(n/45)%8];function Ef(n,t){return t>-26&&t<310&&Math.abs(n-Wn(t))<14}var Af=(n,t)=>Ma(n,t)?{name:"Loch Sentinel"}:{};function Cf(n,t,e=40){if(tt(n,t)<0)return{distance:0,bearing:null,toward:"here",flowing:Ef(n,t),...Af(n,t)};for(let i=2;i<=e;i+=2){let r=Math.max(16,Math.ceil(i*1.6)),s=null;for(let o=0;o<r;o++){let a=o/r*Math.PI*2,c=Math.sin(a)*i,l=-Math.cos(a)*i;if(tt(n+c,t+l)<0){let h=wa(c,l);s||(s={distance:i,bearing:Math.round(h),toward:Ta(h),flowing:Ef(n+c,t+l),...Af(n+c,t+l)})}}if(s)return s}return null}function Ql(n){let t=7.25+Math.max(0,n)*24/18e6,e=1+Math.floor(t/24),i=t%24,r=i<5?"night":i<7?"dawn":i<11?"morning":i<14?"midday":i<17?"afternoon":i<19?"dusk":"night";return{day:e,hour:i,phase:r}}var Rf=({day:n,hour:t})=>((n-1)*24+t-7.25)*18e6/24;function If({day:n,hour:t,phase:e}){let i=Math.floor(t*60+1e-8)%1440,r=s=>String(s).padStart(2,"0");return`Day ${n} \xB7 ${r(Math.floor(i/60))}:${r(i%60)} \xB7 ${e}`}function Pf(n,t=Date.now,e=()=>performance.now()){let i;return{sample(r,s){if(!Number.isFinite(r)||r<0)return;let o=e(),a=Math.max(0,o-s);if(i!==void 0&&a>2e3)return;let c=o-r-a/2;(i===void 0||Math.abs(c-i)>250)&&(i=c)},read(){return Ql(i===void 0?t()-n:e()-i)}}}function rg(n){let t=(n-6)*Math.PI/12,e=Math.sin(t),i=r=>(r=Math.min(1,Math.max(0,r)),r*r*(3-2*r));return{x:Math.cos(t),y:.95*e,z:1.1*e-.88,dusk:1-i(Math.abs(e)/.44),night:1-i((e+.26)/.33)}}function sg({day:n,hour:t}){return((n-1)*24+t-7.25)*18e6/24e3*95e-5%10}function Df(n,t=0){let e=t===1?17.5:t===2?7.25:n.hour;return{...rg(e),drift:sg(n)}}var Ys=1e3,Gr={wolf:{name:"a wolf howling",slot:480*Ys,chance:.6,reach:2400,shy:260,long:9,hours:[18.5,6.75]},pack:{name:"wolves howling together",reach:2400,shy:260,long:28,hours:[18.5,6.75]},owl:{name:"an owl calling",slot:80*Ys,chance:.12,reach:480,shy:14,long:4,hours:[19,5.5],cell:170,share:.75},thrush:{name:"a thrush singing",slot:42*Ys,chance:.55,reach:170,shy:8,long:10,hours:[4.75,8.5,16.5,19.25],cell:110,share:.6}},qs=[[-620,-420],[620,-520],[520,420],[-250,700],[-900,-300]],og=(n,t)=>{for(let e=0;e<n.length;e+=2){let[i,r]=[n[e],n[e+1]];if(i<r?t>=i&&t<r:t>=i||t<r)return!0}return!1},th=["wolf","owl","thrush"],sn=(n,t,e,i)=>fe(t*31+i,th.indexOf(n)*7919+e);function ag(n,t,e){let{cell:i,share:r}=Gr[n],s=th.indexOf(n)*101;if(fe(t+s,e-s)>r)return null;for(let o=0;o<6;o++){let a=(t+.1+.8*fe(t*13+o,e+57))*i,c=(e+.1+.8*fe(t+91,e*13+o+s))*i,l=tt(a,c);if(l>1.3&&l<105&&dn(a,c)>.52)return{x:a,y:l+7,z:c,who:(t&1023)<<10|e&1023}}return null}var Vr=new Map;function cg(n,t,e){let{cell:i,reach:r}=Gr[n],s=[];for(let o=Math.floor((t-r)/i);o<=Math.floor((t+r)/i);o++)for(let a=Math.floor((e-r)/i);a<=Math.floor((e+r)/i);a++){let c=n+o+","+a;Vr.has(c)||(Vr.size>4e3&&Vr.clear(),Vr.set(c,ag(n,o,a))),Vr.get(c)&&s.push(Vr.get(c))}return s}function*lg(n){let{slot:t,chance:e}=Gr.wolf;if(sn("wolf",n,0,0)>e)return;let i=n*t+sn("wolf",n,0,1)*t*.75,r=Math.floor(sn("wolf",n,0,2)*qs.length),s=1+Math.floor(sn("wolf",n,0,3)*3.4);for(let o=0;o<s;o++){let[a,c]=qs[r],l=(sn("wolf",n,o,4)-.5)*90,h=(sn("wolf",n,o,5)-.5)*90;yield{at:i,x:a+l,y:tt(a+l,c+h)+1,z:c+h,id:`wolf:${n}:${o}`},i+=(10+9*sn("wolf",n,o,6))*Ys,sn("wolf",n,o,7)<.45&&(r=(r+1+Math.floor(sn("wolf",n,o,8)*(qs.length-1)))%qs.length)}if(sn("wolf",n,0,10)<.3){let[o,a]=qs[r];yield{at:i+4*Ys,x:o,y:tt(o,a)+1,z:a,id:`wolf:${n}:pack`,kind:"pack"}}}function hg(n,t){let{reach:e,shy:i}=Gr[n];return t>=e||t<i?0:(1-t/e)**1.4}function Lf(n,t,e,i){let r=[];function s(o,a,c){if(a.at<=n||a.at>t||a.at<0||!og(Gr[o].hours,Ql(a.at).hour))return;let l=Math.hypot(a.x-e,a.z-i),h=hg(o,l);h>.03&&r.push({...a,kind:o,d:l,loud:h,seed:c})}for(let o of th){let{slot:a,chance:c}=Gr[o];for(let l=Math.max(0,Math.floor(n/a)-1);l<=Math.floor(t/a);l++)if(o==="wolf")for(let h of lg(l))s(h.kind||o,h,sn("wolf",l,1,9));else for(let h of cg(o,e,i))sn(o,l,h.who,0)>c||s(o,{at:(l+.85*sn(o,l,h.who,1))*a,x:h.x,y:h.y,z:h.z,id:`${o}:${l}:${h.who}`},sn(o,l,h.who,2))}return r.sort((o,a)=>o.at-a.at)}function eh(n,t,e){let i=n.createBuffer(1,Math.floor(n.sampleRate*t),n.sampleRate);return e(i.getChannelData(0),n.sampleRate),i}function Zs(n,t){let e=t.x-n.x,i=t.z-n.z,r=Math.cos(n.yaw),s=Math.sin(n.yaw);return{x:e*r-i*s,y:(t.y??0)-(n.y??0),z:e*s+i*r}}function Uf(n){let t=n.createPanner(),e=n.createGain();t.panningModel="HRTF",t.distanceModel="inverse",t.refDistance=1.8,t.rolloffFactor=1.3,e.gain.value=0;let i=eh(n,11,(s,o)=>{for(let a=0;a<90;a++){let c=Math.floor(Math.random()*(s.length-o*.06)),l=.12+.75*Math.random()**4,h=o*(.0015+.009*Math.random());for(let u=0;u<h*6;u++)s[c+u]+=(Math.random()*2-1)*l*Math.exp(-u/h)}}),r=eh(n,7,s=>{let o=0;for(let a=0;a<s.length;a++)o+=(Math.random()*2-1-o)*.022,s[a]=o*(1.7+.5*Math.sin(a/s.length*Math.PI*6))});for(let[s,o]of[[i,.8],[r,.75]]){let a=n.createBufferSource(),c=n.createGain();a.buffer=s,a.loop=!0,c.gain.value=o,a.connect(c).connect(e),a.start()}return e.connect(t).connect(n.destination),{out:t,gain:e,audio:n}}function Nf(n){let t=n.createPanner(),e=n.createGain(),i=n.createBufferSource();return t.panningModel="HRTF",t.distanceModel="inverse",t.refDistance=2.5,t.rolloffFactor=1.2,e.gain.value=0,i.buffer=eh(n,8,(r,s)=>{let o=.1;for(;o<7.6;){let a=4+Math.floor(Math.random()*9);for(let c=0;c<a&&o<7.8;c++){let l=Math.floor(o*s),h=s*.045,u=2900-60*c+240*Math.random();for(let f=0;f<h;f++){let d=f/h;r[l+f]+=.3*Math.sin(Math.PI*d)**.7*(.55*Math.sin(2*Math.PI*u*(1-.45*d)*f/s)+.45*(Math.random()*2-1))}o+=.085+.02*Math.random()}o+=.35+.9*Math.random()}}),i.loop=!0,i.connect(e).connect(t).connect(n.destination),i.start(),{out:t,gain:e,audio:n}}function Ea({out:n,gain:t,audio:e},i,r,s){let o=e.currentTime;if(t.gain.setTargetAtTime(r?s*(i.under?.12:.9):0,o,.25),!r)return;let a=Zs(i,r);n.positionX.setTargetAtTime(a.x,o,.06),n.positionY.setTargetAtTime(a.y,o,.06),n.positionZ.setTargetAtTime(a.z,o,.06)}var Aa=Math.PI*2,zf=n=>n*n*(3-2*n);function Ff(n,t){if(t<=n[0][0])return n[0][1];for(let e=1;e<n.length;e++)if(t<n[e][0]){let[i,r]=n[e-1],[s,o]=n[e];return r+(o-r)*zf((t-i)/(s-i))}return n.at(-1)[1]}function $s(n,t,e,{seconds:i,pitch:r,loud:s,tones:o,throat:a,waver:c=0,speed:l=5,breath:h=0,rough:u=0,wander:f=6e-4},d){let g=Math.floor(i*t),x=Math.floor(e*t),m=d()*Aa,p=o.slice(),M=0,b=0,y=0,A=0,w=0;for(let C=0;C<g&&x+C<n.length;C++){let T=C/t;b+=(d()-.5)*f-b*4e-4,w+=(d()*2-1-w)*.004;let _=Ff(r,T)*(1+c*Math.sin(Aa*l*T+m)+b+w*u*.12);if(M+=Aa*_/t,a&&C%64===0)for(let R=0;R<o.length;R++){p[R]=0;for(let[P,z,L]of a)p[R]+=o[R]*L*Math.exp(-(((_*(R+1)-P)/z)**2))}let v=0;for(let R=0;R<o.length;R++)_*(R+1)<t*.46&&(v+=p[R]*Math.sin(M*(R+1)+w*u*(R+1)*4));y+=(d()*2-1-y)*.25,A+=(y-A)*.2,n[x+C]+=(v*(1+w*u*5)+(y-A*.5)*h)*Ff(s,T)}}var Ca=(n,t)=>new Float32Array(Math.floor(n*t));function Hr(n,t=.9){let e=0;for(let i of n)e=Math.max(e,Math.abs(i));if(e)for(let i=0;i<n.length;i++)n[i]*=t/e;return n}function Of(n,t){let e=560*(.86+.28*t()),i=.4+.2*t(),r=2.7+1.5*t(),s=i+r,o=s+1.4+.5*t(),a=[[0,e*.5],[i,e]],c=Ca(o+.1,n);for(let l=i+.5;l<s;l+=.35+.5*t())a.push([l,e*(1+(t()-.5)*.1-.05*(l-i)/r)]);return a.push([s,e*.93],[o,e*.45]),$s(c,n,0,{seconds:o,pitch:a,loud:[[0,0],[i*.5,.4],[i+.3,.9],[i+r*.5,1],[s,.7],[o,0]],tones:[1,.55,.35,.16,.07],throat:[[430,300,1],[980,380,.6],[1900,600,.35]],waver:.003,speed:4.5,breath:.05,rough:.35,wander:.002},t),Hr(c)}function Bf(n,t){let e=300+60*t(),i=Ca(4,n);for(let[r,s,o,a]of[[0,.34,1,.75],[.62,.13,1.02,.6],[.82,.42,1.06,1],[1.85,.44,1,.9],[2.85,.5,.98,.85]])$s(i,n,r,{seconds:s,pitch:[[0,e*o*.93],[s*.3,e*o],[s,e*o*.92]],loud:[[0,0],[s*.22,a],[s*.65,a*.8],[s,0]],tones:[1,.1,.03],breath:.1},t);return Hr(i)}function kf(n,t){let e=Ca(10,n),i=0;for(let r=0;r<3;r++){let s=[1950,2650,2250,3e3][Math.floor(t()*4)]*(.96+.08*t()),o=.42+.2*t();$s(e,n,i,{seconds:o,pitch:[[0,s*.99],[.06,s],[o,s*.995]],loud:[[0,0],[.09,.7],[o*.7,.8],[o,0]],tones:[1,.04],breath:.02},t);let a=i+o-.02,c=[1.5,1.26,1.68,1.34,1.89,1.41],l=5+Math.floor(t()*4);for(let h=0;h<l;h++){let u=s*c[Math.floor(t()*6)],f=u*(t()<.5?1.16:.84),d=.07+.13*t(),g=(.35+.5*t())*(1-h/(l+2));$s(e,n,a,{seconds:d,pitch:[[0,u],[d*.45,f],[d,u*1.02]],loud:[[0,0],[d*.35,g],[d,0]],tones:[1,.05],waver:.012,speed:27+14*t(),breath:.02},t),t()<.6&&$s(e,n,a+.015,{seconds:d,pitch:[[0,f*1.26],[d,u*1.31]],loud:[[0,0],[d*.5,g*.4],[d,0]],tones:[1]},t),a+=d*(.75+.5*t())}i+=2.7+.8*t()}return Hr(e)}function Vf(n,t,e){let i=Math.floor(t*.8),r=Math.floor(n*t),s=new Float32Array(r+i);e(s,t);for(let o=0;o<i;o++){let a=o/i;s[o]=s[o]*Math.sqrt(a)+s[r+o]*Math.sqrt(1-a)}return Hr(s.slice(0,r),.8)}var Gf=(n,t)=>Vf(11,n,e=>{let i=0,r=0;for(let s=0;s<e.length;s++)i+=(t()*2-1-i)*.16,r+=(i-r)*.03,e[s]=(i-r)*(.34+.07*Math.sin(s/n*1.9)+.05*Math.sin(s/n*5.3));for(let s=0;s<e.length/n*46;s++){let o=Math.floor(t()*(e.length-n*.12)),a=320+1250*t()**1.8,c=n*(.006+.02*t()),l=.03+.2*t()**3,h=(.15+.5*t())/(c*5),u=0;for(let f=0;f<c*5;f++)u+=Aa*a*(1+h*f)/n,e[o+f]+=Math.sin(u)*l*Math.min(1,f/(n*.0015))*Math.exp(-f/c)}}),Hf=(n,t)=>Vf(17,n,e=>{let i=0;for(;i<e.length/n-1;){let r=.4+.6*t(),s=1.5+.9*t(),o=0,a=0;for(let c=0;c<s*n;c++){let l=Math.floor(i*n)+c;if(l>=e.length)break;let h=c/(s*n),u=h<.3?zf(h/.3):(1-(h-.3)/.7)**2;o+=(t()*2-1-o)*(.05+.16*u),a+=(o-a)*.02,e[l]+=(o-a)*u*r}i+=1.5+1.7*t()}});function nh(n,t,e=3.2){let i=Ca(e,n),r=0;for(let o=0;o<i.length;o++){let a=o/n;r+=(t()*2-1-r)*(.5*Math.exp(-a*1.6)+.05)*(22050/n),i[o]=r*Math.exp(-a*2.1)*Math.min(1,a/.03)}for(let o=0;o<7;o++){let a=Math.floor((.22+1.9*t())*n),c=1.1*Math.exp(-a/n);for(let l=0;l<n*.03&&a+l<i.length;l++)i[a+l]+=(t()*2-1)*c*Math.exp(-l/(n*.008))}let s=0;for(let o of i)s+=o*o;for(let o=0;o<i.length;o++)i[o]/=Math.sqrt(s);return i}var Ra=22050,Wf={wolf:Of,owl:Bf,thrush:kf},Xf=[["wolf","wolf-denali.mp3",0,4.4],["wolf","wolf-denali.mp3",0,8.38],["pack","wolves-fws.ogg",0,28.3],["thrush","thrush-yosemite.ogg",0,99]],ug={wolf:{gain:.17,echo:.4,dulls:900},pack:{gain:.2,echo:.3,dulls:900},owl:{gain:.36,echo:.22,dulls:260},thrush:{gain:.26,echo:.3,dulls:240}};function qf(n,t=()=>1){let e=n.createBiquadFilter(),i=n.createGain(),r=n.createConvolver(),s=Math.random;e.type="lowpass",e.frequency.value=2e4,i.connect(e).connect(n.destination);let o=(T,_=Ra)=>{let v=n.createBuffer(T.length,T[0].length,_);return T.forEach((R,P)=>v.copyToChannel(R,P)),v},a=Object.fromEntries(["wind","streams","animals"].map(T=>[T,n.createGain()]));for(let T in a)a[T].connect(i);r.normalize=!1;let c=n.sampleRate;r.buffer=o([nh(c,s),nh(c,s)],c),r.connect(a.animals);let l=()=>{let T=n.createPanner();return T.panningModel="HRTF",T.rolloffFactor=0,T};function h(T,_,v,R=.06){let P=Zs(_,v),z=Math.hypot(P.x,P.y,P.z)||1,L=n.currentTime;T.positionX.setTargetAtTime(P.x/z,L,R),T.positionY.setTargetAtTime(P.y/z,L,R),T.positionZ.setTargetAtTime(P.z/z,L,R)}function u(T,_){let v=n.createBufferSource(),R=n.createGain();return v.buffer=o([T]),v.loop=!0,R.gain.value=0,v.connect(R).connect(_),v.start(0,s()*v.buffer.duration),R}let f=new Float32Array(Ra*9);for(let T=0;T<f.length;T++)f[T]=s()-.5;let d=[{type:"lowpass",hz:300,sway:.4,every:9.2},{type:"bandpass",hz:1150,sway:.35,every:6.1}].map(({type:T,hz:_,sway:v,every:R})=>{let P=n.createBiquadFilter(),z=n.createOscillator(),L=n.createGain();return P.type=T,P.frequency.value=_,P.Q.value=.5,z.frequency.value=1/R,L.gain.value=_*v,z.connect(L).connect(P.frequency),z.start(),P.connect(a.wind),u(f,P)}),g=[{flowing:!0,make:Gf,reach:38,gain:.5},{flowing:!1,make:Hf,reach:16,gain:.3}].map(T=>{let _=l();return _.connect(a.streams),{...T,p:_,level:u(T.make(Ra,s),_)}}),x={wolf:[],owl:[],thrush:[],pack:[]},m=[1,2,3].flatMap(()=>Object.keys(Wf));function p(){let T=m.shift();T&&(x[T].push(o([Wf[T](Ra,s)])),setTimeout(p,120))}p();function M(T,_,v){let R=T.sampleRate,P=Math.floor(_*R),z=Math.min(T.length-P,Math.floor(v*R)),L=new Float32Array(z),k=R*.12;for(let F=0;F<T.numberOfChannels;F++){let Y=T.getChannelData(F);for(let V=0;V<z;V++)L[V]+=Y[P+V]}Hr(L);for(let F=0;F<z;F++)L[F]*=Math.min(1,F/k,(z-1-F)/(k*3));return o([L],R)}let b={wolf:[],thrush:[],pack:[]};for(let T of new Set(Xf.map(_=>_[1])))fetch("sounds/"+T).then(_=>_.ok?_.arrayBuffer():Promise.reject(_.status)).then(_=>n.decodeAudioData(_)).then(_=>{for(let[v,R,P,z]of Xf)R===T&&b[v].push(M(_,P,z))}).catch(()=>{});let y=new Set;function A(T,_){let v=b[T.kind]?.length?b[T.kind]:x[T.kind].length?x[T.kind]:T.kind==="pack"?x.wolf:[];if(!v.length)return;let{gain:R,echo:P,dulls:z}=ug[T.kind],L=n.createBufferSource(),k=n.createBiquadFilter(),F=n.createGain(),Y=n.createGain(),V=l();L.buffer=v[Math.floor(T.at%1009/1009*v.length)],L.playbackRate.value=.94+.12*((T.seed*7+T.at%977/977)%1),k.type="lowpass",k.frequency.value=Math.max(900,9e3/(1+T.d/z)),F.gain.value=R*T.loud,Y.gain.value=R*T.loud*P*(.5+Math.min(1,T.d/900)),L.connect(k),k.connect(F).connect(V).connect(a.animals),k.connect(Y).connect(r);let nt={p:V,at:T};y.add(nt),h(V,_,T,.001),L.onended=()=>{y.delete(nt),V.disconnect(),Y.disconnect()},L.start()}let w=null,C=0;return{calling:y,real:b,draw(T,_){for(let{p:F,at:Y}of y)h(F,T,Y);let v=n.currentTime;for(let F in a)a[F].gain.setTargetAtTime(t(F),v,.08);if(v<C||n.state!=="running")return;C=v+.25,e.frequency.setTargetAtTime(T.under?420:2e4,v,.12),i.gain.setTargetAtTime(T.under?.5:1,v,.12);let R=tt(T.x,T.z),P=R>1?Ae(.42,.62,dn(T.x,T.z)):0,z=Ae(30,130,R);d[0].gain.setTargetAtTime(.12+.2*z,v,1.5),d[1].gain.setTargetAtTime(.012+.075*P+.06*z,v,1.5);let L=Cf(T.x,T.z);for(let F of g){let Y=L&&L.flowing===F.flowing?Math.max(0,1-L.distance/F.reach):0;if(F.level.gain.setTargetAtTime(F.gain*Y**1.7,v,.4),Y){let V=(L.bearing??0)*Math.PI/180,nt=Math.max(L.distance,.01);h(F.p,T,{x:T.x+Math.sin(V)*nt,y:(T.y??0)-1,z:T.z-Math.cos(V)*nt},.3)}}let k=Rf(_);if((w===null||k<w-1e3||k-w>4e3)&&(w=k-250),k>w){for(let F of Lf(w,k,T.x,T.z))A(F,T);w=k}}}}var fg=60,dg=n=>Math.max(0,Math.min(1,3.2/Math.max(n,3.2)))*Math.max(0,Math.min(1,(fg-n)/15)),Js=16e3;function pg(n,t=Js){let e=new DataView(new ArrayBuffer(44+n.length*2)),i=(r,s)=>[...s].forEach((o,a)=>e.setUint8(r+a,o.charCodeAt(0)));return i(0,"RIFF"),e.setUint32(4,36+n.length*2,!0),i(8,"WAVEfmt "),e.setUint32(16,16,!0),e.setUint16(20,1,!0),e.setUint16(22,1,!0),e.setUint32(24,t,!0),e.setUint32(28,t*2,!0),e.setUint16(32,2,!0),e.setUint16(34,16,!0),i(36,"data"),e.setUint32(40,n.length*2,!0),n.forEach((r,s)=>e.setInt16(44+s*2,Math.max(-1,Math.min(1,r))*32767,!0)),e.buffer}function mg(n,t=Js){if(n.length<t*.3)return!1;let e=Math.floor(t/20),i=0;for(let r=0;r+e<=n.length;r+=e){let s=0;for(let o=r;o<r+e;o++)s+=n[o]**2;Math.sqrt(s/e)>.008&&i++}return i>=4}function Yf(n,t=Js){let e=0,i=0;for(let r of n)e=Math.max(e,Math.abs(r)),i+=r*r;return{seconds:n.length/t,loud:Math.sqrt(i/(n.length||1)),peak:e}}function gg(n){let{peak:t}=Yf(n),e=t>.001?Math.min(20,.85/t):1;return e>1.05?n.map(i=>i*e):n}async function xg(n,{limit:t=4e3,every:e=40,enough:i=3,sleep:r=s=>new Promise(o=>setTimeout(o,s))}={}){let s=0;for(let o=0;o<t;o+=e){if(s=n().some(a=>a!==0)?s+1:0,s>=i)return!0;await r(e)}return!1}function Zf({say:n,toast:t,mark:e,loud:i=()=>1}){let r=new Map,s=new Map,o,a;function c(y,A){if(!o)return;let w=(s.get(y.id)||Promise.resolve()).then(()=>l(y,A)).catch(()=>{});s.set(y.id,w)}async function l(y,A){let w=await fetch("/trail/voice/"+encodeURIComponent(A));if(!w.ok)return;let C=await o.decodeAudioData(await w.arrayBuffer());if(o.state!=="running")return;let T=o.createBufferSource(),_=o.createGain(),v=o.createPanner();v.panningModel="HRTF",v.rolloffFactor=0,_.gain.value=0,T.buffer=C,T.connect(_).connect(v).connect(o.destination);let R={speaker:y,gain:_,side:v};r.set(A,R),h(R,.001),await new Promise(P=>{T.onended=P,T.start()}),r.delete(A),v.disconnect()}function h({speaker:y,gain:A,side:w},C=.08){if(!a)return;let T=y.at(),_=Zs(a,T),v=Math.hypot(_.x,_.y,_.z)||1,R=o.currentTime;A.gain.setTargetAtTime(1.1*i()*dg(v)*(a.under?.25:1),R,C),w.positionX.setTargetAtTime(_.x/v,R,C),w.positionY.setTargetAtTime(_.y/v,R,C),w.positionZ.setTargetAtTime(_.z/v,R,C)}let u;function f(y,A){let w=o?.state==="running"?o:u||=new AudioContext,C=w.createOscillator(),T=w.createGain(),_=w.currentTime;C.frequency.setValueAtTime(y,_),C.frequency.linearRampToValueAtTime(A,_+.07),T.gain.setValueAtTime(0,_),T.gain.linearRampToValueAtTime(.09,_+.008),T.gain.linearRampToValueAtTime(0,_+.08),C.connect(T).connect(w.destination),C.start(_),C.stop(_+.09)}let d=!1,g=!1,x="",m=null;async function p(){if(d||g)return;d=!0;let y;try{y=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:!0,noiseSuppression:!0,autoGainControl:!0}})}catch{return d=!1,t("The browser needs your OK to use the microphone")}let A=()=>y.getTracks().forEach(z=>z.stop());if(x=y.getAudioTracks()[0]?.label||"unnamed",!d)return A();e("One moment\u2026");let w=o||(u||=new AudioContext),C=w.createAnalyser(),T=w.createMediaStreamSource(y),_=new Float32Array(C.fftSize);await w.resume(),T.connect(C);let v=await xg(()=>d?(C.getFloatTimeDomainData(_),_):[1]);if(T.disconnect(),!d||!v){A(),e(""),d=!1,v||t("No sound from the microphone. Is it muted?");return}let R=new MediaRecorder(y),P=[];R.ondataavailable=z=>P.push(z.data),R.onstop=async()=>{A(),f(660,440),e(""),g=!0;try{await b(new Blob(P,{type:R.mimeType}))}catch{t("I couldn\u2019t catch that. Try once more, or press T to type")}g=!1,e("")},R.onstart=()=>{f(620,930),e("Listening \xB7 let go of V when you\u2019re done")},R.start(),m=R,setTimeout(()=>m===R&&M(),28e3)}function M(){d=!1;let y=m;m=null,y?.state==="recording"&&setTimeout(()=>y.state==="recording"&&y.stop(),400)}async function b(y){let A=o||new AudioContext,w=await A.decodeAudioData(await y.arrayBuffer());o||A.close();let C=new OfflineAudioContext(1,Math.max(1,Math.ceil(w.duration*Js)),Js),T=C.createBufferSource();T.buffer=w,T.connect(C.destination),T.start();let _=(await C.startRendering()).getChannelData(0),v=Yf(_);if(console.info("Microphone:",x,v.seconds.toFixed(1)+" s, loudness "+v.loud.toFixed(3)+", peak "+v.peak.toFixed(2)),!mg(_))return t("I didn\u2019t hear anything. Hold V while you talk");e("\u2026");let R=await fetch("/trail/hear",{method:"POST",headers:{"Content-Type":"audio/wav"},body:pg(gg(_))});if(R.status===404)return t("This shore has no ears yet. Press T to type");if(!R.ok)throw Error();let{text:P}=await R.json();for(;P;){let z=P.length<=200?P:P.slice(0,P.lastIndexOf(" ",200)+1||200);n(z.trim()),P=P.slice(z.length),P&&await new Promise(L=>setTimeout(L,700))}}return{press:p,release:M,heard:c,listen:y=>o=y,draw(y){a=y;for(let A of r.values())h(A)}}}var Md=0,zh=1,bd=2;var Oh=1,Sd=2,Kn=3,mi=0,en=1,Ie=2,vi=0,cr=1,Hi=2,Bh=3,kh=4,wd=5,Bi=100,Td=101,Ed=102,Ad=103,Cd=104,Rd=200,Id=201,Pd=202,Dd=203,ec=204,nc=205,Ld=206,Ud=207,Nd=208,Fd=209,zd=210,Od=211,Bd=212,kd=213,Vd=214,Ec=0,Ac=1,Cc=2,lr=3,Rc=4,Ic=5,Pc=6,Dc=7,Vh=0,Gd=1,Hd=2,Mi=0,Wd=1,Xd=2,qd=3,Yd=4,Zd=5,$d=6,Jd=7;var Gh=300,pr=301,mr=302,Lc=303,Uc=304,Io=306,cs=1e3,zi=1001,ic=1002,on=1003,Kd=1004;var Po=1005;var Ve=1006,Nc=1007;var Wi=1008,Do=1008,Ln=1009,Hh=1010,Wh=1011,_s=1012,Fc=1013,Xi=1014,Un=1015,vs=1016,zc=1017,Oc=1018,Ms=1020,Xh=35902,qh=35899,Yh=1021,Zh=1022,Tn=1023,ls=1026,bs=1027,Bc=1028,kc=1029,$h=1030,Vc=1031;var Gc=1033,Lo=33776,Uo=33777,No=33778,Fo=33779,Hc=35840,Wc=35841,Xc=35842,qc=35843,Yc=36196,Zc=37492,$c=37496,Jc=37808,Kc=37809,jc=37810,Qc=37811,tl=37812,el=37813,nl=37814,il=37815,rl=37816,sl=37817,ol=37818,al=37819,cl=37820,ll=37821,hl=36492,ul=36494,fl=36495,dl=36283,pl=36284,ml=36285,gl=36286;var ao=2300,rc=2301,tc=2302,Rh=2400,Ih=2401,Ph=2402;var jd=3200,Qd=3201;var Jh=0,tp=1,Nn="",je="srgb",hr="srgb-linear",co="linear",re="srgb";var ar=7680;var Dh=519,ep=512,np=513,ip=514,Kh=515,rp=516,sp=517,op=518,ap=519,sc=35044;var jh="300 es",Pn=2e3,lo=2001;var gi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let r=i[t];if(r!==void 0){let s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,t);t.target=null}}},qe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ih=Math.PI/180,oc=180/Math.PI;function Oi(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(qe[n&255]+qe[n>>8&255]+qe[n>>16&255]+qe[n>>24&255]+"-"+qe[t&255]+qe[t>>8&255]+"-"+qe[t>>16&15|64]+qe[t>>24&255]+"-"+qe[e&63|128]+qe[e>>8&255]+"-"+qe[e>>16&255]+qe[e>>24&255]+qe[i&255]+qe[i>>8&255]+qe[i>>16&255]+qe[i>>24&255]).toLowerCase()}function qt(n,t,e){return Math.max(t,Math.min(e,n))}function yg(n,t){return(n%t+t)%t}function rh(n,t,e){return(1-e)*n+e*t}function qn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function le(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Ut=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6],this.y=r[1]*e+r[4]*i+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=qt(this.x,t.x,e.x),this.y=qt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=qt(this.x,t,e),this.y=qt(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(qt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(qt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),r=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*i-o*r+t.x,this.y=s*r+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},gn=class{constructor(t=0,e=0,i=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=r}static slerpFlat(t,e,i,r,s,o,a){let c=i[r+0],l=i[r+1],h=i[r+2],u=i[r+3],f=s[o+0],d=s[o+1],g=s[o+2],x=s[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=x;return}if(u!==x||c!==f||l!==d||h!==g){let m=1-a,p=c*f+l*d+h*g+u*x,M=p>=0?1:-1,b=1-p*p;if(b>Number.EPSILON){let A=Math.sqrt(b),w=Math.atan2(A,p*M);m=Math.sin(m*w)/A,a=Math.sin(a*w)/A}let y=a*M;if(c=c*m+f*y,l=l*m+d*y,h=h*m+g*y,u=u*m+x*y,m===1-a){let A=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=A,l*=A,h*=A,u*=A}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,r,s,o){let a=i[r],c=i[r+1],l=i[r+2],h=i[r+3],u=s[o],f=s[o+1],d=s[o+2],g=s[o+3];return t[e]=a*g+h*u+c*d-l*f,t[e+1]=c*g+h*f+l*u-a*d,t[e+2]=l*g+h*d+a*f-c*u,t[e+3]=h*g-a*u-c*f-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,r){return this._x=t,this._y=e,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,r=t._y,s=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(r/2),u=a(s/2),f=c(i/2),d=c(r/2),g=c(s/2);switch(o){case"XYZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"YZX":this._x=f*h*u+l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u-f*d*g;break;case"XZY":this._x=f*h*u-l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,r=Math.sin(i);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],r=e[4],s=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],f=i+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(s-l)*d,this._z=(o-r)*d}else if(i>a&&i>u){let d=2*Math.sqrt(1+i-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(r+o)/d,this._z=(s+l)/d}else if(a>u){let d=2*Math.sqrt(1+a-i-u);this._w=(s-l)/d,this._x=(r+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-i-a);this._w=(o-r)/d,this._x=(s+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(qt(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let r=Math.min(1,e/i);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,r=t._y,s=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+o*a+r*l-s*c,this._y=r*h+o*c+s*a-i*l,this._z=s*h+o*l+i*c-r*a,this._w=o*h-i*a-r*c-s*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,r=this._y,s=this._z,o=this._w,a=o*t._w+i*t._x+r*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*i+e*this._x,this._y=d*r+e*this._y,this._z=d*s+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,f=Math.sin(e*h)/l;return this._w=o*u+this._w*f,this._x=i*u+this._x*f,this._y=r*u+this._y*f,this._z=s*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion($f.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion($f.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6]*r,this.y=s[1]*e+s[4]*i+s[7]*r,this.z=s[2]*e+s[5]*i+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,r=this.z,s=t.elements,o=1/(s[3]*e+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*e+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*e+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,r=this.z,s=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*r-a*i),h=2*(a*e-s*r),u=2*(s*i-o*e);return this.x=e+c*l+o*u-a*h,this.y=i+c*h+a*l-s*u,this.z=r+c*u+s*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*i+s[8]*r,this.y=s[1]*e+s[5]*i+s[9]*r,this.z=s[2]*e+s[6]*i+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=qt(this.x,t.x,e.x),this.y=qt(this.y,t.y,e.y),this.z=qt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=qt(this.x,t,e),this.y=qt(this.y,t,e),this.z=qt(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(qt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,r=t.y,s=t.z,o=e.x,a=e.y,c=e.z;return this.x=r*c-s*a,this.y=s*o-i*c,this.z=i*a-r*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return sh.copy(this).projectOnVector(t),this.sub(sh)}reflect(t){return this.sub(sh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(qt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,r=this.z-t.z;return e*e+i*i+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let r=Math.sin(e)*t;return this.x=r*Math.sin(i),this.y=Math.cos(e)*t,this.z=r*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},sh=new U,$f=new gn,Ot=class n{constructor(t,e,i,r,s,o,a,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,r,s,o,a,c,l)}set(t,e,i,r,s,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=r,h[2]=a,h[3]=e,h[4]=s,h[5]=c,h[6]=i,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,r=e.elements,s=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],h=i[4],u=i[7],f=i[2],d=i[5],g=i[8],x=r[0],m=r[3],p=r[6],M=r[1],b=r[4],y=r[7],A=r[2],w=r[5],C=r[8];return s[0]=o*x+a*M+c*A,s[3]=o*m+a*b+c*w,s[6]=o*p+a*y+c*C,s[1]=l*x+h*M+u*A,s[4]=l*m+h*b+u*w,s[7]=l*p+h*y+u*C,s[2]=f*x+d*M+g*A,s[5]=f*m+d*b+g*w,s[8]=f*p+d*y+g*C,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-i*s*h+i*a*c+r*s*l-r*o*c}invert(){let t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,f=a*c-h*s,d=l*s-o*c,g=e*u+i*f+r*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=u*x,t[1]=(r*l-h*i)*x,t[2]=(a*i-r*o)*x,t[3]=f*x,t[4]=(h*e-r*c)*x,t[5]=(r*s-a*e)*x,t[6]=d*x,t[7]=(i*c-l*e)*x,t[8]=(o*e-i*s)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,r,s,o,a){let c=Math.cos(s),l=Math.sin(s);return this.set(i*c,i*l,-i*(c*o+l*a)+o+t,-r*l,r*c,-r*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(oh.makeScale(t,e)),this}rotate(t){return this.premultiply(oh.makeRotation(-t)),this}translate(t,e){return this.premultiply(oh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let r=0;r<9;r++)if(e[r]!==i[r])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},oh=new Ot;function Qh(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function ho(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function cp(){let n=ho("canvas");return n.style.display="block",n}var Jf={};function hs(n){n in Jf||(Jf[n]=!0,console.warn(n))}function lp(n,t,e){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:i()}}setTimeout(s,e)})}var Kf=new Ot().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),jf=new Ot().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function _g(){let n={enabled:!0,workingColorSpace:hr,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===re&&(r.r=pi(r.r),r.g=pi(r.g),r.b=pi(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===re&&(r.r=as(r.r),r.g=as(r.g),r.b=as(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Nn?co:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return hs("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return hs("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(r,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[hr]:{primaries:t,whitePoint:i,transfer:co,toXYZ:Kf,fromXYZ:jf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:je},outputColorSpaceConfig:{drawingBufferColorSpace:je}},[je]:{primaries:t,whitePoint:i,transfer:re,toXYZ:Kf,fromXYZ:jf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:je}}}),n}var Jt=_g();function pi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function as(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Wr,ac=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Wr===void 0&&(Wr=ho("canvas")),Wr.width=t.width,Wr.height=t.height;let r=Wr.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),i=Wr}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ho("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let r=i.getImageData(0,0,t.width,t.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=pi(s[o]/255)*255;return i.putImageData(r,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(pi(e[i]/255)*255):e[i]=pi(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},vg=0,us=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:vg++}),this.uuid=Oi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(ah(r[o].image)):s.push(ah(r[o]))}else s=ah(r);i.url=s}return e||(t.images[this.uuid]=i),i}};function ah(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?ac.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Mg=0,ch=new U,Qe=class n extends gi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=zi,r=zi,s=Ve,o=Wi,a=Tn,c=Ln,l=n.DEFAULT_ANISOTROPY,h=Nn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Mg++}),this.uuid=Oi(),this.name="",this.source=new us(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Ut(0,0),this.repeat=new Ut(1,1),this.center=new Ut(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ot,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(ch).x}get height(){return this.source.getSize(ch).y}get depth(){return this.source.getSize(ch).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Gh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case cs:t.x=t.x-Math.floor(t.x);break;case zi:t.x=t.x<0?0:1;break;case ic:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case cs:t.y=t.y-Math.floor(t.y);break;case zi:t.y=t.y<0?0:1;break;case ic:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Qe.DEFAULT_IMAGE=null;Qe.DEFAULT_MAPPING=Gh;Qe.DEFAULT_ANISOTROPY=1;var Qt=class n{constructor(t=0,e=0,i=0,r=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,r){return this.x=t,this.y=e,this.z=i,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,r=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*e+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*e+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*e+o[7]*i+o[11]*r+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,r,s,c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],g=c[9],x=c[2],m=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(l+1)/2,y=(d+1)/2,A=(p+1)/2,w=(h+f)/4,C=(u+x)/4,T=(g+m)/4;return b>y&&b>A?b<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(b),r=w/i,s=C/i):y>A?y<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(y),i=w/r,s=T/r):A<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(A),i=C/s,r=T/s),this.set(i,r,s,e),this}let M=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(u-x)/M,this.z=(f-h)/M,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=qt(this.x,t.x,e.x),this.y=qt(this.y,t.y,e.y),this.z=qt(this.z,t.z,e.z),this.w=qt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=qt(this.x,t,e),this.y=qt(this.y,t,e),this.z=qt(this.z,t,e),this.w=qt(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(qt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},cc=class extends gi{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ve,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Qt(0,0,t,e),this.scissorTest=!1,this.viewport=new Qt(0,0,t,e);let r={width:t,height:e,depth:i.depth},s=new Qe(r);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){let e={minFilter:Ve,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=t,this.textures[r].image.height=e,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let r=Object.assign({},t.textures[e].image);this.textures[e].source=new us(r)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},wn=class extends cc{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},uo=class extends Qe{constructor(t=null,e=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:r},this.magFilter=on,this.minFilter=on,this.wrapR=zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var lc=class extends Qe{constructor(t=null,e=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:r},this.magFilter=on,this.minFilter=on,this.wrapR=zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Yn=class{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Cn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Cn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Cn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let s=i.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Cn):Cn.fromBufferAttribute(s,o),Cn.applyMatrix4(t.matrixWorld),this.expandByPoint(Cn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ia.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ia.copy(i.boundingBox)),Ia.applyMatrix4(t.matrixWorld),this.union(Ia)}let r=t.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Cn),Cn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ks),Pa.subVectors(this.max,Ks),Xr.subVectors(t.a,Ks),qr.subVectors(t.b,Ks),Yr.subVectors(t.c,Ks),Pi.subVectors(qr,Xr),Di.subVectors(Yr,qr),ir.subVectors(Xr,Yr);let e=[0,-Pi.z,Pi.y,0,-Di.z,Di.y,0,-ir.z,ir.y,Pi.z,0,-Pi.x,Di.z,0,-Di.x,ir.z,0,-ir.x,-Pi.y,Pi.x,0,-Di.y,Di.x,0,-ir.y,ir.x,0];return!lh(e,Xr,qr,Yr,Pa)||(e=[1,0,0,0,1,0,0,0,1],!lh(e,Xr,qr,Yr,Pa))?!1:(Da.crossVectors(Pi,Di),e=[Da.x,Da.y,Da.z],lh(e,Xr,qr,Yr,Pa))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Cn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Cn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ci[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ci[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ci[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ci[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ci[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ci[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ci[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ci[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ci),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ci=[new U,new U,new U,new U,new U,new U,new U,new U],Cn=new U,Ia=new Yn,Xr=new U,qr=new U,Yr=new U,Pi=new U,Di=new U,ir=new U,Ks=new U,Pa=new U,Da=new U,rr=new U;function lh(n,t,e,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){rr.fromArray(n,s);let a=r.x*Math.abs(rr.x)+r.y*Math.abs(rr.y)+r.z*Math.abs(rr.z),c=t.dot(rr),l=e.dot(rr),h=i.dot(rr);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var bg=new Yn,js=new U,hh=new U,xi=class{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):bg.setFromPoints(t).getCenter(i);let r=0;for(let s=0,o=t.length;s<o;s++)r=Math.max(r,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;js.subVectors(t,this.center);let e=js.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),r=(i-this.radius)*.5;this.center.addScaledVector(js,r/i),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(hh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(js.copy(t.center).add(hh)),this.expandByPoint(js.copy(t.center).sub(hh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},li=new U,uh=new U,La=new U,Li=new U,fh=new U,Ua=new U,dh=new U,fo=class{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,li)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=li.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(li.copy(this.origin).addScaledVector(this.direction,e),li.distanceToSquared(t))}distanceSqToSegment(t,e,i,r){uh.copy(t).add(e).multiplyScalar(.5),La.copy(e).sub(t).normalize(),Li.copy(this.origin).sub(uh);let s=t.distanceTo(e)*.5,o=-this.direction.dot(La),a=Li.dot(this.direction),c=-Li.dot(La),l=Li.lengthSq(),h=Math.abs(1-o*o),u,f,d,g;if(h>0)if(u=o*c-a,f=o*a-c,g=s*h,u>=0)if(f>=-g)if(f<=g){let x=1/h;u*=x,f*=x,d=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f=-s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-g?(u=Math.max(0,-(-o*s+a)),f=u>0?-s:Math.min(Math.max(-s,-c),s),d=-u*u+f*(f+2*c)+l):f<=g?(u=0,f=Math.min(Math.max(-s,-c),s),d=f*(f+2*c)+l):(u=Math.max(0,-(o*s+a)),f=u>0?s:Math.min(Math.max(-s,-c),s),d=-u*u+f*(f+2*c)+l);else f=o>0?-s:s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(uh).addScaledVector(La,f),d}intersectSphere(t,e){li.subVectors(t.center,this.origin);let i=li.dot(this.direction),r=li.dot(li)-i*i,s=t.radius*t.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,r,s,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(i=(t.min.x-f.x)*l,r=(t.max.x-f.x)*l):(i=(t.max.x-f.x)*l,r=(t.min.x-f.x)*l),h>=0?(s=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(s=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),u>=0?(a=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),i>c||a>r)||((a>i||i!==i)&&(i=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(i>=0?i:r,e)}intersectsBox(t){return this.intersectBox(t,li)!==null}intersectTriangle(t,e,i,r,s){fh.subVectors(e,t),Ua.subVectors(i,t),dh.crossVectors(fh,Ua);let o=this.direction.dot(dh),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Li.subVectors(this.origin,t);let c=a*this.direction.dot(Ua.crossVectors(Li,Ua));if(c<0)return null;let l=a*this.direction.dot(fh.cross(Li));if(l<0||c+l>o)return null;let h=-a*Li.dot(dh);return h<0?null:this.at(h/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},de=class n{constructor(t,e,i,r,s,o,a,c,l,h,u,f,d,g,x,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,r,s,o,a,c,l,h,u,f,d,g,x,m)}set(t,e,i,r,s,o,a,c,l,h,u,f,d,g,x,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=r,p[1]=s,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,r=1/Zr.setFromMatrixColumn(t,0).length(),s=1/Zr.setFromMatrixColumn(t,1).length(),o=1/Zr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*r,e[1]=i[1]*r,e[2]=i[2]*r,e[3]=0,e[4]=i[4]*s,e[5]=i[5]*s,e[6]=i[6]*s,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,r=t.y,s=t.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(r),l=Math.sin(r),h=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){let f=o*h,d=o*u,g=a*h,x=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=d+g*l,e[5]=f-x*l,e[9]=-a*c,e[2]=x-f*l,e[6]=g+d*l,e[10]=o*c}else if(t.order==="YXZ"){let f=c*h,d=c*u,g=l*h,x=l*u;e[0]=f+x*a,e[4]=g*a-d,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-g,e[6]=x+f*a,e[10]=o*c}else if(t.order==="ZXY"){let f=c*h,d=c*u,g=l*h,x=l*u;e[0]=f-x*a,e[4]=-o*u,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*h,e[9]=x-f*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let f=o*h,d=o*u,g=a*h,x=a*u;e[0]=c*h,e[4]=g*l-d,e[8]=f*l+x,e[1]=c*u,e[5]=x*l+f,e[9]=d*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let f=o*c,d=o*l,g=a*c,x=a*l;e[0]=c*h,e[4]=x-f*u,e[8]=g*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=d*u+g,e[10]=f-x*u}else if(t.order==="XZY"){let f=o*c,d=o*l,g=a*c,x=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=f*u+x,e[5]=o*h,e[9]=d*u-g,e[2]=g*u-d,e[6]=a*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Sg,t,wg)}lookAt(t,e,i){let r=this.elements;return pn.subVectors(t,e),pn.lengthSq()===0&&(pn.z=1),pn.normalize(),Ui.crossVectors(i,pn),Ui.lengthSq()===0&&(Math.abs(i.z)===1?pn.x+=1e-4:pn.z+=1e-4,pn.normalize(),Ui.crossVectors(i,pn)),Ui.normalize(),Na.crossVectors(pn,Ui),r[0]=Ui.x,r[4]=Na.x,r[8]=pn.x,r[1]=Ui.y,r[5]=Na.y,r[9]=pn.y,r[2]=Ui.z,r[6]=Na.z,r[10]=pn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,r=e.elements,s=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],h=i[1],u=i[5],f=i[9],d=i[13],g=i[2],x=i[6],m=i[10],p=i[14],M=i[3],b=i[7],y=i[11],A=i[15],w=r[0],C=r[4],T=r[8],_=r[12],v=r[1],R=r[5],P=r[9],z=r[13],L=r[2],k=r[6],F=r[10],Y=r[14],V=r[3],nt=r[7],lt=r[11],xt=r[15];return s[0]=o*w+a*v+c*L+l*V,s[4]=o*C+a*R+c*k+l*nt,s[8]=o*T+a*P+c*F+l*lt,s[12]=o*_+a*z+c*Y+l*xt,s[1]=h*w+u*v+f*L+d*V,s[5]=h*C+u*R+f*k+d*nt,s[9]=h*T+u*P+f*F+d*lt,s[13]=h*_+u*z+f*Y+d*xt,s[2]=g*w+x*v+m*L+p*V,s[6]=g*C+x*R+m*k+p*nt,s[10]=g*T+x*P+m*F+p*lt,s[14]=g*_+x*z+m*Y+p*xt,s[3]=M*w+b*v+y*L+A*V,s[7]=M*C+b*R+y*k+A*nt,s[11]=M*T+b*P+y*F+A*lt,s[15]=M*_+b*z+y*Y+A*xt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],r=t[8],s=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],d=t[14],g=t[3],x=t[7],m=t[11],p=t[15];return g*(+s*c*u-r*l*u-s*a*f+i*l*f+r*a*d-i*c*d)+x*(+e*c*d-e*l*f+s*o*f-r*o*d+r*l*h-s*c*h)+m*(+e*l*u-e*a*d-s*o*u+i*o*d+s*a*h-i*l*h)+p*(-r*a*h-e*c*u+e*a*f+r*o*u-i*o*f+i*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],d=t[11],g=t[12],x=t[13],m=t[14],p=t[15],M=u*m*l-x*f*l+x*c*d-a*m*d-u*c*p+a*f*p,b=g*f*l-h*m*l-g*c*d+o*m*d+h*c*p-o*f*p,y=h*x*l-g*u*l+g*a*d-o*x*d-h*a*p+o*u*p,A=g*u*c-h*x*c-g*a*f+o*x*f+h*a*m-o*u*m,w=e*M+i*b+r*y+s*A;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/w;return t[0]=M*C,t[1]=(x*f*s-u*m*s-x*r*d+i*m*d+u*r*p-i*f*p)*C,t[2]=(a*m*s-x*c*s+x*r*l-i*m*l-a*r*p+i*c*p)*C,t[3]=(u*c*s-a*f*s-u*r*l+i*f*l+a*r*d-i*c*d)*C,t[4]=b*C,t[5]=(h*m*s-g*f*s+g*r*d-e*m*d-h*r*p+e*f*p)*C,t[6]=(g*c*s-o*m*s-g*r*l+e*m*l+o*r*p-e*c*p)*C,t[7]=(o*f*s-h*c*s+h*r*l-e*f*l-o*r*d+e*c*d)*C,t[8]=y*C,t[9]=(g*u*s-h*x*s-g*i*d+e*x*d+h*i*p-e*u*p)*C,t[10]=(o*x*s-g*a*s+g*i*l-e*x*l-o*i*p+e*a*p)*C,t[11]=(h*a*s-o*u*s-h*i*l+e*u*l+o*i*d-e*a*d)*C,t[12]=A*C,t[13]=(h*x*r-g*u*r+g*i*f-e*x*f-h*i*m+e*u*m)*C,t[14]=(g*a*r-o*x*r-g*i*c+e*x*c+o*i*m-e*a*m)*C,t[15]=(o*u*r-h*a*r+h*i*c-e*u*c-o*i*f+e*a*f)*C,this}scale(t){let e=this.elements,i=t.x,r=t.y,s=t.z;return e[0]*=i,e[4]*=r,e[8]*=s,e[1]*=i,e[5]*=r,e[9]*=s,e[2]*=i,e[6]*=r,e[10]*=s,e[3]*=i,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,r))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),r=Math.sin(e),s=1-i,o=t.x,a=t.y,c=t.z,l=s*o,h=s*a;return this.set(l*o+i,l*a-r*c,l*c+r*a,0,l*a+r*c,h*a+i,h*c-r*o,0,l*c-r*a,h*c+r*o,s*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,r,s,o){return this.set(1,i,s,0,t,1,o,0,e,r,1,0,0,0,0,1),this}compose(t,e,i){let r=this.elements,s=e._x,o=e._y,a=e._z,c=e._w,l=s+s,h=o+o,u=a+a,f=s*l,d=s*h,g=s*u,x=o*h,m=o*u,p=a*u,M=c*l,b=c*h,y=c*u,A=i.x,w=i.y,C=i.z;return r[0]=(1-(x+p))*A,r[1]=(d+y)*A,r[2]=(g-b)*A,r[3]=0,r[4]=(d-y)*w,r[5]=(1-(f+p))*w,r[6]=(m+M)*w,r[7]=0,r[8]=(g+b)*C,r[9]=(m-M)*C,r[10]=(1-(f+x))*C,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,i){let r=this.elements,s=Zr.set(r[0],r[1],r[2]).length(),o=Zr.set(r[4],r[5],r[6]).length(),a=Zr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),t.x=r[12],t.y=r[13],t.z=r[14],Rn.copy(this);let l=1/s,h=1/o,u=1/a;return Rn.elements[0]*=l,Rn.elements[1]*=l,Rn.elements[2]*=l,Rn.elements[4]*=h,Rn.elements[5]*=h,Rn.elements[6]*=h,Rn.elements[8]*=u,Rn.elements[9]*=u,Rn.elements[10]*=u,e.setFromRotationMatrix(Rn),i.x=s,i.y=o,i.z=a,this}makePerspective(t,e,i,r,s,o,a=Pn,c=!1){let l=this.elements,h=2*s/(e-t),u=2*s/(i-r),f=(e+t)/(e-t),d=(i+r)/(i-r),g,x;if(c)g=s/(o-s),x=o*s/(o-s);else if(a===Pn)g=-(o+s)/(o-s),x=-2*o*s/(o-s);else if(a===lo)g=-o/(o-s),x=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,r,s,o,a=Pn,c=!1){let l=this.elements,h=2/(e-t),u=2/(i-r),f=-(e+t)/(e-t),d=-(i+r)/(i-r),g,x;if(c)g=1/(o-s),x=o/(o-s);else if(a===Pn)g=-2/(o-s),x=-(o+s)/(o-s);else if(a===lo)g=-1/(o-s),x=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let r=0;r<16;r++)if(e[r]!==i[r])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Zr=new U,Rn=new de,Sg=new U(0,0,0),wg=new U(1,1,1),Ui=new U,Na=new U,pn=new U,Qf=new de,td=new gn,Dn=class n{constructor(t=0,e=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,r=this._order){return this._x=t,this._y=e,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let r=t.elements,s=r[0],o=r[4],a=r[8],c=r[1],l=r[5],h=r[9],u=r[2],f=r[6],d=r[10];switch(e){case"XYZ":this._y=Math.asin(qt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-qt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(qt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-qt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(qt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-qt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Qf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Qf,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return td.setFromEuler(this),this.setFromQuaternion(td,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Dn.DEFAULT_ORDER="XYZ";var po=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Tg=0,ed=new U,$r=new gn,hi=new de,Fa=new U,Qs=new U,Eg=new U,Ag=new gn,nd=new U(1,0,0),id=new U(0,1,0),rd=new U(0,0,1),sd={type:"added"},Cg={type:"removed"},Jr={type:"childadded",child:null},ph={type:"childremoved",child:null},ge=class n extends gi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Tg++}),this.uuid=Oi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new U,e=new Dn,i=new gn,r=new U(1,1,1);function s(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new de},normalMatrix:{value:new Ot}}),this.matrix=new de,this.matrixWorld=new de,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new po,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return $r.setFromAxisAngle(t,e),this.quaternion.multiply($r),this}rotateOnWorldAxis(t,e){return $r.setFromAxisAngle(t,e),this.quaternion.premultiply($r),this}rotateX(t){return this.rotateOnAxis(nd,t)}rotateY(t){return this.rotateOnAxis(id,t)}rotateZ(t){return this.rotateOnAxis(rd,t)}translateOnAxis(t,e){return ed.copy(t).applyQuaternion(this.quaternion),this.position.add(ed.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(nd,t)}translateY(t){return this.translateOnAxis(id,t)}translateZ(t){return this.translateOnAxis(rd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(hi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Fa.copy(t):Fa.set(t,e,i);let r=this.parent;this.updateWorldMatrix(!0,!1),Qs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?hi.lookAt(Qs,Fa,this.up):hi.lookAt(Fa,Qs,this.up),this.quaternion.setFromRotationMatrix(hi),r&&(hi.extractRotation(r.matrixWorld),$r.setFromRotationMatrix(hi),this.quaternion.premultiply($r.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(sd),Jr.child=t,this.dispatchEvent(Jr),Jr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Cg),ph.child=t,this.dispatchEvent(ph),ph.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),hi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),hi.multiply(t.parent.matrixWorld)),t.applyMatrix4(hi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(sd),Jr.child=t,this.dispatchEvent(Jr),Jr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,r=this.children.length;i<r;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qs,t,Eg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qs,Ag,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(t),r.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];s(t.shapes,u)}else s(t.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(t.materials,this.material[c]));r.material=a}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];r.animations.push(s(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=r,i;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let r=t.children[i];this.add(r.clone())}return this}};ge.DEFAULT_UP=new U(0,1,0);ge.DEFAULT_MATRIX_AUTO_UPDATE=!0;ge.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var In=new U,ui=new U,mh=new U,fi=new U,Kr=new U,jr=new U,od=new U,gh=new U,xh=new U,yh=new U,_h=new Qt,vh=new Qt,Mh=new Qt,di=class n{constructor(t=new U,e=new U,i=new U){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,r){r.subVectors(i,e),In.subVectors(t,e),r.cross(In);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,i,r,s){In.subVectors(r,e),ui.subVectors(i,e),mh.subVectors(t,e);let o=In.dot(In),a=In.dot(ui),c=In.dot(mh),l=ui.dot(ui),h=ui.dot(mh),u=o*l-a*a;if(u===0)return s.set(0,0,0),null;let f=1/u,d=(l*c-a*h)*f,g=(o*h-a*c)*f;return s.set(1-d-g,g,d)}static containsPoint(t,e,i,r){return this.getBarycoord(t,e,i,r,fi)===null?!1:fi.x>=0&&fi.y>=0&&fi.x+fi.y<=1}static getInterpolation(t,e,i,r,s,o,a,c){return this.getBarycoord(t,e,i,r,fi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,fi.x),c.addScaledVector(o,fi.y),c.addScaledVector(a,fi.z),c)}static getInterpolatedAttribute(t,e,i,r,s,o){return _h.setScalar(0),vh.setScalar(0),Mh.setScalar(0),_h.fromBufferAttribute(t,e),vh.fromBufferAttribute(t,i),Mh.fromBufferAttribute(t,r),o.setScalar(0),o.addScaledVector(_h,s.x),o.addScaledVector(vh,s.y),o.addScaledVector(Mh,s.z),o}static isFrontFacing(t,e,i,r){return In.subVectors(i,e),ui.subVectors(t,e),In.cross(ui).dot(r)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,r){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,i,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return In.subVectors(this.c,this.b),ui.subVectors(this.a,this.b),In.cross(ui).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,r,s){return n.getInterpolation(t,this.a,this.b,this.c,e,i,r,s)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,r=this.b,s=this.c,o,a;Kr.subVectors(r,i),jr.subVectors(s,i),gh.subVectors(t,i);let c=Kr.dot(gh),l=jr.dot(gh);if(c<=0&&l<=0)return e.copy(i);xh.subVectors(t,r);let h=Kr.dot(xh),u=jr.dot(xh);if(h>=0&&u<=h)return e.copy(r);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(i).addScaledVector(Kr,o);yh.subVectors(t,s);let d=Kr.dot(yh),g=jr.dot(yh);if(g>=0&&d<=g)return e.copy(s);let x=d*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(i).addScaledVector(jr,a);let m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return od.subVectors(s,r),a=(u-h)/(u-h+(d-g)),e.copy(r).addScaledVector(od,a);let p=1/(m+x+f);return o=x*p,a=f*p,e.copy(i).addScaledVector(Kr,o).addScaledVector(jr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},hp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ni={h:0,s:0,l:0},za={h:0,s:0,l:0};function bh(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Tt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=je){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Jt.colorSpaceToWorking(this,e),this}setRGB(t,e,i,r=Jt.workingColorSpace){return this.r=t,this.g=e,this.b=i,Jt.colorSpaceToWorking(this,r),this}setHSL(t,e,i,r=Jt.workingColorSpace){if(t=yg(t,1),e=qt(e,0,1),i=qt(i,0,1),e===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+e):i+e-i*e,o=2*i-s;this.r=bh(o,s,t+1/3),this.g=bh(o,s,t),this.b=bh(o,s,t-1/3)}return Jt.colorSpaceToWorking(this,r),this}setStyle(t,e=je){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=je){let i=hp[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=pi(t.r),this.g=pi(t.g),this.b=pi(t.b),this}copyLinearToSRGB(t){return this.r=as(t.r),this.g=as(t.g),this.b=as(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=je){return Jt.workingToColorSpace(Ye.copy(this),t),Math.round(qt(Ye.r*255,0,255))*65536+Math.round(qt(Ye.g*255,0,255))*256+Math.round(qt(Ye.b*255,0,255))}getHexString(t=je){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Jt.workingColorSpace){Jt.workingToColorSpace(Ye.copy(this),e);let i=Ye.r,r=Ye.g,s=Ye.b,o=Math.max(i,r,s),a=Math.min(i,r,s),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case i:c=(r-s)/u+(r<s?6:0);break;case r:c=(s-i)/u+2;break;case s:c=(i-r)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=Jt.workingColorSpace){return Jt.workingToColorSpace(Ye.copy(this),e),t.r=Ye.r,t.g=Ye.g,t.b=Ye.b,t}getStyle(t=je){Jt.workingToColorSpace(Ye.copy(this),t);let e=Ye.r,i=Ye.g,r=Ye.b;return t!==je?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(t,e,i){return this.getHSL(Ni),this.setHSL(Ni.h+t,Ni.s+e,Ni.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Ni),t.getHSL(za);let i=rh(Ni.h,za.h,e),r=rh(Ni.s,za.s,e),s=rh(Ni.l,za.l,e);return this.setHSL(i,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*i+s[6]*r,this.g=s[1]*e+s[4]*i+s[7]*r,this.b=s[2]*e+s[5]*i+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ye=new Tt;Tt.NAMES=hp;var Rg=0,Zn=class extends gi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Rg++}),this.uuid=Oi(),this.name="",this.type="Material",this.blending=cr,this.side=mi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ec,this.blendDst=nc,this.blendEquation=Bi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Tt(0,0,0),this.blendAlpha=0,this.depthFunc=lr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Dh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ar,this.stencilZFail=ar,this.stencilZPass=ar,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==cr&&(i.blending=this.blending),this.side!==mi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==ec&&(i.blendSrc=this.blendSrc),this.blendDst!==nc&&(i.blendDst=this.blendDst),this.blendEquation!==Bi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==lr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Dh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ar&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ar&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ar&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let o=[];for(let a in s){let c=s[a];delete c.metadata,o.push(c)}return o}if(e){let s=r(t.textures),o=r(t.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let r=e.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=e[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},an=class extends Zn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Tt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Dn,this.combine=Vh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var De=new U,Oa=new Ut,Ig=0,pe=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ig++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=sc,this.updateRanges=[],this.gpuType=Un,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[i+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Oa.fromBufferAttribute(this,e),Oa.applyMatrix3(t),this.setXY(e,Oa.x,Oa.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)De.fromBufferAttribute(this,e),De.applyMatrix3(t),this.setXYZ(e,De.x,De.y,De.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)De.fromBufferAttribute(this,e),De.applyMatrix4(t),this.setXYZ(e,De.x,De.y,De.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)De.fromBufferAttribute(this,e),De.applyNormalMatrix(t),this.setXYZ(e,De.x,De.y,De.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)De.fromBufferAttribute(this,e),De.transformDirection(t),this.setXYZ(e,De.x,De.y,De.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=qn(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=le(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=qn(e,this.array)),e}setX(t,e){return this.normalized&&(e=le(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=qn(e,this.array)),e}setY(t,e){return this.normalized&&(e=le(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=qn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=le(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=qn(e,this.array)),e}setW(t,e){return this.normalized&&(e=le(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=le(e,this.array),i=le(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,r){return t*=this.itemSize,this.normalized&&(e=le(e,this.array),i=le(i,this.array),r=le(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this}setXYZW(t,e,i,r,s){return t*=this.itemSize,this.normalized&&(e=le(e,this.array),i=le(i,this.array),r=le(r,this.array),s=le(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==sc&&(t.usage=this.usage),t}};var mo=class extends pe{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var go=class extends pe{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Wt=class extends pe{constructor(t,e,i){super(new Float32Array(t),e,i)}},Pg=0,Sn=new de,Sh=new ge,Qr=new U,mn=new Yn,to=new Yn,Be=new U,he=class n extends gi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Pg++}),this.uuid=Oi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Qh(t)?go:mo)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new Ot().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Sn.makeRotationFromQuaternion(t),this.applyMatrix4(Sn),this}rotateX(t){return Sn.makeRotationX(t),this.applyMatrix4(Sn),this}rotateY(t){return Sn.makeRotationY(t),this.applyMatrix4(Sn),this}rotateZ(t){return Sn.makeRotationZ(t),this.applyMatrix4(Sn),this}translate(t,e,i){return Sn.makeTranslation(t,e,i),this.applyMatrix4(Sn),this}scale(t,e,i){return Sn.makeScale(t,e,i),this.applyMatrix4(Sn),this}lookAt(t){return Sh.lookAt(t),Sh.updateMatrix(),this.applyMatrix4(Sh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Qr).negate(),this.translate(Qr.x,Qr.y,Qr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let r=0,s=t.length;r<s;r++){let o=t[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Wt(i,3))}else{let i=Math.min(t.length,e.count);for(let r=0;r<i;r++){let s=t[r];e.setXYZ(r,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Yn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,r=e.length;i<r;i++){let s=e[i];mn.setFromBufferAttribute(s),this.morphTargetsRelative?(Be.addVectors(this.boundingBox.min,mn.min),this.boundingBox.expandByPoint(Be),Be.addVectors(this.boundingBox.max,mn.max),this.boundingBox.expandByPoint(Be)):(this.boundingBox.expandByPoint(mn.min),this.boundingBox.expandByPoint(mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new xi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){let i=this.boundingSphere.center;if(mn.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){let a=e[s];to.setFromBufferAttribute(a),this.morphTargetsRelative?(Be.addVectors(mn.min,to.min),mn.expandByPoint(Be),Be.addVectors(mn.max,to.max),mn.expandByPoint(Be)):(mn.expandByPoint(to.min),mn.expandByPoint(to.max))}mn.getCenter(i);let r=0;for(let s=0,o=t.count;s<o;s++)Be.fromBufferAttribute(t,s),r=Math.max(r,i.distanceToSquared(Be));if(e)for(let s=0,o=e.length;s<o;s++){let a=e[s],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Be.fromBufferAttribute(a,l),c&&(Qr.fromBufferAttribute(t,l),Be.add(Qr)),r=Math.max(r,i.distanceToSquared(Be))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,r=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new pe(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let T=0;T<i.count;T++)a[T]=new U,c[T]=new U;let l=new U,h=new U,u=new U,f=new Ut,d=new Ut,g=new Ut,x=new U,m=new U;function p(T,_,v){l.fromBufferAttribute(i,T),h.fromBufferAttribute(i,_),u.fromBufferAttribute(i,v),f.fromBufferAttribute(s,T),d.fromBufferAttribute(s,_),g.fromBufferAttribute(s,v),h.sub(l),u.sub(l),d.sub(f),g.sub(f);let R=1/(d.x*g.y-g.x*d.y);isFinite(R)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(R),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(R),a[T].add(x),a[_].add(x),a[v].add(x),c[T].add(m),c[_].add(m),c[v].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let T=0,_=M.length;T<_;++T){let v=M[T],R=v.start,P=v.count;for(let z=R,L=R+P;z<L;z+=3)p(t.getX(z+0),t.getX(z+1),t.getX(z+2))}let b=new U,y=new U,A=new U,w=new U;function C(T){A.fromBufferAttribute(r,T),w.copy(A);let _=a[T];b.copy(_),b.sub(A.multiplyScalar(A.dot(_))).normalize(),y.crossVectors(w,_);let R=y.dot(c[T])<0?-1:1;o.setXYZW(T,b.x,b.y,b.z,R)}for(let T=0,_=M.length;T<_;++T){let v=M[T],R=v.start,P=v.count;for(let z=R,L=R+P;z<L;z+=3)C(t.getX(z+0)),C(t.getX(z+1)),C(t.getX(z+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new pe(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let r=new U,s=new U,o=new U,a=new U,c=new U,l=new U,h=new U,u=new U;if(t)for(let f=0,d=t.count;f<d;f+=3){let g=t.getX(f+0),x=t.getX(f+1),m=t.getX(f+2);r.fromBufferAttribute(e,g),s.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),h.subVectors(o,s),u.subVectors(r,s),h.cross(u),a.fromBufferAttribute(i,g),c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,m),a.add(h),c.add(h),l.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=e.count;f<d;f+=3)r.fromBufferAttribute(e,f+0),s.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,s),u.subVectors(r,s),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Be.fromBufferAttribute(t,e),Be.normalize(),t.setXYZ(e,Be.x,Be.y,Be.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h),d=0,g=0;for(let x=0,m=c.length;x<m;x++){a.isInterleavedBufferAttribute?d=c[x]*a.data.stride+a.offset:d=c[x]*h;for(let p=0;p<h;p++)f[g++]=l[d++]}return new pe(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,r=this.attributes;for(let a in r){let c=r[a],l=t(c,i);e.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let c=[],l=s[a];for(let h=0,u=l.length;h<u;h++){let f=l[h],d=t(f,i);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let r={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let d=l[u];h.push(d.toJSON(t.data))}h.length>0&&(r[c]=h,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let r=t.attributes;for(let l in r){let h=r[l];this.setAttribute(l,h.clone(e))}let s=t.morphAttributes;for(let l in s){let h=[],u=s[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},ad=new de,sr=new fo,Ba=new xi,cd=new U,ka=new U,Va=new U,Ga=new U,wh=new U,Ha=new U,ld=new U,Wa=new U,Bt=class extends ge{constructor(t=new he,e=new an){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let r=e[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(r,t);let a=this.morphTargetInfluences;if(s&&a){Ha.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let h=a[c],u=s[c];h!==0&&(wh.fromBufferAttribute(u,t),o?Ha.addScaledVector(wh,h):Ha.addScaledVector(wh.sub(e),h))}e.add(Ha)}return e}raycast(t,e){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ba.copy(i.boundingSphere),Ba.applyMatrix4(s),sr.copy(t.ray).recast(t.near),!(Ba.containsPoint(sr.origin)===!1&&(sr.intersectSphere(Ba,cd)===null||sr.origin.distanceToSquared(cd)>(t.far-t.near)**2))&&(ad.copy(s).invert(),sr.copy(t.ray).applyMatrix4(ad),!(i.boundingBox!==null&&sr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,sr)))}_computeIntersections(t,e,i){let r,s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,f=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=o[m.materialIndex],M=Math.max(m.start,d.start),b=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let y=M,A=b;y<A;y+=3){let w=a.getX(y),C=a.getX(y+1),T=a.getX(y+2);r=Xa(this,p,t,i,l,h,u,w,C,T),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=m.materialIndex,e.push(r))}}else{let g=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let M=a.getX(m),b=a.getX(m+1),y=a.getX(m+2);r=Xa(this,o,t,i,l,h,u,M,b,y),r&&(r.faceIndex=Math.floor(m/3),e.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=o[m.materialIndex],M=Math.max(m.start,d.start),b=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let y=M,A=b;y<A;y+=3){let w=y,C=y+1,T=y+2;r=Xa(this,p,t,i,l,h,u,w,C,T),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=m.materialIndex,e.push(r))}}else{let g=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let M=m,b=m+1,y=m+2;r=Xa(this,o,t,i,l,h,u,M,b,y),r&&(r.faceIndex=Math.floor(m/3),e.push(r))}}}};function Dg(n,t,e,i,r,s,o,a){let c;if(t.side===en?c=i.intersectTriangle(o,s,r,!0,a):c=i.intersectTriangle(r,s,o,t.side===mi,a),c===null)return null;Wa.copy(a),Wa.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(Wa);return l<e.near||l>e.far?null:{distance:l,point:Wa.clone(),object:n}}function Xa(n,t,e,i,r,s,o,a,c,l){n.getVertexPosition(a,ka),n.getVertexPosition(c,Va),n.getVertexPosition(l,Ga);let h=Dg(n,t,e,i,ka,Va,Ga,ld);if(h){let u=new U;di.getBarycoord(ld,ka,Va,Ga,u),r&&(h.uv=di.getInterpolatedAttribute(r,a,c,l,u,new Ut)),s&&(h.uv1=di.getInterpolatedAttribute(s,a,c,l,u,new Ut)),o&&(h.normal=di.getInterpolatedAttribute(o,a,c,l,u,new U),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new U,materialIndex:0};di.getNormal(ka,Va,Ga,f.normal),h.face=f,h.barycoord=u}return h}var Ge=class n extends he{constructor(t=1,e=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let c=[],l=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,i,e,t,o,s,0),g("z","y","x",1,-1,i,e,-t,o,s,1),g("x","z","y",1,1,t,i,e,r,o,2),g("x","z","y",1,-1,t,i,-e,r,o,3),g("x","y","z",1,-1,t,e,i,r,s,4),g("x","y","z",-1,-1,t,e,-i,r,s,5),this.setIndex(c),this.setAttribute("position",new Wt(l,3)),this.setAttribute("normal",new Wt(h,3)),this.setAttribute("uv",new Wt(u,2));function g(x,m,p,M,b,y,A,w,C,T,_){let v=y/C,R=A/T,P=y/2,z=A/2,L=w/2,k=C+1,F=T+1,Y=0,V=0,nt=new U;for(let lt=0;lt<F;lt++){let xt=lt*R-z;for(let It=0;It<k;It++){let $t=It*v-P;nt[x]=$t*M,nt[m]=xt*b,nt[p]=L,l.push(nt.x,nt.y,nt.z),nt[x]=0,nt[m]=0,nt[p]=w>0?1:-1,h.push(nt.x,nt.y,nt.z),u.push(It/C),u.push(1-lt/T),Y+=1}}for(let lt=0;lt<T;lt++)for(let xt=0;xt<C;xt++){let It=f+xt+k*lt,$t=f+xt+k*(lt+1),ae=f+(xt+1)+k*(lt+1),Yt=f+(xt+1)+k*lt;c.push(It,$t,Yt),c.push($t,ae,Yt),V+=6}a.addGroup(d,V,_),d+=V,f+=Y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function gr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let r=n[e][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=r.clone():Array.isArray(r)?t[e][i]=r.slice():t[e][i]=r}}return t}function Ze(n){let t={};for(let e=0;e<n.length;e++){let i=gr(n[e]);for(let r in i)t[r]=i[r]}return t}function Lg(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function tu(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Jt.workingColorSpace}var up={clone:gr,merge:Ze},Ug=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ng=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Le=class extends Zn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ug,this.fragmentShader=Ng,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=gr(t.uniforms),this.uniformsGroups=Lg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?e.uniforms[r]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[r]={type:"m4",value:o.toArray()}:e.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},xo=class extends ge{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new de,this.projectionMatrix=new de,this.projectionMatrixInverse=new de,this.coordinateSystem=Pn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Fi=new U,hd=new Ut,ud=new Ut,ke=class extends xo{constructor(t=50,e=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=oc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ih*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return oc*2*Math.atan(Math.tan(ih*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Fi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Fi.x,Fi.y).multiplyScalar(-t/Fi.z),Fi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Fi.x,Fi.y).multiplyScalar(-t/Fi.z)}getViewSize(t,e){return this.getViewBounds(t,hd,ud),e.subVectors(ud,hd)}setViewOffset(t,e,i,r,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ih*.5*this.fov)/this.zoom,i=2*e,r=this.aspect*i,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/c,e-=o.offsetY*i/l,r*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},ts=-90,es=1,hc=class extends ge{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new ke(ts,es,t,e);r.layers=this.layers,this.add(r);let s=new ke(ts,es,t,e);s.layers=this.layers,this.add(s);let o=new ke(ts,es,t,e);o.layers=this.layers,this.add(o);let a=new ke(ts,es,t,e);a.layers=this.layers,this.add(a);let c=new ke(ts,es,t,e);c.layers=this.layers,this.add(c);let l=new ke(ts,es,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,r,s,o,a,c]=e;for(let l of e)this.remove(l);if(t===Pn)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===lo)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,c,l,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,r),t.render(e,s),t.setRenderTarget(i,1,r),t.render(e,o),t.setRenderTarget(i,2,r),t.render(e,a),t.setRenderTarget(i,3,r),t.render(e,c),t.setRenderTarget(i,4,r),t.render(e,l),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,r),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},yo=class extends Qe{constructor(t=[],e=pr,i,r,s,o,a,c,l,h){super(t,e,i,r,s,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},uc=class extends wn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},r=[i,i,i,i,i,i];this.texture=new yo(r),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Ge(5,5,5),s=new Le({name:"CubemapFromEquirect",uniforms:gr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:en,blending:vi});s.uniforms.tEquirect.value=e;let o=new Bt(r,s),a=e.minFilter;return e.minFilter===Wi&&(e.minFilter=Ve),new hc(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,r=!0){let s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,r);t.setRenderTarget(s)}},Gt=class extends ge{constructor(){super(),this.isGroup=!0,this.type="Group"}},Fg={type:"move"},fs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Gt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Gt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Gt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let r=null,s=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,i),p=this._getHandJoint(l,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;l.inputState.pinching&&f>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(r=e.getPose(t.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Fg)))}return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Gt;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}};var _o=class extends ge{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Dn,this.environmentIntensity=1,this.environmentRotation=new Dn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},vo=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=sc,this.updateRanges=[],this.version=0,this.uuid=Oi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let r=0,s=this.stride;r<s;r++)this.array[t+r]=e.array[i+r];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Oi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Oi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Ke=new U,ds=class n{constructor(t,e,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Ke.fromBufferAttribute(this,e),Ke.applyMatrix4(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ke.fromBufferAttribute(this,e),Ke.applyNormalMatrix(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ke.fromBufferAttribute(this,e),Ke.transformDirection(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=qn(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=le(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=le(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=le(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=le(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=le(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=qn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=qn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=qn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=qn(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=le(e,this.array),i=le(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=le(e,this.array),i=le(i,this.array),r=le(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=r,this}setXYZW(t,e,i,r,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=le(e,this.array),i=le(i,this.array),r=le(r,this.array),s=le(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=r,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[r+s])}return new pe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},ki=class extends Zn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Tt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},ns,eo=new U,is=new U,rs=new U,ss=new Ut,no=new Ut,fp=new de,qa=new U,io=new U,Ya=new U,fd=new Ut,Th=new Ut,dd=new Ut,$n=class extends ge{constructor(t=new ki){if(super(),this.isSprite=!0,this.type="Sprite",ns===void 0){ns=new he;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new vo(e,5);ns.setIndex([0,1,2,0,2,3]),ns.setAttribute("position",new ds(i,3,0,!1)),ns.setAttribute("uv",new ds(i,2,3,!1))}this.geometry=ns,this.material=t,this.center=new Ut(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),is.setFromMatrixScale(this.matrixWorld),fp.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),rs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&is.multiplyScalar(-rs.z);let i=this.material.rotation,r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));let o=this.center;Za(qa.set(-.5,-.5,0),rs,o,is,r,s),Za(io.set(.5,-.5,0),rs,o,is,r,s),Za(Ya.set(.5,.5,0),rs,o,is,r,s),fd.set(0,0),Th.set(1,0),dd.set(1,1);let a=t.ray.intersectTriangle(qa,io,Ya,!1,eo);if(a===null&&(Za(io.set(-.5,.5,0),rs,o,is,r,s),Th.set(0,1),a=t.ray.intersectTriangle(qa,Ya,io,!1,eo),a===null))return;let c=t.ray.origin.distanceTo(eo);c<t.near||c>t.far||e.push({distance:c,point:eo.clone(),uv:di.getInterpolation(eo,qa,io,Ya,fd,Th,dd,new Ut),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Za(n,t,e,i,r,s){ss.subVectors(n,e).addScalar(.5).multiply(i),r!==void 0?(no.x=s*ss.x-r*ss.y,no.y=r*ss.x+s*ss.y):no.copy(ss),n.copy(t),n.x+=no.x,n.y+=no.y,n.applyMatrix4(fp)}var Jn=class extends Qe{constructor(t=null,e=1,i=1,r,s,o,a,c,l=on,h=on,u,f){super(null,o,a,c,l,h,r,s,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ps=class extends pe{constructor(t,e,i,r=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},os=new de,pd=new de,$a=[],md=new Yn,zg=new de,ro=new Bt,so=new xi,yi=class extends Bt{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ps(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,zg)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Yn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,os),md.copy(t.boundingBox).applyMatrix4(os),this.boundingBox.union(md)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new xi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,os),so.copy(t.boundingSphere).applyMatrix4(os),this.boundingSphere.union(so)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=t*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(t,e){let i=this.matrixWorld,r=this.count;if(ro.geometry=this.geometry,ro.material=this.material,ro.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),so.copy(this.boundingSphere),so.applyMatrix4(i),t.ray.intersectsSphere(so)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,os),pd.multiplyMatrices(i,os),ro.matrixWorld=pd,ro.raycast(t,$a);for(let o=0,a=$a.length;o<a;o++){let c=$a[o];c.instanceId=s,c.object=this,e.push(c)}$a.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new ps(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Jn(new Float32Array(r*this.count),r,this.count,Bc,Un));let s=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=r*t;s[c]=a,s.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Eh=new U,Og=new U,Bg=new Ot,Xn=class{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,r){return this.normal.set(t,e,i),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let r=Eh.subVectors(i,e).cross(Og.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(Eh),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let s=-(t.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:e.copy(t.start).addScaledVector(i,s)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Bg.getNormalMatrix(t),r=this.coplanarPoint(Eh).applyMatrix4(t),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},or=new xi,kg=new Ut(.5,.5),Ja=new U,ms=class{constructor(t=new Xn,e=new Xn,i=new Xn,r=new Xn,s=new Xn,o=new Xn){this.planes=[t,e,i,r,s,o]}set(t,e,i,r,s,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Pn,i=!1){let r=this.planes,s=t.elements,o=s[0],a=s[1],c=s[2],l=s[3],h=s[4],u=s[5],f=s[6],d=s[7],g=s[8],x=s[9],m=s[10],p=s[11],M=s[12],b=s[13],y=s[14],A=s[15];if(r[0].setComponents(l-o,d-h,p-g,A-M).normalize(),r[1].setComponents(l+o,d+h,p+g,A+M).normalize(),r[2].setComponents(l+a,d+u,p+x,A+b).normalize(),r[3].setComponents(l-a,d-u,p-x,A-b).normalize(),i)r[4].setComponents(c,f,m,y).normalize(),r[5].setComponents(l-c,d-f,p-m,A-y).normalize();else if(r[4].setComponents(l-c,d-f,p-m,A-y).normalize(),e===Pn)r[5].setComponents(l+c,d+f,p+m,A+y).normalize();else if(e===lo)r[5].setComponents(c,f,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),or.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),or.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(or)}intersectsSprite(t){or.center.set(0,0,0);let e=kg.distanceTo(t.center);return or.radius=.7071067811865476+e,or.applyMatrix4(t.matrixWorld),this.intersectsSphere(or)}intersectsSphere(t){let e=this.planes,i=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let r=e[i];if(Ja.x=r.normal.x>0?t.max.x:t.min.x,Ja.y=r.normal.y>0?t.max.y:t.min.y,Ja.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(Ja)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var fc=class extends Zn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Tt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},gd=new de,Lh=new fo,Ka=new xi,ja=new U,Mo=class extends ge{constructor(t=new he,e=new fc){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let i=this.geometry,r=this.matrixWorld,s=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ka.copy(i.boundingSphere),Ka.applyMatrix4(r),Ka.radius+=s,t.ray.intersectsSphere(Ka)===!1)return;gd.copy(r).invert(),Lh.copy(t.ray).applyMatrix4(gd);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=i.index,u=i.attributes.position;if(l!==null){let f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let g=f,x=d;g<x;g++){let m=l.getX(g);ja.fromBufferAttribute(u,m),xd(ja,m,c,r,t,e,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let g=f,x=d;g<x;g++)ja.fromBufferAttribute(u,g),xd(ja,g,c,r,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let r=e[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function xd(n,t,e,i,r,s,o){let a=Lh.distanceSqToPoint(n);if(a<e){let c=new U;Lh.closestPointToPoint(n,c),c.applyMatrix4(i);let l=r.ray.origin.distanceTo(c);if(l<r.near||l>r.far)return;s.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var _i=class extends Qe{constructor(t,e,i,r,s,o,a,c,l){super(t,e,i,r,s,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},bo=class extends Qe{constructor(t,e,i=Xi,r,s,o,a=on,c=on,l,h=ls,u=1){if(h!==ls&&h!==bs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,r,s,o,a,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new us(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},So=class extends Qe{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var ur=class n extends he{constructor(t=1,e=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:r},e=Math.max(3,e);let s=[],o=[],a=[],c=[],l=new U,h=new Ut;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=i+u/e*r;l.x=t*Math.cos(d),l.y=t*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new Wt(o,3)),this.setAttribute("normal",new Wt(a,3)),this.setAttribute("uv",new Wt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},be=class n extends he{constructor(t=1,e=1,i=1,r=32,s=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:c};let l=this;r=Math.floor(r),s=Math.floor(s);let h=[],u=[],f=[],d=[],g=0,x=[],m=i/2,p=0;M(),o===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new Wt(u,3)),this.setAttribute("normal",new Wt(f,3)),this.setAttribute("uv",new Wt(d,2));function M(){let y=new U,A=new U,w=0,C=(e-t)/i;for(let T=0;T<=s;T++){let _=[],v=T/s,R=v*(e-t)+t;for(let P=0;P<=r;P++){let z=P/r,L=z*c+a,k=Math.sin(L),F=Math.cos(L);A.x=R*k,A.y=-v*i+m,A.z=R*F,u.push(A.x,A.y,A.z),y.set(k,C,F).normalize(),f.push(y.x,y.y,y.z),d.push(z,1-v),_.push(g++)}x.push(_)}for(let T=0;T<r;T++)for(let _=0;_<s;_++){let v=x[_][T],R=x[_+1][T],P=x[_+1][T+1],z=x[_][T+1];(t>0||_!==0)&&(h.push(v,R,z),w+=3),(e>0||_!==s-1)&&(h.push(R,P,z),w+=3)}l.addGroup(p,w,0),p+=w}function b(y){let A=g,w=new Ut,C=new U,T=0,_=y===!0?t:e,v=y===!0?1:-1;for(let P=1;P<=r;P++)u.push(0,m*v,0),f.push(0,v,0),d.push(.5,.5),g++;let R=g;for(let P=0;P<=r;P++){let L=P/r*c+a,k=Math.cos(L),F=Math.sin(L);C.x=_*F,C.y=m*v,C.z=_*k,u.push(C.x,C.y,C.z),f.push(0,v,0),w.x=k*.5+.5,w.y=F*.5*v+.5,d.push(w.x,w.y),g++}for(let P=0;P<r;P++){let z=A+P,L=R+P;y===!0?h.push(L,L+1,z):h.push(L+1,L,z),T+=3}l.addGroup(p,T,y===!0?1:2),p+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},gs=class n extends be{constructor(t=1,e=1,i=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,t,e,i,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},wo=class n extends he{constructor(t=[],e=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:r};let s=[],o=[];a(r),l(i),h(),this.setAttribute("position",new Wt(s,3)),this.setAttribute("normal",new Wt(s.slice(),3)),this.setAttribute("uv",new Wt(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(M){let b=new U,y=new U,A=new U;for(let w=0;w<e.length;w+=3)d(e[w+0],b),d(e[w+1],y),d(e[w+2],A),c(b,y,A,M)}function c(M,b,y,A){let w=A+1,C=[];for(let T=0;T<=w;T++){C[T]=[];let _=M.clone().lerp(y,T/w),v=b.clone().lerp(y,T/w),R=w-T;for(let P=0;P<=R;P++)P===0&&T===w?C[T][P]=_:C[T][P]=_.clone().lerp(v,P/R)}for(let T=0;T<w;T++)for(let _=0;_<2*(w-T)-1;_++){let v=Math.floor(_/2);_%2===0?(f(C[T][v+1]),f(C[T+1][v]),f(C[T][v])):(f(C[T][v+1]),f(C[T+1][v+1]),f(C[T+1][v]))}}function l(M){let b=new U;for(let y=0;y<s.length;y+=3)b.x=s[y+0],b.y=s[y+1],b.z=s[y+2],b.normalize().multiplyScalar(M),s[y+0]=b.x,s[y+1]=b.y,s[y+2]=b.z}function h(){let M=new U;for(let b=0;b<s.length;b+=3){M.x=s[b+0],M.y=s[b+1],M.z=s[b+2];let y=m(M)/2/Math.PI+.5,A=p(M)/Math.PI+.5;o.push(y,1-A)}g(),u()}function u(){for(let M=0;M<o.length;M+=6){let b=o[M+0],y=o[M+2],A=o[M+4],w=Math.max(b,y,A),C=Math.min(b,y,A);w>.9&&C<.1&&(b<.2&&(o[M+0]+=1),y<.2&&(o[M+2]+=1),A<.2&&(o[M+4]+=1))}}function f(M){s.push(M.x,M.y,M.z)}function d(M,b){let y=M*3;b.x=t[y+0],b.y=t[y+1],b.z=t[y+2]}function g(){let M=new U,b=new U,y=new U,A=new U,w=new Ut,C=new Ut,T=new Ut;for(let _=0,v=0;_<s.length;_+=9,v+=6){M.set(s[_+0],s[_+1],s[_+2]),b.set(s[_+3],s[_+4],s[_+5]),y.set(s[_+6],s[_+7],s[_+8]),w.set(o[v+0],o[v+1]),C.set(o[v+2],o[v+3]),T.set(o[v+4],o[v+5]),A.copy(M).add(b).add(y).divideScalar(3);let R=m(A);x(w,v+0,M,R),x(C,v+2,b,R),x(T,v+4,y,R)}}function x(M,b,y,A){A<0&&M.x===1&&(o[b]=M.x-1),y.x===0&&y.z===0&&(o[b]=A/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function p(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.details)}},To=class n extends wo{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,r=1/i,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-i,0,-r,i,0,r,-i,0,r,i,-r,-i,0,-r,i,0,r,-i,0,r,i,0,-i,0,-r,i,0,-r,-i,0,r,i,0,r],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var Eo=class n extends wo{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var xn=class n extends he{constructor(t=1,e=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:r};let s=t/2,o=e/2,a=Math.floor(i),c=Math.floor(r),l=a+1,h=c+1,u=t/a,f=e/c,d=[],g=[],x=[],m=[];for(let p=0;p<h;p++){let M=p*f-o;for(let b=0;b<l;b++){let y=b*u-s;g.push(y,-M,0),x.push(0,0,1),m.push(b/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let M=0;M<a;M++){let b=M+l*p,y=M+l*(p+1),A=M+1+l*(p+1),w=M+1+l*p;d.push(b,y,w),d.push(y,A,w)}this.setIndex(d),this.setAttribute("position",new Wt(g,3)),this.setAttribute("normal",new Wt(x,3)),this.setAttribute("uv",new Wt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var tn=class n extends he{constructor(t=1,e=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new U,f=new U,d=[],g=[],x=[],m=[];for(let p=0;p<=i;p++){let M=[],b=p/i,y=0;p===0&&o===0?y=.5/e:p===i&&c===Math.PI&&(y=-.5/e);for(let A=0;A<=e;A++){let w=A/e;u.x=-t*Math.cos(r+w*s)*Math.sin(o+b*a),u.y=t*Math.cos(o+b*a),u.z=t*Math.sin(r+w*s)*Math.sin(o+b*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),m.push(w+y,1-b),M.push(l++)}h.push(M)}for(let p=0;p<i;p++)for(let M=0;M<e;M++){let b=h[p][M+1],y=h[p][M],A=h[p+1][M],w=h[p+1][M+1];(p!==0||o>0)&&d.push(b,y,w),(p!==i-1||c<Math.PI)&&d.push(y,A,w)}this.setIndex(d),this.setAttribute("position",new Wt(g,3)),this.setAttribute("normal",new Wt(x,3)),this.setAttribute("uv",new Wt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Se=class extends Zn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Tt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Tt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Jh,this.normalScale=new Ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Dn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var dc=class extends Zn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=jd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},pc=class extends Zn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Qa(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Vg(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var fr=class{constructor(t,e,i,r){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,r=e[i],s=e[i-1];n:{t:{let o;e:{i:if(!(t<r)){for(let a=i+2;;){if(r===void 0){if(t<s)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=r,r=e[++i],t<r)break t}o=e.length;break e}if(!(t>=s)){let a=e[1];t<a&&(i=2,s=a);for(let c=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(r=s,s=e[--i-1],t>=s)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(r=e[i],s=e[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,t,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=t*r;for(let o=0;o!==r;++o)e[o]=i[s+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},mc=class extends fr{constructor(t,e,i,r){super(t,e,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Rh,endingEnd:Rh}}intervalChanged_(t,e,i){let r=this.parameterPositions,s=t-2,o=t+1,a=r[s],c=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ih:s=t,a=2*e-i;break;case Ph:s=r.length-2,a=e+r[s]-r[s+1];break;default:s=t,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Ih:o=t,c=2*i-e;break;case Ph:o=1,c=i+r[1]-r[0];break;default:o=t-1,c=e}let l=(i-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-i),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(t,e,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(i-e)/(r-e),x=g*g,m=x*g,p=-f*m+2*f*x-f*g,M=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*g+1,b=(-1-d)*m+(1.5+d)*x+.5*g,y=d*m-d*x;for(let A=0;A!==a;++A)s[A]=p*o[h+A]+M*o[l+A]+b*o[c+A]+y*o[u+A];return s}},gc=class extends fr{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t,e,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(i-e)/(r-e),u=1-h;for(let f=0;f!==a;++f)s[f]=o[l+f]*u+o[c+f]*h;return s}},xc=class extends fr{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t){return this.copySampleValue_(t-1)}},yn=class{constructor(t,e,i,r){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Qa(e,this.TimeBufferType),this.values=Qa(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Qa(t.times,Array),values:Qa(t.values,Array)};let r=t.getInterpolation();r!==t.DefaultInterpolation&&(i.interpolation=r)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new xc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new gc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new mc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case ao:e=this.InterpolantFactoryMethodDiscrete;break;case rc:e=this.InterpolantFactoryMethodLinear;break;case tc:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ao;case this.InterpolantFactoryMethodLinear:return rc;case this.InterpolantFactoryMethodSmooth:return tc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,r=e.length;i!==r;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,r=e.length;i!==r;++i)e[i]*=t}return this}trim(t,e){let i=this.times,r=i.length,s=0,o=r-1;for(;s!==r&&i[s]<t;)++s;for(;o!==-1&&i[o]>e;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,r=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==s;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(r!==void 0&&Vg(r))for(let a=0,c=r.length;a!==c;++a){let l=r[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===tc,s=t.length-1,o=1;for(let a=1;a<s;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(r)c=!0;else{let u=a*i,f=u-i,d=u+i;for(let g=0;g!==i;++g){let x=e[u+g];if(x!==e[f+g]||x!==e[d+g]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*i,f=o*i;for(let d=0;d!==i;++d)e[f+d]=e[u+d]}++o}}if(s>0){t[o]=t[s];for(let a=s*i,c=o*i,l=0;l!==i;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,r=new i(this.name,t,e);return r.createInterpolant=this.createInterpolant,r}};yn.prototype.ValueTypeName="";yn.prototype.TimeBufferType=Float32Array;yn.prototype.ValueBufferType=Float32Array;yn.prototype.DefaultInterpolation=rc;var Vi=class extends yn{constructor(t,e,i){super(t,e,i)}};Vi.prototype.ValueTypeName="bool";Vi.prototype.ValueBufferType=Array;Vi.prototype.DefaultInterpolation=ao;Vi.prototype.InterpolantFactoryMethodLinear=void 0;Vi.prototype.InterpolantFactoryMethodSmooth=void 0;var yc=class extends yn{constructor(t,e,i,r){super(t,e,i,r)}};yc.prototype.ValueTypeName="color";var _c=class extends yn{constructor(t,e,i,r){super(t,e,i,r)}};_c.prototype.ValueTypeName="number";var vc=class extends fr{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t,e,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-e)/(r-e),l=t*a;for(let h=l+a;l!==h;l+=4)gn.slerpFlat(s,0,o,l-a,o,l,c);return s}},Ao=class extends yn{constructor(t,e,i,r){super(t,e,i,r)}InterpolantFactoryMethodLinear(t){return new vc(this.times,this.values,this.getValueSize(),t)}};Ao.prototype.ValueTypeName="quaternion";Ao.prototype.InterpolantFactoryMethodSmooth=void 0;var Gi=class extends yn{constructor(t,e,i){super(t,e,i)}};Gi.prototype.ValueTypeName="string";Gi.prototype.ValueBufferType=Array;Gi.prototype.DefaultInterpolation=ao;Gi.prototype.InterpolantFactoryMethodLinear=void 0;Gi.prototype.InterpolantFactoryMethodSmooth=void 0;var Mc=class extends yn{constructor(t,e,i,r){super(t,e,i,r)}};Mc.prototype.ValueTypeName="vector";var bc=class{constructor(t,e,i){let r=this,s=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){a++,s===!1&&r.onStart!==void 0&&r.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],g=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},dp=new bc,Sc=class{constructor(t){this.manager=t!==void 0?t:dp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(r,s){i.load(t,r,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Sc.DEFAULT_MATERIAL_NAME="__DEFAULT";var xs=class extends ge{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Tt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Co=class extends xs{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ge.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Tt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Ah=new de,yd=new U,_d=new U,wc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ut(512,512),this.mapType=Ln,this.map=null,this.mapPass=null,this.matrix=new de,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ms,this._frameExtents=new Ut(1,1),this._viewportCount=1,this._viewports=[new Qt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;yd.setFromMatrixPosition(t.matrixWorld),e.position.copy(yd),_d.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(_d),e.updateMatrixWorld(),Ah.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ah,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Ah)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var vd=new de,oo=new U,Ch=new U,Uh=class extends wc{constructor(){super(new ke(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ut(4,2),this._viewportCount=6,this._viewports=[new Qt(2,1,1,1),new Qt(0,1,1,1),new Qt(3,1,1,1),new Qt(1,1,1,1),new Qt(3,0,1,1),new Qt(1,0,1,1)],this._cubeDirections=[new U(1,0,0),new U(-1,0,0),new U(0,0,1),new U(0,0,-1),new U(0,1,0),new U(0,-1,0)],this._cubeUps=[new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,0,1),new U(0,0,-1)]}updateMatrices(t,e=0){let i=this.camera,r=this.matrix,s=t.distance||i.far;s!==i.far&&(i.far=s,i.updateProjectionMatrix()),oo.setFromMatrixPosition(t.matrixWorld),i.position.copy(oo),Ch.copy(i.position),Ch.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(Ch),i.updateMatrixWorld(),r.makeTranslation(-oo.x,-oo.y,-oo.z),vd.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(vd,i.coordinateSystem,i.reversedDepth)}},dr=class extends xs{constructor(t,e,i=0,r=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new Uh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Ro=class extends xo{constructor(t=-1,e=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-t,o=i+t,a=r+e,c=r-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Nh=class extends wc{constructor(){super(new Ro(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ys=class extends xs{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ge.DEFAULT_UP),this.updateMatrix(),this.target=new ge,this.shadow=new Nh}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Tc=class extends ke{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var eu="\\[\\]\\.:\\/",Gg=new RegExp("["+eu+"]","g"),nu="[^"+eu+"]",Hg="[^"+eu.replace("\\.","")+"]",Wg=/((?:WC+[\/:])*)/.source.replace("WC",nu),Xg=/(WCOD+)?/.source.replace("WCOD",Hg),qg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",nu),Yg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",nu),Zg=new RegExp("^"+Wg+Xg+qg+Yg+"$"),$g=["material","materials","bones","map"],Fh=class{constructor(t,e,i){let r=i||_e.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,r)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},_e=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Gg,"")}static parseTrackName(t){let e=Zg.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);$g.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===e||a.uuid===e)return a;let c=i(a.children);if(c)return c}return null},r=i(t.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)t[e++]=i[r]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,r=e.propertyName,s=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[r];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};_e.Composite=Fh;_e.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};_e.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};_e.prototype.GetterByBindingType=[_e.prototype._getValue_direct,_e.prototype._getValue_array,_e.prototype._getValue_arrayElement,_e.prototype._getValue_toArray];_e.prototype.SetterByBindingTypeAndVersioning=[[_e.prototype._setValue_direct,_e.prototype._setValue_direct_setNeedsUpdate,_e.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_array,_e.prototype._setValue_array_setNeedsUpdate,_e.prototype._setValue_array_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_arrayElement,_e.prototype._setValue_arrayElement_setNeedsUpdate,_e.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_fromArray,_e.prototype._setValue_fromArray_setNeedsUpdate,_e.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Rb=new Float32Array(1);function iu(n,t,e,i){let r=Jg(i);switch(e){case Yh:return n*t;case Bc:return n*t/r.components*r.byteLength;case kc:return n*t/r.components*r.byteLength;case $h:return n*t*2/r.components*r.byteLength;case Vc:return n*t*2/r.components*r.byteLength;case Zh:return n*t*3/r.components*r.byteLength;case Tn:return n*t*4/r.components*r.byteLength;case Gc:return n*t*4/r.components*r.byteLength;case Lo:case Uo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case No:case Fo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Wc:case qc:return Math.max(n,16)*Math.max(t,8)/4;case Hc:case Xc:return Math.max(n,8)*Math.max(t,8)/2;case Yc:case Zc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case $c:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Jc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Kc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case jc:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Qc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case tl:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case el:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case nl:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case il:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case rl:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case sl:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case ol:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case al:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case cl:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case ll:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case hl:case ul:case fl:return Math.ceil(n/4)*Math.ceil(t/4)*16;case dl:case pl:return Math.ceil(n/4)*Math.ceil(t/4)*8;case ml:case gl:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Jg(n){switch(n){case Ln:case Hh:return{byteLength:1,components:1};case _s:case Wh:case vs:return{byteLength:2,components:1};case zc:case Oc:return{byteLength:2,components:4};case Xi:case Fc:case Un:return{byteLength:4,components:1};case Xh:case qh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function zp(){let n=null,t=!1,e=null,i=null;function r(s,o){e(s,o),i=n.requestAnimationFrame(r)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(r),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){n=s}}}function ex(n){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,u=l.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=n.SHORT;else if(l instanceof Uint32Array)d=n.UNSIGNED_INT;else if(l instanceof Int32Array)d=n.INT;else if(l instanceof Int8Array)d=n.BYTE;else if(l instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,c,l){let h=c.array,u=c.updateRanges;if(n.bindBuffer(l,a),u.length===0)n.bufferSubData(l,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){let g=u[f],x=u[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){let x=u[d];n.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(n.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:r,remove:s,update:o}}var nx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ix=`#ifdef USE_ALPHAHASH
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
#endif`,rx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,sx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ox=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ax=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,cx=`#ifdef USE_AOMAP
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
#endif`,lx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,hx=`#ifdef USE_BATCHING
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
#endif`,ux=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,fx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,dx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,px=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,mx=`#ifdef USE_IRIDESCENCE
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
#endif`,gx=`#ifdef USE_BUMPMAP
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
#endif`,xx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,yx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,_x=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,vx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Mx=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,bx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Sx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,wx=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Tx=`#define PI 3.141592653589793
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
} // validated`,Ex=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Ax=`vec3 transformedNormal = objectNormal;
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
#endif`,Cx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Rx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ix=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Px=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Dx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Lx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ux=`#ifdef USE_ENVMAP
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
#endif`,Nx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Fx=`#ifdef USE_ENVMAP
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
#endif`,zx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ox=`#ifdef USE_ENVMAP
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
#endif`,Bx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,kx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Vx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Gx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Hx=`#ifdef USE_GRADIENTMAP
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
}`,Wx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Xx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,qx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Yx=`uniform bool receiveShadow;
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
#endif`,Zx=`#ifdef USE_ENVMAP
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
#endif`,$x=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Jx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Kx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,jx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Qx=`PhysicalMaterial material;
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
#endif`,ty=`struct PhysicalMaterial {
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
}`,ey=`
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
#endif`,ny=`#if defined( RE_IndirectDiffuse )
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
#endif`,iy=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ry=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,sy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,oy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ay=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,cy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ly=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,hy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,uy=`#if defined( USE_POINTS_UV )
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
#endif`,fy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,dy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,py=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,my=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,gy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xy=`#ifdef USE_MORPHTARGETS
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
#endif`,yy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_y=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,vy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,My=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,by=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Sy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,wy=`#ifdef USE_NORMALMAP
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
#endif`,Ty=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ey=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ay=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Cy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ry=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Iy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Py=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Dy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ly=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Uy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ny=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Fy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,zy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Oy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,By=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ky=`float getShadowMask() {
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
}`,Vy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Gy=`#ifdef USE_SKINNING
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
#endif`,Hy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Wy=`#ifdef USE_SKINNING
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
#endif`,Xy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,qy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Yy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Zy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,$y=`#ifdef USE_TRANSMISSION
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
#endif`,Jy=`#ifdef USE_TRANSMISSION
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
#endif`,Ky=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,t_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,e_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,n_=`uniform sampler2D t2D;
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
}`,i_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,r_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,s_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,o_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,a_=`#include <common>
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
}`,c_=`#if DEPTH_PACKING == 3200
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
}`,l_=`#define DISTANCE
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
}`,h_=`#define DISTANCE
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
}`,u_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,f_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,d_=`uniform float scale;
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
}`,p_=`uniform vec3 diffuse;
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
}`,m_=`#include <common>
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
}`,g_=`uniform vec3 diffuse;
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
}`,x_=`#define LAMBERT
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
}`,y_=`#define LAMBERT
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
}`,__=`#define MATCAP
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
}`,v_=`#define MATCAP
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
}`,M_=`#define NORMAL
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
}`,b_=`#define NORMAL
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
}`,S_=`#define PHONG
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
}`,w_=`#define PHONG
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
}`,T_=`#define STANDARD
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
}`,E_=`#define STANDARD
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
}`,A_=`#define TOON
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
}`,C_=`#define TOON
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
}`,R_=`uniform float size;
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
}`,I_=`uniform vec3 diffuse;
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
}`,P_=`#include <common>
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
}`,D_=`uniform vec3 color;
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
}`,L_=`uniform float rotation;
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
}`,U_=`uniform vec3 diffuse;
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
}`,Ht={alphahash_fragment:nx,alphahash_pars_fragment:ix,alphamap_fragment:rx,alphamap_pars_fragment:sx,alphatest_fragment:ox,alphatest_pars_fragment:ax,aomap_fragment:cx,aomap_pars_fragment:lx,batching_pars_vertex:hx,batching_vertex:ux,begin_vertex:fx,beginnormal_vertex:dx,bsdfs:px,iridescence_fragment:mx,bumpmap_pars_fragment:gx,clipping_planes_fragment:xx,clipping_planes_pars_fragment:yx,clipping_planes_pars_vertex:_x,clipping_planes_vertex:vx,color_fragment:Mx,color_pars_fragment:bx,color_pars_vertex:Sx,color_vertex:wx,common:Tx,cube_uv_reflection_fragment:Ex,defaultnormal_vertex:Ax,displacementmap_pars_vertex:Cx,displacementmap_vertex:Rx,emissivemap_fragment:Ix,emissivemap_pars_fragment:Px,colorspace_fragment:Dx,colorspace_pars_fragment:Lx,envmap_fragment:Ux,envmap_common_pars_fragment:Nx,envmap_pars_fragment:Fx,envmap_pars_vertex:zx,envmap_physical_pars_fragment:Zx,envmap_vertex:Ox,fog_vertex:Bx,fog_pars_vertex:kx,fog_fragment:Vx,fog_pars_fragment:Gx,gradientmap_pars_fragment:Hx,lightmap_pars_fragment:Wx,lights_lambert_fragment:Xx,lights_lambert_pars_fragment:qx,lights_pars_begin:Yx,lights_toon_fragment:$x,lights_toon_pars_fragment:Jx,lights_phong_fragment:Kx,lights_phong_pars_fragment:jx,lights_physical_fragment:Qx,lights_physical_pars_fragment:ty,lights_fragment_begin:ey,lights_fragment_maps:ny,lights_fragment_end:iy,logdepthbuf_fragment:ry,logdepthbuf_pars_fragment:sy,logdepthbuf_pars_vertex:oy,logdepthbuf_vertex:ay,map_fragment:cy,map_pars_fragment:ly,map_particle_fragment:hy,map_particle_pars_fragment:uy,metalnessmap_fragment:fy,metalnessmap_pars_fragment:dy,morphinstance_vertex:py,morphcolor_vertex:my,morphnormal_vertex:gy,morphtarget_pars_vertex:xy,morphtarget_vertex:yy,normal_fragment_begin:_y,normal_fragment_maps:vy,normal_pars_fragment:My,normal_pars_vertex:by,normal_vertex:Sy,normalmap_pars_fragment:wy,clearcoat_normal_fragment_begin:Ty,clearcoat_normal_fragment_maps:Ey,clearcoat_pars_fragment:Ay,iridescence_pars_fragment:Cy,opaque_fragment:Ry,packing:Iy,premultiplied_alpha_fragment:Py,project_vertex:Dy,dithering_fragment:Ly,dithering_pars_fragment:Uy,roughnessmap_fragment:Ny,roughnessmap_pars_fragment:Fy,shadowmap_pars_fragment:zy,shadowmap_pars_vertex:Oy,shadowmap_vertex:By,shadowmask_pars_fragment:ky,skinbase_vertex:Vy,skinning_pars_vertex:Gy,skinning_vertex:Hy,skinnormal_vertex:Wy,specularmap_fragment:Xy,specularmap_pars_fragment:qy,tonemapping_fragment:Yy,tonemapping_pars_fragment:Zy,transmission_fragment:$y,transmission_pars_fragment:Jy,uv_pars_fragment:Ky,uv_pars_vertex:jy,uv_vertex:Qy,worldpos_vertex:t_,background_vert:e_,background_frag:n_,backgroundCube_vert:i_,backgroundCube_frag:r_,cube_vert:s_,cube_frag:o_,depth_vert:a_,depth_frag:c_,distanceRGBA_vert:l_,distanceRGBA_frag:h_,equirect_vert:u_,equirect_frag:f_,linedashed_vert:d_,linedashed_frag:p_,meshbasic_vert:m_,meshbasic_frag:g_,meshlambert_vert:x_,meshlambert_frag:y_,meshmatcap_vert:__,meshmatcap_frag:v_,meshnormal_vert:M_,meshnormal_frag:b_,meshphong_vert:S_,meshphong_frag:w_,meshphysical_vert:T_,meshphysical_frag:E_,meshtoon_vert:A_,meshtoon_frag:C_,points_vert:R_,points_frag:I_,shadow_vert:P_,shadow_frag:D_,sprite_vert:L_,sprite_frag:U_},ct={common:{diffuse:{value:new Tt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ot},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ot}},envmap:{envMap:{value:null},envMapRotation:{value:new Ot},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ot}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ot}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ot},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ot},normalScale:{value:new Ut(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ot},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ot}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ot}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ot}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Tt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Tt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0},uvTransform:{value:new Ot}},sprite:{diffuse:{value:new Tt(16777215)},opacity:{value:1},center:{value:new Ut(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ot},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0}}},jn={basic:{uniforms:Ze([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.fog]),vertexShader:Ht.meshbasic_vert,fragmentShader:Ht.meshbasic_frag},lambert:{uniforms:Ze([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,ct.lights,{emissive:{value:new Tt(0)}}]),vertexShader:Ht.meshlambert_vert,fragmentShader:Ht.meshlambert_frag},phong:{uniforms:Ze([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,ct.lights,{emissive:{value:new Tt(0)},specular:{value:new Tt(1118481)},shininess:{value:30}}]),vertexShader:Ht.meshphong_vert,fragmentShader:Ht.meshphong_frag},standard:{uniforms:Ze([ct.common,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.roughnessmap,ct.metalnessmap,ct.fog,ct.lights,{emissive:{value:new Tt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ht.meshphysical_vert,fragmentShader:Ht.meshphysical_frag},toon:{uniforms:Ze([ct.common,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.gradientmap,ct.fog,ct.lights,{emissive:{value:new Tt(0)}}]),vertexShader:Ht.meshtoon_vert,fragmentShader:Ht.meshtoon_frag},matcap:{uniforms:Ze([ct.common,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,{matcap:{value:null}}]),vertexShader:Ht.meshmatcap_vert,fragmentShader:Ht.meshmatcap_frag},points:{uniforms:Ze([ct.points,ct.fog]),vertexShader:Ht.points_vert,fragmentShader:Ht.points_frag},dashed:{uniforms:Ze([ct.common,ct.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ht.linedashed_vert,fragmentShader:Ht.linedashed_frag},depth:{uniforms:Ze([ct.common,ct.displacementmap]),vertexShader:Ht.depth_vert,fragmentShader:Ht.depth_frag},normal:{uniforms:Ze([ct.common,ct.bumpmap,ct.normalmap,ct.displacementmap,{opacity:{value:1}}]),vertexShader:Ht.meshnormal_vert,fragmentShader:Ht.meshnormal_frag},sprite:{uniforms:Ze([ct.sprite,ct.fog]),vertexShader:Ht.sprite_vert,fragmentShader:Ht.sprite_frag},background:{uniforms:{uvTransform:{value:new Ot},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ht.background_vert,fragmentShader:Ht.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ot}},vertexShader:Ht.backgroundCube_vert,fragmentShader:Ht.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ht.cube_vert,fragmentShader:Ht.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ht.equirect_vert,fragmentShader:Ht.equirect_frag},distanceRGBA:{uniforms:Ze([ct.common,ct.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ht.distanceRGBA_vert,fragmentShader:Ht.distanceRGBA_frag},shadow:{uniforms:Ze([ct.lights,ct.fog,{color:{value:new Tt(0)},opacity:{value:1}}]),vertexShader:Ht.shadow_vert,fragmentShader:Ht.shadow_frag}};jn.physical={uniforms:Ze([jn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ot},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ot},clearcoatNormalScale:{value:new Ut(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ot},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ot},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ot},sheen:{value:0},sheenColor:{value:new Tt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ot},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ot},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ot},transmissionSamplerSize:{value:new Ut},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ot},attenuationDistance:{value:0},attenuationColor:{value:new Tt(0)},specularColor:{value:new Tt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ot},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ot},anisotropyVector:{value:new Ut},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ot}}]),vertexShader:Ht.meshphysical_vert,fragmentShader:Ht.meshphysical_frag};var xl={r:0,b:0,g:0},xr=new Dn,N_=new de;function F_(n,t,e,i,r,s,o){let a=new Tt(0),c=s===!0?0:1,l,h,u=null,f=0,d=null;function g(b){let y=b.isScene===!0?b.background:null;return y&&y.isTexture&&(y=(b.backgroundBlurriness>0?e:t).get(y)),y}function x(b){let y=!1,A=g(b);A===null?p(a,c):A&&A.isColor&&(p(A,1),y=!0);let w=n.xr.getEnvironmentBlendMode();w==="additive"?i.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(b,y){let A=g(y);A&&(A.isCubeTexture||A.mapping===Io)?(h===void 0&&(h=new Bt(new Ge(1,1,1),new Le({name:"BackgroundCubeMaterial",uniforms:gr(jn.backgroundCube.uniforms),vertexShader:jn.backgroundCube.vertexShader,fragmentShader:jn.backgroundCube.fragmentShader,side:en,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,C,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),xr.copy(y.backgroundRotation),xr.x*=-1,xr.y*=-1,xr.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(xr.y*=-1,xr.z*=-1),h.material.uniforms.envMap.value=A,h.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(N_.makeRotationFromEuler(xr)),h.material.toneMapped=Jt.getTransfer(A.colorSpace)!==re,(u!==A||f!==A.version||d!==n.toneMapping)&&(h.material.needsUpdate=!0,u=A,f=A.version,d=n.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):A&&A.isTexture&&(l===void 0&&(l=new Bt(new xn(2,2),new Le({name:"BackgroundMaterial",uniforms:gr(jn.background.uniforms),vertexShader:jn.background.vertexShader,fragmentShader:jn.background.fragmentShader,side:mi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=A,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=Jt.getTransfer(A.colorSpace)!==re,A.matrixAutoUpdate===!0&&A.updateMatrix(),l.material.uniforms.uvTransform.value.copy(A.matrix),(u!==A||f!==A.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,u=A,f=A.version,d=n.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function p(b,y){b.getRGB(xl,tu(n)),i.buffers.color.setClear(xl.r,xl.g,xl.b,y,o)}function M(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,y=1){a.set(b),c=y,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(b){c=b,p(a,c)},render:x,addToRenderList:m,dispose:M}}function z_(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=f(null),s=r,o=!1;function a(v,R,P,z,L){let k=!1,F=u(z,P,R);s!==F&&(s=F,l(s.object)),k=d(v,z,P,L),k&&g(v,z,P,L),L!==null&&t.update(L,n.ELEMENT_ARRAY_BUFFER),(k||o)&&(o=!1,y(v,R,P,z),L!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(L).buffer))}function c(){return n.createVertexArray()}function l(v){return n.bindVertexArray(v)}function h(v){return n.deleteVertexArray(v)}function u(v,R,P){let z=P.wireframe===!0,L=i[v.id];L===void 0&&(L={},i[v.id]=L);let k=L[R.id];k===void 0&&(k={},L[R.id]=k);let F=k[z];return F===void 0&&(F=f(c()),k[z]=F),F}function f(v){let R=[],P=[],z=[];for(let L=0;L<e;L++)R[L]=0,P[L]=0,z[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:P,attributeDivisors:z,object:v,attributes:{},index:null}}function d(v,R,P,z){let L=s.attributes,k=R.attributes,F=0,Y=P.getAttributes();for(let V in Y)if(Y[V].location>=0){let lt=L[V],xt=k[V];if(xt===void 0&&(V==="instanceMatrix"&&v.instanceMatrix&&(xt=v.instanceMatrix),V==="instanceColor"&&v.instanceColor&&(xt=v.instanceColor)),lt===void 0||lt.attribute!==xt||xt&&lt.data!==xt.data)return!0;F++}return s.attributesNum!==F||s.index!==z}function g(v,R,P,z){let L={},k=R.attributes,F=0,Y=P.getAttributes();for(let V in Y)if(Y[V].location>=0){let lt=k[V];lt===void 0&&(V==="instanceMatrix"&&v.instanceMatrix&&(lt=v.instanceMatrix),V==="instanceColor"&&v.instanceColor&&(lt=v.instanceColor));let xt={};xt.attribute=lt,lt&&lt.data&&(xt.data=lt.data),L[V]=xt,F++}s.attributes=L,s.attributesNum=F,s.index=z}function x(){let v=s.newAttributes;for(let R=0,P=v.length;R<P;R++)v[R]=0}function m(v){p(v,0)}function p(v,R){let P=s.newAttributes,z=s.enabledAttributes,L=s.attributeDivisors;P[v]=1,z[v]===0&&(n.enableVertexAttribArray(v),z[v]=1),L[v]!==R&&(n.vertexAttribDivisor(v,R),L[v]=R)}function M(){let v=s.newAttributes,R=s.enabledAttributes;for(let P=0,z=R.length;P<z;P++)R[P]!==v[P]&&(n.disableVertexAttribArray(P),R[P]=0)}function b(v,R,P,z,L,k,F){F===!0?n.vertexAttribIPointer(v,R,P,L,k):n.vertexAttribPointer(v,R,P,z,L,k)}function y(v,R,P,z){x();let L=z.attributes,k=P.getAttributes(),F=R.defaultAttributeValues;for(let Y in k){let V=k[Y];if(V.location>=0){let nt=L[Y];if(nt===void 0&&(Y==="instanceMatrix"&&v.instanceMatrix&&(nt=v.instanceMatrix),Y==="instanceColor"&&v.instanceColor&&(nt=v.instanceColor)),nt!==void 0){let lt=nt.normalized,xt=nt.itemSize,It=t.get(nt);if(It===void 0)continue;let $t=It.buffer,ae=It.type,Yt=It.bytesPerElement,$=ae===n.INT||ae===n.UNSIGNED_INT||nt.gpuType===Fc;if(nt.isInterleavedBufferAttribute){let K=nt.data,mt=K.stride,Nt=nt.offset;if(K.isInstancedInterleavedBuffer){for(let Et=0;Et<V.locationSize;Et++)p(V.location+Et,K.meshPerAttribute);v.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let Et=0;Et<V.locationSize;Et++)m(V.location+Et);n.bindBuffer(n.ARRAY_BUFFER,$t);for(let Et=0;Et<V.locationSize;Et++)b(V.location+Et,xt/V.locationSize,ae,lt,mt*Yt,(Nt+xt/V.locationSize*Et)*Yt,$)}else{if(nt.isInstancedBufferAttribute){for(let K=0;K<V.locationSize;K++)p(V.location+K,nt.meshPerAttribute);v.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let K=0;K<V.locationSize;K++)m(V.location+K);n.bindBuffer(n.ARRAY_BUFFER,$t);for(let K=0;K<V.locationSize;K++)b(V.location+K,xt/V.locationSize,ae,lt,xt*Yt,xt/V.locationSize*K*Yt,$)}}else if(F!==void 0){let lt=F[Y];if(lt!==void 0)switch(lt.length){case 2:n.vertexAttrib2fv(V.location,lt);break;case 3:n.vertexAttrib3fv(V.location,lt);break;case 4:n.vertexAttrib4fv(V.location,lt);break;default:n.vertexAttrib1fv(V.location,lt)}}}}M()}function A(){T();for(let v in i){let R=i[v];for(let P in R){let z=R[P];for(let L in z)h(z[L].object),delete z[L];delete R[P]}delete i[v]}}function w(v){if(i[v.id]===void 0)return;let R=i[v.id];for(let P in R){let z=R[P];for(let L in z)h(z[L].object),delete z[L];delete R[P]}delete i[v.id]}function C(v){for(let R in i){let P=i[R];if(P[v.id]===void 0)continue;let z=P[v.id];for(let L in z)h(z[L].object),delete z[L];delete P[v.id]}}function T(){_(),o=!0,s!==r&&(s=r,l(s.object))}function _(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:T,resetDefaultState:_,dispose:A,releaseStatesOfGeometry:w,releaseStatesOfProgram:C,initAttributes:x,enableAttribute:m,disableUnusedAttributes:M}}function O_(n,t,e){let i;function r(l){i=l}function s(l,h){n.drawArrays(i,l,h),e.update(h,i,1)}function o(l,h,u){u!==0&&(n.drawArraysInstanced(i,l,h,u),e.update(h,i,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];e.update(d,i,1)}function c(l,h,u,f){if(u===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)o(l[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(i,l,0,h,0,f,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*f[x];e.update(g,i,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function B_(n,t,e,i){let r;function s(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){let C=t.get("EXT_texture_filter_anisotropic");r=n.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(C){return!(C!==Tn&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){let T=C===vs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==Ln&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==Un&&!T)}function c(C){if(C==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=g>0,w=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:M,maxVaryings:b,maxFragmentUniforms:y,vertexTextures:A,maxSamples:w}}function k_(n){let t=this,e=null,i=0,r=!1,s=!1,o=new Xn,a=new Ot,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||i!==0||r;return r=f,i=u.length,d},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=n.get(u);if(!r||g===null||g.length===0||s&&!m)s?h(null):l();else{let M=s?0:i,b=M*4,y=p.clippingState||null;c.value=y,y=h(g,f,b,d);for(let A=0;A!==b;++A)y[A]=e[A];p.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,f,d,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=c.value,g!==!0||m===null){let p=d+x*4,M=f.matrixWorldInverse;a.getNormalMatrix(M),(m===null||m.length<p)&&(m=new Float32Array(p));for(let b=0,y=d;b!==x;++b,y+=4)o.copy(u[b]).applyMatrix4(M,a),o.normal.toArray(m,y),m[y+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function V_(n){let t=new WeakMap;function e(o,a){return a===Lc?o.mapping=pr:a===Uc&&(o.mapping=mr),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Lc||a===Uc)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new uc(c.height);return l.fromEquirectangularTexture(n,o),t.set(o,l),o.addEventListener("dispose",r),e(l.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function s(){t=new WeakMap}return{get:i,dispose:s}}var ws=4,pp=[.125,.215,.35,.446,.526,.582],vr=20,ru=new Ro,mp=new Tt,su=null,ou=0,au=0,cu=!1,_r=(1+Math.sqrt(5))/2,Ss=1/_r,gp=[new U(-_r,Ss,0),new U(_r,Ss,0),new U(-Ss,0,_r),new U(Ss,0,_r),new U(0,_r,-Ss),new U(0,_r,Ss),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],G_=new U,vl=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,r=100,s={}){let{size:o=256,position:a=G_}=s;su=this._renderer.getRenderTarget(),ou=this._renderer.getActiveCubeFace(),au=this._renderer.getActiveMipmapLevel(),cu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,i,r,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_p(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=yp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(su,ou,au),this._renderer.xr.enabled=cu,t.scissorTest=!1,yl(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===pr||t.mapping===mr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),su=this._renderer.getRenderTarget(),ou=this._renderer.getActiveCubeFace(),au=this._renderer.getActiveMipmapLevel(),cu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Ve,minFilter:Ve,generateMipmaps:!1,type:vs,format:Tn,colorSpace:hr,depthBuffer:!1},r=xp(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=xp(t,e,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=H_(s)),this._blurMaterial=W_(s,t,e)}return r}_compileMaterial(t){let e=new Bt(this._lodPlanes[0],t);this._renderer.compile(e,ru)}_sceneToCubeUV(t,e,i,r,s){let c=new ke(90,1,e,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(mp),u.toneMapping=Mi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(r),u.clearDepth(),u.setRenderTarget(null));let x=new an({name:"PMREM.Background",side:en,depthWrite:!1,depthTest:!1}),m=new Bt(new Ge,x),p=!1,M=t.background;M?M.isColor&&(x.color.copy(M),t.background=null,p=!0):(x.color.copy(mp),p=!0);for(let b=0;b<6;b++){let y=b%3;y===0?(c.up.set(0,l[b],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+h[b],s.y,s.z)):y===1?(c.up.set(0,0,l[b]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+h[b],s.z)):(c.up.set(0,l[b],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+h[b]));let A=this._cubeSize;yl(r,y*A,b>2?A:0,A,A),u.setRenderTarget(r),p&&u.render(m,c),u.render(t,c)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=d,u.autoClear=f,t.background=M}_textureToCubeUV(t,e){let i=this._renderer,r=t.mapping===pr||t.mapping===mr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=_p()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=yp());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new Bt(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;let c=this._cubeSize;yl(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(o,ru)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=gp[(r-s-1)%gp.length];this._blur(t,s-1,s,o,a)}e.autoClear=i}_blur(t,e,i,r,s){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,r,"latitudinal",s),this._halfBlur(o,t,i,i,r,"longitudinal",s)}_halfBlur(t,e,i,r,s,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Bt(this._lodPlanes[r],l),f=l.uniforms,d=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*vr-1),x=s/g,m=isFinite(s)?1+Math.floor(h*x):vr;m>vr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${vr}`);let p=[],M=0;for(let C=0;C<vr;++C){let T=C/x,_=Math.exp(-T*T/2);p.push(_),C===0?M+=_:C<m&&(M+=2*_)}for(let C=0;C<p.length;C++)p[C]=p[C]/M;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:b}=this;f.dTheta.value=g,f.mipInt.value=b-i;let y=this._sizeLods[r],A=3*y*(r>b-ws?r-b+ws:0),w=4*(this._cubeSize-y);yl(e,A,w,3*y,2*y),c.setRenderTarget(e),c.render(u,ru)}};function H_(n){let t=[],e=[],i=[],r=n,s=n-ws+1+pp.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);e.push(a);let c=1/a;o>n-ws?c=pp[o-n+ws-1]:o===0&&(c=0),i.push(c);let l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,x=3,m=2,p=1,M=new Float32Array(x*g*d),b=new Float32Array(m*g*d),y=new Float32Array(p*g*d);for(let w=0;w<d;w++){let C=w%3*2/3-1,T=w>2?0:-1,_=[C,T,0,C+2/3,T,0,C+2/3,T+1,0,C,T,0,C+2/3,T+1,0,C,T+1,0];M.set(_,x*g*w),b.set(f,m*g*w);let v=[w,w,w,w,w,w];y.set(v,p*g*w)}let A=new he;A.setAttribute("position",new pe(M,x)),A.setAttribute("uv",new pe(b,m)),A.setAttribute("faceIndex",new pe(y,p)),t.push(A),r>ws&&r--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function xp(n,t,e){let i=new wn(n,t,e);return i.texture.mapping=Io,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function yl(n,t,e,i,r){n.viewport.set(t,e,i,r),n.scissor.set(t,e,i,r)}function W_(n,t,e){let i=new Float32Array(vr),r=new U(0,1,0);return new Le({name:"SphericalGaussianBlur",defines:{n:vr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:yu(),fragmentShader:`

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
		`,blending:vi,depthTest:!1,depthWrite:!1})}function yp(){return new Le({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:yu(),fragmentShader:`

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
		`,blending:vi,depthTest:!1,depthWrite:!1})}function _p(){return new Le({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:yu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:vi,depthTest:!1,depthWrite:!1})}function yu(){return`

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
	`}function X_(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===Lc||c===Uc,h=c===pr||c===mr;if(l||h){let u=t.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new vl(n)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return l&&d&&d.height>0||h&&d&&r(d)?(e===null&&(e=new vl(n)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function r(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function s(a){let c=a.target;c.removeEventListener("dispose",s);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function q_(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return t[i]=r,r}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let r=e(i);return r===null&&hs("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function Y_(n,t,e,i){let r={},s=new WeakMap;function o(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete r[f.id];let d=s.get(f);d&&(t.remove(d),s.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return r[f.id]===!0||(f.addEventListener("dispose",o),r[f.id]=!0,e.memory.geometries++),f}function c(u){let f=u.attributes;for(let d in f)t.update(f[d],n.ARRAY_BUFFER)}function l(u){let f=[],d=u.index,g=u.attributes.position,x=0;if(d!==null){let M=d.array;x=d.version;for(let b=0,y=M.length;b<y;b+=3){let A=M[b+0],w=M[b+1],C=M[b+2];f.push(A,w,w,C,C,A)}}else if(g!==void 0){let M=g.array;x=g.version;for(let b=0,y=M.length/3-1;b<y;b+=3){let A=b+0,w=b+1,C=b+2;f.push(A,w,w,C,C,A)}}else return;let m=new(Qh(f)?go:mo)(f,1);m.version=x;let p=s.get(u);p&&t.remove(p),s.set(u,m)}function h(u){let f=s.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return s.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function Z_(n,t,e){let i;function r(f){i=f}let s,o;function a(f){s=f.type,o=f.bytesPerElement}function c(f,d){n.drawElements(i,d,s,f*o),e.update(d,i,1)}function l(f,d,g){g!==0&&(n.drawElementsInstanced(i,d,s,f*o,g),e.update(d,i,g))}function h(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,s,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];e.update(m,i,1)}function u(f,d,g,x){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)l(f[p]/o,d[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(i,d,0,s,f,0,x,0,g);let p=0;for(let M=0;M<g;M++)p+=d[M]*x[M];e.update(p,i,1)}}this.setMode=r,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function $_(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(s/3);break;case n.LINES:e.lines+=a*(s/2);break;case n.LINE_STRIP:e.lines+=a*(s-1);break;case n.LINE_LOOP:e.lines+=a*s;break;case n.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:i}}function J_(n,t,e){let i=new WeakMap,r=new Qt;function s(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(a);if(f===void 0||f.count!==u){let _=function(){C.dispose(),i.delete(a),a.removeEventListener("dispose",_)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],b=0;d===!0&&(b=1),g===!0&&(b=2),x===!0&&(b=3);let y=a.attributes.position.count*b,A=1;y>t.maxTextureSize&&(A=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let w=new Float32Array(y*A*4*u),C=new uo(w,y,A,u);C.type=Un,C.needsUpdate=!0;let T=b*4;for(let v=0;v<u;v++){let R=m[v],P=p[v],z=M[v],L=y*A*4*v;for(let k=0;k<R.count;k++){let F=k*T;d===!0&&(r.fromBufferAttribute(R,k),w[L+F+0]=r.x,w[L+F+1]=r.y,w[L+F+2]=r.z,w[L+F+3]=0),g===!0&&(r.fromBufferAttribute(P,k),w[L+F+4]=r.x,w[L+F+5]=r.y,w[L+F+6]=r.z,w[L+F+7]=0),x===!0&&(r.fromBufferAttribute(z,k),w[L+F+8]=r.x,w[L+F+9]=r.y,w[L+F+10]=r.z,w[L+F+11]=z.itemSize===4?r.w:1)}}f={count:u,texture:C,size:new Ut(y,A)},i.set(a,f),a.addEventListener("dispose",_)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let d=0;for(let x=0;x<l.length;x++)d+=l[x];let g=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:s}}function K_(n,t,e,i){let r=new WeakMap;function s(c){let l=i.render.frame,h=c.geometry,u=t.get(c,h);if(r.get(u)!==l&&(t.update(u),r.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==l&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==l&&(f.update(),r.set(f,l))}return u}function o(){r=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:s,dispose:o}}var Op=new Qe,vp=new bo(1,1),Bp=new uo,kp=new lc,Vp=new yo,Mp=[],bp=[],Sp=new Float32Array(16),wp=new Float32Array(9),Tp=new Float32Array(4);function Es(n,t,e){let i=n[0];if(i<=0||i>0)return n;let r=t*e,s=Mp[r];if(s===void 0&&(s=new Float32Array(r),Mp[r]=s),t!==0){i.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(s,a)}return s}function Ne(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Fe(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function bl(n,t){let e=bp[t];e===void 0&&(e=new Int32Array(t),bp[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function j_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Q_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;n.uniform2fv(this.addr,t),Fe(e,t)}}function tv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ne(e,t))return;n.uniform3fv(this.addr,t),Fe(e,t)}}function ev(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;n.uniform4fv(this.addr,t),Fe(e,t)}}function nv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ne(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Fe(e,t)}else{if(Ne(e,i))return;Tp.set(i),n.uniformMatrix2fv(this.addr,!1,Tp),Fe(e,i)}}function iv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ne(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Fe(e,t)}else{if(Ne(e,i))return;wp.set(i),n.uniformMatrix3fv(this.addr,!1,wp),Fe(e,i)}}function rv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ne(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Fe(e,t)}else{if(Ne(e,i))return;Sp.set(i),n.uniformMatrix4fv(this.addr,!1,Sp),Fe(e,i)}}function sv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function ov(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;n.uniform2iv(this.addr,t),Fe(e,t)}}function av(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ne(e,t))return;n.uniform3iv(this.addr,t),Fe(e,t)}}function cv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;n.uniform4iv(this.addr,t),Fe(e,t)}}function lv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function hv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;n.uniform2uiv(this.addr,t),Fe(e,t)}}function uv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ne(e,t))return;n.uniform3uiv(this.addr,t),Fe(e,t)}}function fv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;n.uniform4uiv(this.addr,t),Fe(e,t)}}function dv(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(vp.compareFunction=Kh,s=vp):s=Op,e.setTexture2D(t||s,r)}function pv(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTexture3D(t||kp,r)}function mv(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTextureCube(t||Vp,r)}function gv(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTexture2DArray(t||Bp,r)}function xv(n){switch(n){case 5126:return j_;case 35664:return Q_;case 35665:return tv;case 35666:return ev;case 35674:return nv;case 35675:return iv;case 35676:return rv;case 5124:case 35670:return sv;case 35667:case 35671:return ov;case 35668:case 35672:return av;case 35669:case 35673:return cv;case 5125:return lv;case 36294:return hv;case 36295:return uv;case 36296:return fv;case 35678:case 36198:case 36298:case 36306:case 35682:return dv;case 35679:case 36299:case 36307:return pv;case 35680:case 36300:case 36308:case 36293:return mv;case 36289:case 36303:case 36311:case 36292:return gv}}function yv(n,t){n.uniform1fv(this.addr,t)}function _v(n,t){let e=Es(t,this.size,2);n.uniform2fv(this.addr,e)}function vv(n,t){let e=Es(t,this.size,3);n.uniform3fv(this.addr,e)}function Mv(n,t){let e=Es(t,this.size,4);n.uniform4fv(this.addr,e)}function bv(n,t){let e=Es(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Sv(n,t){let e=Es(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function wv(n,t){let e=Es(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Tv(n,t){n.uniform1iv(this.addr,t)}function Ev(n,t){n.uniform2iv(this.addr,t)}function Av(n,t){n.uniform3iv(this.addr,t)}function Cv(n,t){n.uniform4iv(this.addr,t)}function Rv(n,t){n.uniform1uiv(this.addr,t)}function Iv(n,t){n.uniform2uiv(this.addr,t)}function Pv(n,t){n.uniform3uiv(this.addr,t)}function Dv(n,t){n.uniform4uiv(this.addr,t)}function Lv(n,t,e){let i=this.cache,r=t.length,s=bl(e,r);Ne(i,s)||(n.uniform1iv(this.addr,s),Fe(i,s));for(let o=0;o!==r;++o)e.setTexture2D(t[o]||Op,s[o])}function Uv(n,t,e){let i=this.cache,r=t.length,s=bl(e,r);Ne(i,s)||(n.uniform1iv(this.addr,s),Fe(i,s));for(let o=0;o!==r;++o)e.setTexture3D(t[o]||kp,s[o])}function Nv(n,t,e){let i=this.cache,r=t.length,s=bl(e,r);Ne(i,s)||(n.uniform1iv(this.addr,s),Fe(i,s));for(let o=0;o!==r;++o)e.setTextureCube(t[o]||Vp,s[o])}function Fv(n,t,e){let i=this.cache,r=t.length,s=bl(e,r);Ne(i,s)||(n.uniform1iv(this.addr,s),Fe(i,s));for(let o=0;o!==r;++o)e.setTexture2DArray(t[o]||Bp,s[o])}function zv(n){switch(n){case 5126:return yv;case 35664:return _v;case 35665:return vv;case 35666:return Mv;case 35674:return bv;case 35675:return Sv;case 35676:return wv;case 5124:case 35670:return Tv;case 35667:case 35671:return Ev;case 35668:case 35672:return Av;case 35669:case 35673:return Cv;case 5125:return Rv;case 36294:return Iv;case 36295:return Pv;case 36296:return Dv;case 35678:case 36198:case 36298:case 36306:case 35682:return Lv;case 35679:case 36299:case 36307:return Uv;case 35680:case 36300:case 36308:case 36293:return Nv;case 36289:case 36303:case 36311:case 36292:return Fv}}var hu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=xv(e.type)}},uu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=zv(e.type)}},fu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(t,e[a.id],i)}}},lu=/(\w+)(\])?(\[|\.)?/g;function Ep(n,t){n.seq.push(t),n.map[t.id]=t}function Ov(n,t,e){let i=n.name,r=i.length;for(lu.lastIndex=0;;){let s=lu.exec(i),o=lu.lastIndex,a=s[1],c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===r){Ep(e,l===void 0?new hu(a,n,t):new uu(a,n,t));break}else{let u=e.map[a];u===void 0&&(u=new fu(a),Ep(e,u)),e=u}}}var Ts=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let s=t.getActiveUniform(e,r),o=t.getUniformLocation(e,s.name);Ov(s,o,this)}}setValue(t,e,i,r){let s=this.map[e];s!==void 0&&s.setValue(t,i,r)}setOptional(t,e,i){let r=e[i];r!==void 0&&this.setValue(t,i,r)}static upload(t,e,i,r){for(let s=0,o=e.length;s!==o;++s){let a=e[s],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,r)}}static seqWithValue(t,e){let i=[];for(let r=0,s=t.length;r!==s;++r){let o=t[r];o.id in e&&i.push(o)}return i}};function Ap(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var Bv=37297,kv=0;function Vv(n,t){let e=n.split(`
`),i=[],r=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=r;o<s;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var Cp=new Ot;function Gv(n){Jt._getMatrix(Cp,Jt.workingColorSpace,n);let t=`mat3( ${Cp.elements.map(e=>e.toFixed(4))} )`;switch(Jt.getTransfer(n)){case co:return[t,"LinearTransferOETF"];case re:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Rp(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=(n.getShaderInfoLog(t)||"").trim();if(i&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+Vv(n.getShaderSource(t),a)}else return s}function Hv(n,t){let e=Gv(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Wv(n,t){let e;switch(t){case Wd:e="Linear";break;case Xd:e="Reinhard";break;case qd:e="Cineon";break;case Yd:e="ACESFilmic";break;case $d:e="AgX";break;case Jd:e="Neutral";break;case Zd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var _l=new U;function Xv(){Jt.getLuminanceCoefficients(_l);let n=_l.x.toFixed(4),t=_l.y.toFixed(4),e=_l.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function qv(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(zo).join(`
`)}function Yv(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Zv(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(t,r),o=s.name,a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function zo(n){return n!==""}function Ip(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Pp(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var $v=/^[ \t]*#include +<([\w\d./]+)>/gm;function du(n){return n.replace($v,Kv)}var Jv=new Map;function Kv(n,t){let e=Ht[t];if(e===void 0){let i=Jv.get(t);if(i!==void 0)e=Ht[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return du(e)}var jv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Dp(n){return n.replace(jv,Qv)}function Qv(n,t,e,i){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Lp(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function tM(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Oh?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Sd?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Kn&&(t="SHADOWMAP_TYPE_VSM"),t}function eM(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case pr:case mr:t="ENVMAP_TYPE_CUBE";break;case Io:t="ENVMAP_TYPE_CUBE_UV";break}return t}function nM(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===mr&&(t="ENVMAP_MODE_REFRACTION"),t}function iM(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Vh:t="ENVMAP_BLENDING_MULTIPLY";break;case Gd:t="ENVMAP_BLENDING_MIX";break;case Hd:t="ENVMAP_BLENDING_ADD";break}return t}function rM(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function sM(n,t,e,i){let r=n.getContext(),s=e.defines,o=e.vertexShader,a=e.fragmentShader,c=tM(e),l=eM(e),h=nM(e),u=iM(e),f=rM(e),d=qv(e),g=Yv(s),x=r.createProgram(),m,p,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(zo).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(zo).join(`
`),p.length>0&&(p+=`
`)):(m=[Lp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(zo).join(`
`),p=[Lp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Mi?"#define TONE_MAPPING":"",e.toneMapping!==Mi?Ht.tonemapping_pars_fragment:"",e.toneMapping!==Mi?Wv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ht.colorspace_pars_fragment,Hv("linearToOutputTexel",e.outputColorSpace),Xv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(zo).join(`
`)),o=du(o),o=Ip(o,e),o=Pp(o,e),a=du(a),a=Ip(a,e),a=Pp(a,e),o=Dp(o),a=Dp(a),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===jh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===jh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let b=M+m+o,y=M+p+a,A=Ap(r,r.VERTEX_SHADER,b),w=Ap(r,r.FRAGMENT_SHADER,y);r.attachShader(x,A),r.attachShader(x,w),e.index0AttributeName!==void 0?r.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function C(R){if(n.debug.checkShaderErrors){let P=r.getProgramInfoLog(x)||"",z=r.getShaderInfoLog(A)||"",L=r.getShaderInfoLog(w)||"",k=P.trim(),F=z.trim(),Y=L.trim(),V=!0,nt=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(V=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,x,A,w);else{let lt=Rp(r,A,"vertex"),xt=Rp(r,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+k+`
`+lt+`
`+xt)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(F===""||Y==="")&&(nt=!1);nt&&(R.diagnostics={runnable:V,programLog:k,vertexShader:{log:F,prefix:m},fragmentShader:{log:Y,prefix:p}})}r.deleteShader(A),r.deleteShader(w),T=new Ts(r,x),_=Zv(r,x)}let T;this.getUniforms=function(){return T===void 0&&C(this),T};let _;this.getAttributes=function(){return _===void 0&&C(this),_};let v=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=r.getProgramParameter(x,Bv)),v},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=kv++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=A,this.fragmentShader=w,this}var oM=0,pu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,r=this._getShaderStage(e),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new mu(t),e.set(t,i)),i}},mu=class{constructor(t){this.id=oM++,this.code=t,this.usedTimes=0}};function aM(n,t,e,i,r,s,o){let a=new po,c=new pu,l=new Set,h=[],u=r.logarithmicDepthBuffer,f=r.vertexTextures,d=r.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(_){return l.add(_),_===0?"uv":`uv${_}`}function m(_,v,R,P,z){let L=P.fog,k=z.geometry,F=_.isMeshStandardMaterial?P.environment:null,Y=(_.isMeshStandardMaterial?e:t).get(_.envMap||F),V=Y&&Y.mapping===Io?Y.image.height:null,nt=g[_.type];_.precision!==null&&(d=r.getMaxPrecision(_.precision),d!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",d,"instead."));let lt=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,xt=lt!==void 0?lt.length:0,It=0;k.morphAttributes.position!==void 0&&(It=1),k.morphAttributes.normal!==void 0&&(It=2),k.morphAttributes.color!==void 0&&(It=3);let $t,ae,Yt,$;if(nt){let ee=jn[nt];$t=ee.vertexShader,ae=ee.fragmentShader}else $t=_.vertexShader,ae=_.fragmentShader,c.update(_),Yt=c.getVertexShaderID(_),$=c.getFragmentShaderID(_);let K=n.getRenderTarget(),mt=n.state.buffers.depth.getReversed(),Nt=z.isInstancedMesh===!0,Et=z.isBatchedMesh===!0,Zt=!!_.map,Xe=!!_.matcap,D=!!Y,ve=!!_.aoMap,zt=!!_.lightMap,Dt=!!_.bumpMap,_t=!!_.normalMap,Me=!!_.displacementMap,vt=!!_.emissiveMap,Vt=!!_.metalnessMap,Oe=!!_.roughnessMap,Re=_.anisotropy>0,I=_.clearcoat>0,S=_.dispersion>0,G=_.iridescence>0,Z=_.sheen>0,j=_.transmission>0,q=Re&&!!_.anisotropyMap,wt=I&&!!_.clearcoatMap,st=I&&!!_.clearcoatNormalMap,Mt=I&&!!_.clearcoatRoughnessMap,bt=G&&!!_.iridescenceMap,it=G&&!!_.iridescenceThicknessMap,ft=Z&&!!_.sheenColorMap,Pt=Z&&!!_.sheenRoughnessMap,St=!!_.specularMap,ht=!!_.specularColorMap,kt=!!_.specularIntensityMap,N=j&&!!_.transmissionMap,rt=j&&!!_.thicknessMap,ot=!!_.gradientMap,pt=!!_.alphaMap,Q=_.alphaTest>0,J=!!_.alphaHash,yt=!!_.extensions,Ft=Mi;_.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(Ft=n.toneMapping);let me={shaderID:nt,shaderType:_.type,shaderName:_.name,vertexShader:$t,fragmentShader:ae,defines:_.defines,customVertexShaderID:Yt,customFragmentShaderID:$,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:d,batching:Et,batchingColor:Et&&z._colorsTexture!==null,instancing:Nt,instancingColor:Nt&&z.instanceColor!==null,instancingMorph:Nt&&z.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:K===null?n.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:hr,alphaToCoverage:!!_.alphaToCoverage,map:Zt,matcap:Xe,envMap:D,envMapMode:D&&Y.mapping,envMapCubeUVHeight:V,aoMap:ve,lightMap:zt,bumpMap:Dt,normalMap:_t,displacementMap:f&&Me,emissiveMap:vt,normalMapObjectSpace:_t&&_.normalMapType===tp,normalMapTangentSpace:_t&&_.normalMapType===Jh,metalnessMap:Vt,roughnessMap:Oe,anisotropy:Re,anisotropyMap:q,clearcoat:I,clearcoatMap:wt,clearcoatNormalMap:st,clearcoatRoughnessMap:Mt,dispersion:S,iridescence:G,iridescenceMap:bt,iridescenceThicknessMap:it,sheen:Z,sheenColorMap:ft,sheenRoughnessMap:Pt,specularMap:St,specularColorMap:ht,specularIntensityMap:kt,transmission:j,transmissionMap:N,thicknessMap:rt,gradientMap:ot,opaque:_.transparent===!1&&_.blending===cr&&_.alphaToCoverage===!1,alphaMap:pt,alphaTest:Q,alphaHash:J,combine:_.combine,mapUv:Zt&&x(_.map.channel),aoMapUv:ve&&x(_.aoMap.channel),lightMapUv:zt&&x(_.lightMap.channel),bumpMapUv:Dt&&x(_.bumpMap.channel),normalMapUv:_t&&x(_.normalMap.channel),displacementMapUv:Me&&x(_.displacementMap.channel),emissiveMapUv:vt&&x(_.emissiveMap.channel),metalnessMapUv:Vt&&x(_.metalnessMap.channel),roughnessMapUv:Oe&&x(_.roughnessMap.channel),anisotropyMapUv:q&&x(_.anisotropyMap.channel),clearcoatMapUv:wt&&x(_.clearcoatMap.channel),clearcoatNormalMapUv:st&&x(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Mt&&x(_.clearcoatRoughnessMap.channel),iridescenceMapUv:bt&&x(_.iridescenceMap.channel),iridescenceThicknessMapUv:it&&x(_.iridescenceThicknessMap.channel),sheenColorMapUv:ft&&x(_.sheenColorMap.channel),sheenRoughnessMapUv:Pt&&x(_.sheenRoughnessMap.channel),specularMapUv:St&&x(_.specularMap.channel),specularColorMapUv:ht&&x(_.specularColorMap.channel),specularIntensityMapUv:kt&&x(_.specularIntensityMap.channel),transmissionMapUv:N&&x(_.transmissionMap.channel),thicknessMapUv:rt&&x(_.thicknessMap.channel),alphaMapUv:pt&&x(_.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(_t||Re),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!k.attributes.uv&&(Zt||pt),fog:!!L,useFog:_.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:_.flatShading===!0&&_.wireframe===!1,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:mt,skinning:z.isSkinnedMesh===!0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:xt,morphTextureStride:It,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ft,decodeVideoTexture:Zt&&_.map.isVideoTexture===!0&&Jt.getTransfer(_.map.colorSpace)===re,decodeVideoTextureEmissive:vt&&_.emissiveMap.isVideoTexture===!0&&Jt.getTransfer(_.emissiveMap.colorSpace)===re,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Ie,flipSided:_.side===en,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:yt&&_.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(yt&&_.extensions.multiDraw===!0||Et)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return me.vertexUv1s=l.has(1),me.vertexUv2s=l.has(2),me.vertexUv3s=l.has(3),l.clear(),me}function p(_){let v=[];if(_.shaderID?v.push(_.shaderID):(v.push(_.customVertexShaderID),v.push(_.customFragmentShaderID)),_.defines!==void 0)for(let R in _.defines)v.push(R),v.push(_.defines[R]);return _.isRawShaderMaterial===!1&&(M(v,_),b(v,_),v.push(n.outputColorSpace)),v.push(_.customProgramCacheKey),v.join()}function M(_,v){_.push(v.precision),_.push(v.outputColorSpace),_.push(v.envMapMode),_.push(v.envMapCubeUVHeight),_.push(v.mapUv),_.push(v.alphaMapUv),_.push(v.lightMapUv),_.push(v.aoMapUv),_.push(v.bumpMapUv),_.push(v.normalMapUv),_.push(v.displacementMapUv),_.push(v.emissiveMapUv),_.push(v.metalnessMapUv),_.push(v.roughnessMapUv),_.push(v.anisotropyMapUv),_.push(v.clearcoatMapUv),_.push(v.clearcoatNormalMapUv),_.push(v.clearcoatRoughnessMapUv),_.push(v.iridescenceMapUv),_.push(v.iridescenceThicknessMapUv),_.push(v.sheenColorMapUv),_.push(v.sheenRoughnessMapUv),_.push(v.specularMapUv),_.push(v.specularColorMapUv),_.push(v.specularIntensityMapUv),_.push(v.transmissionMapUv),_.push(v.thicknessMapUv),_.push(v.combine),_.push(v.fogExp2),_.push(v.sizeAttenuation),_.push(v.morphTargetsCount),_.push(v.morphAttributeCount),_.push(v.numDirLights),_.push(v.numPointLights),_.push(v.numSpotLights),_.push(v.numSpotLightMaps),_.push(v.numHemiLights),_.push(v.numRectAreaLights),_.push(v.numDirLightShadows),_.push(v.numPointLightShadows),_.push(v.numSpotLightShadows),_.push(v.numSpotLightShadowsWithMaps),_.push(v.numLightProbes),_.push(v.shadowMapType),_.push(v.toneMapping),_.push(v.numClippingPlanes),_.push(v.numClipIntersection),_.push(v.depthPacking)}function b(_,v){a.disableAll(),v.supportsVertexTextures&&a.enable(0),v.instancing&&a.enable(1),v.instancingColor&&a.enable(2),v.instancingMorph&&a.enable(3),v.matcap&&a.enable(4),v.envMap&&a.enable(5),v.normalMapObjectSpace&&a.enable(6),v.normalMapTangentSpace&&a.enable(7),v.clearcoat&&a.enable(8),v.iridescence&&a.enable(9),v.alphaTest&&a.enable(10),v.vertexColors&&a.enable(11),v.vertexAlphas&&a.enable(12),v.vertexUv1s&&a.enable(13),v.vertexUv2s&&a.enable(14),v.vertexUv3s&&a.enable(15),v.vertexTangents&&a.enable(16),v.anisotropy&&a.enable(17),v.alphaHash&&a.enable(18),v.batching&&a.enable(19),v.dispersion&&a.enable(20),v.batchingColor&&a.enable(21),v.gradientMap&&a.enable(22),_.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reversedDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),_.push(a.mask)}function y(_){let v=g[_.type],R;if(v){let P=jn[v];R=up.clone(P.uniforms)}else R=_.uniforms;return R}function A(_,v){let R;for(let P=0,z=h.length;P<z;P++){let L=h[P];if(L.cacheKey===v){R=L,++R.usedTimes;break}}return R===void 0&&(R=new sM(n,v,_,s),h.push(R)),R}function w(_){if(--_.usedTimes===0){let v=h.indexOf(_);h[v]=h[h.length-1],h.pop(),_.destroy()}}function C(_){c.remove(_)}function T(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:y,acquireProgram:A,releaseProgram:w,releaseShaderCache:C,programs:h,dispose:T}}function cM(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,c){n.get(o)[a]=c}function s(){n=new WeakMap}return{has:t,get:e,remove:i,update:r,dispose:s}}function lM(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Up(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Np(){let n=[],t=0,e=[],i=[],r=[];function s(){t=0,e.length=0,i.length=0,r.length=0}function o(u,f,d,g,x,m){let p=n[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},n[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=x,p.group=m),t++,p}function a(u,f,d,g,x,m){let p=o(u,f,d,g,x,m);d.transmission>0?i.push(p):d.transparent===!0?r.push(p):e.push(p)}function c(u,f,d,g,x,m){let p=o(u,f,d,g,x,m);d.transmission>0?i.unshift(p):d.transparent===!0?r.unshift(p):e.unshift(p)}function l(u,f){e.length>1&&e.sort(u||lM),i.length>1&&i.sort(f||Up),r.length>1&&r.sort(f||Up)}function h(){for(let u=t,f=n.length;u<f;u++){let d=n[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:r,init:s,push:a,unshift:c,finish:h,sort:l}}function hM(){let n=new WeakMap;function t(i,r){let s=n.get(i),o;return s===void 0?(o=new Np,n.set(i,[o])):r>=s.length?(o=new Np,s.push(o)):o=s[r],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function uM(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new U,color:new Tt};break;case"SpotLight":e={position:new U,direction:new U,color:new Tt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new Tt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new Tt,groundColor:new Tt};break;case"RectAreaLight":e={color:new Tt,position:new U,halfWidth:new U,halfHeight:new U};break}return n[t.id]=e,e}}}function fM(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ut};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ut};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ut,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var dM=0;function pM(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function mM(n){let t=new uM,e=fM(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new U);let r=new U,s=new de,o=new de;function a(l){let h=0,u=0,f=0;for(let _=0;_<9;_++)i.probe[_].set(0,0,0);let d=0,g=0,x=0,m=0,p=0,M=0,b=0,y=0,A=0,w=0,C=0;l.sort(pM);for(let _=0,v=l.length;_<v;_++){let R=l[_],P=R.color,z=R.intensity,L=R.distance,k=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=P.r*z,u+=P.g*z,f+=P.b*z;else if(R.isLightProbe){for(let F=0;F<9;F++)i.probe[F].addScaledVector(R.sh.coefficients[F],z);C++}else if(R.isDirectionalLight){let F=t.get(R);if(F.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let Y=R.shadow,V=e.get(R);V.shadowIntensity=Y.intensity,V.shadowBias=Y.bias,V.shadowNormalBias=Y.normalBias,V.shadowRadius=Y.radius,V.shadowMapSize=Y.mapSize,i.directionalShadow[d]=V,i.directionalShadowMap[d]=k,i.directionalShadowMatrix[d]=R.shadow.matrix,M++}i.directional[d]=F,d++}else if(R.isSpotLight){let F=t.get(R);F.position.setFromMatrixPosition(R.matrixWorld),F.color.copy(P).multiplyScalar(z),F.distance=L,F.coneCos=Math.cos(R.angle),F.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),F.decay=R.decay,i.spot[x]=F;let Y=R.shadow;if(R.map&&(i.spotLightMap[A]=R.map,A++,Y.updateMatrices(R),R.castShadow&&w++),i.spotLightMatrix[x]=Y.matrix,R.castShadow){let V=e.get(R);V.shadowIntensity=Y.intensity,V.shadowBias=Y.bias,V.shadowNormalBias=Y.normalBias,V.shadowRadius=Y.radius,V.shadowMapSize=Y.mapSize,i.spotShadow[x]=V,i.spotShadowMap[x]=k,y++}x++}else if(R.isRectAreaLight){let F=t.get(R);F.color.copy(P).multiplyScalar(z),F.halfWidth.set(R.width*.5,0,0),F.halfHeight.set(0,R.height*.5,0),i.rectArea[m]=F,m++}else if(R.isPointLight){let F=t.get(R);if(F.color.copy(R.color).multiplyScalar(R.intensity),F.distance=R.distance,F.decay=R.decay,R.castShadow){let Y=R.shadow,V=e.get(R);V.shadowIntensity=Y.intensity,V.shadowBias=Y.bias,V.shadowNormalBias=Y.normalBias,V.shadowRadius=Y.radius,V.shadowMapSize=Y.mapSize,V.shadowCameraNear=Y.camera.near,V.shadowCameraFar=Y.camera.far,i.pointShadow[g]=V,i.pointShadowMap[g]=k,i.pointShadowMatrix[g]=R.shadow.matrix,b++}i.point[g]=F,g++}else if(R.isHemisphereLight){let F=t.get(R);F.skyColor.copy(R.color).multiplyScalar(z),F.groundColor.copy(R.groundColor).multiplyScalar(z),i.hemi[p]=F,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ct.LTC_FLOAT_1,i.rectAreaLTC2=ct.LTC_FLOAT_2):(i.rectAreaLTC1=ct.LTC_HALF_1,i.rectAreaLTC2=ct.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let T=i.hash;(T.directionalLength!==d||T.pointLength!==g||T.spotLength!==x||T.rectAreaLength!==m||T.hemiLength!==p||T.numDirectionalShadows!==M||T.numPointShadows!==b||T.numSpotShadows!==y||T.numSpotMaps!==A||T.numLightProbes!==C)&&(i.directional.length=d,i.spot.length=x,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.pointShadow.length=b,i.pointShadowMap.length=b,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=M,i.pointShadowMatrix.length=b,i.spotLightMatrix.length=y+A-w,i.spotLightMap.length=A,i.numSpotLightShadowsWithMaps=w,i.numLightProbes=C,T.directionalLength=d,T.pointLength=g,T.spotLength=x,T.rectAreaLength=m,T.hemiLength=p,T.numDirectionalShadows=M,T.numPointShadows=b,T.numSpotShadows=y,T.numSpotMaps=A,T.numLightProbes=C,i.version=dM++)}function c(l,h){let u=0,f=0,d=0,g=0,x=0,m=h.matrixWorldInverse;for(let p=0,M=l.length;p<M;p++){let b=l[p];if(b.isDirectionalLight){let y=i.directional[u];y.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(m),u++}else if(b.isSpotLight){let y=i.spot[d];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(m),d++}else if(b.isRectAreaLight){let y=i.rectArea[g];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(m),o.identity(),s.copy(b.matrixWorld),s.premultiply(m),o.extractRotation(s),y.halfWidth.set(b.width*.5,0,0),y.halfHeight.set(0,b.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),g++}else if(b.isPointLight){let y=i.point[f];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(m),f++}else if(b.isHemisphereLight){let y=i.hemi[x];y.direction.setFromMatrixPosition(b.matrixWorld),y.direction.transformDirection(m),x++}}}return{setup:a,setupView:c,state:i}}function Fp(n){let t=new mM(n),e=[],i=[];function r(h){l.camera=h,e.length=0,i.length=0}function s(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:o}}function gM(n){let t=new WeakMap;function e(r,s=0){let o=t.get(r),a;return o===void 0?(a=new Fp(n),t.set(r,[a])):s>=o.length?(a=new Fp(n),o.push(a)):a=o[s],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var xM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,yM=`uniform sampler2D shadow_pass;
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
}`;function _M(n,t,e){let i=new ms,r=new Ut,s=new Ut,o=new Qt,a=new dc({depthPacking:Qd}),c=new pc,l={},h=e.maxTextureSize,u={[mi]:en,[en]:mi,[Ie]:Ie},f=new Le({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ut},radius:{value:4}},vertexShader:xM,fragmentShader:yM}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new he;g.setAttribute("position",new pe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Bt(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Oh;let p=this.type;this.render=function(w,C,T){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;let _=n.getRenderTarget(),v=n.getActiveCubeFace(),R=n.getActiveMipmapLevel(),P=n.state;P.setBlending(vi),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let z=p!==Kn&&this.type===Kn,L=p===Kn&&this.type!==Kn;for(let k=0,F=w.length;k<F;k++){let Y=w[k],V=Y.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",Y,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;r.copy(V.mapSize);let nt=V.getFrameExtents();if(r.multiply(nt),s.copy(V.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/nt.x),r.x=s.x*nt.x,V.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/nt.y),r.y=s.y*nt.y,V.mapSize.y=s.y)),V.map===null||z===!0||L===!0){let xt=this.type!==Kn?{minFilter:on,magFilter:on}:{};V.map!==null&&V.map.dispose(),V.map=new wn(r.x,r.y,xt),V.map.texture.name=Y.name+".shadowMap",V.camera.updateProjectionMatrix()}n.setRenderTarget(V.map),n.clear();let lt=V.getViewportCount();for(let xt=0;xt<lt;xt++){let It=V.getViewport(xt);o.set(s.x*It.x,s.y*It.y,s.x*It.z,s.y*It.w),P.viewport(o),V.updateMatrices(Y,xt),i=V.getFrustum(),y(C,T,V.camera,Y,this.type)}V.isPointLightShadow!==!0&&this.type===Kn&&M(V,T),V.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(_,v,R)};function M(w,C){let T=t.update(x);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new wn(r.x,r.y)),f.uniforms.shadow_pass.value=w.map.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(C,null,T,f,x,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(C,null,T,d,x,null)}function b(w,C,T,_){let v=null,R=T.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(R!==void 0)v=R;else if(v=T.isPointLight===!0?c:a,n.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){let P=v.uuid,z=C.uuid,L=l[P];L===void 0&&(L={},l[P]=L);let k=L[z];k===void 0&&(k=v.clone(),L[z]=k,C.addEventListener("dispose",A)),v=k}if(v.visible=C.visible,v.wireframe=C.wireframe,_===Kn?v.side=C.shadowSide!==null?C.shadowSide:C.side:v.side=C.shadowSide!==null?C.shadowSide:u[C.side],v.alphaMap=C.alphaMap,v.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,v.map=C.map,v.clipShadows=C.clipShadows,v.clippingPlanes=C.clippingPlanes,v.clipIntersection=C.clipIntersection,v.displacementMap=C.displacementMap,v.displacementScale=C.displacementScale,v.displacementBias=C.displacementBias,v.wireframeLinewidth=C.wireframeLinewidth,v.linewidth=C.linewidth,T.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let P=n.properties.get(v);P.light=T}return v}function y(w,C,T,_,v){if(w.visible===!1)return;if(w.layers.test(C.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&v===Kn)&&(!w.frustumCulled||i.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,w.matrixWorld);let z=t.update(w),L=w.material;if(Array.isArray(L)){let k=z.groups;for(let F=0,Y=k.length;F<Y;F++){let V=k[F],nt=L[V.materialIndex];if(nt&&nt.visible){let lt=b(w,nt,_,v);w.onBeforeShadow(n,w,C,T,z,lt,V),n.renderBufferDirect(T,null,z,lt,w,V),w.onAfterShadow(n,w,C,T,z,lt,V)}}}else if(L.visible){let k=b(w,L,_,v);w.onBeforeShadow(n,w,C,T,z,k,null),n.renderBufferDirect(T,null,z,k,w,null),w.onAfterShadow(n,w,C,T,z,k,null)}}let P=w.children;for(let z=0,L=P.length;z<L;z++)y(P[z],C,T,_,v)}function A(w){w.target.removeEventListener("dispose",A);for(let T in l){let _=l[T],v=w.target.uuid;v in _&&(_[v].dispose(),delete _[v])}}}var vM={[Ec]:Ac,[Cc]:Pc,[Rc]:Dc,[lr]:Ic,[Ac]:Ec,[Pc]:Cc,[Dc]:Rc,[Ic]:lr};function MM(n,t){function e(){let N=!1,rt=new Qt,ot=null,pt=new Qt(0,0,0,0);return{setMask:function(Q){ot!==Q&&!N&&(n.colorMask(Q,Q,Q,Q),ot=Q)},setLocked:function(Q){N=Q},setClear:function(Q,J,yt,Ft,me){me===!0&&(Q*=Ft,J*=Ft,yt*=Ft),rt.set(Q,J,yt,Ft),pt.equals(rt)===!1&&(n.clearColor(Q,J,yt,Ft),pt.copy(rt))},reset:function(){N=!1,ot=null,pt.set(-1,0,0,0)}}}function i(){let N=!1,rt=!1,ot=null,pt=null,Q=null;return{setReversed:function(J){if(rt!==J){let yt=t.get("EXT_clip_control");J?yt.clipControlEXT(yt.LOWER_LEFT_EXT,yt.ZERO_TO_ONE_EXT):yt.clipControlEXT(yt.LOWER_LEFT_EXT,yt.NEGATIVE_ONE_TO_ONE_EXT),rt=J;let Ft=Q;Q=null,this.setClear(Ft)}},getReversed:function(){return rt},setTest:function(J){J?K(n.DEPTH_TEST):mt(n.DEPTH_TEST)},setMask:function(J){ot!==J&&!N&&(n.depthMask(J),ot=J)},setFunc:function(J){if(rt&&(J=vM[J]),pt!==J){switch(J){case Ec:n.depthFunc(n.NEVER);break;case Ac:n.depthFunc(n.ALWAYS);break;case Cc:n.depthFunc(n.LESS);break;case lr:n.depthFunc(n.LEQUAL);break;case Rc:n.depthFunc(n.EQUAL);break;case Ic:n.depthFunc(n.GEQUAL);break;case Pc:n.depthFunc(n.GREATER);break;case Dc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}pt=J}},setLocked:function(J){N=J},setClear:function(J){Q!==J&&(rt&&(J=1-J),n.clearDepth(J),Q=J)},reset:function(){N=!1,ot=null,pt=null,Q=null,rt=!1}}}function r(){let N=!1,rt=null,ot=null,pt=null,Q=null,J=null,yt=null,Ft=null,me=null;return{setTest:function(ee){N||(ee?K(n.STENCIL_TEST):mt(n.STENCIL_TEST))},setMask:function(ee){rt!==ee&&!N&&(n.stencilMask(ee),rt=ee)},setFunc:function(ee,ai,Hn){(ot!==ee||pt!==ai||Q!==Hn)&&(n.stencilFunc(ee,ai,Hn),ot=ee,pt=ai,Q=Hn)},setOp:function(ee,ai,Hn){(J!==ee||yt!==ai||Ft!==Hn)&&(n.stencilOp(ee,ai,Hn),J=ee,yt=ai,Ft=Hn)},setLocked:function(ee){N=ee},setClear:function(ee){me!==ee&&(n.clearStencil(ee),me=ee)},reset:function(){N=!1,rt=null,ot=null,pt=null,Q=null,J=null,yt=null,Ft=null,me=null}}}let s=new e,o=new i,a=new r,c=new WeakMap,l=new WeakMap,h={},u={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,M=null,b=null,y=null,A=null,w=null,C=new Tt(0,0,0),T=0,_=!1,v=null,R=null,P=null,z=null,L=null,k=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,Y=0,V=n.getParameter(n.VERSION);V.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(V)[1]),F=Y>=1):V.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),F=Y>=2);let nt=null,lt={},xt=n.getParameter(n.SCISSOR_BOX),It=n.getParameter(n.VIEWPORT),$t=new Qt().fromArray(xt),ae=new Qt().fromArray(It);function Yt(N,rt,ot,pt){let Q=new Uint8Array(4),J=n.createTexture();n.bindTexture(N,J),n.texParameteri(N,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(N,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let yt=0;yt<ot;yt++)N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY?n.texImage3D(rt,0,n.RGBA,1,1,pt,0,n.RGBA,n.UNSIGNED_BYTE,Q):n.texImage2D(rt+yt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Q);return J}let $={};$[n.TEXTURE_2D]=Yt(n.TEXTURE_2D,n.TEXTURE_2D,1),$[n.TEXTURE_CUBE_MAP]=Yt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),$[n.TEXTURE_2D_ARRAY]=Yt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),$[n.TEXTURE_3D]=Yt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),K(n.DEPTH_TEST),o.setFunc(lr),Dt(!1),_t(zh),K(n.CULL_FACE),ve(vi);function K(N){h[N]!==!0&&(n.enable(N),h[N]=!0)}function mt(N){h[N]!==!1&&(n.disable(N),h[N]=!1)}function Nt(N,rt){return u[N]!==rt?(n.bindFramebuffer(N,rt),u[N]=rt,N===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=rt),N===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=rt),!0):!1}function Et(N,rt){let ot=d,pt=!1;if(N){ot=f.get(rt),ot===void 0&&(ot=[],f.set(rt,ot));let Q=N.textures;if(ot.length!==Q.length||ot[0]!==n.COLOR_ATTACHMENT0){for(let J=0,yt=Q.length;J<yt;J++)ot[J]=n.COLOR_ATTACHMENT0+J;ot.length=Q.length,pt=!0}}else ot[0]!==n.BACK&&(ot[0]=n.BACK,pt=!0);pt&&n.drawBuffers(ot)}function Zt(N){return g!==N?(n.useProgram(N),g=N,!0):!1}let Xe={[Bi]:n.FUNC_ADD,[Td]:n.FUNC_SUBTRACT,[Ed]:n.FUNC_REVERSE_SUBTRACT};Xe[Ad]=n.MIN,Xe[Cd]=n.MAX;let D={[Rd]:n.ZERO,[Id]:n.ONE,[Pd]:n.SRC_COLOR,[ec]:n.SRC_ALPHA,[zd]:n.SRC_ALPHA_SATURATE,[Nd]:n.DST_COLOR,[Ld]:n.DST_ALPHA,[Dd]:n.ONE_MINUS_SRC_COLOR,[nc]:n.ONE_MINUS_SRC_ALPHA,[Fd]:n.ONE_MINUS_DST_COLOR,[Ud]:n.ONE_MINUS_DST_ALPHA,[Od]:n.CONSTANT_COLOR,[Bd]:n.ONE_MINUS_CONSTANT_COLOR,[kd]:n.CONSTANT_ALPHA,[Vd]:n.ONE_MINUS_CONSTANT_ALPHA};function ve(N,rt,ot,pt,Q,J,yt,Ft,me,ee){if(N===vi){x===!0&&(mt(n.BLEND),x=!1);return}if(x===!1&&(K(n.BLEND),x=!0),N!==wd){if(N!==m||ee!==_){if((p!==Bi||y!==Bi)&&(n.blendEquation(n.FUNC_ADD),p=Bi,y=Bi),ee)switch(N){case cr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Hi:n.blendFunc(n.ONE,n.ONE);break;case Bh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case kh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case cr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Hi:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Bh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case kh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}M=null,b=null,A=null,w=null,C.set(0,0,0),T=0,m=N,_=ee}return}Q=Q||rt,J=J||ot,yt=yt||pt,(rt!==p||Q!==y)&&(n.blendEquationSeparate(Xe[rt],Xe[Q]),p=rt,y=Q),(ot!==M||pt!==b||J!==A||yt!==w)&&(n.blendFuncSeparate(D[ot],D[pt],D[J],D[yt]),M=ot,b=pt,A=J,w=yt),(Ft.equals(C)===!1||me!==T)&&(n.blendColor(Ft.r,Ft.g,Ft.b,me),C.copy(Ft),T=me),m=N,_=!1}function zt(N,rt){N.side===Ie?mt(n.CULL_FACE):K(n.CULL_FACE);let ot=N.side===en;rt&&(ot=!ot),Dt(ot),N.blending===cr&&N.transparent===!1?ve(vi):ve(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),s.setMask(N.colorWrite);let pt=N.stencilWrite;a.setTest(pt),pt&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),vt(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?K(n.SAMPLE_ALPHA_TO_COVERAGE):mt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Dt(N){v!==N&&(N?n.frontFace(n.CW):n.frontFace(n.CCW),v=N)}function _t(N){N!==Md?(K(n.CULL_FACE),N!==R&&(N===zh?n.cullFace(n.BACK):N===bd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):mt(n.CULL_FACE),R=N}function Me(N){N!==P&&(F&&n.lineWidth(N),P=N)}function vt(N,rt,ot){N?(K(n.POLYGON_OFFSET_FILL),(z!==rt||L!==ot)&&(n.polygonOffset(rt,ot),z=rt,L=ot)):mt(n.POLYGON_OFFSET_FILL)}function Vt(N){N?K(n.SCISSOR_TEST):mt(n.SCISSOR_TEST)}function Oe(N){N===void 0&&(N=n.TEXTURE0+k-1),nt!==N&&(n.activeTexture(N),nt=N)}function Re(N,rt,ot){ot===void 0&&(nt===null?ot=n.TEXTURE0+k-1:ot=nt);let pt=lt[ot];pt===void 0&&(pt={type:void 0,texture:void 0},lt[ot]=pt),(pt.type!==N||pt.texture!==rt)&&(nt!==ot&&(n.activeTexture(ot),nt=ot),n.bindTexture(N,rt||$[N]),pt.type=N,pt.texture=rt)}function I(){let N=lt[nt];N!==void 0&&N.type!==void 0&&(n.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function S(){try{n.compressedTexImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function G(){try{n.compressedTexImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Z(){try{n.texSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function j(){try{n.texSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function q(){try{n.compressedTexSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function wt(){try{n.compressedTexSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function st(){try{n.texStorage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Mt(){try{n.texStorage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function bt(){try{n.texImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function it(){try{n.texImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ft(N){$t.equals(N)===!1&&(n.scissor(N.x,N.y,N.z,N.w),$t.copy(N))}function Pt(N){ae.equals(N)===!1&&(n.viewport(N.x,N.y,N.z,N.w),ae.copy(N))}function St(N,rt){let ot=l.get(rt);ot===void 0&&(ot=new WeakMap,l.set(rt,ot));let pt=ot.get(N);pt===void 0&&(pt=n.getUniformBlockIndex(rt,N.name),ot.set(N,pt))}function ht(N,rt){let pt=l.get(rt).get(N);c.get(rt)!==pt&&(n.uniformBlockBinding(rt,pt,N.__bindingPointIndex),c.set(rt,pt))}function kt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},nt=null,lt={},u={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,M=null,b=null,y=null,A=null,w=null,C=new Tt(0,0,0),T=0,_=!1,v=null,R=null,P=null,z=null,L=null,$t.set(0,0,n.canvas.width,n.canvas.height),ae.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:K,disable:mt,bindFramebuffer:Nt,drawBuffers:Et,useProgram:Zt,setBlending:ve,setMaterial:zt,setFlipSided:Dt,setCullFace:_t,setLineWidth:Me,setPolygonOffset:vt,setScissorTest:Vt,activeTexture:Oe,bindTexture:Re,unbindTexture:I,compressedTexImage2D:S,compressedTexImage3D:G,texImage2D:bt,texImage3D:it,updateUBOMapping:St,uniformBlockBinding:ht,texStorage2D:st,texStorage3D:Mt,texSubImage2D:Z,texSubImage3D:j,compressedTexSubImage2D:q,compressedTexSubImage3D:wt,scissor:ft,viewport:Pt,reset:kt}}function bM(n,t,e,i,r,s,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ut,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,S){return d?new OffscreenCanvas(I,S):ho("canvas")}function x(I,S,G){let Z=1,j=Re(I);if((j.width>G||j.height>G)&&(Z=G/Math.max(j.width,j.height)),Z<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let q=Math.floor(Z*j.width),wt=Math.floor(Z*j.height);u===void 0&&(u=g(q,wt));let st=S?g(q,wt):u;return st.width=q,st.height=wt,st.getContext("2d").drawImage(I,0,0,q,wt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+q+"x"+wt+")."),st}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),I;return I}function m(I){return I.generateMipmaps}function p(I){n.generateMipmap(I)}function M(I){return I.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?n.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(I,S,G,Z,j=!1){if(I!==null){if(n[I]!==void 0)return n[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let q=S;if(S===n.RED&&(G===n.FLOAT&&(q=n.R32F),G===n.HALF_FLOAT&&(q=n.R16F),G===n.UNSIGNED_BYTE&&(q=n.R8)),S===n.RED_INTEGER&&(G===n.UNSIGNED_BYTE&&(q=n.R8UI),G===n.UNSIGNED_SHORT&&(q=n.R16UI),G===n.UNSIGNED_INT&&(q=n.R32UI),G===n.BYTE&&(q=n.R8I),G===n.SHORT&&(q=n.R16I),G===n.INT&&(q=n.R32I)),S===n.RG&&(G===n.FLOAT&&(q=n.RG32F),G===n.HALF_FLOAT&&(q=n.RG16F),G===n.UNSIGNED_BYTE&&(q=n.RG8)),S===n.RG_INTEGER&&(G===n.UNSIGNED_BYTE&&(q=n.RG8UI),G===n.UNSIGNED_SHORT&&(q=n.RG16UI),G===n.UNSIGNED_INT&&(q=n.RG32UI),G===n.BYTE&&(q=n.RG8I),G===n.SHORT&&(q=n.RG16I),G===n.INT&&(q=n.RG32I)),S===n.RGB_INTEGER&&(G===n.UNSIGNED_BYTE&&(q=n.RGB8UI),G===n.UNSIGNED_SHORT&&(q=n.RGB16UI),G===n.UNSIGNED_INT&&(q=n.RGB32UI),G===n.BYTE&&(q=n.RGB8I),G===n.SHORT&&(q=n.RGB16I),G===n.INT&&(q=n.RGB32I)),S===n.RGBA_INTEGER&&(G===n.UNSIGNED_BYTE&&(q=n.RGBA8UI),G===n.UNSIGNED_SHORT&&(q=n.RGBA16UI),G===n.UNSIGNED_INT&&(q=n.RGBA32UI),G===n.BYTE&&(q=n.RGBA8I),G===n.SHORT&&(q=n.RGBA16I),G===n.INT&&(q=n.RGBA32I)),S===n.RGB&&(G===n.UNSIGNED_INT_5_9_9_9_REV&&(q=n.RGB9_E5),G===n.UNSIGNED_INT_10F_11F_11F_REV&&(q=n.R11F_G11F_B10F)),S===n.RGBA){let wt=j?co:Jt.getTransfer(Z);G===n.FLOAT&&(q=n.RGBA32F),G===n.HALF_FLOAT&&(q=n.RGBA16F),G===n.UNSIGNED_BYTE&&(q=wt===re?n.SRGB8_ALPHA8:n.RGBA8),G===n.UNSIGNED_SHORT_4_4_4_4&&(q=n.RGBA4),G===n.UNSIGNED_SHORT_5_5_5_1&&(q=n.RGB5_A1)}return(q===n.R16F||q===n.R32F||q===n.RG16F||q===n.RG32F||q===n.RGBA16F||q===n.RGBA32F)&&t.get("EXT_color_buffer_float"),q}function y(I,S){let G;return I?S===null||S===Xi||S===Ms?G=n.DEPTH24_STENCIL8:S===Un?G=n.DEPTH32F_STENCIL8:S===_s&&(G=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Xi||S===Ms?G=n.DEPTH_COMPONENT24:S===Un?G=n.DEPTH_COMPONENT32F:S===_s&&(G=n.DEPTH_COMPONENT16),G}function A(I,S){return m(I)===!0||I.isFramebufferTexture&&I.minFilter!==on&&I.minFilter!==Ve?Math.log2(Math.max(S.width,S.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?S.mipmaps.length:1}function w(I){let S=I.target;S.removeEventListener("dispose",w),T(S),S.isVideoTexture&&h.delete(S)}function C(I){let S=I.target;S.removeEventListener("dispose",C),v(S)}function T(I){let S=i.get(I);if(S.__webglInit===void 0)return;let G=I.source,Z=f.get(G);if(Z){let j=Z[S.__cacheKey];j.usedTimes--,j.usedTimes===0&&_(I),Object.keys(Z).length===0&&f.delete(G)}i.remove(I)}function _(I){let S=i.get(I);n.deleteTexture(S.__webglTexture);let G=I.source,Z=f.get(G);delete Z[S.__cacheKey],o.memory.textures--}function v(I){let S=i.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),i.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(S.__webglFramebuffer[Z]))for(let j=0;j<S.__webglFramebuffer[Z].length;j++)n.deleteFramebuffer(S.__webglFramebuffer[Z][j]);else n.deleteFramebuffer(S.__webglFramebuffer[Z]);S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer[Z])}else{if(Array.isArray(S.__webglFramebuffer))for(let Z=0;Z<S.__webglFramebuffer.length;Z++)n.deleteFramebuffer(S.__webglFramebuffer[Z]);else n.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&n.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let Z=0;Z<S.__webglColorRenderbuffer.length;Z++)S.__webglColorRenderbuffer[Z]&&n.deleteRenderbuffer(S.__webglColorRenderbuffer[Z]);S.__webglDepthRenderbuffer&&n.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let G=I.textures;for(let Z=0,j=G.length;Z<j;Z++){let q=i.get(G[Z]);q.__webglTexture&&(n.deleteTexture(q.__webglTexture),o.memory.textures--),i.remove(G[Z])}i.remove(I)}let R=0;function P(){R=0}function z(){let I=R;return I>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+r.maxTextures),R+=1,I}function L(I){let S=[];return S.push(I.wrapS),S.push(I.wrapT),S.push(I.wrapR||0),S.push(I.magFilter),S.push(I.minFilter),S.push(I.anisotropy),S.push(I.internalFormat),S.push(I.format),S.push(I.type),S.push(I.generateMipmaps),S.push(I.premultiplyAlpha),S.push(I.flipY),S.push(I.unpackAlignment),S.push(I.colorSpace),S.join()}function k(I,S){let G=i.get(I);if(I.isVideoTexture&&Vt(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&G.__version!==I.version){let Z=I.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(G,I,S);return}}else I.isExternalTexture&&(G.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,G.__webglTexture,n.TEXTURE0+S)}function F(I,S){let G=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&G.__version!==I.version){$(G,I,S);return}e.bindTexture(n.TEXTURE_2D_ARRAY,G.__webglTexture,n.TEXTURE0+S)}function Y(I,S){let G=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&G.__version!==I.version){$(G,I,S);return}e.bindTexture(n.TEXTURE_3D,G.__webglTexture,n.TEXTURE0+S)}function V(I,S){let G=i.get(I);if(I.version>0&&G.__version!==I.version){K(G,I,S);return}e.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture,n.TEXTURE0+S)}let nt={[cs]:n.REPEAT,[zi]:n.CLAMP_TO_EDGE,[ic]:n.MIRRORED_REPEAT},lt={[on]:n.NEAREST,[Kd]:n.NEAREST_MIPMAP_NEAREST,[Po]:n.NEAREST_MIPMAP_LINEAR,[Ve]:n.LINEAR,[Nc]:n.LINEAR_MIPMAP_NEAREST,[Wi]:n.LINEAR_MIPMAP_LINEAR},xt={[ep]:n.NEVER,[ap]:n.ALWAYS,[np]:n.LESS,[Kh]:n.LEQUAL,[ip]:n.EQUAL,[op]:n.GEQUAL,[rp]:n.GREATER,[sp]:n.NOTEQUAL};function It(I,S){if(S.type===Un&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===Ve||S.magFilter===Nc||S.magFilter===Po||S.magFilter===Wi||S.minFilter===Ve||S.minFilter===Nc||S.minFilter===Po||S.minFilter===Wi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(I,n.TEXTURE_WRAP_S,nt[S.wrapS]),n.texParameteri(I,n.TEXTURE_WRAP_T,nt[S.wrapT]),(I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY)&&n.texParameteri(I,n.TEXTURE_WRAP_R,nt[S.wrapR]),n.texParameteri(I,n.TEXTURE_MAG_FILTER,lt[S.magFilter]),n.texParameteri(I,n.TEXTURE_MIN_FILTER,lt[S.minFilter]),S.compareFunction&&(n.texParameteri(I,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(I,n.TEXTURE_COMPARE_FUNC,xt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===on||S.minFilter!==Po&&S.minFilter!==Wi||S.type===Un&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){let G=t.get("EXT_texture_filter_anisotropic");n.texParameterf(I,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,r.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function $t(I,S){let G=!1;I.__webglInit===void 0&&(I.__webglInit=!0,S.addEventListener("dispose",w));let Z=S.source,j=f.get(Z);j===void 0&&(j={},f.set(Z,j));let q=L(S);if(q!==I.__cacheKey){j[q]===void 0&&(j[q]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,G=!0),j[q].usedTimes++;let wt=j[I.__cacheKey];wt!==void 0&&(j[I.__cacheKey].usedTimes--,wt.usedTimes===0&&_(S)),I.__cacheKey=q,I.__webglTexture=j[q].texture}return G}function ae(I,S,G){return Math.floor(Math.floor(I/G)/S)}function Yt(I,S,G,Z){let q=I.updateRanges;if(q.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,S.width,S.height,G,Z,S.data);else{q.sort((it,ft)=>it.start-ft.start);let wt=0;for(let it=1;it<q.length;it++){let ft=q[wt],Pt=q[it],St=ft.start+ft.count,ht=ae(Pt.start,S.width,4),kt=ae(ft.start,S.width,4);Pt.start<=St+1&&ht===kt&&ae(Pt.start+Pt.count-1,S.width,4)===ht?ft.count=Math.max(ft.count,Pt.start+Pt.count-ft.start):(++wt,q[wt]=Pt)}q.length=wt+1;let st=n.getParameter(n.UNPACK_ROW_LENGTH),Mt=n.getParameter(n.UNPACK_SKIP_PIXELS),bt=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,S.width);for(let it=0,ft=q.length;it<ft;it++){let Pt=q[it],St=Math.floor(Pt.start/4),ht=Math.ceil(Pt.count/4),kt=St%S.width,N=Math.floor(St/S.width),rt=ht,ot=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,kt),n.pixelStorei(n.UNPACK_SKIP_ROWS,N),e.texSubImage2D(n.TEXTURE_2D,0,kt,N,rt,ot,G,Z,S.data)}I.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,st),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Mt),n.pixelStorei(n.UNPACK_SKIP_ROWS,bt)}}function $(I,S,G){let Z=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(Z=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&(Z=n.TEXTURE_3D);let j=$t(I,S),q=S.source;e.bindTexture(Z,I.__webglTexture,n.TEXTURE0+G);let wt=i.get(q);if(q.version!==wt.__version||j===!0){e.activeTexture(n.TEXTURE0+G);let st=Jt.getPrimaries(Jt.workingColorSpace),Mt=S.colorSpace===Nn?null:Jt.getPrimaries(S.colorSpace),bt=S.colorSpace===Nn||st===Mt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,bt);let it=x(S.image,!1,r.maxTextureSize);it=Oe(S,it);let ft=s.convert(S.format,S.colorSpace),Pt=s.convert(S.type),St=b(S.internalFormat,ft,Pt,S.colorSpace,S.isVideoTexture);It(Z,S);let ht,kt=S.mipmaps,N=S.isVideoTexture!==!0,rt=wt.__version===void 0||j===!0,ot=q.dataReady,pt=A(S,it);if(S.isDepthTexture)St=y(S.format===bs,S.type),rt&&(N?e.texStorage2D(n.TEXTURE_2D,1,St,it.width,it.height):e.texImage2D(n.TEXTURE_2D,0,St,it.width,it.height,0,ft,Pt,null));else if(S.isDataTexture)if(kt.length>0){N&&rt&&e.texStorage2D(n.TEXTURE_2D,pt,St,kt[0].width,kt[0].height);for(let Q=0,J=kt.length;Q<J;Q++)ht=kt[Q],N?ot&&e.texSubImage2D(n.TEXTURE_2D,Q,0,0,ht.width,ht.height,ft,Pt,ht.data):e.texImage2D(n.TEXTURE_2D,Q,St,ht.width,ht.height,0,ft,Pt,ht.data);S.generateMipmaps=!1}else N?(rt&&e.texStorage2D(n.TEXTURE_2D,pt,St,it.width,it.height),ot&&Yt(S,it,ft,Pt)):e.texImage2D(n.TEXTURE_2D,0,St,it.width,it.height,0,ft,Pt,it.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){N&&rt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,pt,St,kt[0].width,kt[0].height,it.depth);for(let Q=0,J=kt.length;Q<J;Q++)if(ht=kt[Q],S.format!==Tn)if(ft!==null)if(N){if(ot)if(S.layerUpdates.size>0){let yt=iu(ht.width,ht.height,S.format,S.type);for(let Ft of S.layerUpdates){let me=ht.data.subarray(Ft*yt/ht.data.BYTES_PER_ELEMENT,(Ft+1)*yt/ht.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Q,0,0,Ft,ht.width,ht.height,1,ft,me)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Q,0,0,0,ht.width,ht.height,it.depth,ft,ht.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Q,St,ht.width,ht.height,it.depth,0,ht.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else N?ot&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,Q,0,0,0,ht.width,ht.height,it.depth,ft,Pt,ht.data):e.texImage3D(n.TEXTURE_2D_ARRAY,Q,St,ht.width,ht.height,it.depth,0,ft,Pt,ht.data)}else{N&&rt&&e.texStorage2D(n.TEXTURE_2D,pt,St,kt[0].width,kt[0].height);for(let Q=0,J=kt.length;Q<J;Q++)ht=kt[Q],S.format!==Tn?ft!==null?N?ot&&e.compressedTexSubImage2D(n.TEXTURE_2D,Q,0,0,ht.width,ht.height,ft,ht.data):e.compressedTexImage2D(n.TEXTURE_2D,Q,St,ht.width,ht.height,0,ht.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):N?ot&&e.texSubImage2D(n.TEXTURE_2D,Q,0,0,ht.width,ht.height,ft,Pt,ht.data):e.texImage2D(n.TEXTURE_2D,Q,St,ht.width,ht.height,0,ft,Pt,ht.data)}else if(S.isDataArrayTexture)if(N){if(rt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,pt,St,it.width,it.height,it.depth),ot)if(S.layerUpdates.size>0){let Q=iu(it.width,it.height,S.format,S.type);for(let J of S.layerUpdates){let yt=it.data.subarray(J*Q/it.data.BYTES_PER_ELEMENT,(J+1)*Q/it.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,J,it.width,it.height,1,ft,Pt,yt)}S.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,ft,Pt,it.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,St,it.width,it.height,it.depth,0,ft,Pt,it.data);else if(S.isData3DTexture)N?(rt&&e.texStorage3D(n.TEXTURE_3D,pt,St,it.width,it.height,it.depth),ot&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,ft,Pt,it.data)):e.texImage3D(n.TEXTURE_3D,0,St,it.width,it.height,it.depth,0,ft,Pt,it.data);else if(S.isFramebufferTexture){if(rt)if(N)e.texStorage2D(n.TEXTURE_2D,pt,St,it.width,it.height);else{let Q=it.width,J=it.height;for(let yt=0;yt<pt;yt++)e.texImage2D(n.TEXTURE_2D,yt,St,Q,J,0,ft,Pt,null),Q>>=1,J>>=1}}else if(kt.length>0){if(N&&rt){let Q=Re(kt[0]);e.texStorage2D(n.TEXTURE_2D,pt,St,Q.width,Q.height)}for(let Q=0,J=kt.length;Q<J;Q++)ht=kt[Q],N?ot&&e.texSubImage2D(n.TEXTURE_2D,Q,0,0,ft,Pt,ht):e.texImage2D(n.TEXTURE_2D,Q,St,ft,Pt,ht);S.generateMipmaps=!1}else if(N){if(rt){let Q=Re(it);e.texStorage2D(n.TEXTURE_2D,pt,St,Q.width,Q.height)}ot&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,ft,Pt,it)}else e.texImage2D(n.TEXTURE_2D,0,St,ft,Pt,it);m(S)&&p(Z),wt.__version=q.version,S.onUpdate&&S.onUpdate(S)}I.__version=S.version}function K(I,S,G){if(S.image.length!==6)return;let Z=$t(I,S),j=S.source;e.bindTexture(n.TEXTURE_CUBE_MAP,I.__webglTexture,n.TEXTURE0+G);let q=i.get(j);if(j.version!==q.__version||Z===!0){e.activeTexture(n.TEXTURE0+G);let wt=Jt.getPrimaries(Jt.workingColorSpace),st=S.colorSpace===Nn?null:Jt.getPrimaries(S.colorSpace),Mt=S.colorSpace===Nn||wt===st?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Mt);let bt=S.isCompressedTexture||S.image[0].isCompressedTexture,it=S.image[0]&&S.image[0].isDataTexture,ft=[];for(let J=0;J<6;J++)!bt&&!it?ft[J]=x(S.image[J],!0,r.maxCubemapSize):ft[J]=it?S.image[J].image:S.image[J],ft[J]=Oe(S,ft[J]);let Pt=ft[0],St=s.convert(S.format,S.colorSpace),ht=s.convert(S.type),kt=b(S.internalFormat,St,ht,S.colorSpace),N=S.isVideoTexture!==!0,rt=q.__version===void 0||Z===!0,ot=j.dataReady,pt=A(S,Pt);It(n.TEXTURE_CUBE_MAP,S);let Q;if(bt){N&&rt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,pt,kt,Pt.width,Pt.height);for(let J=0;J<6;J++){Q=ft[J].mipmaps;for(let yt=0;yt<Q.length;yt++){let Ft=Q[yt];S.format!==Tn?St!==null?N?ot&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,yt,0,0,Ft.width,Ft.height,St,Ft.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,yt,kt,Ft.width,Ft.height,0,Ft.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):N?ot&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,yt,0,0,Ft.width,Ft.height,St,ht,Ft.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,yt,kt,Ft.width,Ft.height,0,St,ht,Ft.data)}}}else{if(Q=S.mipmaps,N&&rt){Q.length>0&&pt++;let J=Re(ft[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,pt,kt,J.width,J.height)}for(let J=0;J<6;J++)if(it){N?ot&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,ft[J].width,ft[J].height,St,ht,ft[J].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,kt,ft[J].width,ft[J].height,0,St,ht,ft[J].data);for(let yt=0;yt<Q.length;yt++){let me=Q[yt].image[J].image;N?ot&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,yt+1,0,0,me.width,me.height,St,ht,me.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,yt+1,kt,me.width,me.height,0,St,ht,me.data)}}else{N?ot&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,St,ht,ft[J]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,kt,St,ht,ft[J]);for(let yt=0;yt<Q.length;yt++){let Ft=Q[yt];N?ot&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,yt+1,0,0,St,ht,Ft.image[J]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,yt+1,kt,St,ht,Ft.image[J])}}}m(S)&&p(n.TEXTURE_CUBE_MAP),q.__version=j.version,S.onUpdate&&S.onUpdate(S)}I.__version=S.version}function mt(I,S,G,Z,j,q){let wt=s.convert(G.format,G.colorSpace),st=s.convert(G.type),Mt=b(G.internalFormat,wt,st,G.colorSpace),bt=i.get(S),it=i.get(G);if(it.__renderTarget=S,!bt.__hasExternalTextures){let ft=Math.max(1,S.width>>q),Pt=Math.max(1,S.height>>q);j===n.TEXTURE_3D||j===n.TEXTURE_2D_ARRAY?e.texImage3D(j,q,Mt,ft,Pt,S.depth,0,wt,st,null):e.texImage2D(j,q,Mt,ft,Pt,0,wt,st,null)}e.bindFramebuffer(n.FRAMEBUFFER,I),vt(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Z,j,it.__webglTexture,0,Me(S)):(j===n.TEXTURE_2D||j>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Z,j,it.__webglTexture,q),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Nt(I,S,G){if(n.bindRenderbuffer(n.RENDERBUFFER,I),S.depthBuffer){let Z=S.depthTexture,j=Z&&Z.isDepthTexture?Z.type:null,q=y(S.stencilBuffer,j),wt=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,st=Me(S);vt(S)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,st,q,S.width,S.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,st,q,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,q,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,wt,n.RENDERBUFFER,I)}else{let Z=S.textures;for(let j=0;j<Z.length;j++){let q=Z[j],wt=s.convert(q.format,q.colorSpace),st=s.convert(q.type),Mt=b(q.internalFormat,wt,st,q.colorSpace),bt=Me(S);G&&vt(S)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,bt,Mt,S.width,S.height):vt(S)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,bt,Mt,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,Mt,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Et(I,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,I),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Z=i.get(S.depthTexture);Z.__renderTarget=S,(!Z.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),k(S.depthTexture,0);let j=Z.__webglTexture,q=Me(S);if(S.depthTexture.format===ls)vt(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,j,0,q):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,j,0);else if(S.depthTexture.format===bs)vt(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,j,0,q):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,j,0);else throw new Error("Unknown depthTexture format")}function Zt(I){let S=i.get(I),G=I.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==I.depthTexture){let Z=I.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),Z){let j=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,Z.removeEventListener("dispose",j)};Z.addEventListener("dispose",j),S.__depthDisposeCallback=j}S.__boundDepthTexture=Z}if(I.depthTexture&&!S.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");let Z=I.texture.mipmaps;Z&&Z.length>0?Et(S.__webglFramebuffer[0],I):Et(S.__webglFramebuffer,I)}else if(G){S.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[Z]),S.__webglDepthbuffer[Z]===void 0)S.__webglDepthbuffer[Z]=n.createRenderbuffer(),Nt(S.__webglDepthbuffer[Z],I,!1);else{let j=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,q=S.__webglDepthbuffer[Z];n.bindRenderbuffer(n.RENDERBUFFER,q),n.framebufferRenderbuffer(n.FRAMEBUFFER,j,n.RENDERBUFFER,q)}}else{let Z=I.texture.mipmaps;if(Z&&Z.length>0?e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=n.createRenderbuffer(),Nt(S.__webglDepthbuffer,I,!1);else{let j=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,q=S.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,q),n.framebufferRenderbuffer(n.FRAMEBUFFER,j,n.RENDERBUFFER,q)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Xe(I,S,G){let Z=i.get(I);S!==void 0&&mt(Z.__webglFramebuffer,I,I.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),G!==void 0&&Zt(I)}function D(I){let S=I.texture,G=i.get(I),Z=i.get(S);I.addEventListener("dispose",C);let j=I.textures,q=I.isWebGLCubeRenderTarget===!0,wt=j.length>1;if(wt||(Z.__webglTexture===void 0&&(Z.__webglTexture=n.createTexture()),Z.__version=S.version,o.memory.textures++),q){G.__webglFramebuffer=[];for(let st=0;st<6;st++)if(S.mipmaps&&S.mipmaps.length>0){G.__webglFramebuffer[st]=[];for(let Mt=0;Mt<S.mipmaps.length;Mt++)G.__webglFramebuffer[st][Mt]=n.createFramebuffer()}else G.__webglFramebuffer[st]=n.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){G.__webglFramebuffer=[];for(let st=0;st<S.mipmaps.length;st++)G.__webglFramebuffer[st]=n.createFramebuffer()}else G.__webglFramebuffer=n.createFramebuffer();if(wt)for(let st=0,Mt=j.length;st<Mt;st++){let bt=i.get(j[st]);bt.__webglTexture===void 0&&(bt.__webglTexture=n.createTexture(),o.memory.textures++)}if(I.samples>0&&vt(I)===!1){G.__webglMultisampledFramebuffer=n.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let st=0;st<j.length;st++){let Mt=j[st];G.__webglColorRenderbuffer[st]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,G.__webglColorRenderbuffer[st]);let bt=s.convert(Mt.format,Mt.colorSpace),it=s.convert(Mt.type),ft=b(Mt.internalFormat,bt,it,Mt.colorSpace,I.isXRRenderTarget===!0),Pt=Me(I);n.renderbufferStorageMultisample(n.RENDERBUFFER,Pt,ft,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+st,n.RENDERBUFFER,G.__webglColorRenderbuffer[st])}n.bindRenderbuffer(n.RENDERBUFFER,null),I.depthBuffer&&(G.__webglDepthRenderbuffer=n.createRenderbuffer(),Nt(G.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(q){e.bindTexture(n.TEXTURE_CUBE_MAP,Z.__webglTexture),It(n.TEXTURE_CUBE_MAP,S);for(let st=0;st<6;st++)if(S.mipmaps&&S.mipmaps.length>0)for(let Mt=0;Mt<S.mipmaps.length;Mt++)mt(G.__webglFramebuffer[st][Mt],I,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+st,Mt);else mt(G.__webglFramebuffer[st],I,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+st,0);m(S)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(wt){for(let st=0,Mt=j.length;st<Mt;st++){let bt=j[st],it=i.get(bt),ft=n.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ft=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(ft,it.__webglTexture),It(ft,bt),mt(G.__webglFramebuffer,I,bt,n.COLOR_ATTACHMENT0+st,ft,0),m(bt)&&p(ft)}e.unbindTexture()}else{let st=n.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(st=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(st,Z.__webglTexture),It(st,S),S.mipmaps&&S.mipmaps.length>0)for(let Mt=0;Mt<S.mipmaps.length;Mt++)mt(G.__webglFramebuffer[Mt],I,S,n.COLOR_ATTACHMENT0,st,Mt);else mt(G.__webglFramebuffer,I,S,n.COLOR_ATTACHMENT0,st,0);m(S)&&p(st),e.unbindTexture()}I.depthBuffer&&Zt(I)}function ve(I){let S=I.textures;for(let G=0,Z=S.length;G<Z;G++){let j=S[G];if(m(j)){let q=M(I),wt=i.get(j).__webglTexture;e.bindTexture(q,wt),p(q),e.unbindTexture()}}}let zt=[],Dt=[];function _t(I){if(I.samples>0){if(vt(I)===!1){let S=I.textures,G=I.width,Z=I.height,j=n.COLOR_BUFFER_BIT,q=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,wt=i.get(I),st=S.length>1;if(st)for(let bt=0;bt<S.length;bt++)e.bindFramebuffer(n.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+bt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,wt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+bt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,wt.__webglMultisampledFramebuffer);let Mt=I.texture.mipmaps;Mt&&Mt.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,wt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let bt=0;bt<S.length;bt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(j|=n.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(j|=n.STENCIL_BUFFER_BIT)),st){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,wt.__webglColorRenderbuffer[bt]);let it=i.get(S[bt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,it,0)}n.blitFramebuffer(0,0,G,Z,0,0,G,Z,j,n.NEAREST),c===!0&&(zt.length=0,Dt.length=0,zt.push(n.COLOR_ATTACHMENT0+bt),I.depthBuffer&&I.resolveDepthBuffer===!1&&(zt.push(q),Dt.push(q),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Dt)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,zt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),st)for(let bt=0;bt<S.length;bt++){e.bindFramebuffer(n.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+bt,n.RENDERBUFFER,wt.__webglColorRenderbuffer[bt]);let it=i.get(S[bt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,wt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+bt,n.TEXTURE_2D,it,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,wt.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&c){let S=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[S])}}}function Me(I){return Math.min(r.maxSamples,I.samples)}function vt(I){let S=i.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Vt(I){let S=o.render.frame;h.get(I)!==S&&(h.set(I,S),I.update())}function Oe(I,S){let G=I.colorSpace,Z=I.format,j=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||G!==hr&&G!==Nn&&(Jt.getTransfer(G)===re?(Z!==Tn||j!==Ln)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),S}function Re(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(l.width=I.naturalWidth||I.width,l.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(l.width=I.displayWidth,l.height=I.displayHeight):(l.width=I.width,l.height=I.height),l}this.allocateTextureUnit=z,this.resetTextureUnits=P,this.setTexture2D=k,this.setTexture2DArray=F,this.setTexture3D=Y,this.setTextureCube=V,this.rebindTextures=Xe,this.setupRenderTarget=D,this.updateRenderTargetMipmap=ve,this.updateMultisampleRenderTarget=_t,this.setupDepthRenderbuffer=Zt,this.setupFrameBufferTexture=mt,this.useMultisampledRTT=vt}function SM(n,t){function e(i,r=Nn){let s,o=Jt.getTransfer(r);if(i===Ln)return n.UNSIGNED_BYTE;if(i===zc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Oc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Xh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===qh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Hh)return n.BYTE;if(i===Wh)return n.SHORT;if(i===_s)return n.UNSIGNED_SHORT;if(i===Fc)return n.INT;if(i===Xi)return n.UNSIGNED_INT;if(i===Un)return n.FLOAT;if(i===vs)return n.HALF_FLOAT;if(i===Yh)return n.ALPHA;if(i===Zh)return n.RGB;if(i===Tn)return n.RGBA;if(i===ls)return n.DEPTH_COMPONENT;if(i===bs)return n.DEPTH_STENCIL;if(i===Bc)return n.RED;if(i===kc)return n.RED_INTEGER;if(i===$h)return n.RG;if(i===Vc)return n.RG_INTEGER;if(i===Gc)return n.RGBA_INTEGER;if(i===Lo||i===Uo||i===No||i===Fo)if(o===re)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Lo)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Uo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===No)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Fo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Lo)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Uo)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===No)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Fo)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Hc||i===Wc||i===Xc||i===qc)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Hc)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Wc)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Xc)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===qc)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Yc||i===Zc||i===$c)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Yc||i===Zc)return o===re?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===$c)return o===re?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Jc||i===Kc||i===jc||i===Qc||i===tl||i===el||i===nl||i===il||i===rl||i===sl||i===ol||i===al||i===cl||i===ll)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Jc)return o===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Kc)return o===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===jc)return o===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Qc)return o===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===tl)return o===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===el)return o===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===nl)return o===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===il)return o===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===rl)return o===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===sl)return o===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ol)return o===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===al)return o===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===cl)return o===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ll)return o===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===hl||i===ul||i===fl)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(i===hl)return o===re?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ul)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===fl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===dl||i===pl||i===ml||i===gl)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(i===dl)return s.COMPRESSED_RED_RGTC1_EXT;if(i===pl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ml)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===gl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ms?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var wM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,TM=`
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

}`,gu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new So(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Le({vertexShader:wM,fragmentShader:TM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Bt(new xn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},xu=class extends gi{constructor(t,e){super();let i=this,r=null,s=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,g=null,x=typeof XRWebGLBinding<"u",m=new gu,p={},M=e.getContextAttributes(),b=null,y=null,A=[],w=[],C=new Ut,T=null,_=new ke;_.viewport=new Qt;let v=new ke;v.viewport=new Qt;let R=[_,v],P=new Tc,z=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let K=A[$];return K===void 0&&(K=new fs,A[$]=K),K.getTargetRaySpace()},this.getControllerGrip=function($){let K=A[$];return K===void 0&&(K=new fs,A[$]=K),K.getGripSpace()},this.getHand=function($){let K=A[$];return K===void 0&&(K=new fs,A[$]=K),K.getHandSpace()};function k($){let K=w.indexOf($.inputSource);if(K===-1)return;let mt=A[K];mt!==void 0&&(mt.update($.inputSource,$.frame,l||o),mt.dispatchEvent({type:$.type,data:$.inputSource}))}function F(){r.removeEventListener("select",k),r.removeEventListener("selectstart",k),r.removeEventListener("selectend",k),r.removeEventListener("squeeze",k),r.removeEventListener("squeezestart",k),r.removeEventListener("squeezeend",k),r.removeEventListener("end",F),r.removeEventListener("inputsourceschange",Y);for(let $=0;$<A.length;$++){let K=w[$];K!==null&&(w[$]=null,A[$].disconnect(K))}z=null,L=null,m.reset();for(let $ in p)delete p[$];t.setRenderTarget(b),d=null,f=null,u=null,r=null,y=null,Yt.stop(),i.isPresenting=!1,t.setPixelRatio(T),t.setSize(C.width,C.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){s=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){a=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function($){l=$},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(r,e)),u},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function($){if(r=$,r!==null){if(b=t.getRenderTarget(),r.addEventListener("select",k),r.addEventListener("selectstart",k),r.addEventListener("selectend",k),r.addEventListener("squeeze",k),r.addEventListener("squeezestart",k),r.addEventListener("squeezeend",k),r.addEventListener("end",F),r.addEventListener("inputsourceschange",Y),M.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(C),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let mt=null,Nt=null,Et=null;M.depth&&(Et=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,mt=M.stencil?bs:ls,Nt=M.stencil?Ms:Xi);let Zt={colorFormat:e.RGBA8,depthFormat:Et,scaleFactor:s};u=this.getBinding(),f=u.createProjectionLayer(Zt),r.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),y=new wn(f.textureWidth,f.textureHeight,{format:Tn,type:Ln,depthTexture:new bo(f.textureWidth,f.textureHeight,Nt,void 0,void 0,void 0,void 0,void 0,void 0,mt),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let mt={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,e,mt),r.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new wn(d.framebufferWidth,d.framebufferHeight,{format:Tn,type:Ln,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await r.requestReferenceSpace(a),Yt.setContext(r),Yt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Y($){for(let K=0;K<$.removed.length;K++){let mt=$.removed[K],Nt=w.indexOf(mt);Nt>=0&&(w[Nt]=null,A[Nt].disconnect(mt))}for(let K=0;K<$.added.length;K++){let mt=$.added[K],Nt=w.indexOf(mt);if(Nt===-1){for(let Zt=0;Zt<A.length;Zt++)if(Zt>=w.length){w.push(mt),Nt=Zt;break}else if(w[Zt]===null){w[Zt]=mt,Nt=Zt;break}if(Nt===-1)break}let Et=A[Nt];Et&&Et.connect(mt)}}let V=new U,nt=new U;function lt($,K,mt){V.setFromMatrixPosition(K.matrixWorld),nt.setFromMatrixPosition(mt.matrixWorld);let Nt=V.distanceTo(nt),Et=K.projectionMatrix.elements,Zt=mt.projectionMatrix.elements,Xe=Et[14]/(Et[10]-1),D=Et[14]/(Et[10]+1),ve=(Et[9]+1)/Et[5],zt=(Et[9]-1)/Et[5],Dt=(Et[8]-1)/Et[0],_t=(Zt[8]+1)/Zt[0],Me=Xe*Dt,vt=Xe*_t,Vt=Nt/(-Dt+_t),Oe=Vt*-Dt;if(K.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(Oe),$.translateZ(Vt),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),Et[10]===-1)$.projectionMatrix.copy(K.projectionMatrix),$.projectionMatrixInverse.copy(K.projectionMatrixInverse);else{let Re=Xe+Vt,I=D+Vt,S=Me-Oe,G=vt+(Nt-Oe),Z=ve*D/I*Re,j=zt*D/I*Re;$.projectionMatrix.makePerspective(S,G,Z,j,Re,I),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function xt($,K){K===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(K.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(r===null)return;let K=$.near,mt=$.far;m.texture!==null&&(m.depthNear>0&&(K=m.depthNear),m.depthFar>0&&(mt=m.depthFar)),P.near=v.near=_.near=K,P.far=v.far=_.far=mt,(z!==P.near||L!==P.far)&&(r.updateRenderState({depthNear:P.near,depthFar:P.far}),z=P.near,L=P.far),P.layers.mask=$.layers.mask|6,_.layers.mask=P.layers.mask&3,v.layers.mask=P.layers.mask&5;let Nt=$.parent,Et=P.cameras;xt(P,Nt);for(let Zt=0;Zt<Et.length;Zt++)xt(Et[Zt],Nt);Et.length===2?lt(P,_,v):P.projectionMatrix.copy(_.projectionMatrix),It($,P,Nt)};function It($,K,mt){mt===null?$.matrix.copy(K.matrixWorld):($.matrix.copy(mt.matrixWorld),$.matrix.invert(),$.matrix.multiply(K.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(K.projectionMatrix),$.projectionMatrixInverse.copy(K.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=oc*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function($){c=$,f!==null&&(f.fixedFoveation=$),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=$)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(P)},this.getCameraTexture=function($){return p[$]};let $t=null;function ae($,K){if(h=K.getViewerPose(l||o),g=K,h!==null){let mt=h.views;d!==null&&(t.setRenderTargetFramebuffer(y,d.framebuffer),t.setRenderTarget(y));let Nt=!1;mt.length!==P.cameras.length&&(P.cameras.length=0,Nt=!0);for(let D=0;D<mt.length;D++){let ve=mt[D],zt=null;if(d!==null)zt=d.getViewport(ve);else{let _t=u.getViewSubImage(f,ve);zt=_t.viewport,D===0&&(t.setRenderTargetTextures(y,_t.colorTexture,_t.depthStencilTexture),t.setRenderTarget(y))}let Dt=R[D];Dt===void 0&&(Dt=new ke,Dt.layers.enable(D),Dt.viewport=new Qt,R[D]=Dt),Dt.matrix.fromArray(ve.transform.matrix),Dt.matrix.decompose(Dt.position,Dt.quaternion,Dt.scale),Dt.projectionMatrix.fromArray(ve.projectionMatrix),Dt.projectionMatrixInverse.copy(Dt.projectionMatrix).invert(),Dt.viewport.set(zt.x,zt.y,zt.width,zt.height),D===0&&(P.matrix.copy(Dt.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),Nt===!0&&P.cameras.push(Dt)}let Et=r.enabledFeatures;if(Et&&Et.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){u=i.getBinding();let D=u.getDepthInformation(mt[0]);D&&D.isValid&&D.texture&&m.init(D,r.renderState)}if(Et&&Et.includes("camera-access")&&x){t.state.unbindTexture(),u=i.getBinding();for(let D=0;D<mt.length;D++){let ve=mt[D].camera;if(ve){let zt=p[ve];zt||(zt=new So,p[ve]=zt);let Dt=u.getCameraImage(ve);zt.sourceTexture=Dt}}}}for(let mt=0;mt<A.length;mt++){let Nt=w[mt],Et=A[mt];Nt!==null&&Et!==void 0&&Et.update(Nt,K,l||o)}$t&&$t($,K),K.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:K}),g=null}let Yt=new zp;Yt.setAnimationLoop(ae),this.setAnimationLoop=function($){$t=$},this.dispose=function(){}}},yr=new Dn,EM=new de;function AM(n,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,tu(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function r(m,p,M,b,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),u(m,p)):p.isMeshPhongMaterial?(s(m,p),h(m,p)):p.isMeshStandardMaterial?(s(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,y)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),x(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,M,b):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===en&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===en&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let M=t.get(p),b=M.envMap,y=M.envMapRotation;b&&(m.envMap.value=b,yr.copy(y),yr.x*=-1,yr.y*=-1,yr.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(yr.y*=-1,yr.z*=-1),m.envMapRotation.value.setFromMatrix4(EM.makeRotationFromEuler(yr)),m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,M,b){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*M,m.scale.value=b*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,M){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===en&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let M=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function CM(n,t,e,i){let r={},s={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,b){let y=b.program;i.uniformBlockBinding(M,y)}function l(M,b){let y=r[M.id];y===void 0&&(g(M),y=h(M),r[M.id]=y,M.addEventListener("dispose",m));let A=b.program;i.updateUBOMapping(M,A);let w=t.render.frame;s[M.id]!==w&&(f(M),s[M.id]=w)}function h(M){let b=u();M.__bindingPointIndex=b;let y=n.createBuffer(),A=M.__size,w=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,A,w),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,b,y),y}function u(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(M){let b=r[M.id],y=M.uniforms,A=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let w=0,C=y.length;w<C;w++){let T=Array.isArray(y[w])?y[w]:[y[w]];for(let _=0,v=T.length;_<v;_++){let R=T[_];if(d(R,w,_,A)===!0){let P=R.__offset,z=Array.isArray(R.value)?R.value:[R.value],L=0;for(let k=0;k<z.length;k++){let F=z[k],Y=x(F);typeof F=="number"||typeof F=="boolean"?(R.__data[0]=F,n.bufferSubData(n.UNIFORM_BUFFER,P+L,R.__data)):F.isMatrix3?(R.__data[0]=F.elements[0],R.__data[1]=F.elements[1],R.__data[2]=F.elements[2],R.__data[3]=0,R.__data[4]=F.elements[3],R.__data[5]=F.elements[4],R.__data[6]=F.elements[5],R.__data[7]=0,R.__data[8]=F.elements[6],R.__data[9]=F.elements[7],R.__data[10]=F.elements[8],R.__data[11]=0):(F.toArray(R.__data,L),L+=Y.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,P,R.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(M,b,y,A){let w=M.value,C=b+"_"+y;if(A[C]===void 0)return typeof w=="number"||typeof w=="boolean"?A[C]=w:A[C]=w.clone(),!0;{let T=A[C];if(typeof w=="number"||typeof w=="boolean"){if(T!==w)return A[C]=w,!0}else if(T.equals(w)===!1)return T.copy(w),!0}return!1}function g(M){let b=M.uniforms,y=0,A=16;for(let C=0,T=b.length;C<T;C++){let _=Array.isArray(b[C])?b[C]:[b[C]];for(let v=0,R=_.length;v<R;v++){let P=_[v],z=Array.isArray(P.value)?P.value:[P.value];for(let L=0,k=z.length;L<k;L++){let F=z[L],Y=x(F),V=y%A,nt=V%Y.boundary,lt=V+nt;y+=nt,lt!==0&&A-lt<Y.storage&&(y+=A-lt),P.__data=new Float32Array(Y.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=y,y+=Y.storage}}}let w=y%A;return w>0&&(y+=A-w),M.__size=y,M.__cache={},this}function x(M){let b={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(b.boundary=4,b.storage=4):M.isVector2?(b.boundary=8,b.storage=8):M.isVector3||M.isColor?(b.boundary=16,b.storage=12):M.isVector4?(b.boundary=16,b.storage=16):M.isMatrix3?(b.boundary=48,b.storage=48):M.isMatrix4?(b.boundary=64,b.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),b}function m(M){let b=M.target;b.removeEventListener("dispose",m);let y=o.indexOf(b.__bindingPointIndex);o.splice(y,1),n.deleteBuffer(r[b.id]),delete r[b.id],delete s[b.id]}function p(){for(let M in r)n.deleteBuffer(r[M]);o=[],r={},s={}}return{bind:c,update:l,dispose:p}}var Ml=class{constructor(t={}){let{canvas:e=cp(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,M=[],b=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Mi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,A=!1;this._outputColorSpace=je;let w=0,C=0,T=null,_=-1,v=null,R=new Qt,P=new Qt,z=null,L=new Tt(0),k=0,F=e.width,Y=e.height,V=1,nt=null,lt=null,xt=new Qt(0,0,F,Y),It=new Qt(0,0,F,Y),$t=!1,ae=new ms,Yt=!1,$=!1,K=new de,mt=new U,Nt=new Qt,Et={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Zt=!1;function Xe(){return T===null?V:1}let D=i;function ve(E,O){return e.getContext(E,O)}try{let E={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",ot,!1),e.addEventListener("webglcontextrestored",pt,!1),e.addEventListener("webglcontextcreationerror",Q,!1),D===null){let O="webgl2";if(D=ve(O,E),D===null)throw ve(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let zt,Dt,_t,Me,vt,Vt,Oe,Re,I,S,G,Z,j,q,wt,st,Mt,bt,it,ft,Pt,St,ht,kt;function N(){zt=new q_(D),zt.init(),St=new SM(D,zt),Dt=new B_(D,zt,t,St),_t=new MM(D,zt),Dt.reversedDepthBuffer&&f&&_t.buffers.depth.setReversed(!0),Me=new $_(D),vt=new cM,Vt=new bM(D,zt,_t,vt,Dt,St,Me),Oe=new V_(y),Re=new X_(y),I=new ex(D),ht=new z_(D,I),S=new Y_(D,I,Me,ht),G=new K_(D,S,I,Me),it=new J_(D,Dt,Vt),st=new k_(vt),Z=new aM(y,Oe,Re,zt,Dt,ht,st),j=new AM(y,vt),q=new hM,wt=new gM(zt),bt=new F_(y,Oe,Re,_t,G,d,c),Mt=new _M(y,G,Dt),kt=new CM(D,Me,Dt,_t),ft=new O_(D,zt,Me),Pt=new Z_(D,zt,Me),Me.programs=Z.programs,y.capabilities=Dt,y.extensions=zt,y.properties=vt,y.renderLists=q,y.shadowMap=Mt,y.state=_t,y.info=Me}N();let rt=new xu(y,D);this.xr=rt,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let E=zt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=zt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(E){E!==void 0&&(V=E,this.setSize(F,Y,!1))},this.getSize=function(E){return E.set(F,Y)},this.setSize=function(E,O,W=!0){if(rt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}F=E,Y=O,e.width=Math.floor(E*V),e.height=Math.floor(O*V),W===!0&&(e.style.width=E+"px",e.style.height=O+"px"),this.setViewport(0,0,E,O)},this.getDrawingBufferSize=function(E){return E.set(F*V,Y*V).floor()},this.setDrawingBufferSize=function(E,O,W){F=E,Y=O,V=W,e.width=Math.floor(E*W),e.height=Math.floor(O*W),this.setViewport(0,0,E,O)},this.getCurrentViewport=function(E){return E.copy(R)},this.getViewport=function(E){return E.copy(xt)},this.setViewport=function(E,O,W,X){E.isVector4?xt.set(E.x,E.y,E.z,E.w):xt.set(E,O,W,X),_t.viewport(R.copy(xt).multiplyScalar(V).round())},this.getScissor=function(E){return E.copy(It)},this.setScissor=function(E,O,W,X){E.isVector4?It.set(E.x,E.y,E.z,E.w):It.set(E,O,W,X),_t.scissor(P.copy(It).multiplyScalar(V).round())},this.getScissorTest=function(){return $t},this.setScissorTest=function(E){_t.setScissorTest($t=E)},this.setOpaqueSort=function(E){nt=E},this.setTransparentSort=function(E){lt=E},this.getClearColor=function(E){return E.copy(bt.getClearColor())},this.setClearColor=function(){bt.setClearColor(...arguments)},this.getClearAlpha=function(){return bt.getClearAlpha()},this.setClearAlpha=function(){bt.setClearAlpha(...arguments)},this.clear=function(E=!0,O=!0,W=!0){let X=0;if(E){let B=!1;if(T!==null){let et=T.texture.format;B=et===Gc||et===Vc||et===kc}if(B){let et=T.texture.type,ut=et===Ln||et===Xi||et===_s||et===Ms||et===zc||et===Oc,gt=bt.getClearColor(),dt=bt.getClearAlpha(),Rt=gt.r,Lt=gt.g,At=gt.b;ut?(g[0]=Rt,g[1]=Lt,g[2]=At,g[3]=dt,D.clearBufferuiv(D.COLOR,0,g)):(x[0]=Rt,x[1]=Lt,x[2]=At,x[3]=dt,D.clearBufferiv(D.COLOR,0,x))}else X|=D.COLOR_BUFFER_BIT}O&&(X|=D.DEPTH_BUFFER_BIT),W&&(X|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ot,!1),e.removeEventListener("webglcontextrestored",pt,!1),e.removeEventListener("webglcontextcreationerror",Q,!1),bt.dispose(),q.dispose(),wt.dispose(),vt.dispose(),Oe.dispose(),Re.dispose(),G.dispose(),ht.dispose(),kt.dispose(),Z.dispose(),rt.dispose(),rt.removeEventListener("sessionstart",Hn),rt.removeEventListener("sessionend",yf),tr.stop()};function ot(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function pt(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let E=Me.autoReset,O=Mt.enabled,W=Mt.autoUpdate,X=Mt.needsUpdate,B=Mt.type;N(),Me.autoReset=E,Mt.enabled=O,Mt.autoUpdate=W,Mt.needsUpdate=X,Mt.type=B}function Q(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function J(E){let O=E.target;O.removeEventListener("dispose",J),yt(O)}function yt(E){Ft(E),vt.remove(E)}function Ft(E){let O=vt.get(E).programs;O!==void 0&&(O.forEach(function(W){Z.releaseProgram(W)}),E.isShaderMaterial&&Z.releaseShaderCache(E))}this.renderBufferDirect=function(E,O,W,X,B,et){O===null&&(O=Et);let ut=B.isMesh&&B.matrixWorld.determinant()<0,gt=K0(E,O,W,X,B);_t.setMaterial(X,ut);let dt=W.index,Rt=1;if(X.wireframe===!0){if(dt=S.getWireframeAttribute(W),dt===void 0)return;Rt=2}let Lt=W.drawRange,At=W.attributes.position,Xt=Lt.start*Rt,ce=(Lt.start+Lt.count)*Rt;et!==null&&(Xt=Math.max(Xt,et.start*Rt),ce=Math.min(ce,(et.start+et.count)*Rt)),dt!==null?(Xt=Math.max(Xt,0),ce=Math.min(ce,dt.count)):At!=null&&(Xt=Math.max(Xt,0),ce=Math.min(ce,At.count));let Ee=ce-Xt;if(Ee<0||Ee===1/0)return;ht.setup(B,X,gt,W,dt);let ye,ue=ft;if(dt!==null&&(ye=I.get(dt),ue=Pt,ue.setIndex(ye)),B.isMesh)X.wireframe===!0?(_t.setLineWidth(X.wireframeLinewidth*Xe()),ue.setMode(D.LINES)):ue.setMode(D.TRIANGLES);else if(B.isLine){let Ct=X.linewidth;Ct===void 0&&(Ct=1),_t.setLineWidth(Ct*Xe()),B.isLineSegments?ue.setMode(D.LINES):B.isLineLoop?ue.setMode(D.LINE_LOOP):ue.setMode(D.LINE_STRIP)}else B.isPoints?ue.setMode(D.POINTS):B.isSprite&&ue.setMode(D.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)hs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ue.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(zt.get("WEBGL_multi_draw"))ue.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{let Ct=B._multiDrawStarts,we=B._multiDrawCounts,Kt=B._multiDrawCount,un=dt?I.get(dt).bytesPerElement:1,kr=vt.get(X).currentProgram.getUniforms();for(let fn=0;fn<Kt;fn++)kr.setValue(D,"_gl_DrawID",fn),ue.render(Ct[fn]/un,we[fn])}else if(B.isInstancedMesh)ue.renderInstances(Xt,Ee,B.count);else if(W.isInstancedBufferGeometry){let Ct=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,we=Math.min(W.instanceCount,Ct);ue.renderInstances(Xt,Ee,we)}else ue.render(Xt,Ee)};function me(E,O,W){E.transparent===!0&&E.side===Ie&&E.forceSinglePass===!1?(E.side=en,E.needsUpdate=!0,va(E,O,W),E.side=mi,E.needsUpdate=!0,va(E,O,W),E.side=Ie):va(E,O,W)}this.compile=function(E,O,W=null){W===null&&(W=E),p=wt.get(W),p.init(O),b.push(p),W.traverseVisible(function(B){B.isLight&&B.layers.test(O.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),E!==W&&E.traverseVisible(function(B){B.isLight&&B.layers.test(O.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),p.setupLights();let X=new Set;return E.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;let et=B.material;if(et)if(Array.isArray(et))for(let ut=0;ut<et.length;ut++){let gt=et[ut];me(gt,W,B),X.add(gt)}else me(et,W,B),X.add(et)}),p=b.pop(),X},this.compileAsync=function(E,O,W=null){let X=this.compile(E,O,W);return new Promise(B=>{function et(){if(X.forEach(function(ut){vt.get(ut).currentProgram.isReady()&&X.delete(ut)}),X.size===0){B(E);return}setTimeout(et,10)}zt.get("KHR_parallel_shader_compile")!==null?et():setTimeout(et,10)})};let ee=null;function ai(E){ee&&ee(E)}function Hn(){tr.stop()}function yf(){tr.start()}let tr=new zp;tr.setAnimationLoop(ai),typeof self<"u"&&tr.setContext(self),this.setAnimationLoop=function(E){ee=E,rt.setAnimationLoop(E),E===null?tr.stop():tr.start()},rt.addEventListener("sessionstart",Hn),rt.addEventListener("sessionend",yf),this.render=function(E,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),rt.enabled===!0&&rt.isPresenting===!0&&(rt.cameraAutoUpdate===!0&&rt.updateCamera(O),O=rt.getCamera()),E.isScene===!0&&E.onBeforeRender(y,E,O,T),p=wt.get(E,b.length),p.init(O),b.push(p),K.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),ae.setFromProjectionMatrix(K,Pn,O.reversedDepth),$=this.localClippingEnabled,Yt=st.init(this.clippingPlanes,$),m=q.get(E,M.length),m.init(),M.push(m),rt.enabled===!0&&rt.isPresenting===!0){let et=y.xr.getDepthSensingMesh();et!==null&&$l(et,O,-1/0,y.sortObjects)}$l(E,O,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(nt,lt),Zt=rt.enabled===!1||rt.isPresenting===!1||rt.hasDepthSensing()===!1,Zt&&bt.addToRenderList(m,E),this.info.render.frame++,Yt===!0&&st.beginShadows();let W=p.state.shadowsArray;Mt.render(W,E,O),Yt===!0&&st.endShadows(),this.info.autoReset===!0&&this.info.reset();let X=m.opaque,B=m.transmissive;if(p.setupLights(),O.isArrayCamera){let et=O.cameras;if(B.length>0)for(let ut=0,gt=et.length;ut<gt;ut++){let dt=et[ut];vf(X,B,E,dt)}Zt&&bt.render(E);for(let ut=0,gt=et.length;ut<gt;ut++){let dt=et[ut];_f(m,E,dt,dt.viewport)}}else B.length>0&&vf(X,B,E,O),Zt&&bt.render(E),_f(m,E,O);T!==null&&C===0&&(Vt.updateMultisampleRenderTarget(T),Vt.updateRenderTargetMipmap(T)),E.isScene===!0&&E.onAfterRender(y,E,O),ht.resetDefaultState(),_=-1,v=null,b.pop(),b.length>0?(p=b[b.length-1],Yt===!0&&st.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,M.pop(),M.length>0?m=M[M.length-1]:m=null};function $l(E,O,W,X){if(E.visible===!1)return;if(E.layers.test(O.layers)){if(E.isGroup)W=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(O);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||ae.intersectsSprite(E)){X&&Nt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(K);let ut=G.update(E),gt=E.material;gt.visible&&m.push(E,ut,gt,W,Nt.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||ae.intersectsObject(E))){let ut=G.update(E),gt=E.material;if(X&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Nt.copy(E.boundingSphere.center)):(ut.boundingSphere===null&&ut.computeBoundingSphere(),Nt.copy(ut.boundingSphere.center)),Nt.applyMatrix4(E.matrixWorld).applyMatrix4(K)),Array.isArray(gt)){let dt=ut.groups;for(let Rt=0,Lt=dt.length;Rt<Lt;Rt++){let At=dt[Rt],Xt=gt[At.materialIndex];Xt&&Xt.visible&&m.push(E,ut,Xt,W,Nt.z,At)}}else gt.visible&&m.push(E,ut,gt,W,Nt.z,null)}}let et=E.children;for(let ut=0,gt=et.length;ut<gt;ut++)$l(et[ut],O,W,X)}function _f(E,O,W,X){let B=E.opaque,et=E.transmissive,ut=E.transparent;p.setupLightsView(W),Yt===!0&&st.setGlobalState(y.clippingPlanes,W),X&&_t.viewport(R.copy(X)),B.length>0&&_a(B,O,W),et.length>0&&_a(et,O,W),ut.length>0&&_a(ut,O,W),_t.buffers.depth.setTest(!0),_t.buffers.depth.setMask(!0),_t.buffers.color.setMask(!0),_t.setPolygonOffset(!1)}function vf(E,O,W,X){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[X.id]===void 0&&(p.state.transmissionRenderTarget[X.id]=new wn(1,1,{generateMipmaps:!0,type:zt.has("EXT_color_buffer_half_float")||zt.has("EXT_color_buffer_float")?vs:Ln,minFilter:Wi,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Jt.workingColorSpace}));let et=p.state.transmissionRenderTarget[X.id],ut=X.viewport||R;et.setSize(ut.z*y.transmissionResolutionScale,ut.w*y.transmissionResolutionScale);let gt=y.getRenderTarget(),dt=y.getActiveCubeFace(),Rt=y.getActiveMipmapLevel();y.setRenderTarget(et),y.getClearColor(L),k=y.getClearAlpha(),k<1&&y.setClearColor(16777215,.5),y.clear(),Zt&&bt.render(W);let Lt=y.toneMapping;y.toneMapping=Mi;let At=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),p.setupLightsView(X),Yt===!0&&st.setGlobalState(y.clippingPlanes,X),_a(E,W,X),Vt.updateMultisampleRenderTarget(et),Vt.updateRenderTargetMipmap(et),zt.has("WEBGL_multisampled_render_to_texture")===!1){let Xt=!1;for(let ce=0,Ee=O.length;ce<Ee;ce++){let ye=O[ce],ue=ye.object,Ct=ye.geometry,we=ye.material,Kt=ye.group;if(we.side===Ie&&ue.layers.test(X.layers)){let un=we.side;we.side=en,we.needsUpdate=!0,Mf(ue,W,X,Ct,we,Kt),we.side=un,we.needsUpdate=!0,Xt=!0}}Xt===!0&&(Vt.updateMultisampleRenderTarget(et),Vt.updateRenderTargetMipmap(et))}y.setRenderTarget(gt,dt,Rt),y.setClearColor(L,k),At!==void 0&&(X.viewport=At),y.toneMapping=Lt}function _a(E,O,W){let X=O.isScene===!0?O.overrideMaterial:null;for(let B=0,et=E.length;B<et;B++){let ut=E[B],gt=ut.object,dt=ut.geometry,Rt=ut.group,Lt=ut.material;Lt.allowOverride===!0&&X!==null&&(Lt=X),gt.layers.test(W.layers)&&Mf(gt,O,W,dt,Lt,Rt)}}function Mf(E,O,W,X,B,et){E.onBeforeRender(y,O,W,X,B,et),E.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),B.onBeforeRender(y,O,W,X,E,et),B.transparent===!0&&B.side===Ie&&B.forceSinglePass===!1?(B.side=en,B.needsUpdate=!0,y.renderBufferDirect(W,O,X,B,E,et),B.side=mi,B.needsUpdate=!0,y.renderBufferDirect(W,O,X,B,E,et),B.side=Ie):y.renderBufferDirect(W,O,X,B,E,et),E.onAfterRender(y,O,W,X,B,et)}function va(E,O,W){O.isScene!==!0&&(O=Et);let X=vt.get(E),B=p.state.lights,et=p.state.shadowsArray,ut=B.state.version,gt=Z.getParameters(E,B.state,et,O,W),dt=Z.getProgramCacheKey(gt),Rt=X.programs;X.environment=E.isMeshStandardMaterial?O.environment:null,X.fog=O.fog,X.envMap=(E.isMeshStandardMaterial?Re:Oe).get(E.envMap||X.environment),X.envMapRotation=X.environment!==null&&E.envMap===null?O.environmentRotation:E.envMapRotation,Rt===void 0&&(E.addEventListener("dispose",J),Rt=new Map,X.programs=Rt);let Lt=Rt.get(dt);if(Lt!==void 0){if(X.currentProgram===Lt&&X.lightsStateVersion===ut)return Sf(E,gt),Lt}else gt.uniforms=Z.getUniforms(E),E.onBeforeCompile(gt,y),Lt=Z.acquireProgram(gt,dt),Rt.set(dt,Lt),X.uniforms=gt.uniforms;let At=X.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(At.clippingPlanes=st.uniform),Sf(E,gt),X.needsLights=Q0(E),X.lightsStateVersion=ut,X.needsLights&&(At.ambientLightColor.value=B.state.ambient,At.lightProbe.value=B.state.probe,At.directionalLights.value=B.state.directional,At.directionalLightShadows.value=B.state.directionalShadow,At.spotLights.value=B.state.spot,At.spotLightShadows.value=B.state.spotShadow,At.rectAreaLights.value=B.state.rectArea,At.ltc_1.value=B.state.rectAreaLTC1,At.ltc_2.value=B.state.rectAreaLTC2,At.pointLights.value=B.state.point,At.pointLightShadows.value=B.state.pointShadow,At.hemisphereLights.value=B.state.hemi,At.directionalShadowMap.value=B.state.directionalShadowMap,At.directionalShadowMatrix.value=B.state.directionalShadowMatrix,At.spotShadowMap.value=B.state.spotShadowMap,At.spotLightMatrix.value=B.state.spotLightMatrix,At.spotLightMap.value=B.state.spotLightMap,At.pointShadowMap.value=B.state.pointShadowMap,At.pointShadowMatrix.value=B.state.pointShadowMatrix),X.currentProgram=Lt,X.uniformsList=null,Lt}function bf(E){if(E.uniformsList===null){let O=E.currentProgram.getUniforms();E.uniformsList=Ts.seqWithValue(O.seq,E.uniforms)}return E.uniformsList}function Sf(E,O){let W=vt.get(E);W.outputColorSpace=O.outputColorSpace,W.batching=O.batching,W.batchingColor=O.batchingColor,W.instancing=O.instancing,W.instancingColor=O.instancingColor,W.instancingMorph=O.instancingMorph,W.skinning=O.skinning,W.morphTargets=O.morphTargets,W.morphNormals=O.morphNormals,W.morphColors=O.morphColors,W.morphTargetsCount=O.morphTargetsCount,W.numClippingPlanes=O.numClippingPlanes,W.numIntersection=O.numClipIntersection,W.vertexAlphas=O.vertexAlphas,W.vertexTangents=O.vertexTangents,W.toneMapping=O.toneMapping}function K0(E,O,W,X,B){O.isScene!==!0&&(O=Et),Vt.resetTextureUnits();let et=O.fog,ut=X.isMeshStandardMaterial?O.environment:null,gt=T===null?y.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:hr,dt=(X.isMeshStandardMaterial?Re:Oe).get(X.envMap||ut),Rt=X.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Lt=!!W.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),At=!!W.morphAttributes.position,Xt=!!W.morphAttributes.normal,ce=!!W.morphAttributes.color,Ee=Mi;X.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(Ee=y.toneMapping);let ye=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,ue=ye!==void 0?ye.length:0,Ct=vt.get(X),we=p.state.lights;if(Yt===!0&&($===!0||E!==v)){let Je=E===v&&X.id===_;st.setState(X,E,Je)}let Kt=!1;X.version===Ct.__version?(Ct.needsLights&&Ct.lightsStateVersion!==we.state.version||Ct.outputColorSpace!==gt||B.isBatchedMesh&&Ct.batching===!1||!B.isBatchedMesh&&Ct.batching===!0||B.isBatchedMesh&&Ct.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&Ct.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&Ct.instancing===!1||!B.isInstancedMesh&&Ct.instancing===!0||B.isSkinnedMesh&&Ct.skinning===!1||!B.isSkinnedMesh&&Ct.skinning===!0||B.isInstancedMesh&&Ct.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Ct.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Ct.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Ct.instancingMorph===!1&&B.morphTexture!==null||Ct.envMap!==dt||X.fog===!0&&Ct.fog!==et||Ct.numClippingPlanes!==void 0&&(Ct.numClippingPlanes!==st.numPlanes||Ct.numIntersection!==st.numIntersection)||Ct.vertexAlphas!==Rt||Ct.vertexTangents!==Lt||Ct.morphTargets!==At||Ct.morphNormals!==Xt||Ct.morphColors!==ce||Ct.toneMapping!==Ee||Ct.morphTargetsCount!==ue)&&(Kt=!0):(Kt=!0,Ct.__version=X.version);let un=Ct.currentProgram;Kt===!0&&(un=va(X,O,B));let kr=!1,fn=!1,Xs=!1,Te=un.getUniforms(),Mn=Ct.uniforms;if(_t.useProgram(un.program)&&(kr=!0,fn=!0,Xs=!0),X.id!==_&&(_=X.id,fn=!0),kr||v!==E){_t.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Te.setValue(D,"projectionMatrix",E.projectionMatrix),Te.setValue(D,"viewMatrix",E.matrixWorldInverse);let nn=Te.map.cameraPosition;nn!==void 0&&nn.setValue(D,mt.setFromMatrixPosition(E.matrixWorld)),Dt.logarithmicDepthBuffer&&Te.setValue(D,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&Te.setValue(D,"isOrthographic",E.isOrthographicCamera===!0),v!==E&&(v=E,fn=!0,Xs=!0)}if(B.isSkinnedMesh){Te.setOptional(D,B,"bindMatrix"),Te.setOptional(D,B,"bindMatrixInverse");let Je=B.skeleton;Je&&(Je.boneTexture===null&&Je.computeBoneTexture(),Te.setValue(D,"boneTexture",Je.boneTexture,Vt))}B.isBatchedMesh&&(Te.setOptional(D,B,"batchingTexture"),Te.setValue(D,"batchingTexture",B._matricesTexture,Vt),Te.setOptional(D,B,"batchingIdTexture"),Te.setValue(D,"batchingIdTexture",B._indirectTexture,Vt),Te.setOptional(D,B,"batchingColorTexture"),B._colorsTexture!==null&&Te.setValue(D,"batchingColorTexture",B._colorsTexture,Vt));let bn=W.morphAttributes;if((bn.position!==void 0||bn.normal!==void 0||bn.color!==void 0)&&it.update(B,W,un),(fn||Ct.receiveShadow!==B.receiveShadow)&&(Ct.receiveShadow=B.receiveShadow,Te.setValue(D,"receiveShadow",B.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(Mn.envMap.value=dt,Mn.flipEnvMap.value=dt.isCubeTexture&&dt.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&O.environment!==null&&(Mn.envMapIntensity.value=O.environmentIntensity),fn&&(Te.setValue(D,"toneMappingExposure",y.toneMappingExposure),Ct.needsLights&&j0(Mn,Xs),et&&X.fog===!0&&j.refreshFogUniforms(Mn,et),j.refreshMaterialUniforms(Mn,X,V,Y,p.state.transmissionRenderTarget[E.id]),Ts.upload(D,bf(Ct),Mn,Vt)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Ts.upload(D,bf(Ct),Mn,Vt),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&Te.setValue(D,"center",B.center),Te.setValue(D,"modelViewMatrix",B.modelViewMatrix),Te.setValue(D,"normalMatrix",B.normalMatrix),Te.setValue(D,"modelMatrix",B.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){let Je=X.uniformsGroups;for(let nn=0,Jl=Je.length;nn<Jl;nn++){let er=Je[nn];kt.update(er,un),kt.bind(er,un)}}return un}function j0(E,O){E.ambientLightColor.needsUpdate=O,E.lightProbe.needsUpdate=O,E.directionalLights.needsUpdate=O,E.directionalLightShadows.needsUpdate=O,E.pointLights.needsUpdate=O,E.pointLightShadows.needsUpdate=O,E.spotLights.needsUpdate=O,E.spotLightShadows.needsUpdate=O,E.rectAreaLights.needsUpdate=O,E.hemisphereLights.needsUpdate=O}function Q0(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(E,O,W){let X=vt.get(E);X.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),vt.get(E.texture).__webglTexture=O,vt.get(E.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:W,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,O){let W=vt.get(E);W.__webglFramebuffer=O,W.__useDefaultFramebuffer=O===void 0};let tg=D.createFramebuffer();this.setRenderTarget=function(E,O=0,W=0){T=E,w=O,C=W;let X=!0,B=null,et=!1,ut=!1;if(E){let dt=vt.get(E);if(dt.__useDefaultFramebuffer!==void 0)_t.bindFramebuffer(D.FRAMEBUFFER,null),X=!1;else if(dt.__webglFramebuffer===void 0)Vt.setupRenderTarget(E);else if(dt.__hasExternalTextures)Vt.rebindTextures(E,vt.get(E.texture).__webglTexture,vt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let At=E.depthTexture;if(dt.__boundDepthTexture!==At){if(At!==null&&vt.has(At)&&(E.width!==At.image.width||E.height!==At.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Vt.setupDepthRenderbuffer(E)}}let Rt=E.texture;(Rt.isData3DTexture||Rt.isDataArrayTexture||Rt.isCompressedArrayTexture)&&(ut=!0);let Lt=vt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Lt[O])?B=Lt[O][W]:B=Lt[O],et=!0):E.samples>0&&Vt.useMultisampledRTT(E)===!1?B=vt.get(E).__webglMultisampledFramebuffer:Array.isArray(Lt)?B=Lt[W]:B=Lt,R.copy(E.viewport),P.copy(E.scissor),z=E.scissorTest}else R.copy(xt).multiplyScalar(V).floor(),P.copy(It).multiplyScalar(V).floor(),z=$t;if(W!==0&&(B=tg),_t.bindFramebuffer(D.FRAMEBUFFER,B)&&X&&_t.drawBuffers(E,B),_t.viewport(R),_t.scissor(P),_t.setScissorTest(z),et){let dt=vt.get(E.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+O,dt.__webglTexture,W)}else if(ut){let dt=O;for(let Rt=0;Rt<E.textures.length;Rt++){let Lt=vt.get(E.textures[Rt]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Rt,Lt.__webglTexture,W,dt)}}else if(E!==null&&W!==0){let dt=vt.get(E.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,dt.__webglTexture,W)}_=-1},this.readRenderTargetPixels=function(E,O,W,X,B,et,ut,gt=0){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let dt=vt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ut!==void 0&&(dt=dt[ut]),dt){_t.bindFramebuffer(D.FRAMEBUFFER,dt);try{let Rt=E.textures[gt],Lt=Rt.format,At=Rt.type;if(!Dt.textureFormatReadable(Lt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Dt.textureTypeReadable(At)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=E.width-X&&W>=0&&W<=E.height-B&&(E.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+gt),D.readPixels(O,W,X,B,St.convert(Lt),St.convert(At),et))}finally{let Rt=T!==null?vt.get(T).__webglFramebuffer:null;_t.bindFramebuffer(D.FRAMEBUFFER,Rt)}}},this.readRenderTargetPixelsAsync=async function(E,O,W,X,B,et,ut,gt=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let dt=vt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ut!==void 0&&(dt=dt[ut]),dt)if(O>=0&&O<=E.width-X&&W>=0&&W<=E.height-B){_t.bindFramebuffer(D.FRAMEBUFFER,dt);let Rt=E.textures[gt],Lt=Rt.format,At=Rt.type;if(!Dt.textureFormatReadable(Lt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Dt.textureTypeReadable(At))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Xt=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Xt),D.bufferData(D.PIXEL_PACK_BUFFER,et.byteLength,D.STREAM_READ),E.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+gt),D.readPixels(O,W,X,B,St.convert(Lt),St.convert(At),0);let ce=T!==null?vt.get(T).__webglFramebuffer:null;_t.bindFramebuffer(D.FRAMEBUFFER,ce);let Ee=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await lp(D,Ee,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Xt),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,et),D.deleteBuffer(Xt),D.deleteSync(Ee),et}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,O=null,W=0){let X=Math.pow(2,-W),B=Math.floor(E.image.width*X),et=Math.floor(E.image.height*X),ut=O!==null?O.x:0,gt=O!==null?O.y:0;Vt.setTexture2D(E,0),D.copyTexSubImage2D(D.TEXTURE_2D,W,0,0,ut,gt,B,et),_t.unbindTexture()};let eg=D.createFramebuffer(),ng=D.createFramebuffer();this.copyTextureToTexture=function(E,O,W=null,X=null,B=0,et=null){et===null&&(B!==0?(hs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),et=B,B=0):et=0);let ut,gt,dt,Rt,Lt,At,Xt,ce,Ee,ye=E.isCompressedTexture?E.mipmaps[et]:E.image;if(W!==null)ut=W.max.x-W.min.x,gt=W.max.y-W.min.y,dt=W.isBox3?W.max.z-W.min.z:1,Rt=W.min.x,Lt=W.min.y,At=W.isBox3?W.min.z:0;else{let bn=Math.pow(2,-B);ut=Math.floor(ye.width*bn),gt=Math.floor(ye.height*bn),E.isDataArrayTexture?dt=ye.depth:E.isData3DTexture?dt=Math.floor(ye.depth*bn):dt=1,Rt=0,Lt=0,At=0}X!==null?(Xt=X.x,ce=X.y,Ee=X.z):(Xt=0,ce=0,Ee=0);let ue=St.convert(O.format),Ct=St.convert(O.type),we;O.isData3DTexture?(Vt.setTexture3D(O,0),we=D.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(Vt.setTexture2DArray(O,0),we=D.TEXTURE_2D_ARRAY):(Vt.setTexture2D(O,0),we=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,O.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,O.unpackAlignment);let Kt=D.getParameter(D.UNPACK_ROW_LENGTH),un=D.getParameter(D.UNPACK_IMAGE_HEIGHT),kr=D.getParameter(D.UNPACK_SKIP_PIXELS),fn=D.getParameter(D.UNPACK_SKIP_ROWS),Xs=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,ye.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,ye.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Rt),D.pixelStorei(D.UNPACK_SKIP_ROWS,Lt),D.pixelStorei(D.UNPACK_SKIP_IMAGES,At);let Te=E.isDataArrayTexture||E.isData3DTexture,Mn=O.isDataArrayTexture||O.isData3DTexture;if(E.isDepthTexture){let bn=vt.get(E),Je=vt.get(O),nn=vt.get(bn.__renderTarget),Jl=vt.get(Je.__renderTarget);_t.bindFramebuffer(D.READ_FRAMEBUFFER,nn.__webglFramebuffer),_t.bindFramebuffer(D.DRAW_FRAMEBUFFER,Jl.__webglFramebuffer);for(let er=0;er<dt;er++)Te&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,vt.get(E).__webglTexture,B,At+er),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,vt.get(O).__webglTexture,et,Ee+er)),D.blitFramebuffer(Rt,Lt,ut,gt,Xt,ce,ut,gt,D.DEPTH_BUFFER_BIT,D.NEAREST);_t.bindFramebuffer(D.READ_FRAMEBUFFER,null),_t.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(B!==0||E.isRenderTargetTexture||vt.has(E)){let bn=vt.get(E),Je=vt.get(O);_t.bindFramebuffer(D.READ_FRAMEBUFFER,eg),_t.bindFramebuffer(D.DRAW_FRAMEBUFFER,ng);for(let nn=0;nn<dt;nn++)Te?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,bn.__webglTexture,B,At+nn):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,bn.__webglTexture,B),Mn?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Je.__webglTexture,et,Ee+nn):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Je.__webglTexture,et),B!==0?D.blitFramebuffer(Rt,Lt,ut,gt,Xt,ce,ut,gt,D.COLOR_BUFFER_BIT,D.NEAREST):Mn?D.copyTexSubImage3D(we,et,Xt,ce,Ee+nn,Rt,Lt,ut,gt):D.copyTexSubImage2D(we,et,Xt,ce,Rt,Lt,ut,gt);_t.bindFramebuffer(D.READ_FRAMEBUFFER,null),_t.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else Mn?E.isDataTexture||E.isData3DTexture?D.texSubImage3D(we,et,Xt,ce,Ee,ut,gt,dt,ue,Ct,ye.data):O.isCompressedArrayTexture?D.compressedTexSubImage3D(we,et,Xt,ce,Ee,ut,gt,dt,ue,ye.data):D.texSubImage3D(we,et,Xt,ce,Ee,ut,gt,dt,ue,Ct,ye):E.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,et,Xt,ce,ut,gt,ue,Ct,ye.data):E.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,et,Xt,ce,ye.width,ye.height,ue,ye.data):D.texSubImage2D(D.TEXTURE_2D,et,Xt,ce,ut,gt,ue,Ct,ye);D.pixelStorei(D.UNPACK_ROW_LENGTH,Kt),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,un),D.pixelStorei(D.UNPACK_SKIP_PIXELS,kr),D.pixelStorei(D.UNPACK_SKIP_ROWS,fn),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Xs),et===0&&O.generateMipmaps&&D.generateMipmap(we),_t.unbindTexture()},this.initRenderTarget=function(E){vt.get(E).__webglFramebuffer===void 0&&Vt.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Vt.setTextureCube(E,0):E.isData3DTexture?Vt.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Vt.setTexture2DArray(E,0):Vt.setTexture2D(E,0),_t.unbindTexture()},this.resetState=function(){w=0,C=0,T=null,_t.reset(),ht.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Pn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Jt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Jt._getUnpackColorSpace()}};function Qn(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),s={},o={},a=n[0].morphTargetsRelative,c=new he,l=0;for(let h=0;h<n.length;++h){let u=n[h],f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;s[d]===void 0&&(s[d]=[]),s[d].push(u.attributes[d]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!r.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,h),l+=d}}if(e){let h=0,u=[];for(let f=0;f<n.length;++f){let d=n[f].index;for(let g=0;g<d.count;++g)u.push(d.getX(g)+h);h+=n[f].attributes.position.count}c.setIndex(u)}for(let h in s){let u=Gp(s[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let x=0;x<o[h].length;++x)d.push(o[h][x][f]);let g=Gp(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}return c}function Gp(n){let t,e,i,r=-1,s=0;for(let l=0;l<n.length;++l){let h=n[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=h.gpuType),r!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*e}let o=new t(s),a=new pe(o,e,i),c=0;for(let l=0;l<n.length;++l){let h=n[l];if(h.isInterleavedBufferAttribute){let u=c/e;for(let f=0,d=h.count;f<d;f++)for(let g=0;g<e;g++){let x=h.getComponent(f,g);a.setComponent(f+u,g,x)}}else o.set(h.array,c);c+=h.count*e}return r!==void 0&&(a.gpuType=r),a}var Mr=13081186,br=15721160,Sl=9067059,Hp=2760474,RM=new Se({vertexColors:!0,roughness:.95});function wl(n,t){let e=new Tt(t),i=new Float32Array(n.attributes.position.count*3);for(let r=0;r<i.length;r+=3)e.toArray(i,r);return n.setAttribute("color",new pe(i,3)),n}var Fn=(n,t,e,i,r,s,o)=>wl(new tn(1,12,9),n).scale(r,s,o).translate(t,e,i);function _u(n,t,e,i,r=i){let s=new U(...t),o=new U(...e),a=o.clone().sub(s),c=wl(new be(r,i,a.length(),7),n);return c.applyQuaternion(new gn().setFromUnitVectors(new U(0,1,0),a.normalize())),c.translate(...s.add(o).multiplyScalar(.5).toArray())}function Oo(n,t,e,i,r,s){return wl(new gs(.02,r,5),n).rotateX(s).rotateZ(-t*5).translate(t,e,i)}function Bo(n,t){let e=new Bt(Qn(t),RM);return e.layers.set(1),n.add(e),e}function Wp(){let n=new Gt,t=new Gt;n.add(t);let e=[Fn(Mr,0,.27,.01,.092,.095,.2),Fn(Mr,0,.285,-.13,.088,.1,.09),Fn(br,0,.245,-.165,.066,.08,.062),Fn(Sl,0,.325,.04,.065,.048,.13)];for(let f=0;f<16;f++)e.push(Oo(f%3?Mr:Sl,.07*Math.sin(f*2.4),.35-.018*(f%3),-.14+.022*f,.065,.95));for(let f=0;f<7;f++)e.push(Oo(br,.05*Math.sin(f*1.9),.2,-.19+.012*f,.06,Math.PI-.3));Bo(t,e);let i=new Gt;i.position.set(0,.32,.18),t.add(i),Bo(i,[_u(Mr,[0,0,0],[0,.12,.055],.024,.017),Fn(br,0,.145,.055,.026,.045,.026)]);let r=new Gt;r.position.set(0,.35,-.17),t.add(r);let s=[_u(Mr,[0,-.06,.03],[0,.05,-.02],.066,.056),Fn(Mr,0,.09,-.045,.076,.07,.078),Fn(br,0,.064,-.125,.04,.034,.055),Fn(Hp,0,.082,-.18,.017,.013,.012)];for(let f of[-1,1])s.push(Fn(Hp,f*.034,.108,-.108,.012,.013,.009),Fn(16777215,f*.031,.113,-.116,.003,.003,.002)),s.push(Oo(br,f*.035,.138,-.105,.045,-.9),Oo(br,f*.026,.035,-.135,.06,Math.PI+.35),Oo(Sl,f*.06,.14,-.03,.05,.3));Bo(r,s);let o=[-1,1].map(f=>{let d=new Gt;return d.position.set(f*.055,.142,-.03),r.add(d),Bo(d,[wl(new gs(.032,.085,6),Sl).scale(1,1,.45).translate(0,.036,0)]),d}),a=[[-.055,-.12],[.055,-.12],[-.058,.13],[.058,.13]].map(([f,d])=>{let g=new Gt;return g.position.set(f,.22,d),t.add(g),Bo(g,[_u(Mr,[0,.02,0],[0,-.17,0],.03,.02),Fn(br,0,-.2,-.012,.025,.02,.034)]),g}),c=0,l=0,h=0,u=0;return n.pose=(f,d,g)=>{let x=1-Math.exp(-d*8),m=f.mood==="alert"||f.mood==="uneasy",p=f.mood==="working",M=f.mood==="lying down",b=f.swimming?2.4:f.pace||0;c+=d*(b?5+b*3.1:0),l+=((M?1:0)-l)*(1-Math.exp(-d*3)),h+=((m?1:0)-h)*x,u+=((f.mood==="here"&&Math.sin(g*.6)>.75?.42:0)-u)*x,t.position.y=-.135*l+Math.abs(Math.sin(c))*Math.min(.045,b*.008)+.004*Math.sin(g*2.2),a.forEach((A,w)=>{A.rotation.x=Math.min(.75,b*.17)*Math.sin(c+(w===0||w===3?0:Math.PI))+l*(w<2?1.45:-1.45)}),r.rotation.set(f.mood==="uneasy"?-.25:f.mood==="reporting"?.45:p?-.6+.12*Math.sin(g*6):-.42*l+.1*h+.05*Math.sin(g*.9),0,u),r.position.y=.35-.05*l,o[0].rotation.set(.1-.15*h,0,.35-.3*h),o[1].rotation.set(-1.5+1.15*h+.12*Math.sin(c),0,-.5+.2*h);let y=f.mood==="happy"?17:m?0:M?3:9;i.rotation.set(f.mood==="uneasy"?1.7:l*.9,0,m?0:(f.mood==="happy"?.85:.42)*Math.sin(g*y)),t.rotation.z=f.mood==="happy"?.09*Math.sin(g*17):0},n}function Xp(n,t,e){let i=new Map,r=[],s=0,o=()=>r.find(c=>Math.hypot(c.x-t.x,c.z-t.z)<2.2);function a(c,l){let h=!1,u=new Set;for(let f of r){u.add(f.id);let d=i.get(f.id);d||(d=Wp(),d.position.set(f.x,f.y,f.z),d.rotation.y=f.yaw,i.set(f.id,d),n.add(d)),Math.hypot(f.x-d.position.x,f.z-d.position.z)>25&&d.position.set(f.x,f.y,f.z);let g=1-Math.exp(-c*9);d.position.x+=(f.x-d.position.x)*g,d.position.z+=(f.z-d.position.z)*g,d.position.y=f.swimming?f.y+.03*Math.sin(l*5):e(d.position.x,d.position.z);let x=Math.atan2(Math.sin(f.yaw-d.rotation.y),Math.cos(f.yaw-d.rotation.y));d.rotation.y+=ie(x,-1.5,1.5)*(1-Math.exp(-c*8));let m=Math.hypot(d.position.x-t.x,d.position.z-t.z);d.visible=m<160,h||=m<80,d.visible&&d.pose(f,c,l)}for(let[f,d]of i)u.has(f)||(n.remove(d),i.delete(f));s=h?Math.floor(l*4):0}return{update:c=>r=c||[],draw:a,near:o,get stamp(){return s}}}var qi=.32,ko=new Map;function Sr(n,t,e){let i=[],r=Math.floor((n-e)/rn),s=Math.floor((t-e)/rn),o=Math.floor((n+e)/rn),a=Math.floor((t+e)/rn);for(let c=r;c<=o;c++)for(let l=s;l<=a;l++){let h=c+","+l,u=ko.get(h);u||(u=Sa(c,l),ko.size>=32&&ko.delete(ko.keys().next().value),ko.set(h,u));for(let f of u)Math.abs(f.x-n)<=e&&Math.abs(f.z-t)<=e&&i.push(f)}return i}function Tl(n,t,e,i,r,s){let o=i*i+r*r,a=1,c=null;if(o>1e-14)for(let l of n){let h=l.x-t,u=l.z-e,f=h*i+u*r;if(f<=0)continue;let d=l.radius+s,g=h*r-u*i,x=d*d*o-g*g;if(x<=0)continue;let m=(f-Math.sqrt(x))/o;m<a&&(a=Math.max(0,m),c=l)}return{fraction:a,tree:c}}function qp(n,t,e,i,r,s,o){for(let a of n){let c=a.w+s,l=a.d+s,h=a.x-t,u=a.z-e,f=(h-Math.sign(i)*c)/i,d=(u-Math.sign(r)*l)/r;i&&f>=0&&f<o&&Math.abs(u-r*f)<=l&&(o=f),r&&d>=0&&d<o&&Math.abs(h-i*d)<=c&&(o=d)}return o}function Yp(n,t,e,i,r){let s=Sr(n,t,Math.hypot(e,i)+1);return Tl(s,n,t,e,i,qi).fraction===1&&qp(r,n,t,e,i,qi,1)===1}function Zp(n,t,e,i,r=[]){let s=Tl(Sr(n,t,Math.hypot(e,i)+.6),n,t,e,i,.19).fraction;return qp(r,n,t,e,i,.19,s)}function IM(n,t,e,i){let r=n.x,s=n.z,o=t,a=e;for(let c of i){let l=c.w+qi,h=c.d+qi;Math.abs(c.x-r)>=l&&Math.abs(c.x-r-o)<l&&Math.abs(c.z-s)<h&&(o=0),Math.abs(c.z-s)>=h&&Math.abs(c.z-s-a)<h&&Math.abs(c.x-r-o)<l&&(a=0)}return[o,a]}function PM(n,t){let e=0;if(!t.airborne&&!t.swimming){let i=ba(t.x,t.z);if(i>.74){let r=tt(t.x,t.z);r>.75&&r<85&&(e=.16*Ae(.74,.96,i))}}for(let i of n){let r=Math.hypot(i.x-t.x,i.z-t.z),s=i.size*.18+.32;if(r>=s)continue;let o=(t.airborne?t.y:tt(t.x,t.z))+1.78-.54*(t.crouch||0),a=i.y+.125*i.size,c=Ae(a-.35,a+.35,o);e=Math.max(e,.41*c*(1-Ae(i.radius+qi,s,r)))}return e}function As(n,t,e,i=[],r=()=>!1){let s=Math.hypot(t,e),o=Sr(n.x,n.z,s+3.6),a=Math.ceil(s/.2),c=n.x,l=n.z,h=!1,u=0,f=!1,d=!1;for(let g=0;g<a;g++){let x=r(n.x,n.z)?0:PM(o,n);d||=x>0;let m=t*(1-x)/a,p=e*(1-x)/a;for(let M=0;M<3;M++){let{fraction:b,tree:y}=Tl(o,n.x,n.z,m,p,qi),A=y?Math.max(0,b-1e-6):1,[w,C]=IM(n,m*A,p*A,i);if(w!==m*A||C!==p*A){h=!0,f=!0,Tl(o,n.x,n.z,w,C,qi).tree||(n.x+=w,n.z+=C,u+=Math.hypot(w,C));break}if(n.x+=m*A,n.z+=p*A,u+=Math.hypot(m,p)*A,!y)break;f=!0;let T=n.x-y.x,_=n.z-y.z,v=(p*T-m*_)*(1-A)/(T*T+_*_);if(m=-_*v,p=T*v,m*m+p*p<1e-14)break}}return!f&&!d&&(n.x=c+t,n.z=l+e,u=s),{distance:u,blocked:f,slowed:d,wall:h}}var $p=Sr;function zn(n,t,e=1.8){let i=null,r=e;for(let s of Sr(n,t,e+.5)){let o=Math.hypot(s.x-n,s.z-t)-s.radius;o<r&&(r=o,i=s)}return i}function Jp(n){let t=Sr(n.x,n.z,4),e=(i,r)=>t.every(s=>Math.hypot(s.x-i,s.z-r)>=s.radius+qi);if(e(n.x,n.z))return n;for(let i=.1;i<=3;i+=.1)for(let r=0;r<24;r++){let s=r*Math.PI/12+n.yaw,o=n.x+i*Math.sin(s),a=n.z+i*Math.cos(s);if(e(o,a)&&tt(o,a)>.4)return{...n,x:o,z:a}}return n}function Cs(n,t,e,i=1.31,r=1.43){let s=Math.cos(e),o=Math.sin(e);return Sr(n,t,2.4).every(a=>{let c=a.x-n,l=a.z-t,h=Math.max(0,Math.abs(s*c-o*l)-i),u=Math.max(0,Math.abs(o*c+s*l)-r);return Math.hypot(h,u)>a.radius})}var En=5,wr=(n,t)=>{let e=tt(n,t);return e>.7&&e<82};function vu(n,t){let e=M=>[Math.round(M.x/En),Math.round(M.z/En)],[i,r]=e(n),[s,o]=e(t),a=14,c=Math.min(i,s)-a,l=Math.max(i,s)+a,h=Math.min(r,o)-a,u=Math.max(r,o)+a,f=(M,b)=>M+","+b,d=new Map([[f(i,r),0]]),g=new Map,x=[[0,i,r]],m=new Set;for(;x.length;){let M=0;for(let w=1;w<x.length;w++)x[w][0]<x[M][0]&&(M=w);let[,b,y]=x.splice(M,1)[0],A=f(b,y);if(!m.has(A)){if(m.add(A),b===s&&y===o)break;for(let w=-1;w<=1;w++)for(let C=-1;C<=1;C++){let T=b+w,_=y+C,v=f(T,_);if(!w&&!C||T<c||T>l||_<h||_>u||m.has(v)||!wr(T*En,_*En))continue;let R=Math.hypot(w,C)*En,P=Math.abs(tt(T*En,_*En)-tt(b*En,y*En))/R,z=d.get(A)+R*(1+9*P*P);z<(d.get(v)??1/0)&&(d.set(v,z),g.set(v,[b,y]),x.push([z+Math.hypot(T-s,_-o)*En,T,_]))}}}let p=[{x:t.x,z:t.z}];for(let M=g.get(f(s,o));M;M=g.get(f(...M)))p.unshift({x:M[0]*En,z:M[1]*En});return p[0]=p.length>1?{x:n.x,z:n.z}:p[0],DM(p)}function DM(n){for(let t=0;t<3;t++)n=n.map((e,i)=>i&&i<n.length-1?{x:(n[i-1].x+2*e.x+n[i+1].x)/4,z:(n[i-1].z+2*e.z+n[i+1].z)/4}:e);return n.map((t,e)=>{let i=e&&e<n.length-1&&zn(t.x,t.z,.8);if(!i)return t;let r=Math.hypot(t.x-i.x,t.z-i.z)||1,s=i.radius+1;return{x:i.x+(t.x-i.x)/r*s,z:i.z+(t.z-i.z)/r*s}})}var jp={x:-8,z:100},Rs=[{x:-8,z:206},{x:-38,z:238}],Qp=n=>n===void 0?"feed":n<4.5||n>=22?"night":n<10||n>=16?"feed":"bed",LM,El=()=>LM||=Rs.map(n=>vu(jp,n)),tm=[{kind:"doe",room:.85,bold:!0,mark:!0},{kind:"doe",room:1.1,mother:!0},{kind:"buck",room:1.2},{kind:"doe",room:1.4},{kind:"fawn",room:1}],Mu=.25,em=90,Su=-.4;function nm(n,t,e=1){let i=n<0?Ue(38,60,n/Su):Ue(38,10,n);return e*i*ie(.55+.107*t,.55,1.8)}function im(n,t,e,i){let r=Math.hypot(e-n,i-t);if(r>em||r>45&&dn((n+e)/2,(t+i)/2)>.54)return!1;let s=Math.max(0,tt(n,t))+1.4,o=Math.max(0,tt(e,i))+1.4,a=Math.ceil(r/4);for(let c=1;c<a;c++){let l=c/a;if(tt(Ue(n,e,l),Ue(t,i,l))>Ue(s,o,l))return!1}return!0}var UM=(n,t)=>n<8+3*Math.min(t,9);function NM(n,t){let e=n.x;for(;e<n.x+160&&tt(e+.5,t)>0;)e+=.5;for(;tt(e+.02,t)>0;)e+=.02;return{x:e,z:t}}function rm({home:n=jp,seed:t=947,known:e=[],hour:i}={}){let r={home:n,at:n,part:"feed",bed:0,seed:t>>>0,left:0,alarm:0,walls:[],known:new Map(e.map(([s,o])=>[s,ie(Number(o)||0,Su,1)])),seen:new Map};return r.thirst=150+200*Vo(r),r.interest=30+60*Vo(r),r.deer=tm.map((s,o)=>{let a=n.x+Math.sin(o*2.4)*(4+2*o),c=n.z+Math.cos(o*2.4)*(4+2*o);return{...s,id:o,x:a,z:c,y:tt(a,c),yaw:o*1.7,pace:0,mood:"grazing",goal:null,wait:o*2,heed:10,errand:null,file:null,lying:!1,up:0,rest:0}}),FM(r,i)}function FM(n,t){let e=Qp(t);if(n.alarm=0,n.startled=!1,e===n.part&&e==="feed")return n;n.part=e,n.at=e==="bed"?Rs[n.bed]:n.home;for(let i of n.deer){let r=e==="feed"?{x:n.at.x+Math.sin(i.id*2.4)*(4+2*i.id),z:n.at.z+Math.cos(i.id*2.4)*(4+2*i.id)}:Go(n.at,i);Object.assign(i,r,{y:tt(r.x,r.z),goal:null,errand:null,file:null,lying:e!=="feed",mood:"grazing",rest:He(n,120,900),up:0})}return n}function Go(n,t){let e=tm.findIndex(i=>i.mother);if(t.kind==="fawn"){let i=Go(n,{id:e,kind:"doe"});return Kp(i.x,i.z,1.7)}return Kp(n.x,n.z,3.5+1.6*t.id,t.id*1.9)}function Kp(n,t,e,i=0){for(let r=0;r<16;r++){let s=i+(r%2?-1:1)*Math.ceil(r/2)*.4,o={x:n+Math.sin(s)*e,z:t+Math.cos(s)*e};if(wr(o.x,o.z)&&!zn(o.x,o.z,1))return o}return{x:n,z:t}}var zM=[1,4,0,3,2];function bu(n,t,e){n.at=t,e||=vu(n.deer[1],t);for(let i of n.deer){let r=0;e.forEach((s,o)=>{Math.hypot(s.x-i.x,s.z-i.z)<Math.hypot(e[r].x-i.x,e[r].z-i.z)-.01&&(r=o)}),Object.assign(i,{file:{way:e,n:r,delay:zM.indexOf(i.id)*5+He(n,0,2),time:60},goal:null,errand:null,lying:!1,up:0})}}function OM(n,t){if(t===n.part)return;let e=n.part;n.part=t,t==="bed"?bu(n,Rs[n.bed],El()[n.bed]):e==="bed"&&(bu(n,n.home,El()[n.bed].toReversed()),n.thirst=20)}function Vo(n){return n.seed=Math.imul(n.seed,1664525)+1013904223>>>0,n.seed/4294967296}var He=(n,t,e)=>t+(e-t)*Vo(n),BM=.1;function Tr(n,t,e,i,r,s,o=!1){let a=Math.atan2(t,e),c=tt(n.x,n.z),l=o?0:Math.min(4,i),h=(u,f)=>wr(u,f)||o&&tt(u,f)>-.05||tt(u,f)>c&&c<.8;for(let u of[0,.5,-.5,1,-1,1.6,-1.6,2.4,-2.4]){let f=a+u,d=Math.sin(f),g=Math.cos(f);if(!(!h(n.x+d*l,n.z+g*l)&&l)&&h(n.x+d*i*r,n.z+g*i*r)){As(n,d*i*r,g*i*r,s),n.y=tt(n.x,n.z),n.yaw=Math.atan2(-d,-g),n.pace=i;return}}}function kM(n,t,e){let i=new Set,r=new Map,s=null;for(let o of n.deer)o.sensed=null;for(let o of t){let a=o.id??o.key;i.add(a);let c=n.seen.get(a);c||n.seen.set(a,c={x:o.x,z:o.z,pace:0,rest:0});let l=Math.hypot(o.x-c.x,o.z-c.z);c.pace=l>40?0:c.pace+(l/e-c.pace)*(1-Math.exp(-e/2)),c.x=o.x,c.z=o.z,c.rest=o.seated&&c.pace<.6?c.rest+e:0;let h=Ue(1,.65,ie(c.rest/600));if(o.under)continue;let u=n.known.get(o.key)||0,f=1/0,d=1/0;for(let g of n.deer){let x=Math.hypot(o.x-g.x,o.z-g.z);x>em||!UM(x,c.pace)&&!im(g.x,g.z,o.x,o.z)||(x<60&&(!g.sensed||x<g.sensed.d)&&(g.sensed={key:o.key,x:o.x,z:o.z,d:x,pace:c.pace,familiar:u}),f=Math.min(f,x),d=Math.min(d,x-nm(u,c.pace,g.room)*h*(g.lying?.8:1)))}f!==1/0&&(d<0?((!s||d<s.margin)&&(s={...o,margin:d}),r.set(o.key,Math.min(r.get(o.key)??0,c.pace>5?-.15:-.08))):c.pace<.6&&f<75&&!r.has(o.key)&&r.set(o.key,e/480))}if(n.alarm<=0)for(let[o,a]of r)n.known.set(o,ie((n.known.get(o)||0)+a,Su,1));for(let o of n.seen.keys())i.has(o)||n.seen.delete(o);return s}function VM(n,t,e){if(t.mood="grazing",t.lying){if((t.rest-=e)>0)return;t.lying=!1,t.up=He(n,50,110),t.wait=He(n,8,20)}let i=Go(n.at,t);if((t.up-=e)>0&&Math.hypot(i.x-t.x,i.z-t.z)<9){if(t.goal){let a=t.goal.x-t.x,c=t.goal.z-t.z;Math.hypot(a,c)<.5||(t.goal.time-=e)<0?t.goal=null:Tr(t,a,c,.6,e,n.walls)}else if((t.wait-=e)<0){let a=Vo(n)*Math.PI*2;t.goal={x:i.x+Math.sin(a)*3,z:i.z+Math.cos(a)*3,time:12},t.wait=He(n,10,25)}return}let r=i.x-t.x,s=i.z-t.z,o=Math.hypot(r,s);if(o>.4&&t.up>-45)return Tr(t,r,s,Math.min(.9,o/e),e,n.walls);t.goal=null,t.lying=!0,t.rest=n.part==="night"?He(n,240,600):He(n,480,1e3)}function GM(n,t){let e=Vo(n)*Math.PI*2,i=t.kind==="fawn"&&n.deer.find(l=>l.mother),r=n.at.x-t.x,s=n.at.z-t.z,o=Math.hypot(r,s);t.wait=He(n,6,18);let a,c;if(i)a=i.x+Math.sin(e)*2.5,c=i.z+Math.cos(e)*2.5,t.wait*=.4;else if(o>18){let l=Math.min(14,o)/o;a=t.x+r*l+Math.sin(e)*3,c=t.z+s*l+Math.cos(e)*3,t.wait*=.3}else{let l=He(n,3,14);a=n.at.x+Math.sin(e)*l,c=n.at.z+Math.cos(e)*l}wr(a,c)&&(t.goal={x:a,z:c,time:30})}function HM(n,t,e,i){n.alarm<=0&&OM(n,Qp(i));let r=kM(n,t,e);r?(n.alarm=He(n,3.5,5),n.from={x:r.x,z:r.z},n.thirst=Math.max(n.thirst,90),n.startled=!0):n.alarm=Math.max(0,n.alarm-e),n.startled&&n.alarm<=0&&(n.startled=!1,n.part==="bed"&&bu(n,Rs[n.bed=1-n.bed]));let s=n.deer.some(a=>a.file);if(n.alarm<=0&&n.part==="feed"&&!s&&(n.thirst-=e)<0){n.thirst=He(n,420,780);for(let a of n.deer){let c=NM(n.home,n.home.z+(a.id-2)*3.2);a.errand={...c,delay:He(n,0,9),drink:He(n,20,45),time:240},a.goal=null}}n.interest-=e,n.interest<-45&&(n.interest=He(n,120,360));let o=n.deer.find(a=>a.sensed&&a.heed>0);for(let a of n.deer){if(a.pace=0,a.facing=null,n.alarm>0){a.mood="leaving",a.goal=a.errand=a.file=null,a.lying=!1,a.up=He(n,40,120),a.wait=He(n,2,6),Tr(a,a.x-n.from.x,a.z-n.from.z,a.kind==="fawn"?9.8:10.4,e,n.walls);continue}let c=a.sensed,l=c||o!==a&&o;if(a.heed=l?a.heed-e*(c?.pace>2&&a.heed>0?.3:1):Math.min(a.heed+e,8+a.id),c?.pace>2&&a.heed<-6&&(a.heed=He(n,4,9)),l&&a.heed>0){a.mood=c?"watching":"alert",a.facing=c?c.key:null,a.lying||(a.yaw=Math.atan2(a.x-l.x,a.z-l.z));continue}if(a.file){let h=a.file,u=h.way[h.n];if(a.mood="grazing",(h.delay-=e)>0)continue;let f=u.x-a.x,d=u.z-a.z;Math.hypot(f,d)<1.6||(h.time-=e)<0?(h.time=30,++h.n>=h.way.length&&(a.file=null)):Tr(a,f,d,a.kind==="fawn"?1.25:1.15,e,n.walls);continue}if(n.part!=="feed"){VM(n,a,e);continue}if(a.lying=!1,a.errand){let h=a.errand,u=h.x-a.x,f=h.z-a.z;if(a.mood="grazing",(h.delay-=e)>0)continue;(h.time-=e)<0?a.errand=null:Math.hypot(u,f)>BM?Tr(a,u,f,Math.min(1.2,Math.hypot(u,f)/e),e,n.walls,Math.hypot(u,f)<6):(a.mood="drinking",a.yaw=-Math.PI/2,(h.drink-=e)<0&&(a.errand=null));continue}if(a.bold&&n.interest<0&&c&&c.familiar>.7&&c.pace<.2&&c.d<40){let h=c.x-a.x,u=c.z-a.z;a.facing=c.key,c.d>nm(c.familiar,0,1.4)+2?(a.mood="approaching",Tr(a,h,u,.7,e,n.walls)):(a.mood="watching",a.yaw=Math.atan2(-h,-u));continue}if(a.mood="grazing",a.goal){let h=a.goal.x-a.x,u=a.goal.z-a.z;Math.hypot(h,u)<.8||(a.goal.time-=e)<0?a.goal=null:Tr(a,h,u,.8,e,n.walls)}else(a.wait-=e)<0&&GM(n,a)}}function sm(n,t,e,i){for(n.left=Math.min(10,n.left+Math.max(0,e));n.left>=Mu;)HM(n,t,Mu,i),n.left-=Mu}var om=(n,t)=>n.known.delete(t);var am=n=>[...n.known].map(([t,e])=>[t,Math.round(e*1e3)/1e3]),cm=n=>n.deer.map(({id:t,kind:e,mark:i,x:r,z:s,y:o,yaw:a,pace:c,mood:l,lying:h})=>({id:t,kind:e,mark:i,x:r,z:s,y:o,yaw:a,pace:c,mood:l,...h&&{lying:h}}));var WM=[.24,.17,.1];function XM(n){let t=[],e=[],i=[],r=0;for(let s=1;s<n.length;s++){let o=n[s-1],a=n[s],c=Math.hypot(a.x-o.x,a.z-o.z),l=Math.max(1,Math.ceil(c/.8)),h=(a.z-o.z)/(c||1),u=-(a.x-o.x)/(c||1);for(let f=s===1?0:1;f<=l;f++){let d=o.x+(a.x-o.x)*f/l,g=o.z+(a.z-o.z)*f/l,x=Math.min(1,Math.min(r,400)/14),m=(.6+.35*Pe(d*.21,g*.21))*x,p=.22+.1*Pe(d*.6+9,g*.6);r+=c/l;for(let[b,y]of[[-p*2.1,0],[0,m],[p*2.1,0]]){let A=d+h*b,w=g+u*b;t.push(A,tt(A,w)+.06,w),e.push(...WM,y)}let M=t.length/3/3-1;if(M){let b=(M-1)*3;for(let y of[0,1])i.push(b+y,b+y+1,b+y+3,b+y+1,b+y+4,b+y+3)}}}return[t,e,i]}function qM({x:n,z:t},e){let i=[n,tt(n,t)+.04,t],r=[.42,.37,.2,.5],s=[],o=18;for(let a=0;a<o;a++){let c=a/o*Math.PI*2,l=e*(.85+.25*Pe(n+Math.cos(c)*2,t+Math.sin(c)*2)),h=n+Math.cos(c)*l*1.35,u=t+Math.sin(c)*l;i.push(h,tt(h,u)+.04,u),r.push(.42,.37,.2,0),s.push(0,1+(a+1)%o,1+a)}return[i,r,s]}function lm(n){let t=new Se({vertexColors:!0,transparent:!0,depthWrite:!1,roughness:1,polygonOffset:!0,polygonOffsetFactor:-8,polygonOffsetUnits:-8,side:Ie}),e=([i,r,s])=>{let o=new he;o.setAttribute("position",new Wt(i,3)),o.setAttribute("color",new Wt(r,4)),o.setIndex(s),o.computeVertexNormals();let a=new Bt(o,t);a.layers.set(1),n.add(a)};for(let i of El())e(XM(i));for(let i of Rs)for(let[r,s]of["doe","doe","buck","doe","fawn"].entries())e(qM(Go(i,{id:r,kind:s}),s==="fawn"?.42:.68))}var Is=.25,wu=[{x:13,z:15},{x:-9,z:78},{x:16,z:110}],YM=[[-6.5,-3.7],[8.6,-3.7],[1.9,12.6],[-13.5,129],[-9.9,143.5]],ZM,$M=()=>ZM||=YM.map(([n,t])=>zn(n,t,1.5)).filter(Boolean);function um(n,t,e){return n==="squirrel"?t>=6&&t<18.5:t>=5&&t<9.5||t>=16&&t<21.5?!0:e%2===0}var fm=n=>(n.seed=Math.imul(n.seed,1664525)+1013904223>>>0)/4294967296,_n=(n,t,e)=>t+(e-t)*fm(n);function dm({hour:n=12,seed:t=412}={}){let e={seed:t,left:0,walls:[],seen:new Map,hour:n};return e.animals=[...wu.flatMap((i,r)=>[0,1].map(s=>({kind:"rabbit",home:i,n:s,id:`rabbit-${r}-${s}`}))),...$M().map((i,r)=>({kind:"squirrel",home:i,n:r,id:"squirrel-"+r}))],JM(e,n)}function JM(n,t){n.hour=t;for(let e of n.animals)Object.assign(e,{...mm(n,e)||e.home,yaw:_n(n,0,6),pace:0,up:0,mood:"feeding",goal:null,wait:_n(n,0,8),heed:0,fear:null}),e.hidden=!um(e.kind,t,e.n),e.hidden&&pm(e),e.y=tt(e.x,e.z);return n}var pm=n=>Object.assign(n,{x:n.home.x,z:n.home.z,pace:0,up:0,goal:null});function mm(n,t){let[e,i]=t.kind==="rabbit"?[1.5,8]:[1.4,6];for(let r=0;r<8;r++){let s=_n(n,0,Math.PI*2),o=_n(n,e,i),a=t.home.x+Math.sin(s)*o,c=t.home.z+Math.cos(s)*o;if(wr(a,c)&&!zn(a,c,.5))return{x:a,z:c}}return null}function KM(n,t){let e=null;for(let i of t){let r=Math.hypot(i.x-n.x,i.z-n.z);if(r>26)continue;let s=n.kind==="rabbit",o=i.dog?i.pace>.4?7.5:3:((s?4.4:3.2)+1.05*Math.min(9,i.pace))*i.ease,a=r-o;(!e||a<e.margin)&&(e={...i,d:r,margin:a})}return e}function hm(n,t,e,i,r){let s=e.x-t.x,o=e.z-t.z,a=Math.hypot(s,o);if(a<.05)return a;let c=Math.min(a,i*r),l=t.x,h=t.z;return As(t,s/a*c,o/a*c,n.walls),t.yaw=Math.atan2(-s,-o),t.pace=Math.hypot(t.x-l,t.z-h)/r,Math.hypot(e.x-t.x,e.z-t.z)}function jM(n,t,e){for(let i of n.animals){i.pace=0;let r=um(i.kind,n.hour,i.n),s=KM(i,t);if(i.hidden){if((i.wait-=e)<0&&r&&!(s&&s.margin<3)&&(Object.assign(i,{hidden:!1,mood:"watchful",heed:4,wait:0}),i.kind==="squirrel")){let h=_n(n,0,Math.PI*2);Object.assign(i,{x:i.home.x+Math.sin(h)*(i.home.radius+.05),z:i.home.z+Math.cos(h)*(i.home.radius+.05),yaw:h,up:5,mood:"coming down",den:i.home}),i.y=tt(i.home.x,i.home.z)+i.up}continue}if(i.kind==="squirrel"&&i.up>0){t1(n,i,s,e,r);continue}if(i.mood!=="bolting"&&(s&&s.margin<0||!r)&&(i.fear=s&&s.margin<0?s.id:null,i.mood=i.fear?"bolting":"going home",i.goal=null,i.den=i.fear&&i.kind==="squirrel"?QM(i,s):i.home),i.mood==="bolting"||i.mood==="going home"){let h=i.mood==="bolting"?i.kind==="rabbit"?8.5:7:1.4,u=i.den.radius??0;i.zig=((i.zig||0)+e*7)%(Math.PI*2);let f=Math.hypot(i.den.x-i.x,i.den.z-i.z),d=i.kind==="rabbit"&&i.fear&&f>2.5?Math.sin(i.zig)*1.1:0,g=(i.den.x-i.x)/(f||1),x=(i.den.z-i.z)/(f||1),m=i.fear&&s&&s.d<4.5&&f>1?(4.5-s.d)*1.6:0,p=Math.sign((s?.x-i.x)*x-(s?.z-i.z)*g)||1,M=m&&(s.x-i.x)*g+(s.z-i.z)*x>0?m:0,b={x:i.den.x+x*d,z:i.den.z-g*d};M&&Object.assign(b,{x:i.x+g*1.5-x*p*M,z:i.z+x*1.5+g*p*M}),hm(n,i,b,h,e);let y=Math.hypot(i.den.x-i.x,i.den.z-i.z);if(i.y=tt(i.x,i.z),i.long=(i.long||0)+e,y-u<.55||i.long>15){if(i.long=0,i.kind==="squirrel"){let A=Math.atan2(i.x-i.den.x,i.z-i.den.z);i.x=i.den.x+Math.sin(A)*(u+.05),i.z=i.den.z+Math.cos(A)*(u+.05),i.yaw=A,i.up=.1,i.top=i.fear?_n(n,1.9,2.8):6,i.wait=_n(n,12,26),i.mood="climbing"}else pm(i),i.hidden=!0,i.wait=i.fear?_n(n,45,110):_n(n,20,60);i.kind==="rabbit"&&(i.fear=null)}continue}if(s&&s.margin<6&&i.heed>-5){if(i.heed-=e,i.heed>0){i.mood="watchful",i.yaw=Math.atan2(i.x-s.x,i.z-s.z);continue}}else(!s||s.margin>=6)&&(i.heed=Math.min(6,i.heed+e));if(i.goal){i.mood="feeding";let h=hm(n,i,i.goal,i.kind==="rabbit"?1.5:2.2,e);i.y=tt(i.x,i.z),(h<.2||(i.goal.time-=e)<0)&&(i.goal=null);continue}if((i.wait-=e)>0||(i.wait=_n(n,2.5,9),i.mood=fm(n)<.18?"washing":"feeding",i.mood==="washing"))continue;let o=mm(n,i);if(!o)continue;let a=o.x-i.x,c=o.z-i.z,l=Math.min(1,_n(n,.8,2.4)/(Math.hypot(a,c)||1));i.goal={x:i.x+a*l,z:i.z+c*l,time:4}}}function QM(n,t){let e=n.home,i=1/0;for(let r of $p(n.x,n.z,9)){if(r.radius<.12||r.y<0)continue;let s=Math.hypot(r.x-n.x,r.z-n.z),o=Math.hypot(r.x-t.x,r.z-t.z),a=s+Math.max(0,s+2.5-o)*4-(Math.hypot(r.x-n.home.x,r.z-n.home.z)<.01?2:0);a<i&&(i=a,e=r)}return e}function t1(n,t,e,i,r){let s=tt(t.den.x,t.den.z);if(t.mood==="climbing"){if(t.up=Math.min(t.top,t.up+2.4*i),t.pace=2.4,t.up>=t.top){if(t.pace=0,!t.fear)return Object.assign(t,{hidden:!0,wait:_n(n,20,60)},{x:t.home.x,z:t.home.z,up:0});t.mood="scolding"}}else if(t.mood==="scolding")(t.wait-=i)<0&&!(e&&e.margin<2)?t.mood="coming down":e&&(t.fear=e.id);else if(e&&e.margin<0)t.mood="climbing",t.wait=_n(n,8,16);else if(t.up-=1.1*i,t.pace=1.1,t.up<=0){let o=Math.atan2(t.x-t.den.x,t.z-t.den.z),a=t.den.radius+.4;Object.assign(t,{up:0,x:t.den.x+Math.sin(o)*a,z:t.den.z+Math.cos(o)*a,mood:"feeding",fear:null,wait:1,heed:3})}t.y=Ue(tt(t.x,t.z),s,ie(t.up))+t.up}function gm(n,t,e,i,r=n.hour){for(n.hour=r,n.left=Math.min(10,n.left+Math.max(0,i));n.left>=Is;){let s=new Set,o=[];for(let a of t){s.add(a.id);let c=n.seen.get(a.id);c||n.seen.set(a.id,c={x:a.x,z:a.z,pace:0,rest:0});let l=Math.hypot(a.x-c.x,a.z-c.z);c.pace=l>40?0:c.pace+(l/Is-c.pace)*(1-Math.exp(-Is/1.2)),c.x=a.x,c.z=a.z,c.rest=a.seated&&c.pace<.6?c.rest+Is:0,a.under||o.push({id:a.id,x:a.x,z:a.z,pace:c.pace,ease:Ue(1,.4,ie(c.rest/300))})}for(let a of n.seen.keys())s.has(a)||n.seen.delete(a);for(let a of e)o.push({id:a.id,x:a.x,z:a.z,pace:a.pace,ease:1,dog:!0});jM(n,o,Is),n.left-=Is}}var xm=n=>n.animals.filter(t=>!t.hidden).map(({id:t,kind:e,x:i,z:r,y:s,yaw:o,pace:a,mood:c,up:l})=>({id:t,kind:e,x:i,z:r,y:s,yaw:o,pace:a,mood:c,up:l}));var e1=new Se({vertexColors:!0,roughness:.95});function n1(n,t){let e=new Tt(t),i=new Float32Array(n.attributes.position.count*3);for(let r=0;r<i.length;r+=3)e.toArray(i,r);return n.setAttribute("color",new pe(i,3)),n}var te=(n,t,e,i,r,s,o)=>n1(new tn(1,12,9),n).scale(r,s,o).translate(t,e,i);function Er(n,t){let e=new Bt(Qn(t),e1);e.layers.set(1),n.add(e)}var Ar=(n,t,e,i)=>{let r=new Gt;return r.position.set(t,e,i),n.add(r),r},Yi=9206370,i1=7168594,Tu=15854816,Ps=1906452,Zi=10112806,Al=15325629;function r1(){let n=new Gt,t=Ar(n,0,.05,.07);Er(t,[te(Yi,0,.06,0,.075,.08,.095),te(Yi,0,.055,-.1,.06,.064,.085),te(Tu,0,.02,-.06,.05,.036,.1),te(i1,0,.105,-.02,.05,.036,.1),te(Tu,0,.075,.1,.034,.034,.03),te(Yi,-.05,-.028,-.03,.022,.02,.07),te(Yi,.05,-.028,-.03,.022,.02,.07)]);let e=Ar(t,0,0,-.15);Er(e,[te(Yi,-.027,-.02,0,.014,.036,.016),te(Yi,.027,-.02,0,.014,.036,.016)]);let i=Ar(t,0,.1,-.17);Er(i,[te(Yi,0,.012,-.01,.044,.046,.058),te(Tu,0,-.012,-.045,.026,.02,.024),te(Ps,0,.002,-.069,.007,.006,.005),te(Ps,-.038,.022,-.022,.009,.011,.011),te(Ps,.038,.022,-.022,.009,.011,.011)]);let r=Ar(i,0,.045,.015);Er(r,[-1,1].flatMap(c=>[te(Yi,c*.02,.055,0,.014,.062,.009),te(13213836,c*.02,.055,-.006,.008,.046,.006)])),n.scale.setScalar(1.25);let s=0,o=0,a=0;return n.pose=(c,l,h)=>{let u=c.mood==="bolting",f=1-Math.exp(-l*9);s+=l*(c.pace>.2?u?17:11:0);let d=c.pace>.2?Math.abs(Math.sin(s/2)):0;o+=((c.mood==="watchful"||c.mood==="washing"?.95:0)-o)*f,a+=((u?1.25:c.mood==="watchful"?-.1:.45)-a)*f,t.position.y=.05+d*(u?.15:.07),t.rotation.x=o+(d?.3*Math.cos(s/2):0),i.rotation.x=-o*.85+(c.mood==="feeding"&&!c.pace?-.45+.05*Math.sin(h*13):0)+(c.mood==="washing"?-.35+.16*Math.sin(h*11):0),r.rotation.x=a+(c.mood==="watchful"?.08*Math.sin(h*2.1):0),e.position.y=c.mood==="washing"?.06+.02*Math.sin(h*11):0},n}function s1(){let n=new Gt,t=Ar(n,0,.035,.04);Er(t,[te(Zi,0,.035,0,.042,.046,.065),te(Zi,0,.035,-.07,.034,.036,.055),te(Al,0,.012,-.04,.027,.022,.07),...[-1,1].flatMap(a=>[te(Zi,a*.034,0,.01,.014,.022,.03),te(Zi,a*.026,-.008,-.09,.009,.024,.011)])]);let e=Ar(t,0,.066,-.115);Er(e,[te(Zi,0,0,-.005,.028,.027,.036),te(Al,0,-.012,-.026,.015,.012,.015),te(Ps,0,-.004,-.041,.005,.004,.004),te(Al,-.022,.008,-.016,.009,.011,.011),te(Al,.022,.008,-.016,.009,.011,.011),te(Ps,-.026,.008,-.018,.007,.008,.008),te(Ps,.026,.008,-.018,.007,.008,.008),te(Zi,-.017,.032,.008,.007,.015,.006),te(Zi,.017,.032,.008,.007,.015,.006)]);let i=Ar(t,0,.04,.06);Er(i,Array.from({length:18},(a,c)=>{let l=c/17;return te(l>.8?12085306:l>.5?10902062:Zi,0,.03+.17*l,.03+.055*Math.sin(l*3.6),.02+.018*Math.sin(l*2.9),.03,.022+.014*Math.sin(l*2.9))})),n.scale.setScalar(1.45);let r=0,s=0,o=0;return n.pose=(a,c,l)=>{let h=1-Math.exp(-c*9),u=a.up>0;r+=c*(a.pace>.2?19:0);let f=a.pace>.2&&!u?Math.abs(Math.sin(r/2)):0;o+=((u?a.mood==="coming down"?-Math.PI/2:Math.PI/2:0)-o)*h,s+=((!u&&["watchful","washing"].includes(a.mood)?1.05:0)-s)*h,n.rotation.x=0,t.position.y=.035+f*.05,t.rotation.x=o+s+(f?.35*Math.cos(r/2):0),e.rotation.x=-s*.9+(a.mood==="feeding"&&!a.pace?-.4+.06*Math.sin(l*15):0)+(a.mood==="scolding"?.35:0),e.rotation.y=a.mood==="scolding"?.9*Math.sin(l*.9):0;let d=a.mood==="scolding"?Math.max(0,Math.sin(l*9))**3*(Math.sin(l*1.3)>-.5?1:0):0;i.rotation.x=(u?1.15:a.pace>.2?1.1:.05)-.75*d+.04*Math.sin(l*2)},n}function o1({x:n,z:t}){let e=new Gt,i=new Bt(new ur(.15,18),new an({color:854278}));i.rotation.x=-Math.PI/2+.35,i.scale.y=.75,i.position.set(0,.1,0);let r=new Se({color:5980976,roughness:1});for(let[s,o,a,c,l]of[[0,-.17,.27,.13,.13],[-.18,-.03,.1,.085,.17],[.18,-.03,.1,.085,.17],[.05,.27,.25,.035,.16]]){let h=new Bt(new tn(1,10,8),r);h.position.set(s,.02,o),h.scale.set(a,c,l),e.add(h)}return e.add(i),e.position.set(n,tt(n,t),t),e.traverse(s=>s.layers.set(1)),e}function ym(n,t,e,i){let r=new Map,s=null,o=[],a=0,c=null,l=()=>1;for(let h of wu)n.add(o1(h));return{start(h){h||(s=dm({hour:i()}))},update(h){h&&(o=h)},listen(h,u){c??=Nf(h),l=u},get stamp(){return a},draw(h,u){s&&(s.walls=e(),gm(s,[{id:"you",x:t.x,z:t.z,under:t.under,seated:Number.isFinite(t.sit)}],[],h,i()),o=xm(s));let f=new Set,d=!1;for(let g of o){f.add(g.id);let x=r.get(g.id);x||(x=g.kind==="rabbit"?r1():s1(),x.position.set(g.x,g.y,g.z),x.rotation.y=g.yaw,r.set(g.id,x),n.add(x));let m=1-Math.exp(-h*11);x.position.x+=(g.x-x.position.x)*m,x.position.z+=(g.z-x.position.z)*m,x.position.y=g.up>0?x.position.y+(g.y-x.position.y)*m:tt(x.position.x,x.position.z);let p=Math.atan2(Math.sin(g.yaw-x.rotation.y),Math.cos(g.yaw-x.rotation.y));x.rotation.y+=ie(p,-1.5,1.5)*(1-Math.exp(-h*10));let M=Math.hypot(x.position.x-t.x,x.position.z-t.z);x.visible=M<75,d||=M<40,x.visible&&x.pose(g,h,u)}for(let[g,x]of r)f.has(g)||(n.remove(x),x.traverse(m=>m.geometry?.dispose()),r.delete(g));if(c){let[g]=o.filter(m=>m.mood==="scolding").sort((m,p)=>Math.hypot(m.x-t.x,m.z-t.z)-Math.hypot(p.x-t.x,p.z-t.z)),x=g&&Math.hypot(g.x-t.x,g.z-t.z)<45;Ea(c,t,x?g:null,.5*l())}a=d?Math.floor(u*8):0}}}var a1=1.9,Eu=45;var ME=6*36e5,Ho={x:-5.8,z:-9.6};function Wo(n){return!n.some(t=>t.id==="welcome-fire")||n.some(t=>Au(t))?null:{...Ho,y:tt(Ho.x,Ho.z)}}var Au=n=>n.id!=="welcome-fire"&&["deck","fire","sign"].includes(n.kind)&&Math.abs(n.x-Ho.x)<1.8&&Math.abs(n.z-Ho.z)<1.8,_m=(n,t)=>!!n&&!t.under&&!t.airborne&&Math.hypot(t.x-n.x,t.z-n.z)<=a1,vm=n=>Math.max(0,Math.min(1,1-(n-1.5)/(Eu-1.5)))**2;var Ds=n=>n.title?`\u201C${n.title}\u201D`:"a song";var c1=({song:n,sound:t,away:e,far:i})=>!!n&&t&&!e&&i<Eu;function l1(){let n=new Gt,t=[],e=(o,a,c,l,h,u={})=>{let f=new Se({color:a,roughness:.75,...u}),d=new Bt(o,f);return t.push(f),d.position.set(c,l,h),n.add(d),d};e(new be(.29,.34,.52,14),4863526,0,.2,0),e(new be(.285,.285,.012,14),11898206,0,.466,0),e(new be(.15,.15,.014,14),10516296,0,.467,0);let i=.6;e(new Ge(.5,.25,.13),10238762,0,i,0),e(new Ge(.51,.03,.135),14272416,0,i+.075,0);for(let o of[-.155,.155]){let a=e(new be(.083,.083,.012,20),13223096,o,i-.03,.066,{metalness:.5,roughness:.4}),c=e(new be(.07,.07,.014,20),1842206,o,i-.03,.068);a.rotation.x=c.rotation.x=Math.PI/2}let r=e(new Ge(.12,.04,.012),3813410,0,i-.005,.064,{emissive:16757596,emissiveIntensity:0});for(let o of[-.035,0,.035])e(new Ge(.022,.016,.014),14272416,o,i-.075,.066);for(let o of[-.2,.2])e(new Ge(.018,.075,.03),2763308,o,i+.155,0);e(new Ge(.418,.02,.034),2763308,0,i+.195,0);let s=e(new be(.004,.005,.42,6),14211288,.27,i+.3,-.03,{metalness:.7,roughness:.3});return s.rotation.z=-.35,{g:n,dial:r}}function h1(n){let t=document.createElement("canvas");t.width=t.height=64;let e=t.getContext("2d");e.fillStyle="#ffdca6",e.font="bold 50px Georgia, serif",e.textAlign="center",e.textBaseline="middle",e.fillText("\u266A",32,34);let i=new _i(t);return[0,1,2].map(()=>{let r=new $n(new ki({map:i,transparent:!0,depthWrite:!1,opacity:0}));return r.scale.setScalar(.17),r.renderOrder=3,n.add(r),r})}var u1=({protocol:n,hostname:t,host:e,port:i})=>n+"//"+(t==="127.0.0.1"?"localhost"+(i&&":"+i):e);function Mm(n,t,{pieces:e,box:i,tube:r,label:s,finished:o,toast:a,loud:c=()=>1}){let{g:l,dial:h}=l1(),u=h1(l);l.visible=!1,n.add(l);let f=null,d={now:null,next:[]},g=0,x=null,m=!1,p=-1,M=null,b=!1,y=0,A=0,w=()=>d.now,C=u1(location),T={offline:"YouTube can\u2019t be reached just now",2:"The radio can\u2019t read that link",5:"That song can\u2019t play in this browser",100:"That video is private or gone. Press E at the radio for the next song",101:"Its owner doesn\u2019t let that one play here. Press E at the radio for the next song",150:"Its owner doesn\u2019t let that one play here. Press E at the radio for the next song"},_=P=>m&&x.contentWindow.postMessage(P,C);function v({id:P}){M=P;let z=()=>M&&w()?.id===M&&_({play:{id:M,video:w().video,since:g},volume:0});if(x)return z();x=document.createElement("iframe"),x.title="YouTube player",x.allow="autoplay; encrypted-media",x.referrerPolicy="strict-origin-when-cross-origin",x.src=C+"/player.html",window.addEventListener("message",({source:L,origin:k,data:F})=>{if(!(L!==x.contentWindow||k!==C||!F?.radio))if(F.open)m=!0,z();else{if(!M||F.id!==M)return;F.state===0?o(M):F.error&&a(T[F.error]||"That song couldn\u2019t play",6)}}),r.append(x)}function R(){M=null,_({stop:!0})}return{near:()=>_m(f,t)&&Math.hypot(t.x-f.x,t.z-f.z),get song(){return w()},get next(){return d.next},get stamp(){return A},get away(){return b},tune(P){b=!P},update(P){P&&(P.now?.id!==d.now?.id&&(g=Date.now()-(P.now?.played||0)),d=P)},draw(P,z,L){f=Wo(e()),l.visible=!!f;let k=f?Math.hypot(f.x-t.x,f.z-t.z):1/0,F=!!f&&!!w();if(f&&(l.position.set(f.x,f.y,f.z),l.rotation.y=.85),h.material.emissiveIntensity+=((F?1.5+.3*Math.sin(z*5):0)-h.material.emissiveIntensity)*Math.min(1,P*5),u.forEach((lt,xt)=>{let It=(z*.24+xt/3)%1;lt.visible=F,lt.position.set(.16*Math.sin(It*5+xt*2),.95+It*.75,.1),lt.material.opacity=.8*Math.sin(It*Math.PI)}),A=F&&k<60?Math.floor(z*10):0,Date.now()-y<200)return;y=Date.now();let Y=c1({song:w(),sound:L,away:b,far:k});Y&&M!==w().id?v(w()):!Y&&M&&R();let V=Y?Math.min(100,Math.round(75*c()*vm(k)*(t.under?.15:1))):-1;Y&&V!==p&&_({volume:V}),p=m?V:-1,i.hidden=!Y;let nt=F?`${Ds(w())} \xB7 from ${w().by}${w().words?" \xB7 \u201C"+w().words+"\u201D":""}`:"";s.textContent!==nt&&(s.textContent=nt)}}}var Cr=["deck","wall","window","doorway","rail","roof","sign","fire"],Ru=["Cedar deck","Timber wall","Window","Doorway","Lantern rail","Gable roof","Signpost","Campfire"],wm=["North","East","South","West"],Cu=[[0,-1],[1,0],[0,1],[-1,0]],Iu=192,bm=240,Sm=n=>String(n??"").normalize("NFC").replace(/[\p{Cc}\p{Zl}\p{Zp}]+/gu," ").replace(/\p{Cf}/gu,t=>t==="\u200D"?t:"").replace(/\s+/g," ").trim();function Tm(n,t,e,i,r,{hail:s=7,close:o=2.5,ms:a=14e3}={}){let c=f1(t,e,i,s+4);for(let l of n.keys())c.some(h=>h.sign.id===l)||n.delete(l);for(let{sign:l,d:h}of c){if(h>s)break;if(n.has(l.id)||n.set(l.id,r),h<=o||r-n.get(l.id)<a)return l}return null}var f1=(n,t,e,i=12)=>n.filter(r=>r.kind==="sign").map(r=>({sign:r,d:Math.hypot(r.x-t,r.z-e)})).filter(r=>r.d<=i).sort((r,s)=>r.d-s.d),Ls=n=>Math.round(n/3)*3,bi=(n,t,e)=>n.x===t&&n.z===e;function Em(n,t=!1){let e=t?0:3;return{x:Ls(n.x-e*Math.sin(n.yaw)),z:Ls(n.z-e*Math.cos(n.yaw))}}var On=(n,t,e)=>n.find(i=>i.kind==="deck"&&bi(i,Ls(t),Ls(e)));function Am(n,t,e){return n.some(i=>i.kind==="roof"&&bi(i,Ls(t),Ls(e)))}function Cm(n,t,e){return Math.max(tt(t,e),On(n,t,e)?.y??-1/0)}function Xo(n,t){if(!t)return!1;let e=Math.abs(Math.cos(t.yaw)),i=Math.abs(Math.sin(t.yaw));return Math.abs(n.x-t.x)<1.54+1.31*e+1.43*i&&Math.abs(n.z-t.z)<1.54+1.43*e+1.31*i}function Cl(n){let[t,e]=Cu[n.side];return[n.x+t*1.5,n.z+e*1.5]}var Rm=n=>!["deck","roof","sign","fire"].includes(n.kind);function Pu(n){let t=[],e=Wo(n);e&&t.push({x:e.x,z:e.z,w:.27,d:.27,bottom:e.y,top:e.y+.75});for(let i of n){if(!Rm(i))continue;let[r,s]=Cl(i);for(let[o,a]of i.kind==="doorway"?[[-1.1,.4],[1.1,.4]]:[[0,1.5]]){let c=i.side%2===0;t.push({x:r+(c?o:0),z:s+(c?0:o),w:c?a:.09,d:c?.09:a,bottom:i.y,top:i.y+(i.kind==="rail"?1:2.8)})}}return t}function d1(n,t){return Pu([n]).some(e=>Math.abs(e.x-t.x)<e.w+.35&&Math.abs(e.z-t.z)<e.d+.35)}function qo(n,t,e,i=[]){let{x:r,z:s,kind:o,side:a}=t;if(!Cr.includes(o)||!Number.isInteger(a)||!Cu[a]||!Number.isSafeInteger(r)||!Number.isSafeInteger(s)||r%3||s%3||Math.hypot(r-e.x,s-e.z)>5.2)return{error:"Choose a nearby grid square"};let c=On(n,r,s),l={x:r,z:s,kind:o,side:a,y:c?.y??tt(r,s)+.24},h=u=>({piece:l,error:u});if(n.length>=Iu)return h("Building limit reached");if(e.swimming||e.airborne)return h("Stand on land or a deck");if(Wo(n)&&Au(l))return h("The radio stands here");if(o==="deck"){if(c)return h("Deck already here");if(n.some(x=>x.kind==="sign"&&bi(x,r,s)))return h("A signpost stands here");if(n.some(x=>x.kind==="fire"&&bi(x,r,s)))return h("There is a fire ring here");let u=[];for(let x=-1;x<=1;x++)for(let m=-1;m<=1;m++)u.push(tt(r+1.5*x,s+1.5*m));let f=Math.max(...u),d=Math.min(...u),g=Cu.map(([x,m])=>On(n,r+3*x,s+3*m)).filter(Boolean);if(l.y=g[0]?.y??f+.24,g.some(x=>Math.abs(x.y-l.y)>.001))return h("Adjacent decks are at different heights");if(!g.length&&d<.05)return h("Start on land, then extend over water");if(f>l.y-.04)return h("Ground rises above the deck");if(l.y-d>5)return h("Too high for the support posts");if(!Cs(r,s,0,1.5,1.5))return h("A tree is in the way");if([e,...i].some(x=>Xo(l,x.tent)))return h("Leave room for the tent");if(Ci.some(([,x,m])=>Math.abs(x-r)<1.85&&Math.abs(m-s)<1.85))return h("Keep the trailhead clear");if(Ri(r,s).some(x=>Math.abs(x.x-r)<1.8&&Math.abs(x.z-s)<1.8))return h("Leave the supply flag clear")}else if(o==="fire"){if(l.y=tt(r,s),c)return h("Not on a wooden deck");if(n.some(u=>bi(u,r,s)))return h("Something stands here");if(l.y<.45)return h("Find dry ground");if(!Cs(r,s,0,1.3,1.3))return h("Too close to a tree");if(n.some(u=>u.kind==="fire"&&Math.hypot(u.x-r,u.z-s)<12))return h("Another fire is close by");if([e,...i].some(u=>Xo(l,u.tent)))return h("Too close to a tent");if(Ri(r,s).some(u=>Math.hypot(u.x-r,u.z-s)<1.6))return h("Leave the supply flag clear");if([e,...i].some(u=>Math.hypot(u.x-r,u.z-s)<.9))return h("Move away from this spot")}else if(o==="sign"){if(n.some(u=>u.kind==="fire"&&bi(u,r,s)))return h("There is a fire ring here");if(n.some(u=>u.kind==="sign"&&bi(u,r,s)))return h("A signpost stands here");if(!c){if(l.y=tt(r,s),l.y<.35)return h("Find dry ground or a deck");if(!Cs(r,s,0,.8,.35))return h("A tree is in the way");if([e,...i].some(u=>Xo(l,u.tent)))return h("Leave room for the tent");if(Ri(r,s).some(u=>Math.hypot(u.x-r,u.z-s)<1.2))return h("Leave the supply flag clear")}if([e,...i].some(u=>Math.hypot(u.x-r,u.z-s)<.5))return h("Move away from this spot")}else{if(!c)return h("Place a deck here first");if(o==="roof"){if(n.some(u=>u.kind==="roof"&&bi(u,r,s)))return h("Roof already here")}else{let[u,f]=Cl(l);if(n.some(d=>Rm(d)&&Cl(d)[0]===u&&Cl(d)[1]===f))return h("Edge occupied \xB7 R to rotate");if([e,...i].some(d=>d1(l,d)))return h("Move away from this edge")}}return{piece:l}}function Im(n,t,e,i,r){if(t.undo===!0){if(!t.undoId)return{error:"Say which piece: undo needs your undoId"};let a=n.findLastIndex(l=>l.owner===r);if(a<0)return{error:"Nothing of yours to undo"};let c=n[a];return c.id!==t.undoId?{error:"Plans changed \xB7 check before undoing"}:c.kind==="deck"&&n.some(l=>l!==c&&bi(l,c.x,c.z))?{error:"Another piece depends on this deck"}:c.kind==="deck"&&i.some(l=>Math.abs(l.x-c.x)<1.5&&Math.abs(l.z-c.z)<1.5)?{error:"Someone is standing on this deck"}:{list:n.filter(l=>l!==c),result:"Undid "+c.kind}}let{piece:s,error:o}=qo(n,t,e,i);if(o)return{error:o};if(s.kind==="sign"){let a=Sm(t.text);if(!a)return{error:"A sign needs a few words"};let c=Array.from(a).length;if(c>bm)return{error:`That is ${c} characters. A sign holds ${bm}`};Object.assign(s,{text:a,maker:Sm(e.name).slice(0,24)||"Explorer",made:Date.now()})}return{list:[...n,{...s,owner:r,id:crypto.randomUUID?.()??crypto.getRandomValues(new Uint32Array(4)).join("-")}],result:Ru[Cr.indexOf(s.kind)]+" placed"}}function Pm(n,t){return n.map(({owner:e,...i})=>({...i,mine:e===t}))}function Dm(n,t){let e=Math.ceil(Math.hypot(t.x-n.x,t.z-n.z)/3);for(let i=1;i<e;i++){let r=i/e;if(tt(Ue(n.x,t.x,r),Ue(n.z,t.z,r))>Ue(n.y,t.y,r))return!1}return!0}var ti=64,Lm=new Uint8Array(ti*ti*4);for(let n=0;n<ti;n++)for(let t=0;t<ti;t++){let e=Math.min(1,Math.hypot(t-(ti-1)/2,n-(ti-1)/2)/(ti/2)),i=(1-e)**2*.75+(1-e)**9*.25;Lm.set([255,255,255,255*i],4*(t+ti*n))}var Lu=new Jn(Lm,ti,ti);Lu.magFilter=Ve;Lu.needsUpdate=!0;var Yo=new ki({map:Lu,color:16755021,transparent:!0,opacity:0,depthWrite:!1,blending:Hi});function Um(n){let t=Yo.clone();return t.color.set(n),t.visible=!0,t}var Nm=new Set,p1=({night:n,dusk:t})=>Math.min(1,Math.max(n,(t-.35)*.9,0));function Zo(n,t,e,i,r){let s=new $n(Yo);return s.position.set(t,e,i),s.scale.setScalar(r),s.renderOrder=3,n.add(s),s}var m1=n=>ie((n-7)/9)*(1-ie((n-45)/45)),Du=7,Fm=0;function Us(n,t,e,i,r,s=()=>Fm,o=1){let a=Yo.clone(),c=new $n(a),l=new U;a.visible=!0;let h=-1e9,u=!1;return c.position.set(t,e,i),c.scale.setScalar(r),c.renderOrder=4,c.layers.set(1),c.onBeforeRender=(f,d,g)=>{l.setFromMatrixPosition(c.matrixWorld);let x=g.position.distanceTo(l),m=s()*m1(x/o);if(m<=0||g.position.y<=0){a.opacity=0;return}let p=performance.now();p-h>250&&(h=p,u=Dm(g.position,l)),a.opacity=u?.5*m:0,l.sub(g.position).multiplyScalar(Du/x).add(g.position),c.matrixWorld.makeScale(r*Du/x,r*Du/x,1).setPosition(l)},n.add(c),c}var zm=n=>Nm.add(n);function Om(n){let t=p1(n);Fm=t,Yo.opacity=.85*t,Yo.visible=t>.01;for(let e of Nm)e.emissiveIntensity=.5*t}function Bm({text:n,maker:t,made:e}){let s=document.createElement("canvas"),o=s.getContext?.("2d");if(!o)return null;s.width=768,s.height=448,o.fillStyle="#c9955c",o.fillRect(0,0,768,448);for(let g=6;g<448;g+=9)o.fillStyle=`rgba(70,38,18,${.05+.05*Math.abs(Math.sin(g*1.7))})`,o.fillRect(0,g,768,3);o.fillStyle="#2c170c",o.textAlign="center",o.textBaseline="middle";let a=[],c=92;for(;c>=26;c-=3){o.font=`600 ${c}px Georgia, serif`,a=[""];for(let g of n.split(" ")){let x=(a.at(-1)+" "+g).trim();o.measureText(x).width<=698||!a.at(-1)?a[a.length-1]=x:a.push(g)}if(a.length*c*1.18<338&&a.every(g=>o.measureText(g).width<=728))break}let l=388/2-(a.length-1)*c*1.18/2;a.forEach((g,x)=>o.fillText(g,768/2,l+x*c*1.18,728)),o.font="italic 27px Georgia, serif",o.globalAlpha=.75,o.fillText(`${t} \xB7 ${new Date(e).toLocaleDateString([],{year:"numeric",month:"long",day:"numeric"})}`,768/2,412,708);let h=new _i(s);h.colorSpace=je,h.anisotropy=8;let u=new Se({map:h,roughness:.9}),f=new xn(1.5,.875),d=new Gt;for(let g of[0,1]){let x=new Bt(f,u);x.position.set(0,1.42,g?-.056:.056),x.rotation.y=g*Math.PI,d.add(x)}return d.dispose=()=>{h.dispose(),u.dispose(),f.dispose()},d}var km=new Ge,g1=Ii(49,22),Vm=new Uint8Array(16384*4);for(let n=0;n<128;n++)for(let t=0;t<128;t++){let e=213+14*Math.sin(n*2.4+1.3*Math.sin(t*Math.PI/64+n*.09))+g1()*27;Vm.set([e,e,e,255],4*(t+128*n))}var Ko=new Jn(Vm,128,128);Ko.magFilter=Ve;Ko.minFilter=Do;Ko.generateMipmaps=!0;Ko.needsUpdate=!0;var x1=new Se({map:Ko,roughness:.86}),Gm=n=>new an({color:n?8519641:16744549,transparent:!0,opacity:.52,depthWrite:!1}),y1=Gm(!0),_1=Gm(!1),Bn=6632735,kn=10048557,$i=3421233,$o=12879691,Jo=new ge;function Uu(n,t=!1,e=!0){let i=[],r=Ii(n.x+11,n.z+13);function s(c,l,h,u,f,d,g=kn,x=0){i.push({x:c,y:l,z:h,w:u,h:f,d,color:g,angle:x})}let o=()=>new Tt([11760451,13142357,11363129,13538141,12351561][Math.floor(r()*5)]);if(n.kind==="deck"){for(let c=0;c<14;c++)s(0,-.055,(c-6.5)*3/14,2.994,.11,.204,o());for(let c of[-1,1]){s(0,-.23,c*1.39,2.99,.24,.19,Bn),s(c*1.39,-.23,0,.19,.24,2.59,Bn);for(let l of[-1,1]){let h=c*1.21,u=l*1.21,f=-n.side*Math.PI/2,d=Math.cos(f),g=Math.sin(f),x=Math.max(.37,n.y-tt(n.x+h*d+u*g,n.z+u*d-h*g)+.4);s(h,-.1-x/2,u,.235,x,.235,kn),s(h,-.39,u,.258,.088,.258,$i),s(h,-.004,u,.075,.014,.075,$i),x>1&&s(c*.94,-.55,l*1.22,.93,.105,.12,Bn,-c*.8)}}}else if(n.kind==="fire"){for(let c=0;c<11;c++){let l=c/11*Math.PI*2,h=.17+.07*r();s(.62*Math.sin(l),.05,.62*Math.cos(l),h*1.15,h,h,[7828332,9078139,6644575][c%3],l*2.3)}s(0,.03,0,.95,.03,.95,2761503);for(let c of[-1,1])s(.13*c,.24,.02*c,.085,.56,.085,Bn,.62*c),s(0,.1,.16*c,.7,.095,.095,c>0?Bn:kn,.06*c);s(.02,.2,0,.1,.09,.66,4860443)}else if(n.kind==="sign")s(0,.82,0,.13,2.2,.075,Bn),s(0,1.42,0,1.62,.98,.1,kn),s(0,1.95,0,1.78,.075,.2,$o),s(0,.06,0,.2,.16,.16,$i);else if(n.kind==="roof"){for(let c of[-1,1]){for(let l of[-1,1])s(1.395*c,1.42,1.395*l,.155,2.84,.155,Bn),s(1.16*c,2.47,1.39*l,.79,.105,.118,kn,.81*c),s(.715*c,3.21,1.39*l,1.7,.15,.14,$o,-.5*c);s(0,2.75,c*1.39,2.95,.18,.17,Bn),s(0,3.18,c*1.39,.12,.8,.12,kn),s(c*1.39,2.8,0,.17,.2,2.96,Bn),s(.75*c,3.24,0,1.71,.135,2.99,3624784,-.5*c);for(let l=-4;l<=4;l++)s(.75*c,3.315,l*.36,1.715,.044,.04,2374720,-.5*c);s(1.49*c,2.83,0,.115,.18,3,$o)}s(0,3.698,0,.18,.12,3,$i)}else{let l=n.kind==="rail",h=n.kind==="doorway",u=n.kind==="window",f=l?1:2.82;for(let d of[-1,1])s(d*1.416,f*.5,-1.5,.17,f,.17,Bn),s(d*1.416,.145,-1.5,.185,.23,.185,$i);if(s(0,f-.065,-1.5,3,.13,.205,$o),l){s(0,.21,-1.5,2.83,.115,.105,kn);for(let d of[-1,1])s(0,.57,-1.5+d*.035,2.76,.081,.065,kn,.245*d);s(1.416,1.06,-1.5,.29,.12,.29,$i),s(1.416,1.255,-1.5,.205,.28,.205,16760662),s(1.416,1.43,-1.5,.285,.07,.285,$i);for(let d of[-1,1])for(let g of[-1,1])s(1.416+d*.1,1.255,-1.5+g*.1,.022,.28,.022,$i)}else{for(let d=0;d<12;d++){let g=.1125+d*.225;if(h&&d<10||u&&d>=4&&d<10){let x=h?.7:.99;for(let m of[-1,1])s(m*(1.335+x)/2,g,-1.5,1.335-x,.217,.1,o())}else s(0,g,-1.5,2.67,.217,.1,o())}if(u||h){let d=h?0:.9,g=h?.7:.99;for(let x of[-1,1])s(x*(g+.035),(2.25+d)/2,-1.5,.1,2.25-d,.185,Bn);s(0,2.29,-1.5,2*g+.25,.14,.2,kn),u&&(s(0,.9,-1.5,2.31,.12,.3,$o),s(0,1.55,-1.5,.058,1.32,.07,kn),s(0,1.92,-1.5,2,.052,.068,kn))}}}let a=new yi(km,t?e?y1:_1:x1,i.length);if(i.forEach(({x:c,y:l,z:h,w:u,h:f,d,color:g,angle:x},m)=>{Jo.position.set(c,l,h),Jo.rotation.set(0,0,x),Jo.scale.set(u,f,d),Jo.updateMatrix(),a.setMatrixAt(m,Jo.matrix),t||a.setColorAt(m,new Tt(g))}),!t&&n.kind==="rail"){let c=new Bt(km,v1);c.position.set(1.416,1.255,-1.5),c.scale.set(.207,.274,.207),a.add(c),Zo(a,1.416,1.255,-1.5,2.6),Us(a,1.416,1.6,-1.5,3.5)}if(!t&&n.kind==="sign"){let c=Bm(n);c&&(a.add(c),a.addEventListener("dispose",c.dispose))}return a.position.set(n.x,n.y,n.z),a.rotation.y=-n.side*Math.PI/2,t&&a.layers.set(1),a}var v1=new an({color:16766846});var Hm="welcome",M1=Date.parse("2026-12-22T21:50:00-07:00"),b1=[{kind:"deck",x:0,z:-9,side:0},{kind:"rail",x:0,z:-9,side:0},{kind:"roof",x:0,z:-9,side:0},{kind:"fire",x:-3,z:-9,side:0},{kind:"sign",x:0,z:-6,side:0,maker:"Wren",made:M1,text:"You are welcomed and loved. Pitch your tent wherever the ground is kind; that is where you will wake. Crown Peak is north, across the water. Some peaks you save for company."}],S1=b1.reduce((n,t)=>{let{piece:e,error:i}=qo(n,t,{x:t.x,z:t.z+3,yaw:0});if(i)throw Error("Welcome camp: "+i);return[...n,{...t,...e,owner:Hm,id:"welcome-"+t.kind}]},[]);function Wm(n){let t=(a,c,l)=>n.some(h=>(!a||h.kind===a)&&h.x===c&&h.z===l),e=!t(null,0,-9),i=!t("sign",0,-6),r=!n.some(a=>Math.hypot(a.x+3,a.z+9)<(a.kind==="fire"?12:1)),s=S1.filter(a=>a.kind==="sign"?i:a.kind==="fire"?r:e),o=On(n,0,-6);return[...s.map(a=>a.kind==="sign"&&o?{...a,y:o.y}:a),...n]}var Xm=n=>n.filter(t=>t.owner!==Hm);var We=n=>document.getElementById(n),w1=["M2 15 13 9 30 15 19 22Z M2 15v4l17 7 11-7v-4M7 12l17 7M13 10l16 6","M4 5h24v22H4Z M4 11h24M4 16h24M4 21h24M8 5v22M24 5v22","M4 5h24v22H4Z M8 10h16v11H8Z M16 10v11M8 15h16","M4 27V5h24v22h-7V11H11v16Z M4 9h24","M3 27V11m25 16V11M2 12h28M3 24h25M4 13l23 10M4 23l23-10M23 11V5h5v6M22 5h7","M2 15 16 4 30 15M6 12v15M26 12v15M5 14h22M16 4v10M6 21l7-7M26 21l-7-7","M4 5h24v12H4Z M16 17v11 M8 9h16 M8 13h10","M16 4c1 6 7 8 7 14a7 7 0 0 1-14 0c0-4 3-5 4-9 2 2 2 4 2 6 2-2 2-7 1-11Z M5 28h22 M8 25l16 3 M24 25 8 28"];function qm(n,t,e,i,r){let s="farwater.structures.1",o="farwater.builder.1:"+e,a=localStorage.getItem(o);a||(a=crypto.getRandomValues(new Uint32Array(4)).join("-"),localStorage.setItem(o,a));let c=[],l=[],h=null,u="loading",f=!1,d=!1,g=0,x=0,m=!1,p,M="",b=0,y=new Map,A=()=>Wm(JSON.parse(localStorage.getItem(s)||"[]"));function w(L){if(L){h=L.revision,c=L.pieces,l=Pu(c);for(let[k,F]of y)c.some(Y=>Y.id===k)||(n.remove(F),F.dispose(),y.delete(k));for(let k of c)if(!y.has(k.id)){let F=Uu(k);n.add(F),y.set(k.id,F)}b++,M=""}}function C(){w({pieces:Pm(A(),a)})}window.addEventListener("storage",L=>{u==="local"&&L.key===s&&C()});function T(){let L=Cr[g]==="sign"?{text:We("words").value}:{};return{...Em(t,m),kind:Cr[g],side:x,...L}}function _(){p&&(n.remove(p),p.dispose(),p=null),M="",b++}function v(){if(!d)return;let{piece:L,error:k}=qo(c,T(),t,i()),F=[L?.x,L?.z,x,g,k,m,f,u].join(":");if(M!==F){_(),M=F,L&&!/already here|Edge occupied/.test(k||"")&&(p=Uu(L,!0,!k),n.add(p)),We("buildHint").textContent=f?"Saving\u2026":k||"Ready to place",We("buildHint").classList.toggle("blocked",!!k),We("buildInfo").textContent=(m?"At feet":"Ahead")+"   /   "+wm[x]+"   /   "+c.length+" of "+Iu,We("words").hidden=Cr[g]!=="sign";for(let[Y,V]of Array.from(We("cuts").children).entries())V.setAttribute("aria-pressed",Y===g)}}function R(L=!d){d=L,We("ui").hidden=!1,We("ui").classList.toggle("building",d),We("workshop").hidden=!d,d?v():_()}async function P(L=!1){if(!d||f)return;if(u==="loading")return r("Connecting to the world\u2026",2);let k=L?{undo:!0,undoId:c.findLast(F=>F.mine)?.id}:T();f=!0;try{let F;if(u==="host"){let Y=await fetch("/trail/build",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({...t,builder:a,command:k})});if(!Y.ok)throw Error();F=await Y.json(),w(F.site)}else{let Y=()=>{let V=Im(A(),k,t,i(),a);return V.list&&localStorage.setItem(s,JSON.stringify(Xm(V.list))),C(),V};F=navigator.locks?await navigator.locks.request(s,Y):Y()}r(F.error||F.result,1.6),!L&&!F.error&&(We("words").value="")}catch{r(u==="host"?"Check the room connection before retrying":"Unable to save \xB7 Check browser storage")}finally{f=!1,v()}}function z(L){if(L==="b")return R(),!0;if(!d)return!1;if(L==="escape")return R(!1),!1;if(L==="r")x=(x+1)%4;else if(L==="q")m=!m;else if(L==="f")Cr[g]==="sign"&&!We("words").value?.trim()?We("words").focus?.():P();else if(L==="z")P(!0);else if(/^[1-8]$/.test(L))g=Number(L)-1;else return!1;return v(),!0}We("buildButton").onclick=()=>R(),We("words").onkeydown=L=>{L.stopPropagation(),!(L.key!=="Enter"&&L.key!=="Escape")&&(L.preventDefault(),We("words").blur(),L.key==="Enter"&&P())},Ru.forEach((L,k)=>{let F=document.createElement("button");F.innerHTML="<b>"+(k+1)+'</b><svg viewBox="0 0 32 32"><path d="'+w1[k]+'"/></svg>'+L,F.onclick=()=>z(String(k+1)),We("cuts").append(F)});for(let L of We("workshop").querySelectorAll("[data-key]"))L.onclick=()=>z(L.dataset.key);return{draw:v,keyDown:z,close:()=>R(!1),builder:a,start(L){u=L?"host":"local",L||C()},update(L){f||w(L)},get revision(){return h},get stamp(){return b},get walls(){return l},get pieces(){return c},floor:(L,k)=>Cm(c,L,k),onDeck:(L,k)=>On(c,L,k),fits:L=>!c.some(k=>k.kind==="deck"&&Xo(k,L))}}var Ji=9398855,Nu=13481361,Rl=3877408,Il=15327179,jo=13218959,T1=new Se({vertexColors:!0,roughness:.92});function Fu(n,t){let e=new Tt(t),i=n.attributes.position.count,r=new Float32Array(i*3);for(let s=0;s<i;s++)e.toArray(r,s*3);return n.setAttribute("color",new pe(r,3)),n}var vn=(n,t,e,i,r,s,o)=>Fu(new tn(1,14,10),n).scale(r,s,o).translate(t,e,i),Ym=(n,t,e,i,r,s)=>Fu(new tn(1,10,8),n).scale(e,i,r).rotateZ(-t*.95).translate(t*.155,.6,s);function Si(n,t,e,i,r=i){let s=new U(...t),o=new U(...e),a=o.clone().sub(s),c=Fu(new be(r,i,a.length(),7),n);return c.applyQuaternion(new gn().setFromUnitVectors(new U(0,1,0),a.normalize())),c.translate(...s.add(o).multiplyScalar(.5).toArray())}function Pl(n,t){let e=new Bt(Qn(t),T1);e.layers.set(1),n.add(e)}function Zm({kind:n,mark:t}){let e=new Gt,i=new Gt;e.add(i);let r=[vn(Ji,0,.88,.02,.2,.225,.5),vn(Ji,0,.92,-.32,.175,.23,.24),vn(Ji,0,.91,.36,.195,.23,.23),vn(Nu,0,.77,.02,.15,.13,.4),vn(Il,0,.93,.51,.115,.15,.09)];if(t&&r.push(vn(Il,.158,.99,-.3,.03,.055,.045)),n==="fawn")for(let d=0;d<14;d++)r.push(vn(Il,(d%2?1:-1)*.183,.92+.05*Math.sin(d*2.1),-.28+.045*d,.022,.022,.024));Pl(i,r);let s=new Gt;s.position.set(0,1.02,.55),i.add(s),Pl(s,[Si(Il,[0,0,0],[0,-.13,.03],.022),vn(Rl,0,-.17,.035,.024,.045,.024)]);let o=new Gt;o.position.set(0,1,-.42),i.add(o);let a=[Si(Ji,[0,-.08,.06],[0,.42,-.2],.125,.075),vn(Ji,0,.48,-.26,.082,.092,.125),vn(Nu,0,.44,-.39,.052,.054,.1),vn(Rl,0,.45,-.482,.033,.028,.022)];for(let d of[-1,1])a.push(vn(Rl,d*.073,.5,-.31,.014,.018,.02),Ym(Ji,d,.046,.125,.02,-.19),Ym(Nu,d,.03,.095,.014,-.203)),n==="buck"&&a.push(Si(jo,[d*.045,.55,-.22],[d*.2,.78,-.17],.017,.014),Si(jo,[d*.2,.78,-.17],[d*.18,.99,-.26],.014,.006),Si(jo,[d*.2,.78,-.17],[d*.33,.95,-.1],.014,.01),Si(jo,[d*.33,.95,-.1],[d*.32,1.08,-.2],.01,.005),Si(jo,[d*.33,.95,-.1],[d*.42,1.06,-.02],.01,.005));Pl(o,a);let c=new ge;c.name="nose",c.position.set(0,.45,-.482),o.add(c);let l=[];for(let[d,g]of[[-.1,-.34],[.1,-.34],[-.11,.38],[.11,.38]]){let x=new Gt,m=g>0?1:0;x.position.set(d,.82,g),i.add(x),Pl(x,[Si(Ji,[0,.06,0],[0,-.38,m*.07],m?.085:.062,.032),Si(Ji,[0,-.38,m*.07],[0,-.76,m*.02],.03,.02),vn(Rl,0,-.785,m*.02-.012,.029,.035,.042)]),l.push(x)}e.scale.setScalar(n==="fawn"?.58:n==="buck"?1.12:1);let h=0,u=0,f=null;return e.pose=(d,g,x)=>{let m=d.pace||0,p=d.mood==="leaving"&&m>3;u+=g*(p?9:m*5.2),f=f===null?d.lying?1:0:f+((d.lying?1:0)-f)*(1-Math.exp(-g*1.6));let M=!d.lying&&(d.mood==="drinking"||d.mood==="grazing"&&m<.1),b=M&&Math.sin(x*.37+d.id*2.3)>.86,y=M&&!b?-2.05+.05*Math.sin(x*5+d.id):p?-.12:d.mood==="watching"||d.mood==="alert"?.12:-.35;h+=(y-h)*(1-Math.exp(-g*3.2)),o.rotation.x=h;let A=Math.max(0,Math.min(1,(-h-.5)/1.5)),w=d.mood==="drinking"?.33:.27;if(o.position.set(0,1-w*A,-.42-.07*A),d.lying&&d.mood==="grazing"&&(o.rotation.x+=.02*Math.sin(x*7+d.id)*(Math.sin(x*.5+d.id)>-.7?1:0)),s.rotation.x=p?-1.5:.18*Math.max(0,Math.sin(x*2.7+d.id*4))**12,p){let C=Math.abs(Math.sin(u/2));f=0,l.forEach(T=>T.scale.y=1),i.position.y=.52*C,i.rotation.x=.13*Math.cos(u),l.forEach((T,_)=>T.rotation.x=(_<2?1:-1)*.32*C)}else{i.position.y=0,i.rotation.x=0;let C=Math.min(1,m)*.34;if(l.forEach((T,_)=>T.rotation.x=C*Math.sin(u+[0,Math.PI,Math.PI*1.5,Math.PI/2][_])),f>.001){let T=Math.min(1,f*1.5),_=Math.max(0,f*1.5-.5);i.position.y=-.31*(T+_),i.rotation.x=-.35*(T-_),l.forEach((v,R)=>{let P=R<2?T:_;v.rotation.x+=(R<2?-1.35:1.35)*P,v.scale.y=1-.55*P})}else l.forEach(T=>T.scale.y=1)}},e}function $m(n,t,e,i,r){let s="farwater.wildlife.1:"+e,o=new Map,a=null,c=[],l=0,h=0;function u(x){x&&(c=x)}function f(x){if(x)return;let m=[];try{m=JSON.parse(localStorage.getItem(s))||[]}catch{}a=rm({known:m,hour:r()})}async function d(x){if(a)return om(a,"you"),localStorage.removeItem(s),!0;try{return(await fetch("/trail/forget",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({builder:x})})).ok}catch{return!1}}function g(x,m){if(a&&(a.walls=i(),sm(a,[{key:"you",x:t.x,z:t.z,under:t.under,seated:Number.isFinite(t.sit)}],x,r()),c=cm(a),m-l>5)){l=m;try{localStorage.setItem(s,JSON.stringify(am(a)))}catch{}}let p=!1;for(let M of c){let b=o.get(M.id);b||(b=Zm(M),b.position.set(M.x,M.y,M.z),b.rotation.y=M.yaw,o.set(M.id,b),n.add(b));let y=1-Math.exp(-x*7);b.position.x+=(M.x-b.position.x)*y,b.position.z+=(M.z-b.position.z)*y,b.position.y=tt(b.position.x,b.position.z);let A=Math.atan2(Math.sin(M.yaw-b.rotation.y),Math.cos(M.yaw-b.rotation.y));b.rotation.y+=ie(A,-1,1)*(1-Math.exp(-x*5));let w=Math.hypot(b.position.x-t.x,b.position.z-t.z);b.visible=w<280,p||=w<120,b.visible&&b.pose(M,x,m)}h=p?Math.floor(m*4):0}return{update:u,start:f,draw:g,forget:d,get stamp(){return h}}}var Dl={berries:{feeds:9,name:"huckleberries"},mushroom:{feeds:8,name:"golden mushroom"},root:{feeds:12,name:"biscuitroot"}},zu=2400*1e3,Ou=1.9,Fs=56,E1=(()=>{let n=[];for(let t=-20;t<300;t++){let e=Wn(t)-Wn(t-1),i=Wn(t+1)-Wn(t);e*i<0&&n.push({z:t,side:e>0?-1:1})}return n})(),A1=(n,t)=>{let e=tt(n,t);return e>.75&&e<80&&!zn(n,t,.55)&&Ci.every(i=>Math.hypot(i[1]-n,i[2]-t)>4)&&Ri(n,t).every(i=>Math.hypot(i.x-n,i.z-t)>2.5)};function Qo(n,t,e,i,r,s){let o=[];for(let a=0;o.length<r&&a<r*5;a++){let c=fe(n*31+a,71)*Math.PI*2,l=Math.sqrt(fe(n*17+a,137))*s,h=e+Math.sin(c)*l,u=i+Math.cos(c)*l;!A1(h,u)||o.some(f=>Math.hypot(f.x-h,f.z-u)<.9)||o.push({id:`${t}:${n}:${a}`,kind:t,x:h,z:u,y:tt(h,u),turn:c,size:.8+.45*fe(a,n)})}return o}var C1=E1.map(({z:n,side:t},e)=>{let i=Wn(n);for(;Math.abs(i-Wn(n))<40&&tt(i,n)<1.3;)i+=t*.5;return Qo(9e5+e,"berries",i+t*2.5,n,9,4.5)}),Ns=new Map;function R1(n,t){let e=n+","+t;if(Ns.has(e))return Ns.get(e);let i=(n&1023)<<10|t&1023,r=(n+.2+.6*fe(n,t+4001))*Fs,s=(t+.2+.6*fe(n+4001,t))*Fs,o=fe(n+77,t+991),a=dn(r,s),c=tt(r,s),l=[];return c>.75&&c<80&&(a>.62&&o<.62?l=Qo(i,"mushroom",r,s,6,3.4):c<7&&o<.6?l=Qo(i,"root",r,s,5,5):a>.42&&a<=.62&&o<.5?l=Qo(i,"berries",r,s,7,4):a<=.42&&o<.3&&(l=Qo(i,o<.15?"root":"berries",r,s,5,4.5))),Ns.size>400&&Ns.delete(Ns.keys().next().value),Ns.set(e,l),l}function Bu(n,t,e){let i=[],r=s=>{for(let o of s){let a=Math.hypot(o.x-n,o.z-t);a<=e&&i.push({...o,d:a})}};for(let s of C1)r(s);for(let s=Math.floor((n-e-6)/Fs);s<=Math.floor((n+e+6)/Fs);s++)for(let o=Math.floor((t-e-6)/Fs);o<=Math.floor((t+e+6)/Fs);o++)r(R1(s,o));return i.sort((s,o)=>s.d-o.d)}function Ll(n,t){for(let[e,i]of n)t-i>=zu&&n.delete(e);return n}var ku=(n,t,e,i,r)=>(Ll(n,r),Bu(t,e,i).filter(s=>!n.has(s.id)));function Jm(n,t,e,i,r){let s=ku(n,t,e,Ou,i).find(o=>!r||o.id===r);return s?(n.set(s.id,i),s):null}var I1=new Se({vertexColors:!0,roughness:.9,side:Ie});function t0(n,t){let e=new Tt(t),i=new Float32Array(n.attributes.position.count*3);for(let r=0;r<i.length;r+=3)e.toArray(i,r);return n.setAttribute("color",new pe(i,3)),n}var Ul=(n,t,e,i,r,s=r,o=r)=>t0(new Eo(1,r>.03?1:0),n).scale(r,s,o).translate(t,e,i),Nl=(n,t,e,i,r,s=0)=>t0(new be(r*.7,r,i,6),n).toNonIndexed().rotateZ(s).translate(t,i/2,e),zs=n=>[Math.sin(n*2.4),Math.cos(n*2.4)];function e0(n,t,e,i,r,s){let o=[],a=[],c=[],l=new Tt(r),h=new Tt(s),u=new Tt,f=new U,d=new U,g=new U,x=new U;for(let p=0;p<n;p++){let M=(p+.5)/n,[b,y]=zs(p),A=Math.sqrt(1-(1-M)**2)*t*(.72+.4*Math.abs(Math.sin(p*7.3))),w=e*(1-M*.86)*(.8+.3*Math.abs(Math.sin(p*3.7)));x.set(b*A,w,y*A),d.set(b+.5*Math.sin(p*5.1),.35+.6*Math.sin(p*1.9),y+.5*Math.cos(p*4.3)).normalize(),g.set(-d.z,.25*Math.sin(p),d.x).normalize(),f.crossVectors(g,d).normalize();let C=i*(.8+.45*Math.abs(Math.sin(p*2.9))),T=C*.36,_=x.clone().addScaledVector(d,C),v=x.clone().addScaledVector(d,C*.45).addScaledVector(g,T).addScaledVector(f,T*.35),R=x.clone().addScaledVector(d,C*.45).addScaledVector(g,-T).addScaledVector(f,T*.35);u.copy(l).lerp(h,Math.min(1,w/e*.75+.35*Math.abs(Math.sin(p*11.7))));let P=new U(b*.55,1,y*.55).normalize();for(let z of[x,R,_,x,_,v])o.push(z.x,z.y,z.z),a.push(P.x,P.y,P.z),c.push(u.r,u.g,u.b)}let m=new he;return m.setAttribute("position",new Wt(o,3)),m.setAttribute("normal",new Wt(a,3)),m.setAttribute("uv",new Wt(new Float32Array(o.length/3*2),2)),m.setAttribute("color",new Wt(c,3)),m}function Km(n){let t=[e0(150,.42,.46,.115,3099170,8822858)];for(let e=0;e<7;e++){let[i,r]=zs(e);t.push(Nl(5979946,i*.1,r*.1,.34,.011,-i*.5))}if(n)for(let e=0;e<26;e++){let[i,r]=zs(e*1.7+.3),s=(e+.5)/26,o=.14+.31*Math.sqrt(s);t.push(Ul([3811939,4930173,2892624,8007509][e%4],i*o,.43-.27*s,r*o,.021))}return Qn(t)}function jm(n){let t=[];for(let[e,i,r]of[[0,0,.17],[.13,.06,.12],[-.07,.12,.09]])t.push(Nl(15326400,e,i,n?r:.03,.026)),n&&t.push(Ul(14260789,e,r,i,.075,.042),Ul(15779960,e,r-.012,i,.06,.03));return Qn(t)}function Qm(n){let t=[];for(let e=0;e<6;e++){let[i,r]=zs(e);n&&t.push(Nl(7177552,i*.05,r*.05,.16,.009,-i*.6))}if(t.push(e0(n?46:14,.24,n?.2:.07,.12,5074485,10139752)),n)for(let e=0;e<4;e++){let[i,r]=zs(e);t.push(Nl(8362583,i*.06,r*.06,.34+.05*e,.012));for(let s=0;s<5;s++){let[o,a]=zs(s);t.push(Ul(15851658,i*.06+o*.05,.35+.05*e,r*.06+a*.05,.026,.016))}}return Qn(t)}var P1={berries:[Km(!1),Km(!0)],mushroom:[jm(!1),jm(!0)],root:[Qm(!1),Qm(!0)]},ta=new ge;function n0(n,t=85){let e=new Map,i="",r=0;for(let[s,o]of Object.entries(P1))o.forEach((a,c)=>{let l=new yi(a,I1,160);l.count=0,l.frustumCulled=!1,l.layers.set(1),n.add(l),e.set(s+c,l)});return{draw(s,o,a,c){Ll(a,c);let l=[Math.round(s/9),Math.round(o/9),a.size,[...a.keys()].at(-1)].join();if(l!==i){i=l,r++;for(let h of e.values())h.count=0;for(let h of Bu(s,o,t)){let u=e.get(h.kind+(a.has(h.id)?0:1));u.count>=160||(ta.position.set(h.x,h.y-.02,h.z),ta.rotation.set(0,h.turn,0),ta.scale.setScalar(h.size*(h.kind==="berries"?1.25:1.1)),ta.updateMatrix(),u.setMatrixAt(u.count++,ta.matrix))}for(let h of e.values())h.instanceMatrix.needsUpdate=!0}},get stamp(){return r}}}function i0(n){let t="farwater.picked.1:"+n,e=new Map,i=!1;return{picked:e,start(r){if(i=!r,!!i)try{for(let[s,o]of JSON.parse(localStorage.getItem(t))||[])Date.now()-o<zu&&e.set(s,o)}catch{}},save(){if(i)try{localStorage.setItem(t,JSON.stringify([...Ll(e,Date.now())]))}catch{}},update(r){if(!(!r||i)){for(let s of e.keys())r.includes(s)||e.delete(s);for(let s of r)e.has(s)||e.set(s,Date.now())}},get solo(){return i}}}var wi=512,ea=new Uint8Array(wi*wi*4);for(let n=0;n<wi;n++)for(let t=0;t<wi;t++){let e=(n*wi+t)*4,i=0;for(let r=4;r<512;r*=2){let s=t*r/wi,o=n*r/wi,a=s|0,c=o|0,l=(a+1)%r,h=(c+1)%r,u=s-a,f=o-c;i+=((fe(a,c)*(1-u)+fe(l,c)*u)*(1-f)+(fe(a,h)*(1-u)+fe(l,h)*u)*f)*Math.pow(4/r,.72)}ea[e]=Math.min(255,i*123),ea[e+1]=fe(t,n)*255,ea[e+2]=fe(t+122,n+56)*255,ea[e+3]=255}var Rr=new Jn(ea,wi,wi);Rr.wrapS=Rr.wrapT=cs;Rr.magFilter=Ve;Rr.minFilter=Do;Rr.generateMipmaps=!0;Rr.needsUpdate=!0;var se={grain:{value:Rr},time:{value:0},sun:{value:new U(.55,.287,-.79).normalize()},mirror:{value:null},size:{value:new Ut},cloudDrift:{value:0},night:{value:0},dusk:{value:0},under:{value:0},fires:{value:[0,1,2].map(()=>new Qt(0,-999,0,0))}},Ir=`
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
`,r0=`
varying vec3 wp;
void main(){
 wp=position;
 gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
}`;function Vu(n,t=r0){return new Le({uniforms:se,vertexShader:t,fragmentShader:Ir+`varying vec3 wp;
`+n,side:Ie})}var Gu=Vu(`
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
}`,"varying vec3 wp;void main(){wp=cameraPosition+position;gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);gl_Position.z=gl_Position.w;}");Gu.depthWrite=!1;var s0=Vu(`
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
}`,"attribute float cover;varying vec3 wp,norm;varying float forest;void main(){wp=position;norm=normal;forest=cover;gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);}"),o0=Vu(`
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
}`,r0.replace("wp=position","wp=position+vec3(cameraPosition.x,0.,cameraPosition.z)"));function Hu(n,t){if(!n)return 0;let e=n-t;return e>=6*6e4?1:e>0?.3+.7*e/(6*6e4):e>-72e4?.12*(1+e/72e4):0}var Wu=n=>n.filter(t=>t.kind==="fire");function Fl(n,t,e,i=2.4){let r=null,s=i;for(let o of Wu(n)){let a=Math.hypot(o.x-t,o.z-e);a<=s&&(s=a,r=o)}return r}function a0(n,t,e){let i=n.get(t)||0;return i<=e?(n.set(t,e+27e5),Hu(i,e)>0?"You blow on the embers and the fire catches":"You light the fire"):i-e>72e5-5*6e4?"The fire has all the wood it needs":(n.set(t,Math.min(e+72e5,i+18e5)),"You add wood to the fire")}var c0=new xn(1.6,1.7).translate(0,.85,0),D1=`
 vec3 c=(modelMatrix*vec4(0.,0.,0.,1.)).xyz;
 vec3 look=normalize(vec3(cameraPosition.x-c.x,0.,cameraPosition.z-c.z));
 vec3 side=vec3(look.z,0.,-look.x);`;function L1(n,t){return new Le({uniforms:{...se,heat:n,seed:{value:t}},transparent:!0,depthWrite:!1,blending:Hi,vertexShader:`uniform float heat;varying vec2 v;void main(){v=uv;${D1}
 vec3 p=c+side*position.x*(.55+.45*heat)+vec3(0.,position.y*(.3+.7*heat),0.)+look*.08;
 gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,fragmentShader:Ir+`uniform float heat,seed;varying vec2 v;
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
 }`})}function U1(n){let e=new he,i=new Float32Array(102);for(let o=0;o<i.length;o++)i[o]=Math.sin(o*127.1)*43758.5453%1;e.setAttribute("position",new pe(i,3));let r=new Le({uniforms:{time:se.time,heat:n},transparent:!0,depthWrite:!1,blending:Hi,vertexShader:`uniform float time,heat;varying float k;void main(){
 vec3 s=abs(position);float life=fract(time*(.16+.2*s.x)+s.y*7.);
 vec3 p=(modelMatrix*vec4(0.,0.,0.,1.)).xyz;
 p.y+=.35+life*(1.3+2.2*s.z)*(.4+.6*heat);
 float a=s.x*40.+life*(2.+3.*s.z);
 p.x+=sin(a)*(.1+.34*life);p.z+=cos(a*1.3)*(.1+.34*life);
 k=(1.-life)*smoothstep(0.,.08,life)*step(.4,heat+s.z*.5)*step(.13,heat);
 vec4 q=viewMatrix*vec4(p,1.);gl_Position=projectionMatrix*q;gl_PointSize=clamp(17./-q.z,1.2,5.);}`,fragmentShader:"varying float k;void main(){float r=length(gl_PointCoord-.5);if(r>.5||k<.02)discard;gl_FragColor=vec4(vec3(1.,.56,.17)*k*1.5,1.);}"}),s=new Mo(e,r);return s.frustumCulled=!1,s}function l0(n){let t=new Map,e=[0,1].map(()=>{let a=new dr(16747325,0,20,1.6);return n.add(a),a}),i=null,r=()=>1;function s(a){let c={value:0},l=new Gt;l.position.set(a.x,a.y+.1,a.z);for(let f=0;f<2;f++){let d=new Bt(c0,L1(c,.37+f*.41));d.frustumCulled=!1,d.renderOrder=3,d.scale.setScalar(1),l.add(d)}l.add(U1(c));let h=Um(16747066),u=new $n(h);return u.position.y=.6,u.scale.setScalar(6.5),u.renderOrder=3,l.add(u),Us(l,0,1.4,0,10,()=>c.value*Math.max(se.night.value,se.dusk.value*.8),2.6),n.add(l),{group:l,heat:c,mat:h,a}}function o(a){let c=t.get(a);n.remove(c.group),c.group.traverse(l=>{l.geometry!==c0&&l.geometry?.dispose?.(),l.material?.dispose?.()}),t.delete(a)}return{listen(a,c=()=>1){i??=Uf(a),r=c},draw(a,c,l,h,u){let f=new Set;for(let m of Wu(a)){let p=Hu(c.get(m.id),h);if(p<=0)continue;f.add(m.id),t.has(m.id)||t.set(m.id,s(m));let M=t.get(m.id);M.heat.value+=(p-M.heat.value)*.04,M.far=Math.hypot(m.x-l.x,m.z-l.z),M.flicker=M.heat.value*(.86+.09*Math.sin(u*9.1+m.x)+.07*Math.sin(u*15.7+m.z)+.05*Math.sin(u*27.3));let b=Math.max(se.night.value,se.dusk.value*.8,.16);M.mat.opacity=.42*M.flicker*b}for(let m of[...t.keys()])f.has(m)||o(m);let d=[...t.values()].sort((m,p)=>m.far-p.far),g=Math.max(se.night.value,se.dusk.value*.8,.12);se.fires.value.forEach((m,p)=>{let M=d[p];M?m.set(M.a.x,M.a.y+.55,M.a.z,M.flicker*g):m.set(0,-999,0,0)}),e.forEach((m,p)=>{let M=d[p];m.intensity=M?17*M.flicker*g:0,M&&m.position.set(M.a.x,M.a.y+.85,M.a.z)});let x=d[0];return i&&Ea(i,l,x&&{x:x.a.x,y:x.a.y,z:x.a.z},x?Math.min(1,x.heat.value*1.2)*r():0),d.length?Math.floor(u*12):0}}}var Xu="farwater.preferences.1",na={all:"Everything",wind:"Wind",streams:"Water",animals:"Animals",hearth:"Fire",radio:"Radio",voices:"Friends\u2019 voices"},Os=(n,t)=>(n.sound.all*n.sound[t]/1e4)**1.6;function zl(n={},t=!0){let e=(i,r,s,o)=>Number.isFinite(i)?Math.max(r,Math.min(i,s)):o;return{fov:e(n?.fov,45,100,62),sensitivity:e(n?.sensitivity,20,250,100),resolution:e(n?.resolution,50,100,100),sound:Object.fromEntries(Object.keys(na).map(i=>[i,e(n?.sound?.[i],0,150,100)])),invert:n?.invert===!0,high:typeof n?.high=="boolean"?n.high:t}}function h0(n,t,e){let i=e.sensitivity/100;return[-n*.005*i,t*.004*i*(e.invert?1:-1)]}function u0(n,t,e,i,r){let s=r.high&&!i?Math.min(2560/n,Math.sqrt(3686400/(n*t))):(r.high?1640:i?808:980)/n;return Math.min(e,s,r.high?2:1)*(r.resolution/100)}var ia=30,Pr=-1.31,Dr=1.62;function qu(n,t){Object.assign(n,{y:Math.max(t,Pr),vy:0,air:ia,swimming:t<Pr,under:!1,airborne:!1,crouch:0})}function f0(n,t,e,{jump:i=!1,up:r=!1,down:s=!1,crouch:o=!1}={}){let c=Math.max(0,-t)>-Pr,l=Math.max(t,Pr);if(Number.isFinite(n.y)||qu(n,t),i&&!n.airborne&&!n.swimming&&!c&&t>-.65&&(n.vy=5.35,n.airborne=!0),n.airborne&&(n.y+=n.vy*e-5.6*e*e,n.vy-=11.2*e,n.y<=l&&n.vy<=0&&(n.y=l,n.vy=0,n.airborne=!1)),n.swimming=c&&!n.airborne,!n.airborne)if(n.swimming){let h=r?3.6:s?-2.65:0;n.y=ie(Math.min(n.y,Pr)+h*e,t,Pr),!r&&!s&&n.y>-Dr&&(n.y=Math.min(Pr,n.y+e*1.2))}else n.y=t;return n.crouch+=((o&&t>-.48&&!n.airborne?1:0)-n.crouch)*(1-Math.exp(-e*15)),n.under=n.swimming&&n.y+Dr<0,n.air=ie(n.air+e*(n.under?-1:8),0,ia),n.air<=0}function d0(n,t,e){let i=n.ownerDocument,r=!0,s=!1,o=null;function a(){s&&(r=!1),s=!1,o=null,i.pointerLockElement===n&&i.exitPointerLock()}function c(){if(!i.pointerLockElement){r=!1,s=!0;try{n.requestPointerLock?.()?.catch(()=>{})}catch{}e("Mouse look \xB7 Esc releases the cursor")}}return i.addEventListener("pointerlockchange",()=>{i.pointerLockElement!==n?(s&&e("Click the landscape to resume mouse look"),s=!1):s||i.exitPointerLock()}),i.addEventListener("mousemove",l=>{s&&(i.pointerLockElement===n||l.target===n)&&t(l.movementX,l.movementY)}),n.addEventListener("pointerdown",l=>{if(l.pointerType==="mouse"){l.button===0&&c();return}o||(n.setPointerCapture(l.pointerId),o=l)}),n.addEventListener("lostpointercapture",l=>{l.pointerId===o?.pointerId&&(o=null)}),n.addEventListener("pointermove",l=>{l.pointerId===o?.pointerId&&(t(l.clientX-o.clientX,l.clientY-o.clientY),o=l)}),{release:a,key(l){l==="escape"&&a(),r&&/^[wasd]$/.test(l)&&c()}}}function p0(n){let t=n.x-2.5*Math.sin(n.yaw),e=n.z-2.5*Math.cos(n.yaw),i=tt(t,e),r=0;for(let s=0;s<8;s++)r=Math.max(r,Math.abs(tt(t+1.6*Math.cos(s*.785),e+1.6*Math.sin(s*.785))-i));return i<.67||tt(n.x,n.z)<.4||r>.58?null:Cs(t,e,n.yaw)?{x:t,z:e,yaw:n.yaw}:null}function Yu(n){return n?Jp({x:n.x+Math.sin(n.yaw)*2.5,z:n.z+Math.cos(n.yaw)*2.5,yaw:n.yaw}):{x:0,z:0,yaw:0}}function m0(n,t){if(Tf(n,t))return!0;for(let e=0;e<6;e++)if(tt(n+Math.sin(e*1.047)*2,t+Math.cos(e*1.047)*2)<.08)return!0;return!1}function g0(n,t=[],e=[]){if(n.swimming||n.airborne)return null;let i={x:n.x,z:n.z,sit:n.yaw,against:!1},r=Fl(t,n.x,n.z,3.4);if(r){let f=n.x-r.x,d=n.z-r.z||(n.x===r.x?1:0),g=Math.hypot(f,d),x=ie(g,1.55,2.2),m=r.x+f/g*x,p=r.z+d/g*x;if(On(t,m,p)||tt(m,p)>.1)return{x:m,z:p,sit:Math.atan2(f,d),against:!1,fire:!0}}if(On(t,n.x,n.z))return i;if(tt(n.x,n.z)<.1)return null;let s=zn(n.x,n.z);if(!s)return i;let o=n.x-s.x,a=n.z-s.z,c=Math.hypot(o,a)||1,l=s.radius+.46,h=s.x+o/c*l,u=s.z+a/c*l;return tt(h,u)<.1||On(t,h,u)||!Yp(n.x,n.z,h-n.x,u-n.z,e)?i:{x:h,z:u,sit:Math.atan2(-o,-a),against:!0}}var N1=.05;function x0(n,t,e){return Number.isFinite(n.sit)&&(t*=N1),n.thirst-=t*(e?.094:.04),n.hunger-=t*(e?.069:.032),n.thirst<=0||n.hunger<=0?(Object.assign(n,Yu(n.tent),{thirst:100,hunger:100,sit:null}),!0):!1}var Zu=[{radius:42,count:164,light:66},{radius:17,count:620,light:209}];function F1(n,t){let e=new Map,i=Math.floor(n/12),r=Math.floor(t/12);for(let[s,o]of Zu.entries()){let a=o.radius+12,c=Math.ceil(a/12);for(let l=-c;l<=c;l++)for(let h=-c;h<=c;h++){let u=Math.hypot(Math.max(0,Math.abs(l)-1),Math.max(0,Math.abs(h)-1))*12;if(u>a)continue;let f=i+l,d=r+h;e.set([f,d,s].join(","),{i:f,j:d,layer:s,margin:u-o.radius})}}return e}function y0(n,t){let e=new Map,i="",r=[];return(s,o,a=!1)=>{let c=Math.floor(s/12)+","+Math.floor(o/12);if(i!==c){i=c;let h=F1(s,o);for(let[u,f]of e)h.has(u)||(t(f),e.delete(u));r=[...h].filter(([u])=>!e.has(u)).sort((u,f)=>f[1].margin-u[1].margin)}let l=performance.now();for(;r.length&&(a||performance.now()-l<1.8);){let[h,u]=r.pop();e.set(h,n(u))}for(let h of e.values()){let u=h.userData?.patch;u&&(h.visible=Math.hypot(s-u.x,o-u.z)<u.radius)}return!r.length}}function _0(n,t,e,i){let r=i+3,s=new Float64Array(r*r),o=[],a=[];for(let c=0;c<r;c++)for(let l=0;l<r;l++)s[c*r+l]=tt(n+(l-1)*e,t+(c-1)*e);for(let c=1;c<=i+1;c++)for(let l=1;l<=i+1;l++){let h=c*r+l,u=s[h-1]-s[h+1],f=s[h-r]-s[h+r],d=Math.hypot(u,2*e,f);o.push(s[h]),a.push(u/d,2*e/d,f/d)}return{ys:o,normals:a}}function z1(){let n=document.createElement("canvas");n.width=384,n.height=768;let t=n.getContext("2d",{willReadFrequently:!0}),e=Ii(14,20);t.fillStyle="#635046",t.beginPath(),t.moveTo(186,768),t.lineTo(192,6),t.lineTo(199,768),t.fill();function i(s,o,a,c,l,h,u){let f=Math.cos(c)*a,d=Math.sin(c)*a;if(t.lineWidth=l,t.strokeStyle="rgb("+u*.65+","+u+","+u*.77+")",t.beginPath(),t.moveTo(s,o),t.lineTo(s+f,o+d),t.stroke(),!!h)for(let g=0;g<11;g++){let x=e()*.94;i(s+f*x,o+d*x,a*(.12+e()*.25)*(1.15-x*.8),c+(g%2?1:-1)*(.25+e()*.81),l*.52,h-1,u*(.8+e()*.5))}}for(let s=0;s<210;s++){let o=s/210,a=16+652*o,c=s%2?-1:1,l=(9+145*Math.pow(o,.79))*(.36+.8*e()),h=e()*.55+.3*o-.25;i(192,a,l,c<0?Math.PI-h:h,3.25+e()*3,2,75+75*e()+40*(1-o))}let r=new _i(n);return r.colorSpace=Nn,r}var v0=new Le({uniforms:{...se,tree:{value:z1()}},side:Ie,vertexShader:`varying vec2 v;varying vec3 wp;varying float k; attribute float shade;
 void main(){v=uv;wp=position;k=shade;gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);}`,fragmentShader:Ir+`varying vec2 v;varying vec3 wp;varying float k;uniform sampler2D tree;
 void main(){vec4 a=texture2D(tree,v);if(a.a<.32||distance(cameraPosition,wp)<1.7)discard;
 vec3 c=mix(vec3(.05,.108,.103),vec3(.25,.392,.174),k)*(.46+a.g*1.14)*(.63+.58*v.y);
 c+=vec3(.19,.13,.038)*smoothstep(.52,1.,v.x)*v.y*k;
 if(v.y<.12)c=vec3(.24,.17,.12);
 gl_FragColor=vec4(mist(c,wp),1.);}`}),O1=new Le({uniforms:se,vertexShader:`varying vec2 v; varying vec3 wp,n;
  void main(){
    v=uv;
    wp=(instanceMatrix*vec4(position,1.)).xyz;
    n=normalize(mat3(instanceMatrix)*vec3(normal.x,0.,normal.z));
    gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
  }`,fragmentShader:Ir+`
  varying vec2 v; varying vec3 wp,n;
  void main(){
    vec2 p=vec2(v.x,wp.y*.048);
    float fissure=cloud(p*1.5+cloud(p*.64)*.08);
    float grainLight=.62+.42*fissure+.24*grit(p*vec2(2.,8.));
    float light=.74+.47*max(dot(normalize(n),sun)*(1.-2.*night),0.);
    vec3 wood=mix(vec3(.115,.074,.051),vec3(.35,.255,.173),smoothstep(.28,.75,fissure));
    gl_FragColor=vec4(mist(wood*grainLight*light,wp),1.);
  }`}),ra=new ge;function $u(n,t,e){if(t===v0){let r=[],s=[],o=[],a=[];for(let[l,h,u,f,d,g,x,m]of e){let p=Math.cos(x)*f*.5,M=-Math.sin(x)*f*.5,b=r.length/3;r.push(l-p,h,u-M,l+p,h,u+M,l+p,h+d,u+M,l-p,h+d,u-M),s.push(0,0,1,0,1,1,0,1),o.push(m,m,m,m),a.push(b,b+1,b+2,b,b+2,b+3)}n.dispose();let c=new he;for(let[l,h,u]of[["position",r,3],["uv",s,2],["shade",o,1]])c.setAttribute(l,new Wt(h,u));return c.setIndex(a),new Bt(c,t)}let i=new yi(n,t,e.length);return t===M0&&i.layers.set(1),e.forEach(([r,s,o,a,c,l,h,u],f)=>{ra.position.set(r,s,o),ra.rotation.set(0,h,0),ra.scale.set(a,c,l),ra.updateMatrix(),i.setMatrixAt(f,ra.matrix)}),i.computeBoundingSphere(),i}var M0=new Se({color:8550507,flatShading:!0,roughness:1}),UA=new an({color:1710351,transparent:!0,opacity:.28,depthWrite:!1});function Ju(n){n.traverse(t=>{t.geometry?.dispose(),t.isInstancedMesh&&t.dispose()}),n.removeFromParent()}var Ol=!1;function B1(n,t,e){let i=(Ol?[32,20,12,8,4]:[64,32,20,12,6])[e],r=rn/i,s=n*rn,o=t*rn,a=new Gt,c=new he,l=[],h=[],u=[],{ys:f,normals:d}=_0(s,o,r,i);for(let M=0;M<=i;M++)for(let b=0;b<=i;b++){let y=s+b*r,A=o+M*r,w=f[M*(i+1)+b];if(l.push(y,w,A),u.push(dn(y,A)),b<i&&M<i){let C=M*(i+1)+b;h.push(C,C+i+1,C+1,C+1,C+i+1,C+i+2)}}for(let M of[b=>b,b=>i*(i+1)+b,b=>b*(i+1),b=>b*(i+1)+i])for(let b=0;b<=i;b++){let y=M(b),A=l.length/3;l.push(l[3*y],l[3*y+1]-[.55,1.8,6,21,35][e],l[3*y+2]),u.push(u[y]),d.push(d[3*y],d[3*y+1],d[3*y+2]),b&&h.push(M(b-1),A-1,y,y,A-1,A)}if(c.setAttribute("position",new Wt(l,3)),c.setAttribute("cover",new Wt(u,1)),c.setIndex(h),c.setAttribute("normal",new Wt(d,3)),a.add(new Bt(c,s0)),e>2)return a;let g=[],x=[],m=[],p=Ii(n+658,t);for(let{x:M,y:b,z:y,size:A,angle:w,shade:C,planted:T,radius:_}of Sa(n,t,p,e===2?250:395)){for(let v=0;v<2;v++)g.push([M,b,y,A*(T?.53:.54),A,A,w+v*(T?1.5:1.57),C]);e===0&&m.push([M,b,y,_,A,_,w])}if(m.length&&a.add($u(new be(.12,1.05,.88,10,1,!0).translate(0,.44,0),O1,m)),g.length&&a.add($u(new xn(1,1).translate(0,.5,0),v0,g)),e<2){for(let M=0;M<(Ol?36:140);M++){let b=s+p()*96,y=o+p()*96,A=.1+Math.pow(p(),5)*1.7,w=tt(b,y);if(w<-1||Math.hypot(b,y)<4||w>2&&w<58&&M%3)continue;let C=[b,w-.1*A,y,A,A*(.45+p()*.59),A*(.52+p()*.5),p()*6];(A<.3||Math.hypot(b+3,y+8)>5)&&x.push(C)}x.length&&a.add($u(new To(1,0),M0,x))}return a}var k1=new Le({uniforms:se,side:Ie,vertexShader:`attribute vec3 color,root;varying vec3 tint,wp;uniform float time;void main(){
 float dist=distance(root.xz,cameraPosition.xz);
 float visible=1.-smoothstep(uv.x*.48,uv.x,dist);
 wp=mix(root,position,visible);
 tint=color;wp.x+=visible*.068*uv.y*sin(1.55*time+wp.x*.7+wp.z*.34);
 gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);}`,fragmentShader:Ir+"varying vec3 tint,wp;void main(){gl_FragColor=vec4(mist(tint,wp),1.);}"});function V1({i:n,j:t,layer:e}){let i=n*12,r=t*12,s=Zu[e],o=[],a,c,l,h,u=[],f=[],d=[],g=Ii(n*2+e,t+367),x=new he;function m(M,b,y,A,w){u.push(M,b,y),f.push(...A),d.push(h,w),o.push(a,c,l)}for(let M=0;M<(Ol?s.light:s.count);M++){let b=i+g()*12,y=r+g()*12,A=tt(b,y),w=ba(b,y);if(A<.75||A>85||w<.19)continue;a=b,l=y,c=A-.13,h=s.radius*(.8+.2*g());let C=dn(b,y),T=(.23+g()*.58)*(.25+w),_=g()*.29+.6,v=ie(1.46-C),R=[.27*v,.29,.08],P=[(.46+.32*w)*v*_,(.53+.32*w)*_,.16+.15*w],z=g()<.15,L=g(),k=L<.4?[.86,.67,1]:L<.69?[1,.78,.18]:[1,.98,.86];for(let F=0;F<6;F++){let Y=b+g()*.37-.18,V=y+g()*.37-.18,nt=T*(.35+g()*.86),lt=g()*6.28,xt=.018+g()*.033,It=Math.sin(lt)*xt,$t=Math.cos(lt)*xt;if(m(Y-It,A-.12,V-$t,R,0),m(Y+It,A-.12,V+$t,R,0),m(Y+$t*3,A+nt,V-It*3,P,1),z&&F===1)for(let ae=0;ae<5;ae++){let Yt=ae*1.256,$=Yt+1.05,K=.06;m(Y+$t*3,A+nt,V-It*3,[1,.68,.1],1),m(Y+$t*3+K*Math.cos(Yt),A+nt+.044,V-It*3+K*Math.sin(Yt),k,1),m(Y+$t*3+K*Math.cos($),A+nt+.029,V-It*3+K*Math.sin($),k,1)}}}for(let[M,b,y]of[["position",u,3],["root",o,3],["color",f,3],["uv",d,2]])x.setAttribute(M,new Wt(b,y));let p=new Bt(x,k1);return p.layers.set(1),p.userData.patch={x:i+12/2,z:r+12/2,radius:s.radius+12*.71+5},p}function b0(n,t=!1){Ol=t;let e=new Map,i=y0(o=>{let a=V1(o);return n.add(a),a},Ju),r="",s=[];return(o,a,c=!1)=>{let l=Math.floor(o/96),h=Math.floor(a/96);if(r!==l+","+h){r=l+","+h,s=[];for(let f=-10;f<=10;f++)for(let d=-10;d<=10;d++){let g=Math.hypot(f,d);if(g>10.4)continue;let x=g<2?0:g<3?1:g<4.5?2:g<8?3:4,m=l+f+","+(h+d);e.get(m)?.l!==x&&s.push({i:l+f,j:h+d,key:m,l:x,d:g})}s.sort((f,d)=>d.d-f.d);for(let[f,d]of e)Math.hypot(d.i-l,d.j-h)>10.5&&(Ju(d.obj),e.delete(f))}let u=performance.now();for(;s.length&&(c||performance.now()-u<5);){let f=s.pop(),d=e.get(f.key);d&&Ju(d.obj),f.obj=B1(f.i,f.j,f.l),n.add(f.obj),e.set(f.key,f)}return i(o,a,c)&&!s.length}}var Ku=new Map;function Nr(n,t,e,i,r,s){Ku.has(e)||Ku.set(e,new Se({color:e,roughness:.87}));let o=new Bt(t,Ku.get(e));return o.position.set(i,r,s),n.add(o),o}function ln(n,t,e,i,r,s,o,a){let c=Nr(n,new tn(1,16,12),t,e,i,r);return c.scale.set(s,o,a),c}function An(n,t,e,i,r,s,o,a){return Nr(n,new Ge(s,o,a),t,e,i,r)}function Bl(n,t,e,i,r){let s=new U(...e),o=new U(...i),a=Nr(n,new be(r,r,s.distanceTo(o),7),t,...s.clone().lerp(o,.5).toArray());return a.quaternion.setFromUnitVectors(new U(0,1,0),o.sub(s).normalize()),a}function ju(n,t){let e=new Bt(new ur(t,30),new an({transparent:!0,opacity:.36,color:1314566,depthWrite:!1}));return e.rotation.x=-Math.PI/2,e.position.y=.038,n.add(e),e}var Ur=4795425,sa=1911346,G1=15054711;function Qu(n=13065509){let t=new Gt,e=new Gt,i=[],r=[];t.add(e);let s=ju(t,.36);ln(e,n,0,1.13,0,.278,.42,.19),ln(e,n,0,1.39,.06,.26,.134,.204),ln(e,11630933,0,1.59,-.035,.15,.195,.145),ln(e,Ur,0,1.61,.007,.16,.183,.151),ln(e,sa,0,1.71,0,.178,.149,.169),Nr(e,new be(.18,.18,.073,22),2900041,0,1.676,0),ln(e,9322537,0,1.428,0,.191,.075,.174);for(let a of[-1,1]){let c=new Gt,l=new Gt;c.position.set(.122*a,.88,0),l.position.set(.261*a,1.34,0),e.add(l,c),i.push(c),r.push(l),ln(c,sa,0,-.192,0,.122,.299,.133),ln(c,sa,0,-.568,0,.094,.263,.103),ln(c,Ur,0,-.759,0,.104,.128,.122),ln(c,3745566,0,-.797,-.054,.107,.081,.17),An(c,1383200,0,-.85,-.045,.19,.038,.275),ln(l,n,.043*a,-.247,0,.105,.334,.117),ln(l,sa,.046*a,-.573,-.012,.071,.121,.081),ln(e,Ur,.17*a,1.34,0,.05,.118,.205)}An(e,5065012,0,1.16,.218,.397,.473,.22),ln(e,7827792,0,1.353,.24,.222,.104,.149),An(e,7496770,0,1.096,.335,.32,.207,.084);let o=Nr(e,new be(.074,.074,.52,16),11049076,0,.938,.239);o.rotation.z=Math.PI/2;for(let a of[-1,1]){An(e,Ur,a*.115,1.205,.38,.036,.316,.019),An(e,G1,a*.115,1.226,.393,.05,.042,.014);let c=Nr(e,new be(.078,.078,.034,16),Ur,a*.141,.938,.239);c.rotation.z=Math.PI/2}return t.stride=(a,c,l={},h=0)=>{let u=l.swimming,f=l.crouch||0;if(s.visible=!u&&!l.airborne,Number.isFinite(l.sit)){e.scale.y=1,e.rotation.set(.1,0,0),e.position.y=-.71+.006*Math.sin(h*1.6),i.forEach((d,g)=>{d.rotation.x=g?1.32:1.46,r[g].rotation.x=.62,r[g].rotation.z=0});return}if(e.scale.y=1-.31*f,e.rotation.x=u?-.78*c:l.airborne?-.15:-.21*f,u){let d=h*4.8;e.position.y=(1-Math.cos(e.rotation.x))*1.54+.03*Math.sin(d),e.rotation.z=.11*Math.cos(d),i.forEach((g,x)=>{let m=d+x*Math.PI;g.rotation.x=.32*Math.sin(m*1.5),r[x].rotation.x=1.5+1.28*Math.sin(m),r[x].rotation.z=(x?1:-1)*(.45+.32*Math.cos(m))});return}if(r.forEach(d=>d.rotation.z=0),l.airborne){e.position.y=.04,e.rotation.z=0,i[0].rotation.x=.76,i[1].rotation.x=-.32,r[0].rotation.x=-.5,r[1].rotation.x=.96;return}i.forEach((d,g)=>{d.rotation.x=c*(g?1:-1)*.51*Math.sin(a),r[g].rotation.x=-d.rotation.x*.8}),e.position.y=.042*c*Math.abs(Math.sin(a)),e.rotation.z=.021*Math.sin(a*.58)},t}function tf(){let n=new Gt;ju(n,1.22);let t=13926950,e=16243360;for(let r of[-1,1]){let s=An(n,t,.63*r,.74,0,.045,2.12,2.86);s.rotation.z=r*.66,s.material.emissive.set(12871194),zm(s.material);for(let o of[-1,1])Bl(n,Ur,[r*1.31,-.17,o*1.41],[0,1.65,o*1.41],.035),Bl(n,e,[0,1.61,o*1.41],[r*1.68,0,o*1.79],.014)}Bl(n,sa,[0,1.6,-1.6],[0,1.6,1.6],.052);for(let r of[-1,1]){let s=new he;s.setAttribute("position",new Wt([-1.27,-.15,r*1.36,1.27,-.15,r*1.36,0,1.63,r*1.36],3)),s.computeVertexNormals();let o=Nr(n,s,r===1?4666409:9785383,0,0,0);o.material.side=Ie}An(n,16767875,1.39,.21,1.49,.157,.29,.157);let i=new dr(16751160,2,3);return i.position.set(1.4,.46,1.5),n.add(i),Zo(n,1.39,.3,1.49,1.5),Zo(n,0,.9,0,5),Us(n,0,2.2,0,7),n}function S0(){let n=new Gt;ju(n,.49),An(n,11233596,0,.274,0,.74,.53,.62);for(let t of[-1,1])An(n,16044692,.24*t,.278,0,.072,.55,.64);return Bl(n,Ur,[.25,0,0],[.25,1.62,0],.018),An(n,16741947,.46,1.47,0,.42,.24,.02),An(n,16773327,.465,1.47,0,.135,.038,.024),An(n,16773327,.465,1.47,0,.038,.135,.024),n}function w0({box:n,log:t,form:e,line:i,view:r,say:s,hold:o}){let a=!1;function c(){if(a)return i.focus();a=!0,o(),n.classList.add("open"),i.focus(),t.scrollTop=t.scrollHeight}function l(){a&&(a=!1,i.value="",i.blur(),n.classList.remove("open"),t.scrollTop=t.scrollHeight)}e.onsubmit=f=>{f.preventDefault();let d=i.value.trim();d&&s(d),l()},i.addEventListener("keydown",f=>{f.stopPropagation(),f.repeat&&!i.value&&f.key.toLowerCase()==="t"&&f.preventDefault(),f.key==="Escape"&&l()}),i.addEventListener("blur",l);let h=r.ownerDocument;h.addEventListener("pointerlockchange",()=>{h.pointerLockElement!==r&&l()});function u(f,d,g="Human"){let x=h.createElement("p"),m=h.createElement("b");for(m.className=g.toLowerCase(),m.textContent=f+(g==="Agent"?" \xB7 AI":""),x.append(m," "+d),t.append(x);t.children.length>100;)t.firstChild.remove();t.scrollTop=t.scrollHeight,setTimeout(()=>x.classList.add("read"),12e3)}return{open:c,close:l,add:u,get active(){return a}}}var at=n=>document.getElementById(n),Ce=(n,t)=>at(n).textContent=t,Gs=(new URLSearchParams(location.search).get("profile")||"").trim().slice(0,24),R0="farwater.1"+(Gs?"."+Gs:""),Qi=window.localStorage,I0="farwater.dawn.1",oa=Number(Qi.getItem(I0));(!Number.isSafeInteger(oa)||oa<=0)&&(oa=Date.now(),Qi.setItem(I0,String(oa)));var Hs=Pf(oa),nf=JSON.parse(Qi.getItem(R0)||"{}"),H={name:nf.name||Gs||"Explorer",x:0,z:0,yaw:0,tent:nf.tent||null,kind:"Human",id:crypto.randomUUID?.()||Array.from(crypto.getRandomValues(new Uint32Array(4))).join("-")},Gl=nf.eaten||{},hn=.07,Hl=!1,T0=0,ei=0,ef=0,P0=0,Fr=!1,Bs=0;H.thirst=100;H.hunger=100;H.sit=null;var kl=0;function cf(){Qi.setItem(R0,JSON.stringify({name:H.name,tent:H.tent,eaten:Gl}))}var ze=new _o,oe=new ke(62,1,.055,2400),ni=oe.clone();function H1(){try{return new Ml({antialias:!1,powerPreference:"high-performance"})}catch(n){throw Ce("progress","WebGL 2 required \xB7 Enable hardware acceleration and reload"),n}}var ii=H1();ii.domElement.id="view";document.body.prepend(ii.domElement);var D0=at("view"),lf=new wn(800,450),L0=ii.getContext(),E0=L0.getExtension("WEBGL_debug_renderer_info"),Vs=!E0||/swiftshader|llvmpipe|software/i.test(L0.getParameter(E0.UNMASKED_RENDERER_WEBGL)),hf=innerWidth>750&&!Vs,ne=zl({},hf);try{ne=zl(JSON.parse(Qi.getItem(Xu)),hf)}catch{}var Or=ne.high;for(let n in na){let t=document.createElement("label"),e=document.createElement("output"),i=document.createElement("input");e.id="vol-"+n+"-value",Object.assign(i,{id:"vol-"+n,type:"range",min:0,max:150,step:5}),t.htmlFor=i.id,t.append(na[n]+" ",e),i.oninput=()=>pa({...ne,sound:{...ne.sound,[n]:Number(i.value)}}),at("volumes").append(t,i)}function U0(){for(let n of["fov","sensitivity","resolution"])at(n).value=ne[n],at(n+"Value").textContent=ne[n]+(n==="fov"?"\xB0":"%");for(let n in na)at("vol-"+n).value=ne.sound[n],at("vol-"+n+"-value").textContent=ne.sound[n]?ne.sound[n]+"%":"Off";at("invert").checked=ne.invert,at("quality").textContent="Graphics \xB7 "+(Or?"High":"Light")}function pa(n){let t=ne.high!==n.high||ne.resolution!==n.resolution;ne=n,Or=ne.high,U0(),t?uf():oe.fov!==ne.fov&&(oe.fov=ne.fov,oe.updateProjectionMatrix(),ni.fov=oe.fov,ni.updateProjectionMatrix());try{Qi.setItem(Xu,JSON.stringify(ne))}catch{xe("Settings apply for this visit only")}}for(let n of["fov","sensitivity","resolution"])at(n).oninput=t=>pa({...ne,[n]:Number(t.target.value)});at("invert").onchange=n=>pa({...ne,invert:n.target.checked});at("forget").onclick=async()=>{let n=await ma.forget(jt.builder);$e.close(),xe(n?"The animals no longer know you":"That did not go through \xB7 Try again",3)};at("defaults").onclick=()=>pa(zl({},hf));U0();function uf(){let n=innerWidth,t=innerHeight;oe.fov=ne.fov,oe.aspect=n/t,oe.updateProjectionMatrix(),ni.copy(oe),ni.layers.set(0),ii.setPixelRatio(u0(n,t,devicePixelRatio,Vs,ne)),ii.setSize(n,t),ii.getDrawingBufferSize(se.size.value),lf.setSize(Math.round(se.size.value.x*.58),Math.round(se.size.value.y*.58)),Ce("quality","Graphics \xB7 "+(Or?"High":"Light"))}window.onresize=uf;uf();var ff=new Bt(new tn(1200,32,20),Gu);ff.frustumCulled=!1;ff.renderOrder=-10;ze.add(ff);var da=new Bt(new xn(3800,3800).rotateX(-Math.PI/2),o0);da.frustumCulled=!1;da.renderOrder=2;ze.add(da);se.mirror.value=lf.texture;var ha=new ys(16768938,2.1);ha.position.copy(se.sun.value);var rf=new Co(16775410,12042206,1.62),sf=new ys(11783935,0);ze.add(rf,ha,sf);oe.layers.enable(1);var N0=b0(ze,Vs||innerWidth<750),aa=Qu(),df=tf();ze.add(aa,df);var Ei=!1,ks=1,ca=new Map,la=[],ua,of,Wl="",Ai={},si=[0,0];function xe(n,t=4){P0=performance.now()+t*1e3,Ce("notice",n)}function pf(n,t){n.visible=!!t,t&&(n.position.set(t.x,tt(t.x,t.z),t.z),n.rotation.y=t.yaw)}function F0(n,t,e=0){Object.assign(H,{x:n,z:t,yaw:e,sit:null}),qu(H,tt(n,t)),Ei=!1,hn=.07,ks=1,N0(n,t,!0),Bs=0,Wl=""}function mf(n=!1){let t=H.tent;n&&(H.thirst=H.hunger=100);let e=Yu(t);F0(e.x,e.z,e.yaw)}var jt=qm(ze,H,Gs,()=>Array.from(oi.values(),n=>n.data),xe),ma=$m(ze,H,Gs,()=>jt.walls,()=>Hs.read().hour);lm(ze);var ga=ym(ze,H,()=>jt.walls,()=>Hs.read().hour),Yl=Xp(ze,H,(n,t)=>jt.floor(n,t)),Gn=Mm(ze,H,{pieces:()=>jt.pieces,box:at("player"),tube:at("tube"),label:at("songLine"),finished:n=>Zl({ended:n}),toast:xe,loud:()=>Os(ne,"radio")}),z0=n0(ze,Or?85:45),ri=i0(Gs),fa=null,ji=null,O0=0,Br=new Map,B0=l0(ze),k0="farwater.fires.1";try{for(let[n,t]of JSON.parse(Qi.getItem(k0))||[])Br.set(n,t)}catch{}function V0(n){if(n){Br.clear();for(let[t,e]of n)Br.set(t,Date.now()+e)}}pf(df,H.tent);mf();function G0(){if(H.airborne||H.swimming)return xe("Stand on dry ground to pitch your tent");let n=p0(H);if(!n)return xe("Find flat, dry ground clear of trunks");if(!jt.fits(n))return xe("Leave room for the deck");H.tent=n,pf(df,H.tent),cf(),af(),xe("Camp saved \xB7 You\u2019ll return here next time")}function Xl(){let n=Math.round(H.x/68)+":"+Math.round(H.z/68);if(n!==Wl||Date.now()-(Xl.time||0)>5e3){Xl.time=Date.now(),Wl=n,la=Ri(H.x,H.z).filter(t=>!Gl[t.id]||Date.now()-Gl[t.id]>12e4);for(let[t,e]of ca)la.find(i=>i.id===t)||(ze.remove(e),ca.delete(t));for(let t of la)if(!ca.has(t.id)){let e=S0();e.position.set(t.x,t.y,t.z),ze.add(e),ca.set(t.id,e)}}ua=null;for(let t of la)Math.hypot(t.x-H.x,t.z-H.z)<3&&(ua=t);fa=H.under||H.airborne?null:ku(ri.picked,H.x,H.z,Ou,Date.now())[0],ji=H.under||H.airborne?null:Fl(jt.pieces,H.x,H.z),of=!H.under&&!H.airborne&&m0(H.x,H.z),performance.now()>P0&&Ce("notice",H.under?"":ua?"E  \xB7  Eat provisions":fa?"E  \xB7  Eat "+Dl[fa.kind].name:W0()?"E  \xB7  Radio"+(Gn.song?" \xB7 "+Ds(Gn.song):""):ji?"E  \xB7  "+(Br.get(ji.id)>Date.now()?"Add wood":"Light the fire"):of?"E  \xB7  Drink water":X1())}var W1=new Map;function X1(){let n=Tm(W1,jt.pieces,H.x,H.z,performance.now());if(!n)return"";let{text:t,maker:e,made:i}=n;return`\u201C${t}\u201D  \u2014 ${e}, ${new Date(i).toLocaleDateString([],{month:"long",day:"numeric",year:"numeric"})}`}async function q1({id:n}){if(ri.solo){xe(a0(Br,n,Date.now()),2),Qi.setItem(k0,JSON.stringify([...Br]));return}try{let t=await fetch("/trail/tend",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({...H,builder:jt.builder})});if(!t.ok)throw Error();let{result:e,fires:i}=await t.json();V0(i),xe(e,2)}catch{xe("Check the room connection and try again",2)}}async function Y1({id:n,kind:t}){let e=t;if(ri.solo)e=Jm(ri.picked,H.x,H.z,Date.now(),n)?.kind;else try{let i=await fetch("/trail/pick",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({...H,builder:jt.builder,plant:n})});if(!i.ok)throw Error();let{plant:r,picked:s}=await i.json();ri.update(s),e=r}catch{return xe("Check the room connection and try again",2)}if(!e)return xe("Someone picked it first",2);H.hunger=Math.min(100,H.hunger+Dl[e].feeds),ri.save(),xe("You ate "+Dl[e].name,2)}function H0(){H.under||H.airborne||(Xl(),ua?(H.hunger=100,Gl[ua.id]=Date.now(),cf(),Wl="",xe("Provisions collected \xB7 Food replenished",2)):Yl.near()?Z1():fa?Y1(fa):W0()?$1():ji?q1(ji):of?(H.thirst=100,xe("Fresh water \xB7 Thirst quenched",2)):xe("Look for berries, an orange flag or the water\u2019s edge",3))}async function Z1(){try{let n=await fetch("/trail/pet",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({...H,builder:jt.builder})});xe((await n.json()).result,3)}catch{}}function W0(){let n=Gn.near();return n!==!1&&!ri.solo&&(!ji||n<Math.hypot(ji.x-H.x,ji.z-H.z))}function ql(n=""){let{song:t,next:e,away:i}=Gn;Ce("playing",t?`${Ds(t)}, from ${t.by}${t.words?": \u201C"+t.words+"\u201D":""}`:"The radio is quiet."),Ce("waiting",e.length?"Next: "+e.map(r=>`${Ds(r)} (${r.by})`).join(" \xB7 "):""),Ce("radioNote",n||(t&&!Fr?"Your sound is off. Close this and click the speaker at the top right to listen.":"")),Ce("tuneOut",i?"Listen again":"Not for me"),at("skipSong").hidden=at("radioOff").hidden=at("tuneOut").hidden=!t}function $1(){xa("radio","Radio by the fire"),ql(),at("song").focus()}async function Zl(n){try{let t=await fetch("/trail/radio",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({...H,builder:jt.builder,...n})});if(!t.ok)throw Error();let{result:e,radio:i}=await t.json();return Gn.update(i),n.ended||ql(e),e}catch{n.ended||ql("Check the room connection and try again")}}at("tuneForm").onsubmit=async n=>{n.preventDefault();let t=at("song").value.trim();if(!t)return;at("putOn").disabled=!0;let e=await Zl({link:t.slice(0,300),words:at("why").value});at("putOn").disabled=!1,/^You put on| is (next|number)/.test(e||"")&&(at("song").value=at("why").value="",Gn.tune(!0),Fr||at("sound").click(),$e.close(),xe(e,4))};at("skipSong").onclick=()=>Zl({tune:"next"});at("radioOff").onclick=()=>Zl({tune:"off"});at("tuneOut").onclick=()=>{Gn.tune(Gn.away),ql()};function X0(){if(Number.isFinite(H.sit)){H.sit=null;return}let n=g0(H,jt.pieces,jt.walls);if(!n)return xe("Find dry ground to sit");Object.assign(H,{x:n.x,z:n.z,yaw:n.sit,sit:n.sit}),xe(n.fire?"Settled by the fire \xB7 Move to stand":n.against?"Settled against the fir \xB7 Move to stand":"Seated \xB7 Move to stand",3)}at("rest").onclick=X0;function q0(){Hl=!Hl}at("camera").onclick=q0;at("camp").onclick=G0;at("act").onclick=H0;var $e=at("sheet"),gf=d0(D0,(n,t)=>{let[e,i]=h0(n,t,ne);H.yaw+=e,hn=ie(hn+i,-1.13,1.18)},n=>xe(n,2));at("another").onclick=()=>{let n=at("newname").value.trim();if(!n)return;let t=new URL(location.href);t.searchParams.set("profile",n),window.open(t,"_blank","noopener")};function xa(n,t){ya.close(),jt.close(),gf.release(),Ei=!1,Ai={},si=[0,0],$e.classList.toggle("adjust",n==="options");for(let e of["social","map","guide","options","radio"])at(e+"Page").hidden=e!==n;Ce("title",t),$e.open||$e.showModal(),$e.scrollTop=0,n==="map"&&eb()}at("help").onclick=at("guide").onclick=()=>xa("guide","Field guide");at("mapBtn").onclick=()=>xa("map","Basin map");at("people").onclick=()=>xa("social","Explorers");at("close").onclick=()=>$e.close();at("back").onclick=()=>{mf(),$e.close()};at("quality").onclick=()=>pa({...ne,high:!Or});at("options").onclick=()=>xa("options","Settings");at("done").onclick=()=>$e.close();var zr=0,A0="",J1=new Tt(16768938),K1=new Tt(16754024),j1=new Tt(16775410),Q1=new Tt(10009343);function tb(){let n=Hs.read(),{x:t,y:e,z:i,night:r,dusk:s,drift:o}=Df(n,zr);se.cloudDrift.value=o,se.sun.value.set(t,e,i).normalize(),se.night.value=r,se.dusk.value=s,ha.position.copy(se.sun.value),ha.color.copy(J1).lerp(K1,s),ha.intensity=(2.1-1.15*s)*(1-r),sf.position.copy(se.sun.value).negate(),sf.intensity=.48*r,rf.color.copy(j1).lerp(Q1,r),rf.intensity=1.62-1.18*r-.23*s,Om({night:r,dusk:s});let a=If(n)+[""," \xB7 Evening preview"," \xB7 Morning preview"][zr];return a!==A0&&(Ce("worldTime",a),A0=a),zr+"/"+Math.floor(n.hour*600)}at("light").onclick=()=>{zr=(zr+1)%3,Ce("light",["Evening light","Morning light","Live sky"][zr]),xe(["Live sky","Evening preview \xB7 Only you","Morning preview \xB7 Only you"][zr],3),$e.close()};var Ki,Y0;at("sound").onclick=()=>{Ki||(Ki=new AudioContext,B0.listen(Ki,()=>Os(ne,"hearth")),ga.listen(Ki,()=>Os(ne,"animals")),Y0=qf(Ki,n=>Os(ne,n)),Ws.listen(Ki)),Fr=!Fr,Fr?Ki.resume():Ki.suspend(),at("audioIcon").setAttribute("d","M3 9H7L13 4V20L7 15H3Z"+(Fr?"M17 8Q21 12 17 16M20 5Q26 12 20 19":"M17 9L22 14M17 14L22 9"))};window.addEventListener("keydown",n=>{if($e.open||n.metaKey||n.altKey||n.ctrlKey&&n.key!=="Control")return;let t=n.key.toLowerCase();if(t===" "&&(n.preventDefault(),n.repeat||(Ei=!0)),t==="h"&&(at("ui").hidden=!at("ui").hidden),t==="escape"&&(at("ui").hidden=!1),!n.repeat){if(gf.key(t),jt.keyDown(t)){n.preventDefault();return}if(t==="k"&&q0(),t==="v"&&Ws.press(),t==="t"||t==="enter"){n.preventDefault(),ya.open();return}t==="p"&&G0(),t==="x"&&X0(),t==="e"&&H0(),t==="m"&&at("mapBtn").click(),t==="o"&&at("options").click(),t==="?"&&at("help").click()}Ai[t]=!0});window.addEventListener("beforeunload",n=>{Ai.control&&(n.preventDefault(),n.returnValue="")});window.onkeyup=n=>{delete Ai[n.key.toLowerCase()],n.key.toLowerCase()==="v"&&Ws.release()};window.onblur=()=>{Ws.release(),gf.release(),Ei=!1,Ai={},si=[0,0]};for(let[n,t]of[["lift"," "],["dive","c"]]){let e=at(n);e.onpointerdown=i=>{i.preventDefault(),e.setPointerCapture(i.pointerId),Ai[t]=!0,t===" "&&(Ei=!0)},e.onlostpointercapture=()=>delete Ai[t],e.oncontextmenu=i=>i.preventDefault()}var Ti=at("pad");Ti.onpointerdown=n=>{Ti.setPointerCapture(n.pointerId),Ti.onpointermove(n)};Ti.onpointermove=n=>{if(!Ti.hasPointerCapture(n.pointerId))return;let t=Ti.getBoundingClientRect(),e=n.clientX-t.left-51,i=n.clientY-t.top-51,r=Math.max(35,Math.hypot(e,i));si=[e/r,-i/r],Ti.firstChild.style.transform="translate("+35*si[0]+"px,"+-35*si[1]+"px)"};Ti.onlostpointercapture=()=>{si=[0,0],Ti.firstChild.style.transform=""};for(let[n,t,e,i]of Ci){let r=document.createElement("button");r.textContent=n,r.onclick=()=>{F0(t,e,i),$e.close(),xe(n,2)},at("places").append(r)}function eb(){let n=at("atlas").getContext("2d"),t=H.x/2,e=H.z/2,i=n.createImageData(520,420);for(let s=0;s<420;s++)for(let o=0;o<520;o++){let a=(o-260+t)*2,c=(s-210+e)*2,l=tt(a,c),h=ie((tt(a+3,c)-l)*.11+.9,.58,1.26),u=l<=0?[55,121,144]:l>152?[226,232,221]:l>74?[159,147,126]:Pe(a*.008+31,c*.008)>.54?[76,110,75]:[155,162,98];l>0&&l%20<1.1&&(h*=.8);let f=(s*520+o)*4;for(let d=0;d<3;d++)i.data[f+d]=u[d]*h;i.data[f+3]=255}n.putImageData(i,0,0),n.shadowColor="black",n.shadowBlur=4,n.font="bold 14px system-ui";function r(s,o,a,c="#fff"){n.fillStyle=c,n.fillText(a,s/2-t+255,o/2-e+215)}for(let[s,o,a]of Ci)s==="Loch Sentinel"?r(-400,190,s):r(o+15,a-25,s);for(let s of la)r(s.x,s.z,"\u25C6","#ff9a38");for(let{data:s}of oi.values())r(s.x,s.z,s.name,"#abfbff");n.font="22px sans-serif";for(let s of jt.pieces)s.kind==="deck"&&r(s.x,s.z,"\u25AA","#acedda");H.tent&&r(H.tent.x,H.tent.z,"\u25B2","#ffda72"),r(H.x,H.z,"\u25CF"),n.fillStyle="white",n.fillText("\u2191 N",15,31)}function af(){let{x:n,z:t,yaw:e}=H,i=tt(n,t),r=(Math.round(-e*180/Math.PI)%360+360)%360,s=Ci.slice().sort((o,a)=>Math.hypot(n-o[1],t-o[2])-Math.hypot(n-a[1],t-a[2]))[0];Ce("region",Ma(n,t)?"Loch Sentinel":Math.hypot(n-s[1],t-s[2])>300?"Backcountry":s[0]),Ce("bio",jl(n,t)+"  \xB7  "+Math.round(1840+Math.max(i,0)).toLocaleString()+" m"),Ce("bearing",["N","NE","E","SE","S","SW","W","NW"][Math.round(r/45)%8]+"   "+String(r).padStart(3,"0")+"\xB0"),Ce("status",H.tent?"\u25B3  Camp   "+Math.round(Math.hypot(H.tent.x-n,H.tent.z-t))+" m":"No camp yet"),at("water").value=H.thirst,at("food").value=H.hunger,Xl()}var oi=new Map,xf=new BroadcastChannel("farwater1"),Vl=!1,C0=new Set;function Z0(n){if(n.id===H.id)return;let t=oi.get(n.id);if(!t){let r=Qu(n.kind==="Agent"?2125682:5527962),s=tf(),o=document.createElement("span");o.append(document.createElement("b"),document.createElement("q")),at("labels").append(o),ze.add(r,s),t={avatar:r,s,tag:o},oi.set(n.id,t),r.position.set(n.x,0,n.z)}t.data=n,t.at=performance.now();let[e,i]=t.tag.children;e.textContent=n.name+(n.kind==="Agent"?" \xB7 AI":"")+(n.resting?n.following?" \xB7 lost in thought":" \xB7 resting":""),i.textContent&&performance.now()>t.quiet&&(i.textContent=""),pf(t.s,n.tent),n.say&&Date.now()-n.say.when<15e3&&!C0.has(n.say.id)&&(C0.add(n.say.id),ya.add(n.name,n.say.text,n.kind),i.textContent=n.say.text,n.say.voiced&&Ws.heard({id:n.id,at:()=>t.data},n.say.id),t.quiet=performance.now()+9e3)}xf.onmessage=n=>Z0(n.data);at("nickname").value=H.name;at("nickname").onchange=()=>{H.name=at("nickname").value.trim()||"Explorer",cf()};var ya=w0({box:at("talk"),log:at("log"),form:at("chat"),line:at("line"),view:D0,hold(){at("ui").hidden=!1,Ei=!1,Ai={},si=[0,0]},say:$0});at("speak").onclick=()=>ya.open();var Ws=Zf({say:$0,toast:xe,mark:n=>Ce("mic",n),loud:()=>Os(ne,"voices")});function $0(n){H.say={text:n,when:Date.now(),id:crypto.randomUUID?.()||Array.from(crypto.getRandomValues(new Uint32Array(4))).join("-")},ya.add(H.name,n,"self"),xf.postMessage(H)}async function J0(){try{let n=performance.now(),t=await fetch("/trail/sync",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({...H,builder:jt.builder,revision:jt.revision})});if(!t.ok)throw Error();let{players:e,site:i,picked:r,fires:s,wildlife:o,dogs:a,small:c,radio:l,elapsedMs:h}=await t.json();Hs.sample(h,n),e.forEach(Z0),jt.update(i),ma.update(o),Yl.update(a),ga.update(c),ri.update(r),V0(s),Gn.update(l),Vl=!0}catch{Vl=!1}setTimeout(J0,Vl?260:4500)}async function nb(){let n=await wf(location.protocol,Hs);jt.start(n),ma.start(n),ga.start(n),ri.start(n),n&&J0()}nb();setInterval(()=>{xf.postMessage(H);for(let[t,e]of oi)performance.now()-e.at>5500&&(ze.remove(e.s,e.avatar),e.tag.remove(),oi.delete(t));let n=[...oi.values()].map(t=>t.data.name+" ("+t.data.kind+")");Ce("count",n.length+1),Ce("roster",[H.name+" (you)",...n].join(" \xB7 ")),Ce("mode",Vl?"Connected to the shared trail host":"Local trail \xB7 Open another tab here to meet. Separate devices need the shared host.")},220);function ib(n){let t=w=>Ai[w]?1:0;H.yaw+=(t("arrowleft")-t("arrowright"))*n*1.55;let e=t("w")-t("s")+t("arrowup")-t("arrowdown")+si[1],i=t("d")-t("a")+si[0],r=Math.hypot(e,i),s=Math.sin(H.yaw),o=Math.cos(H.yaw),a=jt.floor(H.x,H.z),c=0,l=t("c")||t("control");if((r>.01||Ei)&&!$e.open&&(H.sit=null),r>.01&&!$e.open){let w=(i*o-e*s)/r,C=(-i*s-e*o)/r,T=tt(H.x+w,H.z+C)-a,_=n*(a<-.75?3.9:l?1.85:t("shift")||Math.hypot(...si)>.94?9:4.2)*Math.min(1,r)/Math.hypot(1,H.swimming||H.airborne?0:T),{distance:v}=As(H,_*w,_*C,jt.walls,jt.onDeck);c=_>0?Math.min(1,r)*v/_:0,T0+=v*2.56,a=jt.floor(H.x,H.z)}if(!$e.open){let w=f0(H,a,n,{jump:Ei,up:t(" "),down:l,crouch:l});Ei=!1,(w||x0(H,n,c))&&(mf(!0),a=jt.floor(H.x,H.z),xe((w?"Out of air":"You died")+" \xB7 Returned to "+(H.tent?"your tent":"First Light")))}jt.draw(),ma.draw(n,ei),ga.draw(n,ei),Yl.draw(n,ei),z0.draw(H.x,H.z,ri.picked,Date.now()),O0=B0.draw(jt.pieces,Br,H,Date.now(),ei),Y0?.draw(H,Hs.read()),Gn.draw(n,ei,Fr),Ws.draw(H);let h=N0(H.x,H.z),u=Math.max(0,-H.y-Dr),f=at("airPanel");if(f.hidden=!(H.swimming||H.air<ia),!f.hidden){at("oxygen").value=H.air;let w=H.air<9&&H.under;f.classList.toggle("urgent",w);let C=H.under?(w?"Low air \xB7 ":"")+"Air "+Math.ceil(H.air)+" s \xB7 "+u.toFixed(1)+" m \xB7 Hold Space / Rise":H.air<ia?"Breathing \xB7 "+Math.ceil(H.air)+" s":"Swimming \xB7 C to dive \xB7 Space to rise";at("airText").textContent!==C&&Ce("airText",C)}at("lift").textContent!==(H.swimming?"Rise":"Jump")&&(Ce("lift",H.swimming?"Rise":"Jump"),Ce("dive",H.swimming?"Dive":"Duck")),se.under.value=H.under?1:0;let d=H.y;aa.position.set(H.x,d,H.z);let g=Number.isFinite(H.sit);aa.rotation.y=g?H.sit:H.yaw,kl+=((g?.72:0)-kl)*(1-Math.exp(-n*5)),aa.stride(T0,c,H,ei);let x=Hl||H.under||Am(jt.pieces,H.x,H.z),m=4.35*Math.cos(hn),p=x?1:Zp(H.x,H.z,m*s,m*o,jt.walls);ks=Math.min(p,ks+(1-ks)*(1-Math.exp(-n*7)));let M=x?0:4.35*ks,b=1-Ae(.65,2.6,M);if(aa.visible=!x&&M>.85,d-=Math.max(H.crouch*.54,kl),oe.position.set(H.x+M*s*Math.cos(hn),H.under?Math.min(-.07,d+Dr):Math.max(.09,d+(x?Dr:2.08)-M*Math.sin(hn)),H.z+M*o*Math.cos(hn)),!x){for(let C=1;C<=9;C++){let T=M*C/9,_=H.x+T*s*Math.cos(hn),v=H.z+T*o*Math.cos(hn);if(tt(_,v)+.42-(d+2.08-T*Math.sin(hn))>.36&&C>2){oe.position.x=_,oe.position.z=v;break}}let w=Math.hypot(oe.position.x-H.x,oe.position.z-H.z);oe.position.y=Math.max(.44,jt.floor(oe.position.x,oe.position.z)+.44,d+2.08-b*(2.08-Dr)-w*Math.tan(hn))}oe.rotation.order="YXZ";let y=Math.hypot(oe.position.x-H.x,oe.position.z-H.z),A=x?hn:Math.atan2(d+1.25-oe.position.y,y)+Math.atan2(.83,M);x||(A-=.15*(1-Ae(2.8,3.4,y)),A+=(hn-A)*b),oe.rotation.set(A,H.yaw,0),oe.updateMatrixWorld();for(let w of oi.values()){let{avatar:C,data:T,tag:_}=w,v=1-Math.exp(-n*10),R=Math.hypot(T.x-C.position.x,T.z-C.position.z);C.position.x+=(T.x-C.position.x)*v,C.position.z+=(T.z-C.position.z)*v;let P=tt(C.position.x,C.position.z),z=Number.isFinite(T.y)?Math.max(P,T.y):Math.max(-1.31,P);C.position.y+=(z-C.position.y)*v,C.rotation.y=Number.isFinite(T.sit)?T.sit:T.yaw,C.stride(ei*9,Math.min(1,R*3),T,ei);let L=C.position.clone();L.y+=2.13,L.project(oe),_.hidden=Math.abs(L.z)>1||C.position.distanceTo(oe.position)>80,_.style.left=(L.x+1)*50+"%",_.style.top=(1-L.y)*50+"%"}return h}function Vn(n){let t=ef?Math.min(.1,(n-ef)*.001):0;ef=n,ei+=t,se.time.value=ei;let e=ib(t),i=[H.x,H.z,H.yaw,Math.round(ks*1e3),H.y,Math.round(H.crouch*100),Math.round(kl*50),e,hn,Hl,H.tent?.x,H.tent?.z,tb(),innerWidth,innerHeight,Or,ne.resolution,ne.fov,oi.size,ca.size,jt.stamp,ma.stamp,ga.stamp,Yl.stamp,Gn.stamp,z0.stamp,O0].join("|");if(Vs&&i===Vn.sig&&Bs>=1&&(!oi.size||n-Vn.at<460)){n-(Vn.lastHud||0)>300&&(af(),Vn.lastHud=n),requestAnimationFrame(Vn);return}if(Vn.at=n,Vn.sig=i,(Bs%6===0||Vs)&&af(),!H.under&&(Or||Vs||$e.open||Bs%2===0||Math.abs(H.yaw-(Vn.lastYaw||0))>.05)){Vn.lastYaw=H.yaw;let r=oe.getWorldDirection(new U);r.y*=-1,ni.position.copy(oe.position),ni.position.y*=-1,ni.up.set(0,-1,0),ni.lookAt(r.add(ni.position)),da.visible=!1,ii.setRenderTarget(lf),ii.render(ze,ni),ii.setRenderTarget(null),da.visible=!0}ii.render(ze,oe),Bs++,Bs===1&&(at("load").style.display="none"),requestAnimationFrame(Vn)}requestAnimationFrame(Vn);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
