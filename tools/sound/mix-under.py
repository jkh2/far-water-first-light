# What the lake sounds like from inside it: two recordings James found on Christmas
# Eve, one a deep hush and one full of bubbles, over a slow swell made here.
import numpy as np, wave, sys
D=sys.argv[1]; R=32000; rng=np.random.default_rng(1224); n=64*R; lap=4*R
def load(name): w=wave.open(f"{D}/{name}.wav"); return np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(float)/32768
def band(a,lo,hi):
    F=np.fft.rfft(a);f=np.fft.rfftfreq(len(a),1/R);g=1/(1+(lo/np.maximum(f,1))**4)/(1+(f/hi)**8);return np.fft.irfft(F*np.sqrt(g),len(a))
def bend(a,r): return np.interp(np.arange(0,len(a)-1,r),np.arange(len(a)),a)
# Lay a recording end to end, each time a little slower or faster, melting one
# into the next, and the last of it back into the first.
def bed(rec,rates):
    env=np.convolve(np.abs(rec),np.ones(R//5)/(R//5),'same'); live=np.flatnonzero(env>np.median(env)*.7); rec=rec[live[0]:live[-1]]
    z=np.zeros(n+lap); i=k=0
    while i<n+lap:
        a=bend(rec,rates[k%len(rates)]); m=min(lap,len(a)//3); e=np.ones(len(a)); up=np.sin(np.linspace(0,np.pi/2,m)); e[-m:]=up[::-1]
        if i: e[:m]=up
        q=min(len(a),len(z)-i); z[i:i+q]+=(a*e)[:q]; i+=len(a)-m; k+=1
    x=np.sin(np.linspace(0,np.pi/2,lap)); o=z[:n].copy(); o[:lap]=o[:lap]*x+z[n:]*x[::-1]
    return o/o.std()
t=np.arange(n)/n
def drift(*cycles): s=sum(np.sin(2*np.pi*(c*t+rng.random())) for c in cycles); return (s-s.min())/(s.max()-s.min())
swell=band(rng.standard_normal(n),35,150); swell/=swell.std()
o=bed(load('under'),(1,.92,1.06,.96))*.8+bed(load('under2'),(.97,1.05,.9))*(.25+.75*drift(3,5))+.4*swell*(.3+.7*drift(2,7))
o=band(o,28,3600); o=np.tanh(o/(np.abs(o).max()*.55)); o*=.7/np.abs(o).max()
i=(o*32767).astype(np.int16)
w=wave.open(f"{D}/mix/underwater.wav","wb"); w.setnchannels(1);w.setsampwidth(2);w.setframerate(R);w.writeframes(i.tobytes());w.close()
print('piece',n/R,'s; level',round(o.std(),3),'; loop step',round(abs(o[0]-o[-1]),4),'; biggest step inside',round(np.abs(np.diff(o)).max(),4)); print([round(o[k:k+4*R].std(),2) for k in range(0,n,4*R)])
# One swimmer: twelve strokes in a row, 1.4 s to each, for the game to choose from.
# Every one is two of the recorded strokes laid over each other at new speeds, with
# the bubbles an arm drags down made here.
s=load('under3'); s/=np.abs(s).max(); env=np.convolve(np.abs(s),np.ones(R//20)/(R//20),'same'); on=env>.012; gap=int(.8*R); starts=[]; last=-gap
for i in np.flatnonzero(on):
    if i-last>gap: starts.append(i)
    last=i
print('strokes found',len(starts))
def bubble():
    m=int(rng.uniform(.04,.1)*R); u=np.arange(m)/R; f0=rng.uniform(300,900); return np.sin(2*np.pi*(f0*u+f0*1.8*u*u))*np.exp(-u*rng.uniform(35,70))*np.minimum(1,u/.003)
slot=int(1.4*R); out=np.zeros(12*slot)
def take(k,r): a=max(0,starts[k%len(starts)]-int(.03*R)); a=bend(s[a:a+int(1.5*R)],r)[:slot]; return np.pad(a/np.abs(a).max(),(0,slot-len(a)))
for k in range(12):
    a=take(k,rng.uniform(.8,.95))+.45*np.roll(take(k+5,rng.uniform(1.0,1.15)),int(.12*R))
    for _ in range(rng.integers(3,8)): b=bubble(); at=int(rng.uniform(.2,.95)*R); m=min(len(b),slot-at); a[at:at+m]+=b[:m]*rng.uniform(.03,.1)
    a=band(a,45,2600); e=np.minimum(1,np.minimum(np.arange(slot)/(.012*R),(slot-1-np.arange(slot))/(.35*R))); a*=e; out[k*slot:(k+1)*slot]=a/np.sqrt((a**2).mean())
out*=.75/np.abs(out).max(); print('strokes',[round(np.abs(out[k*slot:(k+1)*slot]).max(),2) for k in range(12)])
w=wave.open(f"{D}/mix/strokes.wav","wb"); w.setnchannels(1);w.setsampwidth(2);w.setframerate(R);w.writeframes((out*32767).astype(np.int16).tobytes());w.close()
# And far down, where it gets dark: a fourth recording, slowed and laid over
# itself, with a stone settling now and then a long way off.
o=bed(load('under4'),(.9,1,.84,.95))+.35*np.roll(bed(load('under4'),(.7,.76)),9*R)+.45*bed(load('under'),(.6,.66))*(.3+.7*drift(2,3))
far=np.zeros(n)
for at in (11.3,29.8,30.25,49.1):
    m=int(.5*R); u=np.arange(m)/R; k=np.sin(2*np.pi*rng.uniform(210,330)*u)*np.exp(-u*30)*np.minimum(1,u/.004)
    for d,g in ((0,1),(.21,.4),(.47,.18)): i=int((at+d)*R); far[i:i+m]+=k*g*.9
o=band(o+far,26,1500); o=np.tanh(o/(np.abs(o).max()*.5)); o*=.7/np.abs(o).max(); print('deep level',round(o.std(),3),'loop step',round(abs(o[0]-o[-1]),4))
w=wave.open(f"{D}/mix/deep.wav","wb"); w.setnchannels(1);w.setsampwidth(2);w.setframerate(R);w.writeframes((o*32767).astype(np.int16).tobytes());w.close()
