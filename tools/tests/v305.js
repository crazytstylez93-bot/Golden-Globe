// v305: the living look: nine kinds of people (La Cattedrale > Bone 17 > a holding, only with a job), their portrait and file, light behind the pop-ups, paintings, clicks that answer
const { chromium } = require('playwright');
(async () => {
  const H = +(process.env.H || 1331), b = await chromium.launch({ args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader"] }), p = await (await b.newContext({ viewport: { width: 2515, height: H } })).newPage();
  const E = []; p.on('pageerror', e => E.push(e.message)); p.on('console', m => { if (m.type() === 'warning' && /v305|v304/.test(m.text())) E.push(m.text()); });
  let ok = 0, bad = 0; const t = (n, c, x) => { c ? ok++ : bad++; console.log((c ? '✔ ' : '✘ ') + n + (c ? '' : ' — ' + JSON.stringify(x))); };
  await p.goto('file://' + require('path').resolve(__dirname, '../../GOLDEN_GLOBE.html')); await p.waitForFunction(() => typeof G !== 'undefined' && G); await p.waitForTimeout(500);
  const A = await p.evaluate(async () => {
    G = newState("GG-v305"); start(); pause(); $("#modal").classList.remove("on"); $("#modal").innerHTML = ""; showDinner33 = function () {}; storyShow = function () {}; storyDaily = function () {}; celebrate = function () {}; G.cash = 9e6; G.dirty = 6e6; v130Fix().mig = 1;
    const W = ms => new Promise(r => setTimeout(r, ms)), L = [...reg118().ix.values()], f = (s, q) => (L.find(x => x.src === s && (!q || q.test(x.tag))) || {}).n, fresh = () => { KC305.m.clear(); }, o = {};
    const kinds = { don: "Luis Virelli", gang: f("tree", /^gangster$/), star: f("mu", /^filmstar$/), norm: f("wk", /^baker$/), det: W2.bribes.find(x => x.role === "det").n, judge: W2.bribes.find(x => x.role === "judge").n, mayor: W2.bribes.find(x => x.role === "mayor").n, boss: (Object.values(trees118b().o).filter(B => B.kind === "syn").flatMap(B => B.seats || []).find(s => s && s.n) || {}).n || f("tree", /^shooter$/) };
    o.k = {}; for (const [k, n] of Object.entries(kinds)) o.k[k] = kind305(n);
    const x = L.find(q => q.src === "wk" && !(pos40(q.n) || []).length).n; const pp = pos40; let P = []; pos40 = n => n === x ? P : pp(n);
    o.r = [[], ["h"], ["b"], ["h", "b"], ["h", "c"], ["h", "b", "c"]].map(a => { P = a.map(k => ({ o: k })); fresh(); return kind305(x); }); P = []; pos40 = pp; fresh();
    const kid = Object.entries(G.fam22.p).find(([n, q]) => !adult22(q)); o.kid = kid ? kind305(kid[0]) : "norm";
    const t0 = performance.now(); L.slice(0, 3000).forEach(q => kind305(q.n)); o.ms = Math.round(performance.now() - t0);
    o.f = {}; for (const [k, n] of Object.entries(kinds)) { const h = face75(n); o.f[k] = [new RegExp("kd-" + o.k[k] + "\\b").test(h), (h.match(/lr305/g) || []).length, !/sky109\)/.test(h)]; }
    o.p = {}; for (const [k, n] of Object.entries(kinds)) { pf40(n); await W(350); const q = $("#modal .pop"), z = q.currentCSSZoom || 1; o.p[k] = { k: q.dataset.k305, cv: !!q.querySelector(":scope>.gx304"), crest: !!q.querySelector(".ch305 svg"), live: !!q.querySelector(".pic40 .lv305"), bar: Math.min(...[...q.querySelectorAll(".sr40 i")].map(e => e.offsetWidth)), top: q.querySelector(".pic40 .ph12>svg").getAttribute("preserveAspectRatio"), out: [...q.querySelectorAll(".pg49>*")].filter(e => { const r = e.getBoundingClientRect(), R = q.getBoundingClientRect(); return r.bottom > R.bottom + 1 || r.right > R.right + 1; }).length }; }
    o.sk = []; const some = []; ["mu", "wk", "tree", "off", "loc", "wf"].forEach(s => { const q = L.filter(x => x.src === s); for (let i = 0; i < 4; i++) some.push(q[Math.floor(q.length * (i + .5) / 4)].n); }); some.push(kinds.star);
    for (const n of some) { pf40(n); await W(90); const q = $("#modal .pop.pf49"), r = q.querySelector(".b2-49").getBoundingClientRect(); if ([...q.querySelectorAll(".sk49,.bu40,.fm49,.b1-49")].some(e => { const c = e.getBoundingClientRect(); return c.width && c.right > r.left + 1; })) o.sk.push(n); }
    openLocation("home:piz1"); await W(700); let q = $("#modal .pop"), n = q.querySelector(".bfs39b").getBoundingClientRect(), c = q.querySelector(".rl114").getBoundingClientRect(); o.piz = { cut: [...q.querySelectorAll(".bst39b")].filter(e => e.getBoundingClientRect().right > c.left).length, low: [...q.querySelectorAll('.rl114 .bt114[data-s114]:not([data-s114=""])')].filter(e => e.scrollHeight > e.clientHeight + 1).length, art: q.querySelectorAll('.rl114 [data-a305]:not([data-a305=""])').length, col: q.style.getPropertyValue("--p305") };
    openLocation("house"); await W(500); o.house = !!$("#modal .pic52 .hm305"); $("#modal").classList.remove("on"); await W(200); o.stop = !GX304.raf;
    o.pg = {}; for (const [k] of TABS) { if (k === "map") continue; showTab(k); await W(60); const v = document.getElementById("v-" + k); if (v && v.offsetWidth) o.pg[k] = [/banners/.test(getComputedStyle(v).backgroundImage), v.querySelector(".lc-header") ? /banners/.test(getComputedStyle(v.querySelector(".lc-header"), "::before").backgroundImage) : true]; }
    const miss = new Set(); A305.forEach(([s, M, at]) => (at ? Object.values(M) : M.map(r => r[1])).forEach(k => { if (k && HAVE181[k] !== 1) miss.add(k); })); o.miss = [...miss];
    manage("ops", "Catalogue"); return o;
  });
  t('the kinds: the don, gang, star, everyday, law, politics, cartel', JSON.stringify(A.k) === JSON.stringify({ don: "cat", gang: "gang", star: "star", norm: "norm", det: "law", judge: "law", mayor: "pol", boss: "cart" }), A.k);
  t('ours: no job = everyday, then holding < Bone 17 < La Cattedrale', A.r.slice(1).join() === "hold,bone,bone,cat,cat" && !/cat|bone|hold/.test(A.r[0]), A.r);
  t('a child of the family is never dressed as one of the crime world', A.kid === "norm", A.kid);
  t('3,000 kinds in under 400 ms', A.ms < 400, A.ms);
  t('every portrait wears its kind once, with its own scene', Object.values(A.f).every(x => x[0] && x[1] === 1 && x[2]), A.f);
  t('every person file: colour, crest, light, living portrait, face from the top', Object.entries(A.p).every(([k, x]) => x.k === A.k[k] && x.cv && x.crest && x.live && x.top === "xMidYMin slice"), A.p);
  t('skill bars are bars (at least 18 px) and nothing sticks out', Object.values(A.p).every(x => x.bar >= 18 && !x.out), A.p);
  t('nothing in a person file slides under the buttons on the right (25 files)', !A.sk.length, A.sk);
  t('the pizzeria file: numbers whole, small lines whole, paintings on the buttons', A.piz.cut === 0 && A.piz.low === 0 && A.piz.art >= 5 && A.piz.col === hex([.72, .34, .95]), A.piz);
  t('the row house shows a picture; the light stops when the window closes', A.house && A.stop, A);
  t('every tab has a painting on top and behind', Object.values(A.pg).every(x => x[0] && x[1]) && Object.keys(A.pg).length >= 8, A.pg);
  t('every painting named here exists', !A.miss.length, A.miss);
  // a real click and a real mouse
  await p.waitForTimeout(600); await p.evaluate(() => $("#modal").classList.remove("on")); await p.waitForTimeout(300);
  const bx = await p.locator('#v-ops .kc104 .buy').first().boundingBox(); await p.mouse.move(bx.x + 20, bx.y + 10); await p.waitForTimeout(250);
  t('the light follows the mouse', await p.evaluate(() => { const e = document.getElementById("lt305"); return !!e && e.style.opacity === "1"; }));
  await p.evaluate(() => { window.RP = 0; const f = ripple305; ripple305 = function () { const r = f.apply(this, arguments); RP += document.querySelectorAll(".rp305").length; return r; }; }); await p.mouse.down(); await p.mouse.up(); const rp = await p.evaluate(() => RP); t('a click gives a ring', rp > 0, rp);
  await p.waitForTimeout(900); t('and opens its window with light behind it', await p.evaluate(() => $("#modal").classList.contains("on") && !!$("#modal .pop .gx304")));
  await p.evaluate(() => { $("#modal").classList.remove("on"); localStorage.setItem("gg-fx239", "0"); }); await p.waitForTimeout(700);
  await p.mouse.move(600, 600); await p.waitForTimeout(150); t('LIVING WINDOWS off: no light, no rings', await p.evaluate(() => { const e = document.getElementById("lt305"); const n = document.querySelectorAll(".rp305").length; return (!e || e.style.opacity === "0") && !n; }));
  t('no errors', !E.length, E.slice(0, 4)); console.log(`v305: ${ok} good, ${bad} bad`); await b.close(); process.exit(bad ? 1 : 0);
  function hex(a) { return "#" + a.map(v => Math.round(v * 255).toString(16).padStart(2, "0")).join(""); }
})().catch(e => { console.log('✘ ' + e.message.slice(0, 600)); process.exit(1); });
