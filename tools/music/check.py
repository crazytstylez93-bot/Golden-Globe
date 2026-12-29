import sys,json,numpy as np
o=sys.argv[1];S=json.load(open(o+'.json'));sr=44100;E=S['ev'];x=np.fromfile(o+'.lead.f32',np.float32).reshape(-1,2).mean(1)
main=[e for e in E if e['g']=='lead' and abs(e['p']-.05)<.001]
def en(t,m,L=.13):
    n=int(L*sr);a=int(t*sr);w=x[a:a+n];w=w*np.hanning(len(w));k=np.arange(len(w))/sr
    return sum(abs((w*np.exp(-2j*np.pi*440*2**((m-69)/12)*h*k)).sum()) for h in(1,2))
bad=0;secs=S['secs'];h0=next(t for t,k in secs if k=='Hook');h1=h0+4*S['bar']
A=[e for e in main if h0-.05<=e['t']<h1-.1]           # hook, first four bars: the melody alone
for e in A:
    c={m:en(e['t']+.05,m) for m in range(e['m']-3,e['m']+4)}
    if max(c,key=c.get)!=e['m']: bad+=1
# sour: a hook note of an eighth or more against a held backing/bass note a semitone away, struck together
st=60/S['bpm']/4;sour={}
B=[e for e in E if e['g'] in('back','bass','pad')]
for e in main:
    if e["d"]<1.8*st or e["i"]=="hey": continue
    for b in B:
        if b['t']<e['t']+.03 and b['t']+b['d']>e['t']+1.2*st and (b['m']-e['m'])%12 in(1,11) and (b['g']!='pad'):
            sour[b['g']+':'+b['i']]=sour.get(b['g']+':'+b['i'],0)+1
    
print(o,'hook notes',len(A),'wrong pitch',bad,'| semitone rubs',sour,'of',len(main),'| repeated',S['info']['repeated'],'% on the chord',S['info']['fit'],'% silence',S['info']['quiet'],'%')
