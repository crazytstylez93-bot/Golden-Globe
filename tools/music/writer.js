// The second songwriter: hooks first, one identity per style. Pure composition: song(style, seed) -> events in seconds.
const MIN=[0,2,3,5,7,8,10],DOR=[0,2,3,5,7,9,10],HAR=[0,2,3,5,7,8,11],PHD=[0,1,4,5,7,8,10];
const rng=s=>()=>{s=(s+0x6D2B79F5)|0;let t=Math.imul(s^s>>>15,1|s);t^=t+Math.imul(t^t>>>7,61|t);return((t^t>>>14)>>>0)/4294967296};
// chords: [degree, scale]; bass: per bar [step, chord interval in scale steps, length]; hook cells: steps in a bar
const ST={
 boom:{name:'Boom bap',bpm:91,key:50,sw:.17,chords:[[0,MIN],[5,MIN],[3,MIN],[4,HAR]],
  drums:{k:['9.....7.8.7.....','9.....7.8.7..5..'],s:['....9..2....9..3','....9..2.2..9...'],h:['7.4.6.4.7.4.6.45'],clap:0},
  bass:['acoustic_bass',[[0,0,3],[3,0,2],[6,4,2],[8,7,2],[10,0,4]],'walk'],
  keys:['electric_piano_1',[[0,5],[6,1],[10,4]],55,.75],riff:['acoustic_grand_piano',[[0,7],[3,9],[6,8],[8,7],[11,4],[14,6]],.5],
  lead:['muted_trumpet',63,1],dbl:['alto_sax',-12,.45],pad:['string_ensemble_1',.4],noise:1,
  cells:[[0,3,6,8,10],[0,2,3,6,10],[2,3,6,8,11],[0,3,4,7,10,12]],ends:[[0,3,6,8],[0,2,4,8],[0,3,8]]},
 gfunk:{name:'G-funk',bpm:95,key:48,sw:.1,chords:[[0,DOR],[0,DOR],[3,DOR],[4,MIN]],
  drums:{k:['9.....5.8.8.....','9..6....8.8...6.'],s:['....9.......9...','....9.......9..4'],h:['6.4.6.4.6.4.6.4.'],oh:'..............5.',clap:.6,bell:'6...4.4...4.4...'},
  bass:['synth_bass_1',[[0,0,3],[3,7,1],[4,0,1],[6,6,2],[8,4,2],[11,6,1],[12,7,2],[14,4,2]],'walk'],
  keys:['electric_piano_1',[[2,2],[7,1],[10,3]],55,.8],riff:['electric_guitar_clean',[[2,7],[3,7],[6,9],[10,7],[11,7],[14,11]],.45],
  lead:['whistle',72,1],dbl:['electric_piano_1',-12,.5],pad:['pad_2_warm',.6],
  cells:[[0,4,6,8,12],[0,3,4,8,10,12],[0,2,6,8,12],[0,4,7,8,11]],ends:[[0,4,8],[0,2,4,8],[0,3,6,8]]},
 pop:{name:'Pop rap',bpm:112,key:45,sw:0,chords:[[0,MIN],[5,MIN],[2,MIN],[6,MIN]],
  drums:{k:['9.....8...8.....','9.....8...8..7..'],s:['....9.......9...','....9.......9.3.'],h:['5.8.5.8.5.8.5.84'],clap:1,shk:1},
  bass:['synth_bass_1',[[0,0,2],[3,0,1],[6,0,2],[8,7,1],[10,4,2],[14,6,2]],'drop'],
  keys:['synth_brass_1',[[0,2],[3,2],[6,3]],55,.6],riff:['electric_guitar_clean',[[0,7],[2,9],[4,11],[6,9],[8,7],[10,11],[12,9],[14,8]],.5],
  lead:['marimba',69,1.2],dbl:['lead_2_sawtooth',0,.55],pad:['string_ensemble_1',.5],
  cells:[[0,2,4,7,8,10],[0,3,6,8,10,12],[2,4,6,8,10,14],[0,2,3,6,8,10]],ends:[[0,2,4,8],[0,3,6,8],[0,3,6,8,12]]},
 chicano:{name:'Chicano rap',bpm:90,key:52,sw:.08,chords:[[0,MIN],[3,MIN],[4,HAR],[0,MIN]],
  drums:{k:['9..6..7.8.......','9..6..7.8.6...5.'],s:['....9.......9...','....9..3....9.33'],h:['6.4.6.446.4.6.4.'],clap:.5,shk:1},
  bass:['electric_bass_finger',[[0,0,3],[3,4,2],[6,7,2],[8,0,3],[11,4,1],[12,6,2]],'walk'],
  keys:['acoustic_guitar_nylon',[[0,3],[3,2],[6,2],[10,2],[12,3]],52,.8],riff:['acoustic_guitar_nylon',[[0,7],[2,9],[3,11],[5,9],[6,8],[8,9],[10,11],[11,9],[14,8]],.6],
  lead:['trumpet',67,1],dbl:['third',0,.7],pad:['string_ensemble_1',.45],
  cells:[[0,3,6,8,11],[0,2,3,6,8,12],[0,3,4,6,10,12],[2,3,6,8,10,12]],ends:[[0,3,6,8],[0,2,4,8],[0,3,8]]},
 miami:{name:'Miami party rap',bpm:122,key:45,sw:0,chords:[[0,MIN],[6,MIN],[5,MIN],[4,HAR]],
  drums:{k:['9...9...9...9...'],s:['....7.......7...','....7.......7.46'],h:['3.6.3.6.3.6.3.64'],oh:'..7...7...7...7.',clap:1,bell:'8...6.7.8...6.76',cong:'..5...78..5...78'},
  bass:['synth_bass_1',[[0,0,3],[3,4,2],[6,7,3],[11,4,1],[12,7,3]],'tumb'],
  keys:['brass_section',[[0,1],[3,1],[6,2]],57,.75],riff:['acoustic_grand_piano',[[0,7],[2,9],[3,11],[5,7],[6,9],[8,11],[10,7],[11,9],[13,11],[14,9]],.7],
  lead:['trumpet',69,1],dbl:['synth_brass_1',0,.5],pad:['pad_2_warm',.4],hey:'....8.......8.8.',
  cells:[[0,3,6,8,10],[0,2,3,6,8,11],[0,3,6,7,10,12],[2,3,6,8,11,14]],ends:[[0,3,6,8],[0,2,3,6],[0,3,6,8,12]]},
 anthem:{name:'Bilingual anthem',bpm:98,key:47,sw:0,chords:[[0,MIN],[5,MIN],[2,MIN],[6,MIN]],
  drums:{k:['9...8...9...8...'],s:['...8..7....8..7.','...8..7....8..77'],h:['5.4.5.4.5.4.5.4.'],clap:.5,shk:1,cong:'......4.......46'},
  bass:['808',[[0,0,3],[3,0,3],[6,0,2],[8,4,3],[11,0,3]],'drop'],
  keys:['acoustic_guitar_nylon',[[0,2],[3,2],[6,3],[11,2],[14,2]],54,.85],riff:['acoustic_guitar_nylon',[[0,7],[3,11],[6,9],[8,7],[11,9],[14,8]],.6],
  lead:['flute',71,1.1],dbl:['marimba',0,.7],pad:['choir_aahs',.45],
  cells:[[0,3,6,8,11],[0,3,4,6,8,11],[0,3,6,8,10,14],[0,2,3,6,11]],ends:[[0,3,6,8],[0,3,8],[0,3,6,8,11]]}};

function song(id,seed){const S=ST[id],r=rng(seed),pick=a=>a[Math.floor(r()*a.length)],q=60/S.bpm,st=q/4;
 const deg=(d,sc)=>S.key+12*Math.floor(d/7)+sc[((d%7)+7)%7];
 const inCh=(m,c)=>[0,2,4].some(x=>(deg(c[0]+x,c[1])-m)%12===0);
 const scOf=c=>{const s=new Set();for(let d=0;d<7;d++)s.add(deg(d,c[1])%12);return s};
 const lo=S.lead[1]-7,hi=S.lead[1]+9;
 const grid=c=>{const s=scOf(c),o=[];for(let m=lo;m<=hi;m++)if(s.has(m%12))o.push(m);return o};
 const near=(m,L)=>L.reduce((a,b)=>Math.abs(b-m)<Math.abs(a-m)?b:a);
 const strong=(p,len)=>p%4===0||len>=4;
 // one idea (cell + shape), said three times over the changing chords, then an answer
 const shape=n=>{const o=[Math.floor(r()*4)-1];for(let i=1;i<n;i++){const l=o[i-1]-(o[i-2]??o[i-1]);o.push(o[i-1]+(Math.abs(l)>1?-Math.sign(l):r()<.42?0:r()<.8?(r()<.5?1:-1):(r()<.5?2:-3)))}return o};
 const lay=(cell,sh,c,base)=>{const G=grid(c),CH=G.filter(m=>inCh(m,c)),b=G.indexOf(near(base,CH));return cell.map((p,i)=>{const len=(cell[i+1]??16)-p;let m=G[Math.max(0,Math.min(G.length-1,b+sh[i]))];if(strong(p,len))m=near(m,CH);return[p,m,Math.min(len,p+len>=16&&len>6?6:len)]})};
 const hook=()=>{const cell=pick(S.cells),e1=pick(S.ends),e2=pick(S.ends),sh=shape(cell.length),x1=shape(e1.length),x2=shape(e2.length),base=lo+5+Math.floor(r()*7),C=S.chords,form=r()<.6?'AAAB':'ABAC';
  const bars=[0,1,2,3].map(k=>{const A=form[k]==='A';const v=A?lay(cell,sh,C[k],base):lay(form[k]==='B'?e1:e2,form[k]==='B'?x1:x2,C[k],base);return v});
  // bars 5-8: the same idea, the last bar comes home
  const home=lay(e2,x2,C[3],base);const G=grid(C[3]).filter(m=>inCh(m,C[3]));home[home.length-1][1]=near(home[home.length-1][1]-2,G);home[home.length-1][2]=6;
  return{cell,form,bars:[...bars,bars[0],bars[1],bars[2],home]}};
 const score=h=>{const N=h.bars.flatMap((b,i)=>b.map(([p,m,l])=>[i*16+p,m,l,i%4]));let s=0,rep=0,big=0,step=0;const iv=[];
  for(let i=1;i<N.length;i++){const d=N[i][1]-N[i-1][1];iv.push(d);if(!d)rep++;else if(Math.abs(d)<=2)step++;else if(Math.abs(d)>7)big++}
  const n=iv.length,ms=N.map(x=>x[1]),range=Math.max(...ms)-Math.min(...ms),top=Math.max(...ms);
  s-=Math.abs(rep/n-.36)*14;s-=Math.max(0,.3-step/n)*10;s-=big*2.5;s-=Math.max(0,range-12)*1+Math.max(0,6-range)*1.4;
  let sync=0;h.cell.forEach(p=>{if(p%4)sync++});s+=sync>=2&&sync<=4?2:0;
  s-=Math.abs(N.filter(x=>x[1]===top).length/N.length-.12)*8; // one clear peak
  for(let i=1;i<n;i++)if(Math.abs(iv[i-1])>4&&iv[i]*iv[i-1]>0)s-=1.2; // a leap is answered
  let run=0;for(const d of iv){run=d?0:run+1;if(run>3)s-=1.5}
  const tail=h.bars[7].at(-1)[1];s+=(tail-S.key)%12===0?2.5:0;
  const med=[...ms].sort((a,b)=>a-b)[ms.length>>1];s-=Math.abs(med-S.lead[1]-0)*.25;
  const a=h.bars[0].map(x=>x[1]);s+=new Set(a).size>=3?1.5:-3; return s};
 let best,bs=-1e9,all=[];for(let i=0;i<600;i++){const h=hook(),s=score(h);all.push(s);if(s>bs){bs=s;best=h}}
 // a second, sparser line for the verse, below the hook, that answers in the gaps
 let vb,vs=-1e9;const keep=S.cells;for(let i=0;i<200;i++){const h=hook(),s=score(h)-Math.abs(h.cell.length-5)-(h.cell.join()===best.cell.join()?4:0);if(s>vs){vs=s;vb=h}}
 const ev=[],secs=[];const hum=()=>(r()-.5)*.012;
 const T=(bar,p)=>.15+(bar*16+p)*st+(p%2>=1?st*S.sw*2:0);
 const add=(g,i,m,bar,p,len,v,pan=0,x={})=>ev.push({g,i,m,t:Math.max(.02,T(bar,p)+(g==='drums'?hum()*.4:hum())),d:len*st*.94,v:v*(1+(r()-.5)*.12),p:pan,...x});
 const F=[['Intro',4],['Hook',8],['Verse',8],['Hook',8],['End',1]];let bar=0,hk=0;
 for(const[k,n]of F){secs.push([+(T(bar,0)).toFixed(1),k]);if(k==='Hook')hk++;
  for(let b=0;b<n;b++,bar++){const c=S.chords[b%4],nx=S.chords[(b+1)%4],last=b===n-1,D=S.drums,main=k==='Hook'||k==='Verse';
   const tone=(x,o)=>deg(c[0]+x,c[1])+o;
   if(k==='End'){const z=S.chords[0];[0,2,4,7].forEach((x,i)=>add('back',S.keys[0]==='brass_section'||S.keys[0]==='synth_brass_1'?S.riff[0]:S.keys[0],near(60+i*3,[0,12,24,36].map(o=>deg(z[0]+x,z[1])-12+o)),bar,i*.15,14,.8));
    add('bass',S.bass[0],lowB(deg(0,z[1])),bar,0,10,1);add('drums','kick',0,bar,0,1,1);add('drums','crash',0,bar,0,1,.35);add('lead',S.lead[0],near(S.lead[1],[0,12,24,36,48].map(o=>deg(0,MIN)-12+o)),bar,0,10,.9);continue}
   // drums: the verse is drier, the bar before a hook drops out
   const drop=last&&(k==='Verse'||k==='Intro'),V=c=>c==='.'||c===undefined?0:+c/9;
   if(k!=='Intro'||b>=2)for(let p=0;p<16;p++){const cut=drop&&p>=8,two=b%2;
     const kk=V(D.k[two%D.k.length][p]),ss=V(D.s[(b%4===3?1:0)%D.s.length][p]),hh=V(D.h[0][p]);
     if(kk&&!cut)add('drums','kick',0,bar,p,1,kk*1);
     if(ss&&!cut){add('drums','snare',0,bar,p,1,ss*(D.clap===1?.35:.75));if(D.clap&&ss>.6)add('drums','snare3',0,bar,p,1,ss*.6*D.clap,.05)}
     if(hh&&!cut&&!(k==='Verse'&&b<4&&p%4===2&&D.k.length===1))add('drums','hatClosed',0,bar,p,1,hh*.42,.25);
     if(D.oh&&V(D.oh[p])&&!cut&&k==='Hook')add('drums','hatOpen',0,bar,p,1,V(D.oh[p])*.28,.25);
     if(D.bell&&V(D.bell[p])&&!cut&&k==='Hook')add('drums','bell',0,bar,p,1,V(D.bell[p])*.13,-.4);
     if(D.cong&&V(D.cong[p])&&!cut)add('drums','conga',V(D.cong[p])>.8?1:0,bar,p,1,V(D.cong[p])*.4,-.3);
     if(D.shk&&!cut&&k==='Hook')add('drums','shaker',0,bar,p,1,(p%4===2?.11:p%2?.035:.06),-.35);
     if(S.hey&&V(S.hey[p])&&k==='Hook'&&b%4===3)add('lead','hey',S.key+12,bar,p,1.5,.5);
     if(drop&&p>=12)add('drums','snare',0,bar,p,1,.25+.12*(p-12));}
   if(k==='Hook'&&b===0){add('drums','crash',0,bar,0,1,.38,-.2);}
   if(drop)add('fx','riser',0,bar,0,16,.5);
   if(S.noise)add('fx','crackle',0,bar,0,17,.5);
   // bass riff, with a way down (or up) into the next round every fourth bar
   if(k!=='Intro'&&!(drop)){const root=lowB(tone(0,0));const B=S.bass[1].filter(([p])=>!(b%4===3&&p>=8));
     for(const[p,x,l]of B)add('bass',S.bass[0],lowOf(root,x,c),bar,p,l,p===0?1:.86);
     if(b%4===3){const to=lowB(deg(S.chords[0][0],S.chords[0][1])),sc=scOf(c);let up=S.bass[2]==='walk'&&b%8===7,m=to,L=[];while(L.length<4){m+=up?-1:1;if(sc.has(((m%12)+12)%12))L.push(m)}L.reverse();
       const R=S.bass[2]==='tumb'?[8,10,11,14]:S.bass[2]==='drop'?[8,10,12,14]:[8,10,12,14];R.forEach((p,i)=>add('bass',S.bass[0],L[i],bar,p,(R[i+1]??16)-p,.92))}}
   // chords: led to the nearest voice, never the same block every bar
   const vo=[0,2,4,S.sw?6:7].map(x=>{let m=tone(x,0);while(m<S.keys[2])m+=12;while(m>=S.keys[2]+12)m-=12;return m});
   if(k==='Hook'||k==='Verse'&&b>=4&&!drop)for(const[p,l]of S.keys[1])vo.forEach((m,i)=>add('back',S.keys[0],m,bar,p+i*.04,l,S.keys[3]*(p?.8:1),-.25));
   // the riff is the voice of the style: it opens the song and carries the verse
   if(k!=='Hook'||hk===2)for(const[p,x]of S.riff[1]){if(drop&&p>=8)continue;let m=tone(x-7,12);while(m<57)m+=12;while(m>76)m-=12;add('back',S.riff[0],m,bar,p,3,S.riff[2]*(k==='Hook'?.6:k==='Intro'?2.6:1.6)*(p%4?.85:1),.3)}
   if(k==='Hook'){const cc=[0,2,4].map(x=>{let m=tone(x,0);while(m<60)m+=12;while(m>=72)m-=12;return m});cc.forEach(m=>add('pad',S.pad[0],m,bar,0,15.5,S.pad[1]))}
   // the hook itself
   const say=(h,o,v,only)=>h.bars[b%8].forEach(([p,m,l],i,A)=>{if(only&&!only(p))return;add('lead',S.lead[0],m+o,bar,p,Math.min(l,S.lead[0]==='marimba'?4:l),v*(p%4?.9:1),.05,{lg:i?A[i-1][1]+o:0});
     if(k==='Hook'){if(S.dbl[0]==='third'){if(hk===2||b>=4){const G=grid(c),j=G.indexOf(m);add('lead',S.lead[0],(G[j-2]??m)+o,bar,p,l,v*S.dbl[2],-.25)}}else if(hk===2||b>=4)add('lead',S.dbl[0],m+o+S.dbl[1],bar,p,l,v*S.dbl[2],-.15)}});
   if(k==='Hook')say(best,0,1);
   if(k==='Verse'&&b%2===1&&!drop)say(vb,0,.5,p=>p>=6);
   if(k==='Intro'&&b>=2&&!drop)say(best,0,.55);
  }}
 function lowB(m){while(m<33)m+=12;while(m>=45)m-=12;return m}
 function lowOf(root,x,c){return root+(deg(c[0]+x,c[1])-deg(c[0],c[1]))}
 // the arranger: a backing note that rubs a semitone against a held melody note is left out
 const LD=ev.filter(e=>e.g==='lead'&&e.i!=='hey'&&e.d>1.7*st);
 for(let i=ev.length;i--;){const b=ev[i];if(b.g!=='back'&&b.g!=='pad')continue;if(LD.some(e=>[1,11].includes((((b.m-e.m)%12)+12)%12)&&Math.min(b.t+b.d,e.t+e.d)-Math.max(b.t,e.t)>(b.g==='pad'?2.5:.8)*st))ev.splice(i,1)}
 const N=best.bars.flat();let rp=0,ms=N.map(x=>x[1]);for(let i=1;i<ms.length;i++)if(ms[i]===ms[i-1])rp++;
 let cl=0,sg=0;best.bars.forEach((b,i)=>b.forEach(([p,m,l])=>{if(p%8===0){sg++;if(!inCh(m,S.chords[i%4]))cl++}}));
 all.sort((a,b)=>a-b);
 return{name:S.name,bpm:S.bpm,ev:ev.sort((a,b)=>a.t-b.t),secs,len:T(bar,0)+1.6,info:{form:best.form,cell:best.cell,score:+bs.toFixed(1),median:+all[300].toFixed(1),repeated:Math.round(100*rp/(ms.length-1)),clash:cl+'/'+sg,range:Math.max(...ms)-Math.min(...ms),hook:best.bars.map(b=>b.map(x=>x[1]).join(' ')).join(' | ')}}}
if(typeof module!=='undefined')module.exports={song,ST};
