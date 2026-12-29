// v326: the view buttons and their key (Map, Control, Heat … OUR SHARE) stand on the city map only, never on the world, a continent, a country, a state or a province; the box with the place stands left on every map; both windows
const { chromium } = require('playwright');
(async () => {
  const H = +(process.env.H || 1331), b = await chromium.launch(), ctx = await b.newContext({ viewport: { width: 2515, height: H } }), p = await ctx.newPage();
  const E = []; p.on('pageerror', e => E.push(e.message));
  let ok = 0, bad = 0; const t = (n, c, x) => { c ? ok++ : bad++; console.log((c ? '✔ ' : '✘ ') + n + (c ? '' : ' — ' + JSON.stringify(x))); };
  await p.goto('file://' + require('path').resolve(__dirname, '../../GOLDEN_GLOBE.html')); await p.waitForFunction(() => typeof G !== 'undefined' && G); await p.waitForTimeout(500);
  await p.evaluate(() => { G = newState("GG-t326"); start(); pause(); showDinner33 = storyShow = storyDaily = brief64 = function () {}; toast = function () {}; $("#modal").classList.remove("on"); v130Fix().mig = 1; showTab("map"); });
  const look = w => w.evaluate(async () => {
    const o = {}, W = m => new Promise(r => setTimeout(r, m)), see = e => !!e && e.getClientRects().length > 0;
    const read = () => { const B = $("#mb106").getBoundingClientRect(); return { lv: G.ui.level, btn: [...document.querySelectorAll("#layers button")].filter(see).length, key: see($("#layers .ky307")), place: see($("#bc104")), fold: see($("#ov47")), h: Math.round(B.height), x: Math.round(B.left), y: Math.round(B.top) }; };
    go23("city"); await W(500); set307("art"); set307("b17"); G.ui.dp47 = 0; fold47(); await W(150); o.la = read();
    for (const [n, k] of [["world", "world"], ["cont", "cont:na"], ["eu", "cont:eu"], ["usa", "usa"], ["state", "state:California"], ["ctry", "ctry:Mexico"], ["prov", "prov:Mexico|Sinaloa"], ["sd", "sd:sd_down"]]) {
      go23(k); await W(350); renderLayers(); renderPanel(); await W(80); o[n] = read(); }
    go23("city"); await W(500); o.back = read(); o.view = view307(); set307("art"); return o; });
  const judge = (v, w) => {
    const up = ["world", "cont", "eu", "usa", "state", "ctry", "prov"];
    t(w + ': no view button and no key on the world, a continent, a country, a state, a province', up.every(k => v[k].lv !== "city" && !v[k].btn && !v[k].key), v);
    t(w + ': the line with the place and its arrow stays there', up.every(k => v[k].place && v[k].fold), v);
    t(w + ': the folded box is at least half as high as in Los Angeles', up.every(k => v[k].h * 2 <= v.la.h), v);
    t(w + ': the box stands left, on the same spot as in Los Angeles, on every map', [...up, 'sd'].every(k => Math.abs(v[k].x - v.la.x) < 2 && Math.abs(v[k].y - v.la.y) < 2) && v.la.x < 60, v);
    t(w + ': Los Angeles keeps the eight views and the key, before and after', v.la.btn === 8 && v.la.key && v.back.btn === 8 && v.back.key && v.view === "b17", v);
    t(w + ': a painted city, where the views colour nothing, shows none', v.sd.lv === "sd" && !v.sd.btn && !v.sd.key, v.sd); };
  judge(await look(p), 'main screen');
  const [mw] = await Promise.all([ctx.waitForEvent('page'), p.evaluate(() => openMapWindow())]); mw.on('pageerror', e => E.push('map: ' + e.message)); await mw.setViewportSize({ width: 2515, height: H }); await mw.waitForTimeout(2600);
  judge(await look(mw), 'map window');
  /* a saved game opened again (it opens on Los Angeles), then up to the world */
  await p.evaluate(() => { localStorage.removeItem(ZK31); localStorage.setItem(SAVE_KEY, JSON.stringify(G)); save = function () {}; }); await mw.close(); await p.reload(); await p.waitForFunction(() => typeof G !== 'undefined' && G); await p.waitForTimeout(1200);
  const s = await p.evaluate(async () => { pause(); $("#modal").classList.remove("on"); showTab("map"); const n = () => [...document.querySelectorAll("#layers button")].filter(e => e.getClientRects().length).length, a = n(); go23("world"); await new Promise(r => setTimeout(r, 600)); return { seed: G.seed, a, n: n() }; });
  t('a saved game opened again: eight views in Los Angeles, none on the world', s.seed === "GG-t326" && s.a === 8 && !s.n, s);
  if (process.env.SHOT) { const S = async n => { await p.waitForTimeout(700); await p.screenshot({ path: process.env.SHOT + '/v326_' + n + '.png' }); };
    await p.evaluate(() => { document.querySelectorAll("#modal.on .ch").forEach(e => e.click()); $("#modal").classList.remove("on"); go23("usa"); G.ui.dp47 = 0; fold47(); }); await S('usa'); await p.evaluate(() => { go23("city"); set307("b17"); }); await S('la'); }
  t('no page errors', !E.length, E.slice(0, 3));
  console.log(`\n${ok} passed, ${bad} failed`); await b.close(); process.exit(bad ? 1 : 0); })();
