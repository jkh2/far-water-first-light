# The ducks: a pond's worth of talk, and a fright.
import numpy as np, wave, sys
D=sys.argv[1]; R=32000; rng=np.random.default_rng(88)
def load(n):
    w=wave.open(f"{D}/{n}.wav"); return np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(float)/32768
def save(n,a):
    a=np.clip(a,-1,1); w=wave.open(f"{D}/mix/{n}.wav","wb"); w.setnchannels(1);w.setsampwidth(2);w.setframerate(R);w.writeframes((a*32767).astype(np.int16).tobytes());w.close()
def band(a,lo,hi):
    F=np.fft.rfft(a);f=np.fft.rfftfreq(len(a),1/R);g=1/(1+(lo/np.maximum(f,1))**4)/(1+(f/hi)**4);return np.fft.irfft(F*np.sqrt(g),len(a))
def bend(a,r):
    x=np.arange(0,len(a)-1,r); return np.interp(x,np.arange(len(a)),a)
def soft(a,s=.05): m=int(s*R); g=np.minimum(1,np.minimum(np.arange(len(a)),len(a)-np.arange(len(a)))/m); return a*g
def drip():
    n=int(rng.uniform(.05,.16)*R); t=np.arange(n)/R; f0=rng.uniform(500,1300); return np.sin(2*np.pi*(f0*t+f0*2.2*t*t))*np.exp(-t*rng.uniform(25,60))
def splash(sec): n=int(sec*R); return band(rng.standard_normal(n),500,5200)*np.exp(-np.arange(n)/R*4/sec)*np.minimum(1,np.arange(n)/(R*.02))
def put(z,a,at,g): i=int(at*R); m=min(len(a),len(z)-i); z[i:i+m]+=a[:m]*g if m>0 else 0
pond=load('duck1'); pond/=np.abs(pond).max(); one=load('duck2'); one/=np.abs(one).max(); off=load('duck3'); off=off/np.abs(off).max()
print('flying away',round(len(off)/R,1),'s')
z=np.zeros(34*R)
for at,r,g,cut in [(0.4,1,.8,(0,9.2)),(12.5,.95,.7,(3,9.2)),(22,1.05,.75,(0.5,6.5))]: put(z,soft(bend(pond[int(cut[0]*R):int(cut[1]*R)],r),.4),at,g)
for at,r,g,cut in [(10.4,1.02,.34,(0,1.1)),(19.6,.93,.28,(1.8,3.4)),(30.2,1.0,.3,(0,1.6))]: put(z,soft(band(bend(one[int(cut[0]*R):int(cut[1]*R)],r),250,4500)),at,g)
for _ in range(90): put(z,drip(),rng.uniform(0,33.5),rng.uniform(.015,.07))
for at in (9.9,18.4,29.5): put(z,splash(.5),at,.018)
z*=.8/np.abs(z).max(); save('ducks',z)
# Feet slapping the water, wings, and everything they have to say about it.
u=np.zeros(max(int(7*R),len(off)+R)); 
for k in range(15): put(u,splash(.12),.05+k*.11,.05*(1-k/22))
for d in range(5):
    t0=.1+.3*d
    for k in range(52): 
        n=int(.045*R); put(u,band(rng.standard_normal(n),900,3800)*np.hanning(n),t0+k/9.2,.05*np.exp(-k/22))
put(u,soft(off,.03),.05,.85); put(u,soft(band(bend(one[:int(1.7*R)],1.06),250,4200)),.7,.3)
e=np.minimum(1,(len(u)-np.arange(len(u)))/(1.5*R)); u*=e; u*=.85/np.abs(u).max(); save('ducks-away',u)
print(round(len(z)/R,1),round(len(u)/R,1))
