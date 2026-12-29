const fs=require('fs'),{chromium}=require('playwright'),{song}=require('./writer.js');
// node render.js <style> <seed> <out>  then  python3 mix.py <out>  (needs numpy, ffmpeg)  and  python3 check.py <out>
const H=fs.readFileSync(__dirname+'/../../GOLDEN_GLOBE.html','utf8'),a0=H.indexOf('>',H.indexOf('id="ggs321c"'))+1,G=JSON.parse(H.slice(a0,H.indexOf('</script>',a0)));
const [,,id,seed,out]=process.argv,S=song(id,+seed);
const page=async({S,smp})=>{const sr=44100,W=24,B={},ALL=S.ev,TAIL=5;const dec=new OfflineAudioContext(1,1,sr);
 for(const i in smp){B[i]={};await Promise.all(Object.keys(smp[i]).map(async k=>B[i][k]=await dec.decodeAudioData(Uint8Array.from(atob(smp[i][k]),c=>c.charCodeAt(0)).buffer)))}
 const stems={};const LT=Math.ceil(sr*S.len),OUT={};
 for(let w0=0;w0<S.len;w0+=W){const LEN=Math.min(W+TAIL,S.len-w0),L=Math.ceil(sr*LEN);S={...S,ev:ALL.filter(e=>e.t>=w0&&e.t<w0+W).map(e=>({...e,t:e.t-w0}))};
 await Promise.all(['kick','drums','bass','back','pad','lead','fx'].map(async G0=>{const g=G0==='kick'?'drums':G0,E=S.ev.filter(e=>e.g===g&&(g!=='drums'||(e.i==='kick')===(G0==='kick')));if(!E.length)return;
  const ac=new OfflineAudioContext(2,L,sr),bus=ac.createGain(),duck=ac.createGain();let sd=7;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647*2-1;
  const nb=ac.createBuffer(1,sr*2,sr);{const d=nb.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=rnd()}
  bus.connect(duck);duck.connect(ac.destination);
  if(['bass','back','pad'].includes(g)){const a=g==='bass'?.45:g==='pad'?.5:.7;for(const e of S.ev)if(e.i==='kick'&&e.v>.6){duck.gain.setValueAtTime(1,Math.max(0,e.t-.004));duck.gain.linearRampToValueAtTime(a,e.t+.008);duck.gain.linearRampToValueAtTime(1,e.t+.15)}}
  // room, and for the lead an echo of three sixteenths
  const wetv={drums:G0==='kick'?0:.07,bass:0,back:.14,pad:.25,lead:.16,fx:.1}[g];if(wetv){const rv=ac.createConvolver(),w=ac.createGain(),ir=ac.createBuffer(2,sr*1.6,sr);for(let c=0;c<2;c++){const d=ir.getChannelData(c);for(let i=0;i<d.length;i++)d[i]=rnd()*Math.pow(1-i/d.length,3.5)}rv.buffer=ir;w.gain.value=wetv;duck.connect(rv);rv.connect(w);w.connect(ac.destination)}
  if(g==='lead'){const dl=ac.createDelay(2),fb=ac.createGain(),w=ac.createGain(),lp=ac.createBiquadFilter();dl.delayTime.value=60/S.bpm*.75;fb.gain.value=.3;w.gain.value=.2;lp.type='lowpass';lp.frequency.value=2600;bus.connect(dl);dl.connect(lp);lp.connect(fb);fb.connect(dl);lp.connect(w);w.connect(ac.destination)}
  const ends={};
  for(const e of E){const o=ac.createGain(),pan=ac.createStereoPanner(),t=e.t,f=440*2**((e.m-69)/12);pan.pan.value=e.p;o.connect(pan);pan.connect(bus);
   const osc=(type,fr,v,to)=>{const s=ac.createOscillator(),h=ac.createGain();s.type=type;s.frequency.setValueAtTime(fr,t);h.gain.value=v;s.connect(h);h.connect(to||o);return s};
   const env=(a,d,v)=>{o.gain.setValueAtTime(.0001,t);o.gain.linearRampToValueAtTime(v,t+a);o.gain.exponentialRampToValueAtTime(.0008,t+a+d)};
   const noise=(type,fr,Q)=>{const s=ac.createBufferSource(),b=ac.createBiquadFilter();s.buffer=nb;s.loop=true;b.type=type;b.frequency.value=fr;b.Q.value=Q;s.connect(b);b.connect(o);return[s,b]};
   if(e.i==='808'){const s=osc('sine',f*1.9,1),h=osc('triangle',f*1.9,.22);for(const x of[s,h]){x.frequency.exponentialRampToValueAtTime(f,t+.05);x.start(t);x.stop(t+e.d+.12)}o.gain.setValueAtTime(0,t);o.gain.linearRampToValueAtTime(e.v,t+.006);o.gain.setValueAtTime(e.v,t+e.d*.75);o.gain.linearRampToValueAtTime(0,t+e.d+.08);continue}
   if(e.i==='whistle'){const g0=e.lg?440*2**((e.lg-69)/12):f,lp=ac.createBiquadFilter(),vb=ac.createOscillator(),vg=ac.createGain();lp.type='lowpass';lp.frequency.value=2800;lp.connect(o);vb.frequency.value=5.4;vg.gain.setValueAtTime(0,t);vg.gain.linearRampToValueAtTime(f*.009,t+.3);vb.connect(vg);vb.start(t);vb.stop(t+e.d+.2);
     for(const[ty,k,v]of[['sawtooth',1,.3],['sine',2,.3],['square',1.004,.08]]){const s=osc(ty,g0*k,v,lp);s.frequency.exponentialRampToValueAtTime(f*k,t+.07);vg.connect(s.frequency);s.start(t);s.stop(t+e.d+.2)}
     o.gain.setValueAtTime(0,t);o.gain.linearRampToValueAtTime(e.v,t+.02);o.gain.setValueAtTime(e.v,t+e.d);o.gain.linearRampToValueAtTime(0,t+e.d+.09);continue}
   // the short voices: a synth pluck, a soft bell-piano and a wide chord hit
   if(e.i==='pluck'){const lp=ac.createBiquadFilter(),D=Math.min(.9,.28+e.d*.7);lp.type='lowpass';lp.Q.value=2;lp.frequency.setValueAtTime(Math.min(9000,f*11),t);lp.frequency.exponentialRampToValueAtTime(Math.max(500,f*1.8),t+.22);lp.connect(o);env(.003,D,e.v*.5);
     for(const[ty,k,v]of[['sawtooth',.996,.3],['sawtooth',1.004,.3],['square',1,.18],['sine',.5,.25]]){const s=osc(ty,f*k,v,lp);s.start(t);s.stop(t+D+.05)}continue}
   if(e.i==='fm'){const D=.5+Math.min(1.1,e.d*1.2),c=ac.createOscillator();env(.003,D,e.v*.5);c.frequency.value=f;c.connect(o);for(const[k,x,q]of[[1,1.6,.5],[3,1.1,.12]]){const m=ac.createOscillator(),g1=ac.createGain();m.frequency.value=f*k;g1.gain.setValueAtTime(f*x,t);g1.gain.exponentialRampToValueAtTime(f*.02,t+q);m.connect(g1);g1.connect(c.frequency);m.start(t);m.stop(t+D+.05)}c.start(t);c.stop(t+D+.05);continue}
   if(e.i==='stab'){const lp=ac.createBiquadFilter(),D=.12+e.d;lp.type='lowpass';lp.frequency.setValueAtTime(5200,t);lp.frequency.exponentialRampToValueAtTime(1400,t+D);lp.connect(o);o.gain.setValueAtTime(0,t);o.gain.linearRampToValueAtTime(e.v*.4,t+.006);o.gain.setValueAtTime(e.v*.4,t+e.d*.7);o.gain.exponentialRampToValueAtTime(.001,t+D);
     for(const k of[.991,.996,1,1.004,1.009]){const s=osc('sawtooth',f*k,.2,lp);s.start(t);s.stop(t+D+.02)}continue}
   if(e.i==='bell'){env(.001,.09,e.v);for(const k of[562,845]){const s=osc('square',k,.5);s.start(t);s.stop(t+.12)}continue}
   if(e.i==='conga'){const b=e.m?330:215;env(.002,.2,e.v);const s=osc('sine',b*1.25,1);s.frequency.exponentialRampToValueAtTime(b,t+.03);s.start(t);s.stop(t+.25);continue}
   if(e.i==='shaker'){env(.012,.05,e.v);const[s]=noise('highpass',6500,.7);s.start(t,(t*7)%1);s.stop(t+.09);continue}
   if(e.i==='crackle'){o.gain.value=e.v*.012;const[s]=noise('bandpass',1800,.4);s.start(t,0);s.stop(t+e.d);continue}
   if(e.i==='riser'){o.gain.setValueAtTime(.0005,t);o.gain.exponentialRampToValueAtTime(e.v*.2,t+e.d);o.gain.linearRampToValueAtTime(0,t+e.d+.04);const[s,b]=noise('bandpass',500,1.2);b.frequency.setValueAtTime(500,t);b.frequency.exponentialRampToValueAtTime(7000,t+e.d);s.start(t);s.stop(t+e.d+.06);continue}
   const src=ac.createBufferSource();src.connect(o);
   if(g==='drums'){src.buffer=B.drum[e.i];o.gain.value=e.v;src.start(t);if(e.i==='kick'){const h=ac.createGain(),s=ac.createOscillator();s.frequency.setValueAtTime(120,t);s.frequency.exponentialRampToValueAtTime(48,t+.07);h.gain.setValueAtTime(e.v*.5,t);h.gain.exponentialRampToValueAtTime(.001,t+.2);s.connect(h);h.connect(bus);s.start(t);s.stop(t+.21)}continue}
   const set=e.i==='hey'?B.choir_aahs:B[e.i];let k;for(const x in set)if(k===undefined||Math.abs(x-e.m)<Math.abs(k-e.m))k=+x;src.buffer=set[k];src.playbackRate.value=2**((e.m-k)/12);
   // winds and strings speak late: skip into the sample until it sounds
   const d=src.buffer.getChannelData(0);let pk=0,j=0;for(let i=0;i<sr*.3;i+=4)pk=Math.max(pk,Math.abs(d[i]));while(Math.abs(d[j])<pk*(g==='pad'?.05:.3))j++;const off=Math.max(0,j/sr-.012);
   const e2=t+Math.min(e.d,2.9);o.gain.setValueAtTime(0,t);o.gain.linearRampToValueAtTime(e.v,t+.006);o.gain.setValueAtTime(e.v,e2);o.gain.exponentialRampToValueAtTime(.001,e2+(g==='bass'?.05:.14));src.start(t,off);src.stop(e2+.16)}
  const b=await ac.startRendering(),x=b.getChannelData(0),y=b.getChannelData(1),o0=Math.round(w0*sr),f=OUT[G0]??=new Float32Array(LT*2);for(let i=0;i<L&&o0+i<LT;i++){f[2*(o0+i)]+=x[i];f[2*(o0+i)+1]+=y[i]}}));}
 for(const G0 in OUT){const u=new Uint8Array(OUT[G0].buffer);let z='';for(let i=0;i<u.length;i+=32768)z+=String.fromCharCode(...u.subarray(i,i+32768));stems[G0]=btoa(z)}
 return stems};
(async()=>{const br=await chromium.launch(),p=await br.newPage(),need=[...new Set(S.ev.map(e=>e.i==='hey'?'choir_aahs':e.i))].filter(i=>G[i]);const smp={drum:G.drum};need.forEach(i=>smp[i]=G[i]);
 const st=await p.evaluate(page,{S,smp});for(const g in st)fs.writeFileSync(`${out}.${g}.f32`,Buffer.from(st[g],'base64'));fs.writeFileSync(out+'.json',JSON.stringify(S));await br.close()})();
