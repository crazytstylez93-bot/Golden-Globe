# balance the parts by loudness in the hook, then one mix
import sys,json,os,subprocess,numpy as np
o=sys.argv[1];S=json.load(open(o+'.json'));sr=44100
TGT=dict(lead=0,drums=-1.5,kick=-4,bass=-6,back=-5,pad=-12,fx=None)  # dB against the lead, ear weighted
def aw(x):
    X=np.fft.rfft(x.mean(1));f=np.fft.rfftfreq(len(x),1/sr);f2=f*f
    A=(12194**2*f2*f2)/((f2+20.6**2)*np.sqrt((f2+107.7**2)*(f2+737.9**2))*(f2+12194**2)+1e-9)*1.2589
    A=np.sqrt(A)                                                                    # half-way: loud music is heard flatter
    return np.sqrt((np.fft.irfft(X*A,len(x))**2).mean())
hooks=[a for a,k in S['secs'] if k=='Hook'];a=int(hooks[1]*sr);b=a+int(8*S['bar']*sr)
P={g:np.fromfile(f'{o}.{g}.f32',np.float32).reshape(-1,2).astype(float) for g in TGT if os.path.exists(f'{o}.{g}.f32')}
ref=aw(P['lead'][a:b]);m=0;gs={}
for g,x in P.items():
    k=1 if TGT[g] is None else ref*10**(TGT[g]/20)/aw(x[a:b])
    if g=='fx': k=min(ref/.16,1e3)
    if g=='back' and S['open']=='riff':
        n=int(S['secs'][1][0]*sr);q=int(min(4,S['secs'][1][0])*sr);want=ref*10**(-2/20);now=aw(x[int(.15*sr):q])*k;up=min(10,max(1,want/now));e=np.ones(len(x));e[:n]=up;r=int(.4*sr);e[n-r:n]=np.linspace(up,1,r);x=x*e[:,None]
    gs[g]=float(round(20*np.log10(k),1));m=m+x*k

F=np.fft.rfftfreq(len(m),1/sr);H=1+.8/(1+(3500/np.maximum(F,1))**2);H*=1/(1+(30/np.maximum(F,1))**4)   # a little air, no rumble
m=np.fft.irfft(np.fft.rfft(m,axis=0)*H[:,None],len(m),axis=0)
m/=np.quantile(abs(m),.9995);m=np.tanh(m*1.5)/np.tanh(1.5)*.95
(m.astype(np.float32)).tofile(o+'.mix')
subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar','44100','-ac','2','-i',o+'.mix','-af','highpass=f=28,acompressor=threshold=-14dB:ratio=2:attack=20:release=180:makeup=1.5,alimiter=limit=0.89:level=false','-ar','44100','-b:a','192k',o+'.mp3'],check=True)
def lv(t0,n): 
    s=m[int(t0*sr):int((t0+n)*sr)];return float(round(20*np.log10(np.sqrt((s**2).mean())),1))
X=abs(np.fft.rfft(m[a:b].mean(1)))**2;f=np.fft.rfftfreq(b-a,1/sr);tot=X.sum()
print(o,'gain',gs,'| level',{f'{k}@{t:.0f}':lv(t+.1,5) for t,k in S['secs'] if k!='End'},'| low<120 %d%% mid %d%% high>2k %d%%'%tuple(100*X[(f>=l)&(f<h)].sum()/tot for l,h in((0,120),(120,2000),(2000,22050))))
