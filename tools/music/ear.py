"""Measures a song file: python3 ear.py song.mp3 [...]  -> speed, chords per bar, kick and hats on a 16-step grid, loudness per 8 bars.
Tested on six own songs with known notes: speed 6 of 6, chord roots about 4 of 5 bars; the kick is rough; the snare cannot be told from the hats and is left out;
bar 1 can be one chord off. Not tested on songs with a singer.
Needs numpy, scipy, ffmpeg. The song itself never goes into the repository."""
import sys,subprocess,numpy as np
from scipy.signal import stft,find_peaks
SR=22050;N=['C','C#','D','Eb','E','F','F#','G','Ab','A','Bb','B']
def load(p):
    r=subprocess.run(['ffmpeg','-v','error','-i',p,'-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True);return np.frombuffer(r.stdout,np.float32)
def spec(y,n,h): f,t,Z=stft(y,SR,nperseg=n,noverlap=n-h);return f,t,abs(Z)
def flux(S,f,lo,hi):
    e=np.log1p(3000*S[(f>=lo)&(f<hi)]);d=np.r_[0,np.maximum(0,e[:,2:]-e[:,:-2]).mean(0),0];return d/np.percentile(d,99.7)
def tempo(env,dt):
    e=env-env.mean();n=len(e);a=np.fft.irfft(abs(np.fft.rfft(e,2*n))**2)[:n]/np.arange(n,0,-1);xs=np.arange(n)*dt
    def s(b):
        q=60/b;v=lambda k:np.interp(k*q,xs,a)
        return (np.mean([v(4*k) for k in(1,2,3,4,6,8)])+.6*np.mean([v(k) for k in(1,2,3,5,6,7)])+.4*np.mean([v(k/2) for k in(1,3,5)]))*np.exp(-.5*(np.log2(b/105)/.7)**2)
    b=max(np.arange(70,170,.25),key=s);return max(np.arange(b-.3,b+.3,.02),key=s)
def chord(v,bass):
    v=v-v.min();q=lambda r,m:v[r]+v[(r+(3 if m else 4))%12]+v[(r+7)%12]-.5*v[(r+(4 if m else 3))%12]+.6*bass[r]
    r,m=max(((r,m) for r in range(12) for m in(0,1)),key=lambda x:q(*x));return N[r]+('m' if m else '')
def hear(p):
    y=load(p);f,ts,S=spec(y,1024,128);dt=ts[1];k,s,h=flux(S,f,30,130),flux(S,f,1500,5000),flux(S,f,7000,10500);xs=np.arange(len(k))*dt
    bpm=tempo(k+s+.5*h,dt);st=15/bpm;at=lambda e,t:np.max([np.interp(t+d,xs,e) for d in(-.02,-.01,0,.01,.02)],axis=0)
    o=max(np.arange(0,st,.004),key=lambda o:np.interp(np.arange(o,xs[-1],st),xs,k+s+h).sum());g=np.arange(o,xs[-1]-.05,st);K,H,Q=at(k,g),at(s,g),at(h,g)
    fold=lambda e,p:np.array([np.median(e[p+i::16]) for i in range(16)])
    F,T,L=spec(y,8192,2048);pc=lambda lo,hi:np.array([np.log1p(200*L[(F>lo)&(F<hi)&(np.round(69+12*np.log2(np.maximum(F,1)/440))%12==i)]).mean(0) for i in range(12)])
    C,B=pc(60,1000),pc(32,130);n=C/np.maximum(np.linalg.norm(C,axis=0),1e-9)
    def change(p):
        b=[n[:,(T>=t)&(T<t+4*st)].mean(1) for t in g[p::16] if ((T>=t)&(T<t+4*st)).any()];a=[n[:,(T>=t-4*st)&(T<t)].mean(1) for t in g[p::16][:len(b)] if ((T>=t-4*st)&(T<t)).any()]
        return np.mean([1-u@v/np.linalg.norm(u)/np.linalg.norm(v) for u,v in zip(a[-len(b):],b[-len(a):])])
    P=range(0,16);sc=[fold(K,p)[0]+.8*(fold(H,p)[4]+fold(H,p)[12])+12*change(p) for p in P];p=int(np.argmax(sc))
    bars=[]
    for t in g[p::16]:
        w=(T>=t)&(T<t+16*st)
        if w.sum()>3:b=B[:,w].mean(1);bars.append(chord(C[:,w].mean(1),b/(b.max()+1e-9)))
    sh=lambda e:(lambda v:''.join('X' if x>.6 else 'x' if x>.33 else '.' for x in v/max(v.max(),1e-9)))(fold(e,p))
    loud=[20*np.log10(np.sqrt(np.mean(y[int(t*SR):int((t+128*st)*SR)]**2))+1e-9) for t in g[p::128]]
    return dict(bpm=bpm,kick=sh(K),hats=sh(Q),bars=bars,loud=loud,len=len(y)/SR)
if __name__=='__main__':
    for p in sys.argv[1:]:
        r=hear(p);print(f"{p.split('/')[-1]}: {r['bpm']:.1f} bpm, {r['len']:.0f} s\n  kick  {r['kick']}\n  hats  {r['hats']}\n  chords {' '.join(r['bars'])}\n  loudness per 8 bars {' '.join(f'{x:.0f}' for x in r['loud'])} dB")
