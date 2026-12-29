/* v112: the story posters — kinds, readable text, rewards on every choice, seals, faces, locks, the receipt, a living poster, the chapter.
   Run from tools/tests (mkdir -p shots). H=1294 for the smaller monitor. */
const {chromium}=require('playwright');
const H=+(process.env.H||1440);
let ok=0,bad=0;const T=(c,m)=>{if(c){ok++;console.log('OK  ',m);}else{bad++;console.log('FAIL',m);}};
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:2560,height:H}});const p=await ctx.newPage();const errs=[];
p.on('pageerror',e=>errs.push(e.message));
const file='file://'+require('path').resolve(__dirname,'../../GOLDEN_GLOBE.html');
await p.goto(file);await p.waitForFunction(()=>typeof G!=='undefined'&&G&&document.querySelector('#modal .ch'));
const wait=ms=>p.waitForTimeout(ms);
const chipsDone=()=>p.waitForFunction(()=>{const P=document.querySelector('#modal.on > .pop.k112');return P&&!P.querySelector('.c112.ld');},null,{timeout:8000}).catch(()=>{});
const info=()=>p.evaluate(()=>{const P=document.querySelector('#modal.on > .pop');if(!P)return null;const r=P.getBoundingClientRect(),z=parseFloat(P.style.zoom)||1;const chs=[...P.querySelectorAll('.choices .ch')];const last=chs[chs.length-1],foot=P.querySelector(':scope > .foot');
	return {k:P.dataset.k112||'',tag:(P.querySelector('.kt112')||{}).textContent||'',cp:(P.querySelector('.cp112')||{}).textContent||'',n:chs.length,seals:P.querySelectorAll('.sl112').length,rings:[...P.querySelectorAll('.sl112')].map(s=>s.dataset.r),
		chips:chs.map(c=>c.querySelectorAll('.rw112 .c112').length),texts:chs.map(c=>[...c.querySelectorAll('.rw112 .c112')].map(x=>x.textContent.trim()).join(' | ')),lk:P.querySelectorAll('.lk112').length,faces:P.querySelectorAll('.pf112').length,
		svg:!!P.querySelector('.art svg.ps112'),mood:['rn112','sm112','fl112','wv112','cq112','wn112'].filter(c=>P.querySelector('.'+c)),
		storyPx:parseFloat(getComputedStyle(P.querySelector('.story p')).fontSize)*z,chPx:parseFloat(getComputedStyle(chs[0]).fontSize)*z,smallPx:parseFloat(getComputedStyle(chs[0].querySelector('small')).fontSize)*z,
		bottom:r.bottom,top:r.top,fits:r.bottom<=innerHeight+1&&r.top>=-1,scroll:P.scrollHeight-P.clientHeight,
		dIn:last?(()=>{const a=last.getBoundingClientRect(),f=foot.getBoundingClientRect();return a.bottom<=f.top+1&&a.bottom<=innerHeight;})():false,links:P.querySelectorAll('.story .lk76').length,jr:!!P.querySelector('[data-jr112]')};});
/* 1. the opening night */
let I=await info();await chipsDone();I=await info();
T(I&&I.k==='main'&&/MAIN STORY/.test(I.tag),'the opening night is tagged MAIN STORY in the corner: '+(I&&I.tag));
T(/CHAPTER I/.test(I.cp),'the chapter shows: '+I.cp);
T(I.seals===I.n&&I.n>=3,'every choice has a seal ('+I.seals+')');
T(I.chips.every(n=>n>=1),'every choice shows what it gives: '+I.texts.join(' // '));
T(I.svg&&I.mood.length>=1,'a living poster ('+I.mood+')');
T(I.storyPx>=16&&I.chPx>=16&&I.smallPx>=14/* v267, golden rule 29 */,'readable: story '+I.storyPx.toFixed(1)+' px, choices '+I.chPx.toFixed(1)+' px, small '+I.smallPx.toFixed(1)+' px');
T(I.fits&&I.dIn,'the poster fits and the last choice is fully visible above the foot (bottom '+Math.round(I.bottom)+' / '+H+')');
T(I.jr,'📖 THE STORY SO FAR in the foot');
await wait(1200);await p.screenshot({path:'shots/v112_open_'+H+'.png'});
/* 2. choose: the stamp, the receipt, the goal */
const before=await p.evaluate(()=>({d:G.dirty,j:G.journal.length}));
await p.click('#modal .ch.a');await wait(250);
const rc=await p.evaluate(()=>{const r=document.querySelector('#rc112');return r?{t:r.textContent,low:!!r.querySelector('.lo257 p.low'),chips:r.querySelectorAll('.c112').length,goal:!!r.querySelector('[data-g112]'),modal:document.querySelector('#modal').classList.contains('on')}:null;});
T(rc&&!rc.modal,'the choice closes the poster and the receipt appears');
T(rc&&rc.chips>=1&&/YOU CHOSE/.test(rc.t),'the receipt lists what we got ('+(rc&&rc.chips)+' chips)');
T(rc&&rc.goal&&/YOUR GOAL NOW/.test(rc.t),'the receipt shows the goal now with GO');
T(rc&&(/What comes next|story is told/.test(rc.t)||rc.low),'the receipt says what comes next, or what falls asleep (v257)');
await wait(1200);await p.screenshot({path:'shots/v112_receipt_'+H+'.png'});
T(await p.evaluate(()=>G.journal.length)===before.j+1,'the choice is written in the journal');
await p.click('#rc112 [data-g112]');await wait(300);
T(await p.evaluate(()=>!document.querySelector('#rc112')),'GO closes the receipt and goes to the goal');
/* 3. the clip: faces, links, a person over the story and back */
await p.evaluate(()=>{G.story=G.story||{q:[],last:-99,done:{}};storyShowNow(STORY.find(e=>e.id==='clip'));});await chipsDone();I=await info();
T(I.faces>=2,'IN THIS STORY shows the people named ('+I.faces+')');
T(I.links>=2,'names in the story are links ('+I.links+')');
T(I.texts.some(t=>/Leads to/.test(t)),'⏳ Leads to: names the next story');
await p.click('#modal .pf112');await wait(500);
T(await p.evaluate(()=>!!document.querySelector('#modal.on .pf49, #modal.on .pf40')),'a face opens the person page over the story');
await p.evaluate(()=>back110());await wait(400);
T(await p.evaluate(()=>!!document.querySelector('#modal.on .pop.k112 .ch')),'◀ BACK brings the story back with its choices');
await p.click('#modal .pf112');await wait(500);
/* a player's click on the corner ✕ of the person page (Close shuts every card since v110) */
const xs=await p.$('#modal.on .x111:not(.xa111b), #modal.on #alClose');T(!!xs,'the person page has its ✕');if(xs)await xs.click().catch(()=>{});await wait(600);
T(await p.evaluate(()=>!!document.querySelector('#modal.on .pop.k112 .ch')),'Close over the story never loses it: the story is back');
/* 4. the journal */
await p.click('#modal [data-jr112]');await wait(400);await p.click('#modal [data-d257="book~all"]');await wait(300);/* v257: a leaf of the book */
T(await p.evaluate(()=>!!document.querySelector('#modal.on .jr112p')&&document.querySelectorAll('#modal .je112').length>=1),'THE STORY SO FAR lists the choices made');
await p.click('#jb112');await wait(400);
T(await p.evaluate(()=>!!document.querySelector('#modal.on .pop.k112 .ch')),'◀ BACK TO THE STORY returns');
await p.click('#modal .ch.b');await wait(300);await p.evaluate(()=>{const r=document.querySelector('#rc112');if(r)r.remove();});
/* 5. the price: locked choices with ❓ HOW, a dry run that changes nothing */
await p.evaluate(()=>{G.dirty=0;G.cash=500;G.bank=0;});
const js0=await p.evaluate(()=>{storyShowNow(STORY.find(e=>e.id==='price'));return JSON.stringify(G).length;});await chipsDone();I=await info();
const js1=await p.evaluate(()=>JSON.stringify(G).length);
T(js0===js1,'the dry runs leave the game as it was');
T(I.lk>=2,'choices we cannot pay for are locked ('+I.lk+')');
T(I.texts.some(t=>/Costs \$2,400/.test(t)),'a locked choice shows its whole price');
await p.click('#modal .ch.a');await wait(300);
T(await p.evaluate(()=>!!document.querySelector('#modal.on .pop.k112 .ch')&&G.stash.coke!==1||!!document.querySelector('#modal.on .hw107p')),'a locked choice cannot be chosen');
const how=await p.evaluate(()=>!!document.querySelector('#modal.on .hw107p'));
if(!how){await p.click('#modal .ch.a .lw112 u');await wait(400);}
T(await p.evaluate(()=>!!document.querySelector('#modal.on .hw107p')),'❓ HOW opens the ways to get the money');
await p.evaluate(()=>{try{back110();}catch(e){}});await wait(400);
T(await p.evaluate(()=>!!document.querySelector('#modal.on .pop.k112 .ch')),'back from HOW to the story');
await p.evaluate(()=>{G.dirty=50000;});await p.evaluate(()=>{document.querySelector('#modal').classList.remove('on');CUR112=null;storyShowNow(STORY.find(e=>e.id==='price'));});await chipsDone();
I=await info();T(I.lk===0,'with the money in hand nothing is locked');
await p.click('#modal .ch.b');await wait(1300);
const rc2=await p.evaluate(()=>(document.querySelector('#rc112')||{}).textContent||'');
T(/4,000/.test(rc2)&&/0\.2 kg/.test(rc2),'the receipt counts the real price: '+rc2.replace(/\s+/g,' ').slice(0,120));
await p.evaluate(()=>{const r=document.querySelector('#rc112');if(r)r.remove();});
/* 6. kinds: family, quest, trouble, temptation, the Don's decision */
await p.evaluate(()=>storyShowNow(STORY.find(e=>e.id==='nonna22'),{name:'Sal'}));await chipsDone();I=await info();
T(I.k==='fam'&&/FAMILY/.test(I.tag)&&I.mood.includes('fl112'),'Nonna: FAMILY tag, its colours and candles');
await wait(1200);await p.screenshot({path:'shots/v112_family_'+H+'.png'});
await p.evaluate(()=>document.querySelector('#modal').classList.remove('on'));
const qst=await p.evaluate(()=>{const a=Object.keys(QARCH)[0];const n='Salvatore “Sal” Bianchi';G.q19=G.q19||{};G.q19[n]={n,a,d:'sla',g:'f13',step:0,start:Math.floor(G.t),due:Math.floor(G.t)+45,miss:0,st:'open',base:{}};qChoice(G.q19[n]);return G.q19[n].st;});
await chipsDone();I=await info();
T(I.k==='quest'&&/QUEST/.test(I.tag),'a quest is tagged QUEST');
T(I.chips.every(n=>n>=1),'every answer of a quest shows its reward: '+I.texts.join(' // ').slice(0,200));
T(await p.evaluate(()=>G.q19['Salvatore “Sal” Bianchi'].st)==='deciding','the quest is still waiting for the answer after the dry runs');
await wait(1200);await p.screenshot({path:'shots/v112_quest_'+H+'.png'});
await p.evaluate(()=>document.querySelector('#modal').classList.remove('on'));
await p.evaluate(()=>popup({id:'rico9',title:'United States v. Virelli',when:'test',text:['The indictment runs to three hundred pages.'],choices:[A_('Fight it','A lawyer.',()=>{G.heatFed=(G.heatFed||0)+5;}),D_('Roll the dice','Anything can happen.',()=>{if(Math.random()<.5)G.dirty+=10000;else G.heatSelf+=8;})]}));
await chipsDone();I=await info();
T(I.k==='trouble'&&/TROUBLE/.test(I.tag)&&I.mood.includes('cq112'),'trouble: TROUBLE tag and police lights');
T(I.texts.some(t=>/🎲\s*50% it goes your way/.test(t)),'a choice that can go two ways shows 🎲 with the odds');
T(I.rings[1]>=1,'its seal ring shows the risk ('+I.rings+')');
await wait(1200);await p.screenshot({path:'shots/v112_trouble_'+H+'.png'});
await p.evaluate(()=>document.querySelector('#modal').classList.remove('on'));
await p.evaluate(()=>{const D=TEMPT20[0];G.tm20.cur={k:D.k,day:Math.floor(G.t),exp:G.t+7,st:'open',p:D.price(),c:D.c,g:'f13',d:'sla'};tmModal();});await wait(300);
T(await p.evaluate(()=>/TEMPTATION/.test((document.querySelector('#modal.on .kt112')||{}).textContent||'')),'the temptation carries its tag');
await p.evaluate(()=>document.querySelector('#modal').classList.remove('on'));
await p.evaluate(()=>{const c=ctx68();const id=Object.keys(DEC68)[0];G.v68.cur={id,k:mk36(Math.floor(G.t)),d:Math.floor(G.t),c};dec68();});await wait(300);
T(await p.evaluate(()=>/DON'S DECISION/.test((document.querySelector('#modal.on .kt112')||{}).textContent||'')),'the Don\'s decision carries its tag');
await p.evaluate(()=>document.querySelector('#modal').classList.remove('on'));
/* 7. moods and the chapter of the law */
await p.evaluate(()=>storyShowNow(STORY.find(e=>e.id==='window')));await chipsDone();I=await info();
T(I.mood.includes('sm112'),'a brick through the window: smoke on the poster');
await p.evaluate(()=>document.querySelector('#modal').classList.remove('on'));
await p.evaluate(()=>storyShowNow(STORY.find(e=>e.id==='feds')));await chipsDone();I=await info();
T(/CHAPTER III/.test(I.cp)&&I.mood.includes('cq112'),'the feds: chapter III and police lights');
for(let i=0;i<20&&!I.dIn;i++){await p.waitForTimeout(150);I=await info();}
T(I.fits&&I.dIn,'the feds fit');
await p.evaluate(()=>document.querySelector('#modal').classList.remove('on'));
/* 8. decide later from a candle */
await p.evaluate(()=>{G.story.pend=null;storyShow(STORY.find(e=>e.id==='detective'));storyOpen();});await chipsDone();await wait(300);
const xa=await p.$('#modal.on .xa111b');T(!!xa,'a candle story keeps its ✕ (decide later)');
if(xa){await xa.click();await wait(400);}
T(await p.evaluate(()=>!document.querySelector('#modal').classList.contains('on')&&!!G.story.pend),'✕ sends it back to its candle and it stays closed');
/* 9. reduced motion */
const ctx2=await b.newContext({viewport:{width:2560,height:H},reducedMotion:'reduce'});const p2=await ctx2.newPage();await p2.goto(file);await p2.waitForFunction(()=>typeof G!=='undefined'&&G&&document.querySelector('#modal .ch'));
const an=await p2.evaluate(()=>{const e=document.querySelector('#modal .ps112 .wn112, #modal .ps112 .sm112, #modal .ps112 .fl112, #modal .ps112 .rn112');return e?getComputedStyle(e).animationName:'none';});
T(an==='none','reduced motion: the poster stands still');await ctx2.close();
/* 10. the map window: no stories, no errors */
const [mw]=await Promise.all([ctx.waitForEvent('page'),p.evaluate(()=>openMapWindow())]);await mw.waitForLoadState();await mw.waitForTimeout(2500);
T(await mw.evaluate(()=>!document.querySelector('#modal.on .k112')),'the map window opens without a story poster');
await mw.close();
T(errs.length===0,'no page errors'+(errs.length?': '+errs.slice(0,3).join(' | '):''));
console.log(`\n${ok} OK, ${bad} FAIL`);await b.close();process.exit(bad?1:0);})();
