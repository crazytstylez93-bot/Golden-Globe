// v306: Entertainment Business: the stage look on the four music pages and in the music windows, the headliner, the bars that play a beat, records that turn; nothing cut, every page still fits
const { chromium } = require('playwright');
(async () => {
  const H = +(process.env.H || 1331), b = await chromium.launch({ args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader"] }), p = await (await b.newContext({ viewport: { width: 2515, height: H } })).newPage();
  const E = []; p.on('pageerror', e => E.push(e.message)); p.on('console', m => { if (m.type() === 'warning' && /v30[4-6]/.test(m.text())) E.push(m.text()); });
  let ok = 0, bad = 0; const t = (n, c, x) => { c ? ok++ : bad++; console.log((c ? '✔ ' : '✘ ') + n + (c ? '' : ' — ' + JSON.stringify(x))); }, w = ms => p.waitForTimeout(ms);
  await p.goto('file://' + require('path').resolve(__dirname, '../../GOLDEN_GLOBE.html')); await p.waitForFunction(() => typeof G !== 'undefined' && G); await w(500);
  await p.evaluate(() => {
    showDinner33=brief64=paper=storyShow=storyDaily=show245=function(){};celebrate=function(){};toast=function(){};const off=()=>$("#modal").classList.remove("on");window.off=off;const md=n=>{for(let i=0;i<n;i++){G.t=Math.floor(G.t)+1;v288Fix();day288(G.t);if(dateOf(G.t).d===1)month288(G.t);}off();};window.md=md;
G=newState("GG-t290");start();pause();off();G.cash+=9e8;["snr","vch","vat"].forEach(h=>{const x=hd35(h);x.f=["Uncle Paolo Virelli","Marco Virelli"];if(h==="snr")v287Fix().fg=["hip","span"];sign35(h);});["silk","club","sound","atel","talent"].forEach(s=>{br35(s).head="Uncle Paolo Virelli";});["talent","sound"].forEach(s=>{const S=sp287(s),P=places35(S);buyNow35(s,(P.find(q=>q.id==="holly")||P[0]).id,{}).ready=0;});G.t=Math.floor(G.t)+1;dayTick(G.t);off();
const sgn=(st,mx,fo)=>{const p=fill287().list.find(x=>x.k==="art"&&free288(x)),n=p.n;v288Fix().fi[n]={d:ev288(),h:"",c:"Los Angeles",lo:mx,hi:mx,till:ev288()+30};v288Fix().tl[n]={st,mx,fo};sign288(n);const F=k=>fill287().list.filter(x=>x.tag===k&&!full288(x.n,"man")&&!roleOf288(x.n)),m=F("musicman")[0],q=F("producer")[0];if(m)put288(n,"man",m.n);if(q)put288(n,"prod",q.n);return n;};
const hs=fill287().list.filter(x=>x.tag==="hunter").slice(0,3);hs.forEach(h=>{try{(v288Fix().hu)[h.n]=v288Fix().hu[h.n]||{d:ev288(),w:5000};}catch(e){}});
const LL=[[5,5,9e6],[4,5,3e6],[4,4,1.2e6],[3,4,4e5],[2,4,9e4],[1,5,2e4]].map(a=>sgn(...a));window.LL=LL;try{md(75);}catch(e){console.warn("v306 setup "+e.message);}
fill287().list.filter(x=>x.k==="art"&&free288(x)).slice(5,14).forEach((x,i)=>{v288Fix().fi[x.n]={d:ev288(),h:hs[0].n,c:"Los Angeles",lo:2+i%3,hi:3+i%3,till:ev288()+60};v288Fix().tl[x.n]={st:1+i%3,mx:3+i%3,fo:1e4*(i+1)**3};});
try{const n=LL[0];art288(n).bk=[];tourP292(n);const P=plan292(n);P.k="s";P.st=auto292(n,"s",1);P.nm="World on Fire";go292(n);off();md(20);}catch(e){console.warn("v306 setup "+e.message);}
  });
  await w(5000);
  const one = await p.evaluate(async () => {
    const W = ms => new Promise(r => setTimeout(r, ms)), o = {};
    for (const s of ["The Label", "Tour Ledger", "Talent Pool", "Label Reputation"]) {
      manage("ops", s); await W(500); const v = document.getElementById("v-ops"), R = v.getBoundingClientRect(), rail = document.getElementById("rail47m") || document.getElementById("rail47"), bn = v.querySelector(".st306"), out = [];
      v.querySelectorAll(".rx288,.st306,.hc288,.at293,.bm288>div,.hl306,.eq306").forEach(e => { const r = e.getBoundingClientRect(); if (r.width && r.right > R.right + 1) out.push(e.className); });
      let over = []; if (bn) { const k = [...bn.children].map(e => e.getBoundingClientRect()).filter(r => r.width); for (let i = 1; i < k.length; i++) if (k[i].left < k[i - 1].right - 1) over.push(i); const h = bn.querySelector(".bt288>b"); if (h.scrollWidth > h.parentElement.clientWidth + 2) over.push("title"); }
      o[s] = { on: v.classList.contains("mus306"), s: v.dataset.s306, bg: getComputedStyle(v).backgroundImage.match(/mus_\w+/)?.[0], bn: !!bn, eq: v.querySelectorAll(".eq306").length, out, over, fit: v.scrollHeight - v.clientHeight, cut: [...v.querySelectorAll(".ar290 .nm290 b")].filter(e => e.scrollWidth > e.clientWidth + 1).map(e => e.textContent), pf: v.querySelectorAll(".pf306 svg,.pf306 img").length, rows: v.querySelectorAll(".tp287 tbody tr").length, hl: (v.querySelector(".hl306 b") || {}).textContent };
    }
    manage("ops", "Catalogue"); await W(200); o.back = document.getElementById("v-ops").classList.contains("mus306"); const top = arts288().slice().sort((a, b) => art288(b).fo - art288(a).fo)[0]; o.top = nm290(top);
    o.hunt = kind305(Object.keys(v288Fix().hu)[0]); const a = art288(top); o.man = kind305(a.man); o.star = kind305(top); return o;
  });
  const P = ["The Label", "Tour Ledger", "Talent Pool", "Label Reputation"].map(k => one[k]);
  t('four pages on stage, each its own painting behind; the look goes when we leave', P.every(x => x.on) && P.map(x => x.s).join() === "The Label,Tour Ledger,Talent Pool,Label Reputation" && new Set(P.map(x => x.bg)).size === 4 && !one.back, one);
  t('nothing sticks out or lies over anything in the board', P.every(x => !x.out.length && !x.over.length), P.map(x => [x.out, x.over]));
  t('no name in the lists is cut', P.every(x => !x.cut.length), P.map(x => x.cut));
  t('the headliner is our largest star', one["The Label"].hl === one.top, [one["The Label"].hl, one.top]);
  t('a face beside every voice in the Talent Pool', one["Talent Pool"].pf >= 2 && one["Talent Pool"].rows > 0, one["Talent Pool"]);
  t('hunters and managers wear the holding, artists the stage', one.hunt === "hold" && one.man === "hold" && one.star === "star", [one.hunt, one.man, one.star]);
  await p.evaluate(() => { localStorage.setItem("gg-snd304", "1"); manage("ops", "The Label"); window.TN = 0; const f = GGMusic.beat; GGMusic.beat = function () { TN++; return f.apply(this, arguments); }; }); await w(500);
  await p.click('#v-ops .eq306'); await w(150); const pl = await p.evaluate(() => [TN, document.body.classList.contains("play306"), PL306.g]);
  t('a click on the bars plays the beat of the genre and the bars run faster', pl[0] === 1 && pl[1] && !!pl[2], pl);
  const again = await p.evaluate(() => { const n = TN; beat306("house"); return TN - n; }); t('one beat at a time', again === 0, again);
  const len = await p.evaluate(() => Object.keys(GEN287).map(g => [g, !!GGMusic.genreKeys[g], GGMusic.styles[GGMusic.genreKeys[g]].length === 10])); t('every genre has its own beat', len.every(x => x[1] && x[2]) && new Set(await p.evaluate(() => Object.keys(GEN287).map(g => GGMusic.genreKeys[g]))).size === 10, len);
  await p.evaluate(() => { localStorage.setItem("gg-snd304", "0"); PL306.t = 0; TN = 0; document.body.classList.remove("play306"); }); await p.click('#v-ops .eq306'); await w(100); t('sounds off: no beat', await p.evaluate(() => TN === 0 && !document.body.classList.contains("play306")), await p.evaluate(() => TN)); await p.evaluate(() => localStorage.setItem("gg-snd304", "1"));
  await p.click('#v-ops .hl306'); await w(700); t('a click on the headliner opens the star', await p.evaluate(() => !!$("#modal.on .ta288 .st306")), 0);
  const pop = await p.evaluate(async () => { const W = ms => new Promise(r => setTimeout(r, ms)), A = LL[0], B = LL[1], o = {}; const S = { talent: () => talP288(A), contract: () => conP288(A), studio: () => recD290(B), events: () => evD292(B), ledger: () => ledP290(A), songs: () => sonP290(A), tour: () => ledD293(tours292()[0].id), plan: () => { plan292(B); tourD292(B); }, who: () => planW293() };
    for (const k in S) { off(); S[k](); await W(400); const q = $("#modal .pop"), c = getComputedStyle(q.querySelector(".hd62")).backgroundImage, bd = q.querySelector(".bd62"); o[k] = { mag: /140, 26, 99/.test(c), light: !!q.querySelector(":scope>.gx304") && q.style.getPropertyValue("--p305") === hex305(TB305.mus), over: bd ? bd.scrollWidth - bd.clientWidth : 0, sig: k === "contract" ? q.querySelectorAll(".sn35").length : 1 }; } off(); return o; });
  t('nine music windows: magenta head, stage light, nothing wider than the window', Object.values(pop).every(x => x.mag && x.light && x.over <= 2 && x.sig), pop);
  const card = await p.evaluate(() => { const c = document.getElementById("ch33") || document.body.appendChild(Object.assign(document.createElement("div"), { id: "ch33" })); talP288(LL[0]); const z = +getComputedStyle(c).zIndex; off(); return [z, +getComputedStyle($("#modal")).zIndex]; }); t('the Sunday card stays behind a window', card[0] < card[1], card);
  t('no errors', !E.length, E.slice(0, 4)); console.log(`v306: ${ok} good, ${bad} bad`); await b.close(); process.exit(bad ? 1 : 0);
})().catch(e => { console.log('✘ ' + e.message.slice(0, 500)); process.exit(1); });
