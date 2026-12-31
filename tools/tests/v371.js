// v371: the last 34 portraits of Los Angeles, women in office are women, nobody crosses the ocean as a child
const {boot}=require('./pops111.js');const fs=require('fs'),path=require('path');
(async()=>{const {b,p,errs}=await boot(+process.env.H||1440);let ok=0,bad=0;const T=(n,c,x)=>{c?ok++:bad++;console.log((c?'✔ ':'✘ ')+n+(c?'':' '+JSON.stringify(x)));};
const r=await p.evaluate(()=>{const o={c:0,no:[],age:[]};la321().by.forEach(F=>F.N.forEach(x=>{if(dead321(x))return;o.c++;if(pic185(x.n)!==slug185(x.n))o.no.push(x.n);}));
fams88().forEach(F=>{if(F.n125)return;F.g1.forEach(q=>{const a=F.came-2025+q.a0;if(a<16)o.age.push([q.n,a]);});if(F.came>=2025-Math.max(...F.g2.map(q=>q.p.a0)))o.age.push([F.sur,"after the first child"]);});
o.he=[];o.w=0;reg118().ix.forEach((x,n)=>{if(!/^(off|pro|law|sp)$/.test(x.src)||!WOM371.has(n.split(" ")[0]))return;o.w++;if(gender53(n)!=="f")o.he.push(n);});
const t=bg76("Luigi Mariani").replace(/<[^>]+>/g,""),y=+(t.match(/ in (19\d\d)/)||[])[1];o.y=y-(2025-Math.floor(age44("Luigi Mariani")));o.f=face75("Luigi Mariani").includes("luigi_mariani");
o.off=/\b(She|she|her)\b/.test(bg8_119("Shanice Ford").join?bg8_119("Shanice Ford").join(" "):String(bg8_119("Shanice Ford")));o.men=["Marcus Carter","Luis Virelli","Simone Greco"].map(gender53).join("");return o;});
T('168 living people in the 14 families, each with a face of their own',r.c===168&&!r.no.length,[r.c,r.no]);T('nobody crosses the ocean below 16, nor after the first child was born here',!r.age.length,r.age);
T('women in office are women',r.w>200&&!r.he.length,[r.w,r.he.slice(0,9)]);T('the file of Shanice Ford says she',r.off);T('Luigi Mariani crossed as a grown man',r.y>=16||isNaN(r.y),r.y);T('his face is the painting',r.f);T('men stay men',r.men==="mmm",r.men);
const D=path.resolve(__dirname,'../../images/people');const L=fs.readdirSync(D).filter(f=>/\.webp$/.test(f)).map(f=>f.slice(0,-5)),K=await p.evaluate(L=>L.filter(k=>HAVEP185[k]!==1),L);T('every portrait on disk is on the list of the game',!K.length,K);
T('no page errors',!errs.length,errs);console.log(`v371: ${ok} ok, ${bad} bad`);await b.close();process.exit(bad?1:0);})();
