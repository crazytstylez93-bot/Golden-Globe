// The second songwriter: hooks first, one identity per style. Pure composition: song(style, seed) -> events in seconds.
// What the hits do (docs/HIT_SONGS.md) stands in AIM; every melody is the best of many tries against it.
const MIN=[0,2,3,5,7,8,10],DOR=[0,2,3,5,7,9,10],HAR=[0,2,3,5,7,8,11],PHD=[0,1,4,5,7,8,10],MAJ=[0,2,4,5,7,9,11];
const rng=s=>()=>{s=(s+0x6D2B79F5)|0;let t=Math.imul(s^s>>>15,1|s);t^=t+Math.imul(t^t>>>7,61|t);return((t^t>>>14)>>>0)/4294967296};
// loops: a bar a word, a comma splits the bar; 1-7 = degree, h/d/m/M = harmonic, dorian, minor, major scale for that chord. bass: [step, chord interval in scale steps, length]; cells and ends: steps in a bar
// open: how a song may start (the seed picks): cold = the whole band with the hook, beat = drums and bass, tune = the hook over chords and claps, stabs = chord hits, riff = one instrument
// form: I intro, V verse, P pre-chorus, H hook, B bridge, S solo, E end. sing: the verse has a tune of its own; without it the verse leaves room for a rapper
const ST={
 boom:{name:'Boom bap',bpm:91,key:50,sw:.1,sc:MIN,form:'I4 V8 H8 V8 H8 B4 H8 E1',loops:{H:['1 6 4,1 5h','1 4 6,7 1,5h','1 6,7 1 4,5h'],V:['1 1 4 5h','1 6 1 5h'],B:['4 1 6 5h']},ans:['fm',.6],open:['riff','beat','tune'],
  drums:{k:['9.....7.8.7.....','9.....7.8.7..5..'],s:['....9..2....9..3','....9..2.2..9...'],h:['7.4.6.4.7.4.6.45'],clap:0},
  bass:['acoustic_bass',[[0,0,3],[3,0,2],[6,4,2],[8,7,2],[10,0,4]],'walk'],
  keys:['electric_piano_1',[[0,5],[6,1],[10,4]],55,.75],riff:['acoustic_grand_piano',[[0,7],[3,9],[6,8],[8,7],[11,4],[14,6]],.5],
  lead:['electric_guitar_clean',63,1],dbl:['fm',12,.4],pad:['string_ensemble_1',.4],noise:1,
  cells:[[0,3,6,8,10],[0,2,3,6,10],[2,3,6,8,11],[0,3,4,7,10,12]],ends:[[0,3,6,8],[0,2,4,8],[0,3,8]]},
 gfunk:{name:'G-funk',bpm:95,key:48,sw:.1,sc:DOR,form:'I4 H8 V8 P4 H8 B4 H8 E1',loops:{H:['1 1,4 1 4,5m','1 4 1,7m 4'],V:['1 1 4 1'],P:['4 5m 4 5m,7m'],B:['6m 7m 6m 5m']},ans:['electric_guitar_clean',.55],open:['cold','beat'],
  drums:{k:['9.....5.8.8.....','9..6....8.8...6.'],s:['....9.......9...','....9.......9..4'],h:['6.4.6.4.6.4.6.4.'],oh:'..............5.',clap:.6,bell:'6...4.4...4.4...'},
  bass:['synth_bass_1',[[0,0,3],[3,7,1],[4,0,1],[6,6,2],[8,4,2],[11,6,1],[12,7,2],[14,4,2]],'walk'],
  keys:['electric_piano_1',[[2,2],[7,1],[10,3]],55,.8],riff:['electric_guitar_clean',[[2,7],[3,7],[6,9],[10,7],[11,7],[14,11]],.45],
  lead:['pluck',70,1],dbl:['whistle',12,.28],pad:['pad_2_warm',.6],
  cells:[[0,4,6,8,12],[0,3,4,8,10,12],[0,2,6,8,12],[0,4,7,8,11]],ends:[[0,4,8],[0,2,4,8],[0,3,6,8]]},
 pop:{name:'Pop rap',bpm:112,key:45,sw:0,sc:MIN,form:'I4 V8 P4 H8 V8 P4 H8 B4 H8 E1',lift:2,sing:1,loops:{H:['6 7 1,3 7','1 6 3,7 7','4,1 7 6 1,7'],V:['1 6 3 7','1 1 6 7'],P:['4 6 4 5h'],B:['6 3 4 7']},ans:['electric_guitar_clean',.6],open:['cold','tune','stabs'],
  drums:{k:['9.....8...8.....','9.....8...8..7..'],s:['....9.......9...','....9.......9.3.'],h:['5.8.5.8.5.8.5.84'],clap:1,shk:1},
  bass:['synth_bass_1',[[0,0,2],[3,0,1],[6,0,2],[8,7,1],[10,4,2],[14,6,2]],'drop'],
  keys:['synth_brass_1',[[0,2],[3,2],[6,3]],55,.6],riff:['electric_guitar_clean',[[0,7],[2,9],[4,11],[6,9],[8,7],[10,11],[12,9],[14,8]],.5],
  lead:['marimba',69,1.2],dbl:['lead_2_sawtooth',0,.55],pad:['string_ensemble_1',.5],
  cells:[[0,2,4,7,8,10],[0,3,6,8,10,12],[2,4,6,8,10,14],[0,2,3,6,8,10]],ends:[[0,2,4,8],[0,3,6,8],[0,3,6,8,12]]},
 chicano:{name:'Chicano rap',bpm:90,key:52,sw:.08,sc:MIN,form:'I2 V8 P4 H8 V8 H8 B4 H8 E1',sing:1,loops:{H:['1 4 1,5h 1','4 1 5h 1','1,7 6 4,5h 1'],V:['1 4 5h 1','1 1 4 5h'],P:['6 7 6 5h'],B:['4 1 6 5h']},ans:['fm',.6],open:['riff','cold'],
  drums:{k:['9..6..7.8.......','9..6..7.8.6...5.'],s:['....9.......9...','....9..3....9.33'],h:['6.4.6.446.4.6.4.'],clap:.5,shk:1},
  bass:['electric_bass_finger',[[0,0,3],[3,4,2],[6,7,2],[8,0,3],[11,4,1],[12,6,2]],'walk'],
  keys:['acoustic_guitar_nylon',[[0,3],[3,2],[6,2],[10,2],[12,3]],52,.8],riff:['acoustic_guitar_nylon',[[0,7],[2,9],[3,11],[5,9],[6,8],[8,9],[10,11],[11,9],[14,8]],.6],
  lead:['acoustic_guitar_nylon',67,1],dbl:['third',0,.75],pad:['string_ensemble_1',.45],
  cells:[[0,3,6,8,11],[0,2,3,6,8,12],[0,3,4,6,10,12],[2,3,6,8,10,12]],ends:[[0,3,6,8],[0,2,4,8],[0,3,8]]},
 miami:{name:'Miami party rap',bpm:122,key:45,sw:0,sc:MIN,form:'I4 P4 H8 V8 P4 H8 B4 H8 E1',loops:{H:['1,7 6 1,7 5h','1 7 6,7 1','6 7 1 1,5h'],V:['1 1 7 7','1 1 6 5h'],P:['4 4 5h 5h'],B:['6 7 6 5h']},ans:['acoustic_grand_piano',.8],open:['beat','stabs','cold'],
  drums:{k:['9...9...9...9...'],s:['....7.......7...','....7.......7.46'],h:['3.6.3.6.3.6.3.64'],oh:'..7...7...7...7.',clap:1,bell:'8...6.7.8...6.76',cong:'..5...78..5...78'},
  bass:['synth_bass_1',[[0,0,3],[3,4,2],[6,7,3],[11,4,1],[12,7,3]],'tumb'],
  keys:['stab',[[0,1.5],[3,1.5],[6,2]],57,.75],riff:['acoustic_grand_piano',[[0,7],[2,9],[3,11],[5,7],[6,9],[8,11],[10,7],[11,9],[13,11],[14,9]],.7],
  lead:['pluck',69,1],dbl:['marimba',0,.8],pad:['pad_2_warm',.4],hey:'....8.......8.8.',
  cells:[[0,3,6,8,10],[0,2,3,6,8,11],[0,3,6,7,10,12],[2,3,6,8,11,14]],ends:[[0,3,6,8],[0,2,3,6],[0,3,6,8,12]]},
 anthem:{name:'Bilingual anthem',bpm:98,key:47,sw:0,sc:MIN,form:'I2 V8 P4 H8 V8 P4 H8 B4 H8 E1',lift:2,sing:1,loops:{H:['1 6 3,7 7','6 7 1 1,7','6,7 1 6 7'],V:['1 6 3 7','1 3 6 7'],P:['4 6 7 5h'],B:['6 1 3 7']},ans:['acoustic_guitar_nylon',.8],open:['beat','tune'],
  drums:{k:['9...8...9...8...'],s:['...8..7....8..7.','...8..7....8..77'],h:['5.4.5.4.5.4.5.4.'],clap:.5,shk:1,cong:'......4.......46'},
  bass:['808',[[0,0,3],[3,0,3],[6,0,2],[8,4,3],[11,0,3]],'drop'],
  keys:['acoustic_guitar_nylon',[[0,2],[3,2],[6,3],[11,2],[14,2]],54,.85],riff:['acoustic_guitar_nylon',[[0,7],[3,11],[6,9],[8,7],[11,9],[14,8]],.6],
  lead:['fm',69,1.1],dbl:['acoustic_guitar_nylon',0,.8],pad:['choir_aahs',.45],
  cells:[[0,3,6,8,11],[0,3,4,6,8,11],[0,3,6,8,10,14],[0,2,3,6,11]],ends:[[0,3,6,8],[0,3,8],[0,3,6,8,11]]},
 // a corrido sways: one bar here is two bars of 3/4 (24 steps); no drums, the requinto answers the singer
 corrido:{name:'Corrido',bpm:138,n:24,key:45,sw:0,sc:MAJ,form:'I4 V8 H8 S4 V8 H8 E1',sing:1,loops:{H:['4 1 5 1','1 4,5 1,6 5,1','6 4 1 5,1'],V:['1 5 5 1','1 1,4 5 1'],S:['1 4 5 1']},ans:['accordion',.6],open:['cold','riff'],
  bass:['acoustic_bass',[[0,0,5],[8,2,3],[12,4,5],[18,2,2],[20,0,3]],'walk'],
  keys:['acoustic_guitar_steel',[[4,2],[8,2],[16,2],[20,2]],52,.8],riff:['acoustic_guitar_nylon',[[0,7],[2,9],[4,11],[6,14],[8,11],[10,9],[12,11],[14,9],[16,8],[18,9],[20,7]],.7],
  lead:['acoustic_guitar_nylon',69,1],dbl:['third',0,.8],pad:['tango_accordion',.35],
  cells:[[0,4,6,8,12,16],[2,4,6,8,12,14,16],[0,4,8,10,12,16],[4,6,8,12,16,18]],ends:[[0,4,8,12],[0,2,4,8,12],[0,4,6,8]]}};
const AIM={same:.33,leap:.12,range:11,quiet:.18,fit:.7};
// which bar says what: the rhythm comes back in about half the bars, never in all
const FORMS=['aabcaabd','abacabad','abacabde','abcaabde'];
function song(id,seed){const S0=ST[id],r=rng(seed),pick=a=>a[Math.floor(r()*a.length)],n=S0.n||16,half=n/2;
 const mv=Math.floor(r()*5)-2,S={...S0,key:S0.key+mv,bpm:S0.bpm+Math.floor(r()*7)-3,lead:[S0.lead[0],S0.lead[1]+mv,S0.lead[2]]},q=60/S.bpm,st=q/4;
 const SC={h:HAR,d:DOR,m:MIN,M:MAJ},LP={};for(const k in S.loops)LP[k]=pick(S.loops[k]).split(' ').map(b=>b.split(',').map(w=>[w[0]-1,SC[w[1]]||S.sc]));LP.I=LP.S=LP.S||LP.V;const open=S.open[seed%S.open.length];LP.I=open==='cold'||open==='tune'?LP.H:LP.V;LP.E=[[[0,S.sc]]];
 const at=(k,b,p)=>{const B=LP[k][b%LP[k].length];return B[Math.min(B.length-1,Math.floor(p/(n/B.length)))]};
 const deg=(d,sc)=>S.key+12*Math.floor(d/7)+sc[((d%7)+7)%7],mod=x=>((x%12)+12)%12;
 const tri=c=>[0,2,4].map(x=>mod(deg(c[0]+x,c[1]))),inCh=(m,c)=>tri(c).includes(mod(m));
 const scOf=c=>new Set(c[1].map(x=>mod(x+S.key)));
 const near=(m,L)=>L.reduce((a,b)=>Math.abs(b-m)<Math.abs(a-m)?b:a);
 const span=(lo,hi,f)=>{const o=[];for(let m=lo;m<=hi;m++)if(f(m))o.push(m);return o};
 const heavy=(p,l)=>p%half===0||l>=4;
 // a melody of its own: motifs live in the key, not in the chord; a chord only corrects what would be sour, so some strong notes lean and fall
 const tune=(o)=>{const lo=o.mid-8,hi=o.mid+8,home=span(lo,hi,m=>scOf([0,S.sc]).has(mod(m)));
  const walk=(k,from)=>{let j=home.indexOf(near(from,home)),l=0;return Array.from({length:k},(_,i)=>{if(i){const x=r();l=Math.abs(l)>2?-Math.sign(l):x<.33?0:x<.74?(r()<.5?1:-1):x<.86?(r()<.5?2:-2):(r()<.6?1:-1)*(3+Math.floor(r()*3));j=Math.max(0,Math.min(home.length-1,j+l))}return home[j]})};
  const fitTo=(cell,ms,b,cap)=>cell.map((p,i)=>{const l=Math.min((cell[i+1]??n)-p,cap),c=at(o.k,b,p),s=scOf(c);let m=ms[i];if(!s.has(mod(m)))m=near(m,span(m-3,m+3,x=>s.has(mod(x))));
   if(heavy(p,l)&&!inCh(m,c)&&tri(c).some(x=>[1,11].includes(mod(m-x))))m=near(m,span(m-4,m+4,x=>inCh(x,c)));return[p,m,l]});
  const make=()=>{const f=pick(o.forms),A=pick(S.cells),rest=[...S.ends].sort(()=>r()-.5),M={};let last=o.mid+Math.floor(r()*7)-3;
   for(const x of new Set(f)){const cell=x==='a'?A:x==='c'&&r()<.5?[...A.slice(0,-2),pick(S.ends).at(-1)].filter((p,i,L)=>!i||p>L[i-1]):x==='b'?rest[0]:x==='c'?rest[1]:x==='d'?rest[2]:pick(S.ends);M[x]=[cell,walk(cell.length,x==='a'?last:o.mid+Math.floor(r()*9)-4)]}
   const bars=[...f].map((x,b)=>fitTo(...M[x],b,x==='a'?6:4+(half>8?4:0)));
   if(o.home){const L=bars.at(-1),e=L.at(-1);e[1]=near(e[1]-1,span(lo,hi,m=>mod(m-S.key)===0&&inCh(m,at(o.k,bars.length-1,e[0]))||mod(m-S.key)!==0&&!inCh(S.key,at(o.k,bars.length-1,e[0]))&&inCh(m,at(o.k,bars.length-1,e[0]))));e[2]=6}
   if(o.climb){bars.forEach((L,b)=>L.forEach(e=>{const c=at(o.k,b,e[0]),s=scOf(c);e[1]=near(e[1]+2*b-3,span(lo-4,hi+4,m=>heavy(e[0],e[2])?inCh(m,c):s.has(mod(m))))}))}
   return{f,A,bars}};
  const stat=h=>{const N=h.bars.flatMap((b,i)=>b.map(([p,m,l])=>[i*n+p,m,l,i])),iv=N.slice(1).map((x,i)=>x[1]-N[i][1]),ms=N.map(x=>x[1]),H=N.filter(x=>heavy(x[0]%n,x[2])),off=H.filter(x=>!inCh(x[1],at(o.k,x[3],x[0]%n)));
   return{N,iv,ms,same:iv.filter(d=>!d).length/iv.length,leap:iv.filter(d=>Math.abs(d)>4).length/iv.length,huge:iv.filter(d=>Math.abs(d)>9).length,range:Math.max(...ms)-Math.min(...ms),quiet:1-N.reduce((a,x)=>a+x[2],0)/(h.bars.length*n),fit:1-off.length/H.length,loose:off.filter(x=>{const y=N[N.indexOf(x)+1];return!y||Math.abs(y[1]-x[1])>2}).length}};
  const score=h=>{const a=stat(h),G={...AIM,...o.aim};let s=0;s-=Math.abs(a.same-G.same)*16+Math.abs(a.leap-G.leap)*22+Math.abs(a.range-G.range)*.7+Math.abs(a.quiet-G.quiet)*20+Math.max(0,G.quiet-.05-a.quiet)*60+Math.abs(a.fit-G.fit)*12+a.huge*3+a.loose*1.6;
   const top=Math.max(...a.ms);s-=Math.abs(a.ms.filter(m=>m===top).length/a.ms.length-.08)*10;
   for(let i=1;i<a.iv.length;i++)if(Math.abs(a.iv[i-1])>4&&a.iv[i]*a.iv[i-1]>0)s-=1.5;
   let run=0;for(const d of a.iv){run=d?0:run+1;if(run>3)s-=1.5}
   s-=Math.abs(a.ms.reduce((x,y)=>x+y,0)/a.ms.length-o.mid)*.3;s+=new Set(h.bars[0].map(x=>x[1])).size>=3?1.5:-3;if(o.unlike&&o.unlike.join()===h.A.join())s-=4;return s};
  let best,bs=-1e9;for(let i=0;i<o.tries;i++){const h=make(),s=score(h);if(s>bs){bs=s;best=h}}return{...best,score:bs,stat:stat(best)}};
 const hook=tune({k:'H',mid:S.lead[1],forms:FORMS,home:1,tries:1500});
 const verse=tune({k:'V',mid:S.lead[1]-5,forms:['abacabad','abacabde'],aim:{range:7,leap:.05,same:.42,quiet:.25,fit:.75},unlike:hook.A,tries:400});
 const pre=LP.P&&tune({k:'P',mid:S.lead[1]-3,forms:['aaaa'],climb:1,aim:{fit:1,quiet:.2,range:9},unlike:hook.A,tries:200});
 const ev=[],secs=[],hum=()=>(r()-.5)*.012;
 const T=(bar,p)=>.15+(bar*n+p)*st+(p%2>=1?st*S.sw*2:0);
 const add=(g,i,m,bar,p,len,v,pan=0,x={})=>ev.push({g,i,m,t:Math.max(.02,T(bar,p)+(g==='drums'?hum()*.4:hum())),d:len*st*.94,v:v*(1+(r()-.5)*.12),p:pan,...x});
 const NAME={I:'Intro',V:'Verse',P:'Pre',H:'Hook',B:'Bridge',S:'Solo',E:'End'},F=S.form.split(' ').map(x=>[x[0],+x.slice(1)]),hooks=F.filter(x=>x[0]==='H').length,D=S.drums||{k:['.'],s:['.'],h:['.']};let bar=0,hk=0,liftAt=1e9;
 const turn=[pick([[0,2,4],[4,2,0],[2,4,7],[7,4,2]]),pick([[0,1,2],[0,2,3],[0,2,4]])];
 F.forEach(([k,N],fi)=>{const next=F[fi+1]?.[0];secs.push([+(T(bar,0)).toFixed(2),NAME[k]]);if(k==='H'){hk++;if(hk===hooks&&S.lift)liftAt=T(bar,0)-.03}
  for(let b=0;b<N;b++,bar++){const c0=at(k,b,0),last=b===N-1,C=LP[k][b%LP[k].length],cut2=C.length>1,full=hk===hooks||hk===2,big=k==='H'&&hk===hooks,I=k==='I'?open:'',like=I==='cold'?'H':k;
   const tone=(x,o,p)=>{const c=at(k,b,p);return deg(c[0]+x,c[1])+o},toward=next==='H',drop=last&&toward,V=c=>c==='.'||c===undefined?0:+c/9;
   if(k==='E'){[0,2,4,7].forEach((x,i)=>add('back',/brass|stab/.test(S.keys[0])?S.riff[0]:S.keys[0],near(60+i*3,[0,12,24,36].map(o=>deg(x,S.sc)-12+o)),bar,i*.15,14,.8));
    add('bass',S.bass[0],lowB(deg(0,S.sc)),bar,0,10,1);if(S.drums){add('drums','kick',0,bar,0,1,1);add('drums','crash',0,bar,0,1,.35)}add('lead',S.lead[0],near(S.lead[1],[0,12,24,36,48].map(o=>deg(0,S.sc)-12+o)),bar,0,10,.9);continue}
   // drums: verse dry, pre-chorus builds, bridge almost none, and everything stops for half a bar before a hook
   if(S.drums&&(I!=='riff'||b>=2))for(let p=0;p<16;p++){const cut=drop&&p>=8,two=b%2,quiet=k==='B',build=k==='P';
     let kk=V(D.k[two%D.k.length][p]),ss=V(D.s[(b%4===3?1:0)%D.s.length][p]),hh=V(D.h[0][p]);
     if(quiet){kk=p===0?.8:0;ss=0;hh=p%4===0?.4:0}
     if(I==='tune'){kk=0;hh=b>=N/2?hh:0}if(I==='stabs'){kk=p===0||p===6?.9:0;ss=0;hh=b>=N/2&&p%2===0?.4:0}
     if(build){kk=p%4===0?.9:0;ss=b>=2&&(p%(b===3?2:4)===(b===3?0:2))?.3+.05*p/2:p===12?.7:0}
     if(kk&&!cut)add('drums','kick',0,bar,p,1,kk);
     if(ss&&!cut){add('drums','snare',0,bar,p,1,ss*(D.clap===1?.35:.75));if(D.clap&&ss>.6)add('drums','snare3',0,bar,p,1,ss*.6*D.clap,.05)}
     if(hh&&!cut&&!(k==='V'&&b<4&&p%4===2&&D.k.length===1))add('drums','hatClosed',0,bar,p,1,hh*.42,.25);
     if(like==='H'&&!cut){if(D.oh&&V(D.oh[p]))add('drums','hatOpen',0,bar,p,1,V(D.oh[p])*.28,.25);if(!D.oh&&big&&p%4===2)add('drums','hatOpen',0,bar,p,1,.16,.25);if(D.bell&&V(D.bell[p]))add('drums','bell',0,bar,p,1,V(D.bell[p])*.13,-.4);if(D.shk)add('drums','shaker',0,bar,p,1,(p%4===2?.11:p%2?.035:.06),-.35)}
     if(D.cong&&V(D.cong[p])&&!cut&&!quiet&&I!=='tune')add('drums','conga',V(D.cong[p])>.8?1:0,bar,p,1,V(D.cong[p])*.4,-.3);
     if(S.hey&&V(S.hey[p])&&k==='H'&&b%4===3)add('lead','hey',S.key+12,bar,p,1.5,.5);
     if(drop&&p>=13)add('drums','snare',0,bar,p,1,.25+.12*(p-12));}
   if(S.drums&&b===0&&(k==='H'||k==='B'||I==='cold'||I==='stabs'))add('drums','crash',0,bar,0,1,k!=='B'?.38:.25,-.2);
   if(S.drums&&last&&(k==='P'||k==='B'||drop))add('fx','riser',0,bar,0,16,.5);
   if(S.noise)add('fx','crackle',0,bar,0,17,.5);
   // bass: the style's own figure, long notes in the pre-chorus and the bridge, and a way into the next round every fourth bar
   if((k!=='I'||I==='cold'||I==='beat'||I==='stabs')&&!(drop&&k==='V')){const root=p=>lowB(tone(0,0,p));
     if(k==='P'||k==='B'||I==='stabs'){C.forEach((c,i)=>{const p=i*n/C.length,l=n/C.length;if(k==='P'&&!drop)for(let x=0;x<l;x+=4)add('bass',S.bass[0],root(p),bar,p+x,3,x?.95:1.1);else add('bass',S.bass[0],root(p),bar,p,drop?Math.min(l,half):l*.95,.9)})}
     else{const run=b%4===3&&!cut2,B=S.bass[1].filter(([p])=>!(run&&p>=half)&&!(cut2&&p>=half-1&&p<=half+1)&&!(drop&&p>=half));if(cut2&&!drop)B.push([half,0,3]);
      for(const[p,x,l]of B){const c=at(k,b,p);add('bass',S.bass[0],root(p)+deg(c[0]+x,c[1])-deg(c[0],c[1]),bar,p,p<half&&cut2?Math.min(l,half-p):l,p%half===0?1:.86)}
      if(run&&!drop){const nx=at(k,b+1,0),to=lowB(deg(nx[0],nx[1])),sc=scOf(c0),up=S.bass[2]==='walk'&&b%8===7,L=[];let m=to;while(L.length<4){m+=up?-1:1;if(sc.has(mod(m)))L.push(m)}L.reverse();
       const R=n===24?[12,16,18,20]:S.bass[2]==='tumb'?[8,10,11,14]:[8,10,12,14];R.forEach((p,i)=>add('bass',S.bass[0],L[i],bar,p,(R[i+1]??n)-p,.92))}}}
   // chords
   const vo=p=>[0,2,4,S.sw?6:7].map(x=>{let m=tone(x,0,p);while(m<S.keys[2])m+=12;while(m>=S.keys[2]+12)m-=12;return m});
   if(k==='B')C.forEach((c,i)=>vo(i*n/C.length).forEach((m,j)=>add('back',S.keys[0],m,bar,i*n/C.length+j*.12,/brass|stab/.test(S.keys[0])?3:n/C.length,S.keys[3]*.9,-.25)));
   else if(like==='H'||k==='P'||k==='S'||I==='tune'||I==='stabs'||I==='beat'&&b>=N/2||n===24&&k!=='I'||k==='V'&&b>=4&&!drop){const K=S.keys[1].filter(([p])=>!(drop&&p>=half));if(cut2&&!K.some(([p])=>p>=half&&p<half+4)&&!drop)K.push([half,2]);for(const[p,l]of K)vo(p).forEach((m,i)=>add('back',S.keys[0],m,bar,p+i*(n===24?.12:.04),cut2&&p<half?Math.min(l,half-p):l,S.keys[3]*(p?.8:1)*(k==='P'?.9+.1*b:k==='V'?.75:1),-.25))}
   // the riff is the voice of the style: it opens the song, carries the verse and comes back under the last hooks
   if(I==='riff'||I==='beat'&&b>=N/2||I==='cold'&&n!==24||k==='S'||k==='P'||k==='V'&&(!S.sing||b%4===3)||k==='H'&&hk>1&&n!==24)for(const[p,x]of S.riff[1]){if(drop&&p>=half)continue;let m=tone(x-7,12,p);while(m<57)m+=12;while(m>76)m-=12;add('back',S.riff[0],m,bar,p,3,S.riff[2]*(k==='H'?.6:k==='V'?1.6:k==='S'?1.7:k==='P'?1.1+.2*b:I==='riff'?2.6:I==='cold'?.7:1.5)*(p%4?.85:1),.3)}
   if(('HBP'.includes(k)||I==='cold'||I==='tune')&&!(k==='P'&&b<2))C.forEach((c,i)=>[0,2,4].forEach(x=>{let m=tone(x,0,i*n/C.length);while(m<60)m+=12;while(m>=72)m-=12;add('pad',S.pad[0],m,bar,i*n/C.length,(drop?half:n)/C.length-.5,S.pad[1]*(k==='B'?1.3:1))}));
   // the tune
   const say=(L,v,two)=>L.forEach(([p,m,l],i)=>{if(drop&&p>=half+2)return;add('lead',S.lead[0],m,bar,p,Math.min(l,S.lead[0]==='marimba'?4:l),v*(p%4?.9:1),.05,{lg:i?L[i-1][1]:0});
     if(two){const c=at(k,b,p),G=span(m-12,m,x=>scOf(c).has(mod(x)));if(S.dbl[0]==='third')add('lead',S.lead[0],G.at(-3)??m,bar,p,l,v*S.dbl[2],-.25);else add('lead',S.dbl[0],m+S.dbl[1],bar,p,l,v*S.dbl[2],-.15);
      if(big&&S.dbl[0]!=='third'&&heavy(p,l))add('lead',S.lead[0],G.at(-3)??m,bar,p,l,v*.38,.3)}});
   if(k==='H')say(hook.bars[b%8],1,hk>1||b>=4);
   if(k==='V'){if(S.sing)say(verse.bars[b%8],.62);else if(b%2&&!drop)say(verse.bars[b%8].filter(x=>x[0]>=6),.5)}
   if(k==='P')say(pre.bars[b%4],.72+.09*b);
   if(k==='B'){const L=hook.bars[b%8];C.forEach((c,i)=>{const p=i*n/C.length;if(drop&&i)return;const m=near(L[0][1]-2+b,span(S.lead[1]-9,S.lead[1]+9,x=>inCh(x,c)));add('lead',S.ans[0],m,bar,p,Math.min(12,n/C.length-1),.75,.05)})}
   if(I==='riff'&&b>=2&&!drop)say(hook.bars[b%8],.5);
   if(I==='cold'||I==='tune')say(hook.bars[b%8],I==='cold'?.95:.8,I==='cold');
   // where the singer breathes, another instrument answers
   const L=k==='H'?hook.bars[b%8]:k==='V'&&S.sing?verse.bars[b%8]:null;
   if(L&&!drop){const e=L.at(-1),g=Math.ceil(e[0]+e[2]);if(n-g>=3){const P=n===24?Array.from({length:Math.min(6,Math.floor((n-g)/2)+0)},(_,i)=>g+i*2):turn[1].map(x=>n-1-turn[1][2]+x).filter(p=>p>=g);
     P.forEach((p,i)=>{const c=at(k,b,p);let m;if(n===24){const sc=span(62,86,x=>scOf(c).has(mod(x))),e0=sc.indexOf(near(turn[0][0]>2?79:69,span(62,86,x=>inCh(x,c)))),j=e0+(P.length-1-i)*(turn[0][0]>2?-1:1);m=sc[Math.max(0,Math.min(sc.length-1,j))]}else{m=tone(turn[0][i%3],12,p);while(m<62)m+=12;while(m>81)m-=12}
      add('back',S.ans[0],m,bar,p,2.5,S.ans[1]*(k==='H'?1.5:1.1),.4,{a:1})})}}
  }});
 if(liftAt<1e8)for(const e of ev)if(e.t>=liftAt&&e.g!=='drums'&&e.g!=='fx'){e.m+=S.lift;if(e.lg)e.lg+=S.lift}
 function lowB(m){while(m<33)m+=12;while(m>=45)m-=12;return m}
 // the arranger: a backing note that rubs a semitone against a held melody note is left out
 const LD=ev.filter(e=>e.g==='lead'&&e.i!=='hey'&&e.d>1.7*st);
 for(let i=ev.length;i--;){const b=ev[i];if(b.g!=='back'&&b.g!=='pad')continue;if(LD.some(e=>[1,11].includes(mod(b.m-e.m))&&Math.min(b.t+b.d,e.t+e.d)-Math.max(b.t,e.t)>(b.g==='pad'?2.5:.8)*st))ev.splice(i,1)}
 for(let i=ev.length;i--;){const b=ev[i];if(b.g!=='bass'||b.d>5*st)continue;const p=Math.round((b.t-.15)/st)%n;if(p%half===0)continue;if(LD.some(e=>[1,11].includes(mod(b.m-e.m))&&Math.min(b.t+b.d,e.t+e.d)-Math.max(b.t,e.t)>.8*st))ev.splice(i,1)}
 const R=hook.bars.map(b=>b.map(x=>x[0]).join()),pc=x=>Math.round(100*x),a=hook.stat;
 return{name:S.name,bpm:S.bpm,bar:n*st,open,ev:ev.sort((a,b)=>a.t-b.t),secs,len:T(bar,0)+1.6,info:{form:hook.f,score:+hook.score.toFixed(1),repeated:pc(a.same),leaps:pc(a.leap),range:a.range,quiet:pc(a.quiet),fit:pc(a.fit),rhythm:pc(R.slice(1).filter((x,i)=>R.slice(0,i+1).includes(x)).length/7),loop:LP.H.map(b=>b.map(c=>c[0]+1).join(',')).join(' '),
  hook:hook.bars.map(b=>b.map(x=>x[1]).join(' ')).join(' | '),mel:a.N.map(x=>[x[0]/4,x[2]/4,x[1]]),ch:hook.bars.flatMap((_,b)=>LP.H[b%LP.H.length].map((c,i,C)=>[(b*n+i*n/C.length)/4,n/C.length/4,mod(deg(c[0],c[1])),tri(c)])),key:mod(S.key),n:n*2}}}
if(typeof module!=='undefined')module.exports={song,ST};
