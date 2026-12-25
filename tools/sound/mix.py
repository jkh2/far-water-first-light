# Farwater's own forest and squirrel, composed from recordings James found, a public
# domain thrush, and wind, leaves and claws made here.
import numpy as np, wave, sys
D=sys.argv[1]; R=32000; rng=np.random.default_rng(947)
def load(n):
    w=wave.open(f"{D}/{n}.wav"); return np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(float)/32768
def save(n,a):
    a=np.clip(a,-1,1); w=wave.open(f"{D}/mix/{n}.wav","wb"); w.setnchannels(1);w.setsampwidth(2);w.setframerate(R);w.writeframes((a*32767).astype(np.int16).tobytes());w.close()
def band(a,lo,hi):
    F=np.fft.rfft(a);f=np.fft.rfftfreq(len(a),1/R);g=1/(1+(lo/np.maximum(f,1))**4)/(1+(f/hi)**4);return np.fft.irfft(F*np.sqrt(g),len(a))
def loopnoise(n): return rng.standard_normal(n)          # filtered in frequency, so it loops by itself
def slow(n,cycles,lo,hi):
    t=np.arange(n)/n; s=sum(np.sin(2*np.pi*(c*t+rng.random()))/(i+1) for i,c in enumerate(cycles)); s=(s-s.min())/(s.max()-s.min()); return lo+(hi-lo)*s
def far(a,delay=.19,wet=.35):
    b=band(a,300,3800); d=int(delay*R); out=b.copy()
    for k,g in((1,wet),(2,wet*.5),(3,wet*.28)): out[d*k:]+=g*b[:-d*k]
    return out
# ---- forest: two minutes, birds coming and going under wind in the firs
b=load('birds'); n=len(b); b/=np.abs(b).max()
hush=band(loopnoise(n),500,2400); hush/=hush.std(); deep=band(loopnoise(n),60,320); deep/=deep.std()
gust=slow(n,[3,5,8,13],.12,1)**1.6
f=b*.62*slow(n,[2,3,7],.55,1)+hush*.022*gust+deep*.02*slow(n,[2,5],.4,1)
# leaves and needles: small dry ticks when the wind is up
for _ in range(420):
    i=rng.integers(0,n-1600)
    if rng.random()<gust[i]: f[i:i+900]+=band(rng.standard_normal(900),1800,7000)*np.exp(-np.arange(900)/rng.uniform(60,260))*rng.uniform(.01,.045)
# the thrush, a long way off, five times
t=load('thrush'); t/=np.abs(t).max(); env=np.convolve(np.abs(t),np.ones(R//4)/(R//4),'same'); loud=env>env.max()*.28
edges=np.flatnonzero(np.diff(loud.astype(int))); starts=[e for e in edges if loud[min(e+2,len(loud)-1)]][:9]
for k,at in enumerate([9,33,52,81,103]):
    s=max(0,starts[k%len(starts)]-R//3); seg=t[s:s+int(3.2*R)].copy(); e=np.minimum(1,np.minimum(np.arange(len(seg)),len(seg)-np.arange(len(seg)))/(R*.25)); seg=far(seg*e,.23,.4)
    i=int(at*R); m=min(len(seg),n-i); f[i:i+m]+=seg[:m]*.16*(1,.7,.85,.6,.9)[k]
f*=.8/np.abs(f).max(); save('forest-day',f)
# ---- squirrel: his phrases, taken apart and told again as a longer rant
q=load('sq32'); w=R//50; e=np.array([np.abs(q[i:i+w]).max() for i in range(0,len(q)-w,w)]); on=e>.12
runs=[];s=None;quiet=0
for i,v in enumerate(on):
    if v: s=i if s is None else s; quiet=0
    elif s is not None:
        quiet+=1
        if quiet>10: runs.append((s,i-9)); s=None
if s is not None: runs.append((s,len(on)))
runs=[r for r in runs if (r[1]-r[0])*w/R>.25]; print('phrases',[(round(a*w/R,1),round((c-a)*w/R,2)) for a,c in runs])
ph=[q[a*w:c*w] for a,c in runs]
def bend(a,r):
    x=np.arange(0,len(a)-1,r); return np.interp(x,np.arange(len(a)),a)
def soft(a): m=int(.02*R); g=np.minimum(1,np.minimum(np.arange(len(a)),len(a)-np.arange(len(a)))/m); return a*g
def claws(sec,rate):
    a=np.zeros(int(sec*R)); i=0
    while i<len(a)-900:
        a[i:i+700]+=band(rng.standard_normal(700),1400,6500)*np.exp(-np.arange(700)/rng.uniform(40,130))*rng.uniform(.3,1); i+=int(R/rate*rng.uniform(.6,1.5))
    return a/np.abs(a).max()
parts=[]; order=[(0,1,.5),(1,1.04,.9),('c',.55,.5),(2,.97,.35),(2,1.06,1.3),(3,1.02,.7),('c',.3,.3),(0,1.07,.25),(4,.98,1.6),('c',.7,.4),(1,.95,.45),(3,1.08,.3),(0,1.0,2.1)]
for k,r,rest in order:
    a=claws(r,24)*.2 if k=='c' else soft(bend(ph[k%len(ph)],r))*rng.uniform(.8,1)
    parts+=[a,np.zeros(int(rest*R))]
z=np.concatenate(parts); d=int(.09*R); z[d:]+=.14*band(z,200,2500)[:-d]   # a little of the wood around him
z*=.85/np.abs(z).max(); save('squirrel',z); print('forest',n/R,'s; squirrel',round(len(z)/R,1),'s; loop step',abs(f[0]-f[-1]))
